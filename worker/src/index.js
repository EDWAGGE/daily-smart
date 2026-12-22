// Daily Smart WhatsApp bot (Cloudflare Worker).
// fetch():     receives your WhatsApp messages from Meta, and "I'm done" from the app.
//              Also gives the app your quiz scores.
// scheduled(): wakes every 15 minutes to send the morning message, reminders and keep-alive.

const MIN = 60_000;
const HOUR = 60 * MIN;
const WINDOW = 24 * HOUR - 5 * MIN; // Meta allows 24 hours; stop 5 minutes early to be safe
const KEEP_ALIVE_AFTER = 23 * HOUR;
const MONTHLY_LIMIT = 900; // stay well under Meta's 1,000 free messages a month
const LOW_STOCK = 14;

// Lagos time, and how long after that time a message may still go out
const SLOTS = [
  { name: "morning", at: 8 * 60, late: 180 },
  { name: "noon", at: 12 * 60, late: 60 },
  { name: "evening", at: 19 * 60, late: 60 },
];

const HELP = "Here's what I understand:\n\n*Done*: you've finished today's lesson, start the quiz\n*Quiz*: take today's quiz again\n*Lesson*: get today's lesson link\n*Help*: show this list";

// ---------- dates (Lagos is always UTC+1) ----------
const lagos = (now) => new Date(now + HOUR);
const dateOf = (now) => lagos(now).toISOString().slice(0, 10);
const minuteOf = (now) => lagos(now).getUTCHours() * 60 + lagos(now).getUTCMinutes();
const pad = (n) => String(n).padStart(4, "0");
// A new lesson opens in the app at 7:50 AM Lagos time. Until then it is still yesterday's
// lesson day (the app's progress screen uses this too).
const RELEASE = (7 * 60 + 50) * MIN;
const lessonDateOf = (now) => dateOf(now - RELEASE);
// The bot itself only chats from 8 AM. Before that (from midnight) it just says "it's early".
const AWAKE = 8 * 60;
const awake = (now) => minuteOf(now) >= AWAKE;
// A little variety, so the bot doesn't sound like a machine
const pick = (lines, now) => lines[Math.floor(now / MIN) % lines.length];

// ---------- lessons, read from the website ----------
async function getJson(env, path) {
  const res = await fetch(`${env.SITE_URL}/${path}`);
  if (!res.ok) throw new Error(`Could not read ${path}: ${res.status}`);
  return res.json();
}
const getLesson = (env, n) => getJson(env, `lessons/${pad(n)}.json`);

async function listResults(env) {
  const out = [];
  let cursor;
  do {
    const page = await env.STORE.list({ prefix: "result:", cursor });
    for (const k of page.keys) {
      const [, date, n] = k.name.split(":");
      out.push({ date, lesson: Number(n), score: k.metadata.score, of: k.metadata.of });
    }
    cursor = page.list_complete ? null : page.cursor;
  } while (cursor);
  return out;
}

// Which lesson belongs to today? After the stock runs out, the lowest-scoring old lesson comes back.
async function getToday(env, now) {
  const date = lessonDateOf(now);
  const [config, { count }] = await Promise.all([getJson(env, "config.json"), getJson(env, "lessons/index.json")]);
  if (!config.startDate) return { date, day: 0, lesson: null };
  const day = Math.round((Date.parse(date) - Date.parse(config.startDate)) / (24 * HOUR)) + 1;
  if (day < 1) return { date, day, lesson: null, startDate: config.startDate, count };
  if (day <= count) return { date, day, lesson: day, left: count - day, count };
  let lesson = Number(await env.STORE.get(`review:${date}`)) || null;
  if (!lesson) {
    const latest = new Map();
    for (const r of await listResults(env)) latest.set(r.lesson, r); // keys are in date order
    const worst = [...latest.values()].sort((a, b) => a.score / a.of - b.score / b.of || a.date.localeCompare(b.date))[0];
    lesson = worst ? worst.lesson : 1;
    await env.STORE.put(`review:${date}`, String(lesson), { expirationTtl: 7 * 86400 });
  }
  return { date, day, lesson, left: 0, count, review: true };
}

// ---------- sending ----------
async function send(env, content, now) {
  const key = `count:${dateOf(now).slice(0, 7)}`;
  const used = Number(await env.STORE.get(key)) || 0;
  if (used >= MONTHLY_LIMIT) throw new Error("Monthly safety limit reached, message not sent");
  const res = await fetch(`${env.GRAPH_URL}/${env.PHONE_NUMBER_ID}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${env.ACCESS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", recipient_type: "individual", to: env.MY_NUMBER, ...content }),
  });
  if (!res.ok) throw new Error(`WhatsApp refused the message: ${res.status} ${(await res.text()).slice(0, 300)}`);
  try {
    await env.STORE.put(key, String(used + 1), { expirationTtl: 62 * 86400 });
  } catch (e) {
    console.error("Could not update the message count", e.message); // the message itself was sent
  }
}
const sendText = (env, body, now) => send(env, { type: "text", text: { body, preview_url: false } }, now);
const sendButtons = (env, body, buttons, now) =>
  send(env, {
    type: "interactive",
    interactive: {
      type: "button",
      body: { text: body },
      action: { buttons: buttons.map(([id, title]) => ({ type: "reply", reply: { id, title } })) },
    },
  }, now);

// ---------- messages ----------
async function lessonText(env, today, greeting) {
  if (!today.lesson) {
    if (!today.startDate) return "I'm connected! Your start date isn't set yet, so there's no lesson today.";
    return today.day === 0 ? `${greeting}Your first lesson is tomorrow! I'll message you here at 8 AM. 🌅` : `${greeting}Your first lesson starts on ${today.startDate}.`;
  }
  const { title } = await getLesson(env, today.lesson);
  let text = today.review
    ? `${greeting}It's a review day. Let's go over this one again: *${title}*`
    : `${greeting}Today's lesson is ready: *${title}*`;
  text += `\n\n${await appLink(env)}`;
  if (today.review) text += "\n\nYou've read every lesson. Ask Claude Code to write the next batch.";
  else if (today.left < LOW_STOCK) text += `\n\nOnly ${today.left} new lesson${today.left === 1 ? "" : "s"} left after today. Ask Claude Code for the next batch.`;
  return text;
}

// A button id holds the whole quiz so far: quiz:<lesson>:<question>:<earlier answers>:<this answer>:<run>
// <run> names one go at the quiz, so each question can be answered only once.
function question(lesson, n, q, answers, run, before = "") {
  const item = lesson.quiz[q];
  const body = `${before}*Question ${q + 1} of ${lesson.quiz.length}*\n${item.question}\n\n${item.options.map((o, i) => `*${"ABC"[i]}.* ${o}`).join("\n")}`;
  return [body, item.options.map((_, i) => [`quiz:${n}:${q}:${answers}:${i}:${run}`, "ABC"[i]])];
}

// The quiz you're in the middle of: "<lesson date>:<lesson>:<run>"
async function startQuiz(env, n, today, now, before) {
  const run = now.toString(36);
  const [body, buttons] = question(await getLesson(env, n), n, 0, "", run, before);
  await sendButtons(env, body, buttons, now);
  await env.STORE.put("active", `${today.date}:${n}:${run}`, { expirationTtl: 86400 });
}
async function activeQuiz(env, today) {
  const [date, n, run] = (await env.STORE.get("active") || "").split(":");
  return date === today.date ? { n: Number(n), run } : null;
}

async function answerQuiz(env, id, today, now) {
  const m = /^quiz:(\d+):(\d{1,2}):(\d*):([0-2]):([0-9a-z]{1,12})$/.exec(id);
  if (!m || m[3].length !== Number(m[2])) return; // also old buttons from before runs existed
  const n = Number(m[1]), q = Number(m[2]), answers = m[3] + m[4];
  // A quiz only works from its lesson's day on, even from an old button
  if (n < 1 || n > Math.min(today.day, today.count)) return sendText(env, "That quiz isn't open yet. It's still a surprise! 🎁", now);
  // A question you've already answered does nothing if tapped again
  const answered = `answered:${m[5]}:${q}`;
  if (await env.STORE.get(answered)) return;
  await env.STORE.put(answered, "1", { expirationTtl: 90 * 86400 });
  try {
    await sendFeedback(env, m, n, q, answers, today, now);
  } catch (e) {
    await env.STORE.delete(answered); // nothing reached you, so the same tap may be tried again
    throw e;
  }
}

async function sendFeedback(env, m, n, q, answers, today, now) {
  const lesson = await getLesson(env, n);
  const item = lesson.quiz[q];
  if (!item) return; // an old button from before the lesson was changed
  const feedback = `${Number(m[4]) === item.answer ? "✅ Correct!" : `❌ Not quite. The answer is ${"ABC"[item.answer]}.`} ${item.explanation}`;

  if (q + 1 < lesson.quiz.length) {
    const [body, buttons] = question(lesson, n, q + 1, answers, m[5], `${feedback}\n\n`);
    await sendButtons(env, body, buttons, now);
    return;
  }
  const of = lesson.quiz.length;
  const score = lesson.quiz.filter((x, i) => Number(answers[i]) === x.answer).length;
  await env.STORE.put(`result:${today.date}:${pad(n)}`, "1", { metadata: { score, of } });
  if (n === today.lesson) await env.STORE.put(`done:${today.date}`, "1", { expirationTtl: 3 * 86400 });
  const praise = score === of ? "Perfect score. Well done! 🌟" : score >= of * 0.6 ? "Nice one, well done! 👏" : "Good effort. Every try makes it stick. 💪";
  await sendText(env, `${feedback}\n\n*You scored ${score} out of ${of}.* ${praise}`, now);
  if ((await activeQuiz(env, today))?.run === m[5]) await env.STORE.delete("active");
}

// ---------- a few friendly lines ----------
const EARLY = [
  "Relax, it's still early 😴 I start chatting at 8 AM, and today's lesson news comes with me.",
  "Easy does it 🌅 I'll be right here at 8 AM with everything for today.",
  "Good things come to those who wait ⏳ See you at 8 AM!",
];
const EARLY_DONE = [
  "Love the energy! 💪 Your questions open at 8 AM. Send *Done* again then and they'll come right away.",
  "Hold on, champ 😄 Quiz time starts at 8 AM. Send *Done* then and your questions will be on their way.",
];
const EARLY_TAP = [
  "Hold that thought ⏳ Quizzes open at 8 AM. Tap your answer again then and we'll carry on.",
];
const IN_QUIZ = [
  "Your questions are already on their way 👆 Just answer the one waiting above.",
  "Relax, your quiz is right there above 👆 Pick A, B or C to keep going.",
  "You're mid-quiz! 🧠 Answer the question above. Send *Quiz* if you'd rather start over.",
];
const FINISHED = [
  "You're done for today! ✅ Enjoy the rest of your day. A new surprise lesson comes tomorrow.",
  "All done for today 🎉 Rest that brain. I'll have something new for you tomorrow morning.",
  "Today's lesson and quiz are finished ✅ Nothing more to do. See you tomorrow! 🌅",
];
const FINISHED_LESSON = "You're done for today ✅ Here's the app if you'd like to read it again:";

async function handleMessage(env, msg, now) {
  // Every message from you reopens the free 24-hour window
  const at = Math.min(Number(msg.timestamp) * 1000 || now, now);
  const last = Number(await env.STORE.get("lastMessage")) || 0;
  if (at > last) await env.STORE.put("lastMessage", String(at));

  // A message held up somewhere and delivered late (from before 8 AM, or another day) gets no answer now
  if (dateOf(at) !== dateOf(now) || (awake(now) && !awake(at))) return;
  if (msg.type === "reaction") return;

  const button = msg.interactive?.button_reply?.id;
  if (button === "keep") return sendText(env, "Got it! Your lessons will keep coming. 👍", now);
  const text = (msg.text?.body || "").trim().toLowerCase();
  const cmd = /^(done|quiz|lesson|help|hi|hello|start)\b[\s.!]*(\d+)?[\s.!]*$/.exec(text);
  const [, word, number] = cmd || [];

  // Before 8 AM: a short, friendly "it's early", and nothing about today's lesson
  if (!awake(now)) {
    if (word === "help") return sendText(env, HELP, now);
    if (button) return sendText(env, pick(EARLY_TAP, now), now);
    if (word !== "done" && word !== "quiz") return sendText(env, pick(EARLY, now), now);
    // At 8 a plain "Done" means the new day's lesson. Between midnight and 7:50 you still mean
    // yesterday's, so name its number (unless you already finished it).
    let n = number;
    if (!n && lessonDateOf(now) !== dateOf(now)) {
      const today = await getToday(env, now).catch(() => ({}));
      if (today.lesson && !(await env.STORE.get(`result:${today.date}:${pad(today.lesson)}`))) n = today.lesson;
    }
    return sendText(env, pick(EARLY_DONE, now).replace("*Done*", n ? `*Done ${Number(n)}*` : "*Done*"), now);
  }

  const today = await getToday(env, now);
  if (button) return answerQuiz(env, button, today, now);
  if (word === "help") return sendText(env, HELP, now);

  const active = await activeQuiz(env, today);
  const finished = today.lesson && !active && (await env.STORE.get(`result:${today.date}:${pad(today.lesson)}`));

  if (word === "done" || word === "quiz") {
    const n = number ? Number(number) : today.lesson;
    if (!n) return sendText(env, await lessonText(env, today, ""), now);
    const newest = Math.min(today.day, today.count);
    if (n < 1 || n > newest) return sendText(env, "That lesson is still a surprise! 🎁", now);
    if (word === "done") {
      // "Done" again doesn't restart anything. Only "Quiz" starts over on purpose.
      if (active?.n === n) return sendText(env, pick(IN_QUIZ, now), now);
      if (finished && n === today.lesson) return sendText(env, pick(FINISHED, now), now);
    }
    if (word === "done" && n === today.lesson) await env.STORE.put(`done:${today.date}`, "1", { expirationTtl: 3 * 86400 });
    return startQuiz(env, n, today, now, word === "done" ? "Well done for reading! Quick quiz time.\n\n" : "");
  }

  if (active) return sendText(env, pick(IN_QUIZ, now), now);
  if (finished) return sendText(env, word === "lesson" ? `${FINISHED_LESSON}\n\n${await appLink(env)}` : pick(FINISHED, now), now);
  if (!cmd) return sendText(env, `I didn't catch that.\n\n${HELP}`, now);
  await sendText(env, await lessonText(env, today, "Hello! "), now);
  // No need to announce the lesson again at 8 AM
  if (today.lesson) await env.STORE.put(`sent:${today.date}:morning`, "1", { expirationTtl: 3 * 86400 });
}

// ---------- timer ----------
// Meta only passes messages on once the WhatsApp account is subscribed to the app. Done once.
export async function ensureSubscribed(env) {
  if (!env.WABA_ID || !env.ACCESS_TOKEN || (await env.STORE.get(`subscribed:${env.WABA_ID}`))) return;
  const res = await fetch(`${env.GRAPH_URL}/${env.WABA_ID}/subscribed_apps`, {
    method: "POST",
    headers: { Authorization: `Bearer ${env.ACCESS_TOKEN}` },
  });
  const text = (await res.text()).slice(0, 300);
  if (!res.ok) throw new Error(`Could not subscribe to WhatsApp messages: ${res.status} ${text}`);
  await env.STORE.put(`subscribed:${env.WABA_ID}`, "1");
  console.log("Subscribed to WhatsApp messages", text);
}

export async function tick(env, now) {
  const last = Number(await env.STORE.get("lastMessage")) || 0;
  const age = now - last;
  if (age >= WINDOW) return; // outside the free window: stay quiet, never pay

  const date = dateOf(now), minute = minuteOf(now);
  const lessonDate = lessonDateOf(now); // the same as date from 7:50 on, so in every slot

  // The day before the first lesson, say so once (between 8 AM and 10 PM)
  if (minute >= 8 * 60 && minute < 22 * 60 && !(await env.STORE.get(`checked-start:${date}`))) {
    const today = await getToday(env, now);
    if (today.day === 0 && today.startDate) {
      await sendText(env, "🚀 Daily Smart is up and running!\n\nYour first lesson opens *tomorrow morning*, and I'll bring it to you right here in this chat at 8 AM. Read it in the app, tap *I'm done*, and your questions will come to you here.\n\nSee you in the morning! 🌅", now);
    }
    await env.STORE.put(`checked-start:${date}`, "1", { expirationTtl: 3 * 86400 });
  }

  const slot = SLOTS.find((s) => minute >= s.at && minute < s.at + s.late);
  if (slot) {
    const key = `sent:${lessonDate}:${slot.name}`;
    const [sent, done] = await Promise.all([env.STORE.get(key), env.STORE.get(`done:${lessonDate}`)]);
    if (!sent && !done) {
      const today = await getToday(env, now);
      if (today.lesson) {
        const text = slot.name === "morning" ? await lessonText(env, today, "Good morning! ")
          : slot.name === "noon" ? `Your lesson is waiting whenever you have a few minutes. 📖\n\n${await appLink(env)}`
          : `Still time for today's lesson. It only takes a few minutes. 🌙\n\n${await appLink(env)}`;
        await sendText(env, text, now);
        await env.STORE.put(key, "1", { expirationTtl: 3 * 86400 });
      }
    }
  }

  if (age >= KEEP_ALIVE_AFTER && !(await env.STORE.get(`keep:${last}`))) {
    await sendButtons(env, "Tap 👍 to keep your lessons coming.", [["keep", "👍 Keep coming"]], now);
    await env.STORE.put(`keep:${last}`, "1", { expirationTtl: 3 * 86400 });
  }
}

// ---------- security ----------
// A private key inside your WhatsApp link proves to the bot that the app is yours.
// It comes after the # in the link, which browsers never send to the website.
async function appKey(env) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.APP_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode("daily-smart-app-key")));
  return [...sig.slice(0, 16)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
const appLink = async (env) => `${env.SITE_URL}/app/#key=${await appKey(env)}`;

// Meta signs every message with your app secret, so nobody else can pretend to be WhatsApp
async function signedByMeta(env, request, body) {
  const hex = /^sha256=([0-9a-f]{64})$/.exec(request.headers.get("X-Hub-Signature-256") || "")?.[1];
  if (!hex || !env.APP_SECRET) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.APP_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
  return crypto.subtle.verify("HMAC", key, Uint8Array.from(hex.match(/../g), (b) => parseInt(b, 16)), body);
}

async function webhook(request, env) {
  const body = await request.arrayBuffer();
  if (!(await signedByMeta(env, request, body))) return new Response("Not allowed", { status: 401 });
  const data = JSON.parse(new TextDecoder().decode(body));
  for (const entry of data.entry || []) {
    for (const change of entry.changes || []) {
      const value = change.value || {};
      if (value.metadata?.phone_number_id !== env.PHONE_NUMBER_ID) continue;
      for (const msg of value.messages || []) {
        if (msg.from !== env.MY_NUMBER) { console.log("Ignored a message from another number"); continue; }
        // Each message is answered once, even if Meta delivers it again. It is marked before
        // answering, so a failed reply is not retried (you can simply send it again).
        if (await env.STORE.get(`seen:${msg.id}`)) continue;
        await env.STORE.put(`seen:${msg.id}`, "1", { expirationTtl: 3 * 86400 });
        try {
          await handleMessage(env, msg, Date.now());
        } catch (e) {
          console.error("Could not answer a message:", e.message);
        }
      }
    }
  }
  return new Response("ok");
}

// ---------- the app ----------
// You tapped "I'm done" in the app: send the quiz to WhatsApp
async function doneFromApp(request, env) {
  const now = Date.now();
  const { lesson: n } = await request.json().catch(() => ({}));
  const today = await getToday(env, now);
  if (!Number.isInteger(n) || n < 1 || !today.lesson || n > Math.min(today.day, today.count)) return Response.json({ status: "bad-lesson" }, { status: 400 });
  // The bot only chats from 8 AM, so the quiz can't be sent yet
  if (!awake(now)) return Response.json({ status: "too-early" }, { status: 425 });
  const last = Number(await env.STORE.get("lastMessage")) || 0;
  if (now - last >= WINDOW) return Response.json({ status: "window-closed" }, { status: 409 });
  // One quiz per lesson per day from the app; tapping again doesn't start it again
  const asked = `asked:${today.date}:${n}`;
  if ((await env.STORE.get(asked)) || (await activeQuiz(env, today))?.n === n) return Response.json({ status: "sent" });
  await env.STORE.put(asked, "1", { expirationTtl: 2 * 86400 });
  try {
    await startQuiz(env, n, today, now, "Well done for reading! Quick quiz time.\n\n");
  } catch (e) {
    await env.STORE.delete(asked);
    throw e;
  }
  if (n === today.lesson) await env.STORE.put(`done:${today.date}`, "1", { expirationTtl: 3 * 86400 });
  return Response.json({ status: "sent" });
}

// "I'm done" from a phone or computer that wasn't opened from your WhatsApp link (so it has no
// private key). It is kept very narrow, because anyone could find this address:
// - it only ever messages your own number (like everything the bot sends),
// - only for today's lesson, only from 8 AM, only inside WhatsApp's free 24-hour window,
// - and at most once a day: after the first quiz goes out, every other call changes nothing.
async function doneFromAnywhere(request, env) {
  const now = Date.now();
  const { lesson: n } = await request.json().catch(() => ({}));
  if (!Number.isInteger(n) || n < 1) return Response.json({ status: "bad-lesson" }, { status: 400 });
  if (!awake(now)) return Response.json({ status: "too-early" }, { status: 425 });
  // Checked first, so repeated calls cost only one quick read and never send anything
  const once = `public-done:${lessonDateOf(now)}`;
  if (await env.STORE.get(once)) return Response.json({ status: "sent" });
  const last = Number(await env.STORE.get("lastMessage")) || 0;
  if (now - last >= WINDOW) return Response.json({ status: "window-closed" }, { status: 409 });
  const today = await getToday(env, now);
  // Older lessons need the private link; locked ones are never allowed
  if (!today.lesson || n !== today.lesson) return Response.json({ status: "needs-link" }, { status: 403 });
  if (await env.STORE.get(`result:${today.date}:${pad(n)}`)) return Response.json({ status: "finished" });
  const asked = `asked:${today.date}:${n}`;
  if ((await env.STORE.get(asked)) || (await activeQuiz(env, today))?.n === n) return Response.json({ status: "sent" });
  await env.STORE.put(once, "1", { expirationTtl: 2 * 86400 });
  await env.STORE.put(asked, "1", { expirationTtl: 2 * 86400 });
  try {
    await startQuiz(env, n, today, now, "Well done for reading! Quick quiz time.\n\n");
  } catch (e) {
    await env.STORE.delete(once);
    await env.STORE.delete(asked);
    throw e;
  }
  await env.STORE.put(`done:${today.date}`, "1", { expirationTtl: 3 * 86400 });
  return Response.json({ status: "sent" });
}

async function fromApp(request, env, handler, open = null) {
  const headers = {
    "Access-Control-Allow-Origin": new URL(env.SITE_URL).origin,
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Allow-Methods": "GET, POST",
    "Cache-Control": "no-store",
  };
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  let res;
  // No key at all: only the narrow version of this request, if there is one
  if (open && !request.headers.get("Authorization")) handler = open;
  else if (!env.APP_SECRET || request.headers.get("Authorization") !== `Bearer ${await appKey(env)}`) {
    res = Response.json({ status: "not-allowed" }, { status: 401 });
  }
  if (!res) {
    try {
      res = await handler(request, env);
    } catch (e) {
      console.error("Could not answer the app:", e.message);
      res = Response.json({ status: "error" }, { status: 502 });
    }
  }
  return new Response(res.body, { status: res.status, headers: { ...headers, "Content-Type": "application/json" } });
}

// Your streak and scores
async function progress(request, env) {
  const today = await getToday(env, Date.now());
  const review = today.review ? { date: today.date, lesson: today.lesson } : null;
  return Response.json({ results: await listResults(env), review });
}

// ---------- bookmarks ----------
// Words you saved while reading, kept here so every phone or computer with your link sees them.
// All of them live in one "marks" entry: { "<lesson>": { title, items: [{ id, text, at }] } }
const MARK_LEN = 1201; // the app keeps 1,200 letters, plus "…" when it had to shorten
const MARKS_MAX = 2000;
const readMarks = async (env) => JSON.parse((await env.STORE.get("marks")) || "{}");
const badMark = () => Response.json({ status: "bad-bookmark" }, { status: 400 });

async function listMarks(request, env) {
  return Response.json({ marks: await readMarks(env) });
}

async function saveMark(request, env) {
  const b = await request.json().catch(() => ({}));
  const n = b.lesson, text = typeof b.text === "string" ? b.text.trim() : "";
  if (!Number.isInteger(n) || n < 1 || !/^[0-9a-z]{4,24}$/.test(b.id || "") || !text || text.length > MARK_LEN || Number.isNaN(Date.parse(b.at))) return badMark();
  // Only lessons that are already open
  const today = await getToday(env, Date.now());
  if (n > Math.min(today.day || 0, today.count || 0)) return badMark();
  const marks = await readMarks(env);
  const g = (marks[n] ??= { title: "", items: [] });
  if (typeof b.title === "string" && b.title) g.title = b.title.slice(0, 200);
  if (g.items.some((x) => x.id === b.id || x.text === text)) return Response.json({ status: "saved" }); // sent twice
  if (Object.values(marks).reduce((a, x) => a + x.items.length, 0) >= MARKS_MAX) return Response.json({ status: "full" }, { status: 413 });
  // pos: where in the lesson the words were highlighted, so the same spot lights up on every device
  const pos = Number.isInteger(b.pos) && b.pos >= 0 && b.pos < 1e6 ? { pos: b.pos } : {};
  g.items.push({ id: b.id, text, at: new Date(Date.parse(b.at)).toISOString(), ...pos });
  await env.STORE.put("marks", JSON.stringify(marks));
  return Response.json({ status: "saved" });
}

async function deleteMark(request, env) {
  const b = await request.json().catch(() => ({}));
  if (!Number.isInteger(b.lesson) || typeof b.id !== "string") return badMark();
  const marks = await readMarks(env), g = marks[b.lesson];
  if (g?.items.some((x) => x.id === b.id)) {
    g.items = g.items.filter((x) => x.id !== b.id);
    if (!g.items.length) delete marks[b.lesson];
    await env.STORE.put("marks", JSON.stringify(marks));
  }
  return Response.json({ status: "deleted" });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/webhook" && request.method === "GET") {
      const p = url.searchParams;
      const ok = p.get("hub.mode") === "subscribe" && env.VERIFY_TOKEN && p.get("hub.verify_token") === env.VERIFY_TOKEN;
      return ok ? new Response(p.get("hub.challenge")) : new Response("Not allowed", { status: 403 });
    }
    if (url.pathname === "/webhook" && request.method === "POST") return webhook(request, env);
    if (url.pathname === "/progress" && ["GET", "OPTIONS"].includes(request.method)) return fromApp(request, env, progress);
    if (url.pathname === "/done" && ["POST", "OPTIONS"].includes(request.method)) return fromApp(request, env, doneFromApp, doneFromAnywhere);
    if (url.pathname === "/marks" && ["GET", "OPTIONS"].includes(request.method)) return fromApp(request, env, listMarks);
    if (url.pathname === "/marks" && request.method === "POST") return fromApp(request, env, saveMark);
    if (url.pathname === "/marks/delete" && ["POST", "OPTIONS"].includes(request.method)) return fromApp(request, env, deleteMark);
    return new Response("Not found", { status: 404 });
  },
  async scheduled(event, env) {
    try {
      await ensureSubscribed(env);
    } catch (e) {
      console.error(e.message);
    }
    await tick(env, event.scheduledTime);
  },
};

import { test, beforeEach, mock } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import bot, { tick, ensureSubscribed } from "../src/index.js";

const ME = "2340000000000", SECRET = "test-secret", HOUR = 3600e3;
const at = (s) => Date.parse(`${s}:00+01:00`); // Lagos time
let env, sent, count, config, fail, ids = 0;

class FakeKV {
  m = new Map();
  async get(k) { return this.m.get(k)?.v ?? null; }
  async put(k, v, o = {}) { this.m.set(k, { v, metadata: o.metadata }); }
  async delete(k) { this.m.delete(k); }
  async list({ prefix }) {
    const keys = [...this.m].filter(([k]) => k.startsWith(prefix)).sort().map(([name, x]) => ({ name, metadata: x.metadata }));
    return { keys, list_complete: true };
  }
}
let questions;
const lesson = (n) => ({ title: `Lesson ${n}`, quiz: Array.from({ length: questions }, (_, i) => i % 3).map((i) => ({ question: `Q${i}`, options: ["a", "b", "c"], answer: i, explanation: "Because." })) });

beforeEach(() => {
  mock.timers.reset();
  mock.timers.enable({ apis: ["Date"], now: at("2026-12-21T09:00") });
  sent = []; count = 30; fail = false; questions = 3;
  config = { startDate: "2026-12-21" };
  env = { STORE: new FakeKV(), SITE_URL: "https://site.test/x", GRAPH_URL: "https://graph.test/v1", PHONE_NUMBER_ID: "111", MY_NUMBER: ME, APP_SECRET: SECRET, VERIFY_TOKEN: "vt", ACCESS_TOKEN: "t" };
  mock.method(globalThis, "fetch", async (url, o) => {
    if (url.startsWith("https://graph.test")) {
      if (fail) return new Response("no", { status: 400 });
      sent.push(JSON.parse(o.body)); return Response.json({});
    }
    if (url.endsWith("config.json")) return Response.json(config);
    if (url.endsWith("index.json")) return Response.json({ count });
    const n = Number(/(\d{4})\.json$/.exec(url)[1]);
    return n <= count ? Response.json(lesson(n)) : new Response("", { status: 404 });
  });
  mock.method(console, "log", () => {}); mock.method(console, "error", () => {});
});

const goTo = (s) => mock.timers.setTime(at(s));
const body = (m) => m.text?.body ?? m.interactive.body.text;
const post = (msg, { secret = SECRET, id } = {}) => {
  const raw = JSON.stringify({ entry: [{ changes: [{ value: { metadata: { phone_number_id: "111" }, messages: [{ from: ME, id: id ?? `m${++ids}`, timestamp: String(Date.now() / 1000), ...msg }] } }] }] });
  return bot.fetch(new Request("https://bot.test/webhook", { method: "POST", body: raw, headers: { "X-Hub-Signature-256": "sha256=" + createHmac("sha256", secret).update(raw).digest("hex") } }), env);
};
const say = (t, o) => post({ type: "text", text: { body: t } }, o);
const tap = (i) => post({ type: "interactive", interactive: { button_reply: { id: sent.at(-1).interactive.action.buttons[i].reply.id } } });
const keyIn = (text) => /#key=([0-9a-f]{32})/.exec(text)[1];
const fromApp = (path, key, data) => bot.fetch(new Request("https://bot.test" + path, { method: data ? "POST" : "GET", headers: { Authorization: "Bearer " + key }, body: data && JSON.stringify(data) }), env);
const tickAt = (s) => { goTo(s); return tick(env, at(s)); };

test("a full day: morning, reminders, Done, quiz, score", async () => {
  goTo("2026-12-20T20:00"); await say("hi"); sent = [];
  await tickAt("2026-12-21T07:45"); assert.equal(sent.length, 0);
  await tickAt("2026-12-21T08:00"); assert.match(body(sent[0]), /Good morning.*Lesson 1/);
  await tickAt("2026-12-21T08:15"); assert.equal(sent.length, 1, "morning sent once");
  await tickAt("2026-12-21T12:00"); assert.match(body(sent[1]), /waiting/);
  goTo("2026-12-21T13:00"); await say("Done");
  assert.match(body(sent[2]), /Question 1 of 3/);
  await tap(0); assert.match(body(sent[3]), /Correct[^]*Question 2/);
  await tap(0); assert.match(body(sent[4]), /Not quite. The answer is B[^]*Question 3/);
  await tap(2); assert.match(body(sent[5]), /2 out of 3/);
  await tickAt("2026-12-21T19:00"); assert.equal(sent.length, 6, "no evening reminder after Done");
  const p = await (await fromApp("/progress", keyIn(body(sent[0])))).json();
  assert.deepEqual(p.results, [{ date: "2026-12-21", lesson: 1, score: 2, of: 3 }]);
});

test("tapping I'm done in the app sends the quiz, with no WhatsApp message from me", async () => {
  await say("hi"); const key = keyIn(body(sent[0])); sent = [];
  goTo("2026-12-21T10:00");
  const r = await fromApp("/done", key, { lesson: 1 });
  assert.equal(r.status, 200); assert.equal(r.headers.get("Access-Control-Allow-Origin"), "https://site.test");
  assert.match(body(sent[0]), /Question 1/);
  await fromApp("/done", key, { lesson: 1 }); assert.equal(sent.length, 1, "a double tap sends one quiz");
  await tickAt("2026-12-21T12:00"); await tickAt("2026-12-21T19:00"); assert.equal(sent.length, 1, "no reminders after done");
});

test("the app's done is refused for strangers, future lessons and a closed window", async () => {
  await say("hi"); const key = keyIn(body(sent[0])); sent = [];
  assert.equal((await fromApp("/done", "wrong", { lesson: 1 })).status, 401);
  assert.equal((await fromApp("/progress", "wrong")).status, 401);
  assert.equal((await fromApp("/done", key, { lesson: 5 })).status, 400);
  fail = true; assert.equal((await fromApp("/done", key, { lesson: 1 })).status, 502);
  fail = false; assert.equal((await fromApp("/done", key, { lesson: 1 })).status, 200, "can try again after a failure");
  goTo("2026-12-22T10:00"); assert.equal((await fromApp("/done", key, { lesson: 2 })).status, 409);
  assert.equal(sent.length, 1);
});

const doneNoKey = (lesson) => bot.fetch(new Request("https://bot.test/done", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lesson }) }), env);

test("I'm done works from a device without the private link, for today's lesson, once a day", async () => {
  await say("hi"); sent = [];
  goTo("2026-12-21T10:00");
  const r = await doneNoKey(1);
  assert.equal(r.status, 200); assert.equal(r.headers.get("Access-Control-Allow-Origin"), "https://site.test");
  assert.equal(sent.length, 1); assert.match(body(sent[0]), /Question 1/);
  assert.ok(sent.every((m) => m.to === ME), "only ever the owner's number");
  for (let i = 0; i < 20; i++) assert.equal((await doneNoKey(1)).status, 200);
  assert.equal(sent.length, 1, "a stranger hammering the address sends nothing more");
  await tickAt("2026-12-21T12:00"); assert.equal(sent.length, 1, "no reminders after done");
});

test("I'm done without the link: locked, older, early, closed-window and finished days send nothing", async () => {
  await say("hi"); sent = [];
  assert.equal((await doneNoKey(2)).status, 403, "tomorrow's lesson is locked");
  assert.equal((await doneNoKey("1")).status, 400);
  goTo("2026-12-22T07:55"); assert.equal((await doneNoKey(2)).status, 425, "before 8 AM");
  goTo("2026-12-22T08:30"); await say("help"); sent = [];
  goTo("2026-12-22T09:00"); assert.equal((await doneNoKey(1)).status, 403, "an older lesson needs the link");
  assert.equal(sent.length, 0);
  goTo("2026-12-23T10:00"); assert.equal((await doneNoKey(3)).status, 409, "outside WhatsApp's free window");
  assert.equal(sent.length, 0);
  // finished in WhatsApp already: nothing is sent again
  await say("done"); await tap(0); await tap(1); await tap(2); const n = sent.length;
  const r = await doneNoKey(3); assert.equal((await r.json()).status, "finished"); assert.equal(sent.length, n);
});

test("I'm done without the link can be tried again after a failure", async () => {
  await say("hi"); sent = []; fail = true;
  assert.equal((await doneNoKey(1)).status, 502); assert.equal(sent.length, 0);
  fail = false; assert.equal((await doneNoKey(1)).status, 200); assert.equal(sent.length, 1);
});

test("never sends outside the 24-hour window", async () => {
  await tickAt("2026-12-21T08:00"); assert.equal(sent.length, 0, "never messaged");
  goTo("2026-12-21T09:00"); await say("help"); sent = [];
  await tickAt("2026-12-22T09:00"); assert.equal(sent.length, 0);
  await tickAt("2026-12-22T12:00"); assert.equal(sent.length, 0);
});

test("keep-alive goes out once, about an hour before closing, and reopens the window", async () => {
  goTo("2026-12-21T17:00"); await say("done"); sent = [];
  await tickAt("2026-12-22T15:45"); assert.equal(sent.length, 0);
  await tickAt("2026-12-22T16:00"); assert.match(body(sent[0]), /Tap 👍/);
  await tickAt("2026-12-22T16:15"); assert.equal(sent.length, 1);
  await tap(0); assert.match(body(sent[1]), /Got it/);
  await tickAt("2026-12-23T08:00"); assert.match(body(sent[2]), /Lesson 3/);
});

test("rejects fake senders, other numbers and duplicates", async () => {
  assert.equal((await say("hi", { secret: "wrong" })).status, 401);
  await post({ from: "999", type: "text", text: { body: "hi" } });
  assert.equal(sent.length, 0);
  await say("help", { id: "same" }); await say("help", { id: "same" });
  assert.equal(sent.length, 1);
});

test("subscribes to WhatsApp messages once, and retries after a failure", async () => {
  env.WABA_ID = "222";
  const calls = () => fetch.mock.calls.filter((c) => c.arguments[0].endsWith("/222/subscribed_apps")).length;
  mock.method(globalThis, "fetch", async () => (fail ? new Response("no", { status: 400 }) : Response.json({ success: true })));
  fail = true; await assert.rejects(ensureSubscribed(env));
  fail = false; await ensureSubscribed(env); await ensureSubscribed(env);
  assert.equal(calls(), 2);
});

test("webhook check from Meta", async () => {
  const get = (t) => bot.fetch(new Request(`https://bot.test/webhook?hub.mode=subscribe&hub.verify_token=${t}&hub.challenge=42`), env);
  assert.equal(await (await get("vt")).text(), "42");
  assert.equal((await get("nope")).status, 403);
});

test("future lessons stay secret, old ones can be quizzed", async () => {
  goTo("2026-12-23T10:00");
  await say("done 9"); assert.match(body(sent[0]), /surprise/);
  await say("done 1"); assert.match(body(sent[1]), /Question 1/);
  assert.equal(await env.STORE.get("done:2026-12-23"), null, "an old lesson doesn't finish today");
});

test("review day brings back the lowest score, and stays the same all day", async () => {
  count = 3; goTo("2026-12-25T09:00");
  for (const [d, n, score] of [["21", 1, 3], ["22", 2, 1], ["23", 3, 2]]) await env.STORE.put(`result:2026-12-${d}:000${n}`, "1", { metadata: { score, of: 3 } });
  await say("lesson"); assert.match(body(sent[0]), /review day[^]*Lesson 2/);
  await say("done"); await tap(0); await tap(1); await tap(2);
  await say("lesson"); assert.match(body(sent.at(-1)), /done for today/);
  assert.equal(await env.STORE.get("review:2026-12-25"), "2");
});

test("a 12-question quiz keeps count from start to finish", async () => {
  questions = 12; await say("done");
  for (let i = 0; i < 12; i++) { assert.match(body(sent.at(-1)), new RegExp(`Question ${i + 1} of 12`)); await tap(i === 11 ? 0 : i % 3); }
  assert.match(body(sent.at(-1)), /11 out of 12/);
  assert.ok(sent.every((m) => !m.interactive || m.interactive.action.buttons.every((b) => b.reply.id.length <= 256)));
});

test("low stock warning", async () => {
  count = 10; await say("lesson"); assert.match(body(sent[0]), /Only 9 new lessons left/);
  count = 15; await say("lesson"); assert.doesNotMatch(body(sent[1]), /left/);
});

test("stops at the monthly safety limit", async () => {
  await env.STORE.put("count:2026-12", "900"); await say("hi"); assert.equal(sent.length, 0);
});

test("a failed morning message is tried again", async () => {
  await say("help"); sent = []; fail = true;
  await assert.rejects(tickAt("2026-12-21T08:00"));
  fail = false; await tickAt("2026-12-21T08:15"); assert.match(body(sent[0]), /Good morning/);
});

test("an old quiz button can't open a lesson before its day", async () => {
  goTo("2026-12-20T18:40"); sent = [];
  await post({ type: "interactive", interactive: { button_reply: { id: "quiz:1:2:01:1:abc" } } });
  assert.equal(sent.length, 1); assert.match(body(sent[0]), /isn't open yet/);
  goTo("2026-12-21T09:00"); sent = [];
  await post({ type: "interactive", interactive: { button_reply: { id: "quiz:2:0::1:abc" } } });
  assert.match(body(sent[0]), /isn't open yet/);
  await post({ type: "interactive", interactive: { button_reply: { id: "quiz:1:0::1:abd" } } });
  assert.match(body(sent[1]), /Question 2/);
  await post({ type: "interactive", interactive: { button_reply: { id: "quiz:1:0::2:abd" } } });
  assert.equal(sent.length, 2, "an answered question does nothing when tapped again");
});

test("the day before the start, it announces itself once and sends nothing else", async () => {
  goTo("2026-12-20T18:40"); await say("help"); sent = [];
  await tickAt("2026-12-20T18:45"); assert.equal(sent.length, 1); assert.match(body(sent[0]), /tomorrow morning[^]*8 AM/);
  await tickAt("2026-12-20T19:00"); assert.equal(sent.length, 1, "no reminder before the first lesson");
  await say("done"); assert.match(body(sent[1]), /first lesson is tomorrow[^]*8 AM/);
  await tickAt("2026-12-21T08:00"); assert.match(body(sent[2]), /Good morning.*Lesson 1/);
});

test("before a start date is set", async () => {
  config = { startDate: "" }; await say("hi"); assert.match(body(sent[0]), /start date isn't set/);
  await say("done"); assert.equal(sent.length, 2);
});

test("messages fit WhatsApp's limits with the real lessons", async () => {
  const { readdir, readFile } = await import("node:fs/promises");
  const dir = new URL("../../lessons/", import.meta.url);
  for (const f of (await readdir(dir)).filter((f) => /^\d{4}\.json$/.test(f))) {
    const { quiz } = JSON.parse(await readFile(new URL(f, dir), "utf8"));
    assert.ok(quiz.length === 3 || (quiz.length >= 10 && quiz.length <= 12), f);
    const long = Math.max(...quiz.map((q) => q.explanation.length)) + Math.max(...quiz.map((q) => q.question.length + q.options.join("").length)) + 150;
    assert.ok(long <= 1024, `${f} quiz text is too long for WhatsApp`);
    for (const q of quiz) assert.ok(q.options.length === 3 && q.answer >= 0 && q.answer <= 2, f);
  }
});

const EARLY = /early|8 AM/;
const noSpoiler = (m) => assert.doesNotMatch(body(m), /Lesson \d|#key=|Question/);

test("before 8 AM it answers every message with a friendly 'it's early', and reveals nothing", async () => {
  goTo("2026-12-20T20:00"); await say("help"); sent = [];
  for (const t of ["00:10", "06:00", "07:55"]) {
    goTo(`2026-12-21T${t}`);
    await say("hi"); await say("done"); await say("quiz 1"); await say("lesson"); await say("what's up");
    await post({ type: "interactive", interactive: { button_reply: { id: "quiz:1:0::1:abc" } } });
    await post({ type: "reaction", reaction: { emoji: "👍" } });
  }
  assert.equal(sent.length, 18, "one reply per message, none for reactions");
  for (const m of sent) { assert.match(body(m), EARLY); noSpoiler(m); }
  assert.match(body(sent[1]), /Send \*Done\* again/);
  assert.match(body(sent[5]), /Quizzes open at 8 AM/);
  assert.equal(await env.STORE.get("answered:abc:0"), null, "an early tap answers nothing");
  assert.equal(await env.STORE.get("sent:2026-12-21:morning"), null, "an early hi doesn't stop the 8 AM message");
  assert.equal(await env.STORE.get("done:2026-12-21"), null, "an early done doesn't stop the reminders");
  assert.equal(Number(await env.STORE.get("lastMessage")), at("2026-12-21T07:55"), "the free window still moves");
  // the 8 AM message goes out as usual, and from then on it chats
  await tickAt("2026-12-21T08:00"); assert.match(body(sent[18]), /Good morning.*Lesson 1/);
  goTo("2026-12-21T08:01"); await say("done"); assert.match(body(sent[19]), /Question 1/);
});

test("help still works before 8 AM", async () => {
  goTo("2026-12-21T06:00"); await say("help"); assert.match(body(sent[0]), /Here's what I understand/);
});

test("a message sent before 8 but delivered after 8 is not answered later", async () => {
  goTo("2026-12-21T08:02");
  await post({ type: "text", text: { body: "done" }, timestamp: String(at("2026-12-21T07:58") / 1000) });
  await post({ type: "text", text: { body: "hi" }, timestamp: String(at("2026-12-20T21:00") / 1000) });
  assert.equal(sent.length, 0);
  assert.equal(Number(await env.STORE.get("lastMessage")), at("2026-12-21T07:58"));
  await tickAt("2026-12-21T08:15"); assert.match(body(sent[0]), /Good morning/);
});

test("the app's I'm done before 8 AM sends nothing", async () => {
  await say("lesson"); const key = keyIn(body(sent[0])); sent = [];
  goTo("2026-12-22T07:52");
  const r = await fromApp("/done", key, { lesson: 2 });
  assert.equal(r.status, 425); assert.equal((await r.json()).status, "too-early");
  assert.equal((await fromApp("/done", key, { lesson: 1 })).status, 425);
  assert.equal(sent.length, 0);
  goTo("2026-12-22T08:00"); assert.equal((await fromApp("/done", key, { lesson: 2 })).status, 200);
  assert.match(body(sent[0]), /Question 1/);
});

test("the app's progress still treats 00:00 to 7:50 as yesterday's lesson day", async () => {
  count = 3; goTo("2026-12-25T09:00");
  for (const [d, n, score] of [["21", 1, 3], ["22", 2, 1], ["23", 3, 2]]) await env.STORE.put(`result:2026-12-${d}:000${n}`, "1", { metadata: { score, of: 3 } });
  await say("lesson"); const key = keyIn(body(sent[0]));
  await env.STORE.put("result:2026-12-25:0002", "1", { metadata: { score: 3, of: 3 } });
  goTo("2026-12-26T06:00");
  assert.deepEqual((await (await fromApp("/progress", key)).json()).review, { date: "2026-12-25", lesson: 2 });
  goTo("2026-12-26T08:00"); await say("lesson"); assert.match(body(sent.at(-1)), /review day[^]*Lesson 3/);
});

test("mid-quiz, done and chat don't restart it; quiz does on purpose", async () => {
  await say("done"); assert.match(body(sent[0]), /Question 1/);
  await say("done"); assert.match(body(sent[1]), /answer|above/i);
  await say("hi"); assert.match(body(sent[2]), /answer|above/i);
  assert.equal(sent.length, 3);
  sent.pop(); sent.pop(); // the old buttons above still work
  await tap(0); assert.match(body(sent.at(-1)), /Question 2/);
  await say("quiz"); assert.match(body(sent.at(-1)), /^\*Question 1 of 3/, "Quiz starts over");
});

test("after finishing, done and chat get a 'done for today' reply", async () => {
  await say("done"); await tap(0); await tap(1); await tap(2);
  assert.match(body(sent.at(-1)), /3 out of 3/); const n = sent.length;
  await say("done"); assert.match(body(sent[n]), /done for today|finished|All done/i);
  await say("hello there"); assert.match(body(sent[n + 1]), /done for today|finished|All done/i);
  await say("Done 1"); assert.match(body(sent[n + 2]), /done for today|finished|All done/i);
  for (const m of sent.slice(n)) noSpoiler(m);
  await say("quiz"); assert.match(body(sent.at(-1)), /Question 1/, "a deliberate retake still works");
  await say("help"); assert.match(body(sent.at(-1)), /Here's what I understand/);
});

test("the app's I'm done never starts the quiz twice, even after a WhatsApp done", async () => {
  await say("lesson"); const key = keyIn(body(sent[0])); sent = [];
  await say("done"); assert.equal(sent.length, 1);
  assert.equal((await fromApp("/done", key, { lesson: 1 })).status, 200);
  assert.equal(sent.length, 1, "quiz already running");
  goTo("2026-12-21T15:00");
  await fromApp("/done", key, { lesson: 1 }); await fromApp("/done", key, { lesson: 1 });
  assert.equal(sent.length, 1);
});

test("a repeated delivery is answered once, even hours later", async () => {
  await say("hi", { id: "wamid.1" }); goTo("2026-12-21T20:00"); await say("hi", { id: "wamid.1" });
  assert.equal(sent.length, 1);
});

test("if a quiz answer can't be sent, the same tap works again", async () => {
  await say("done"); fail = true; await tap(0); assert.equal(sent.length, 1);
  fail = false; await tap(0); assert.match(body(sent[1]), /Correct[^]*Question 2/);
  await tap(0); assert.equal(sent.length, 3, "now it counts");
});

test("the day before the start, saying hi after midnight on day 1 is friendly", async () => {
  goTo("2026-12-20T10:00"); await say("hi"); assert.match(body(sent[0]), /first lesson is tomorrow[^]*8 AM/);
});

test("reading late: after midnight the bot names yesterday's lesson, and it still works after 8", async () => {
  goTo("2026-12-21T22:00"); await say("hi"); sent = [];
  goTo("2026-12-22T06:00"); await say("done");
  assert.match(body(sent[0]), /\*Done 1\*/, "a plain Done at 8 would mean lesson 2"); noSpoiler(sent[0]);
  goTo("2026-12-22T07:55"); await say("done"); assert.match(body(sent[1]), /\*Done\* /, "from 7:50 Done means the new lesson");
  goTo("2026-12-22T08:05"); await say("Done 1"); assert.match(body(sent[2]), /Question 1/);
  await tap(0); await tap(1); await tap(2); assert.match(body(sent.at(-1)), /3 out of 3/);
  assert.equal(await env.STORE.get("done:2026-12-22"), null, "lesson 2's reminders still come");
});

test("a quiz started before midnight carries on after 8 with the same buttons", async () => {
  goTo("2026-12-21T23:50"); await say("done"); await tap(0);
  const question2 = sent.at(-1);
  goTo("2026-12-22T00:10"); sent.push(question2); await tap(1);
  assert.match(body(sent.at(-1)), /Tap your answer again/); noSpoiler(sent.at(-1));
  goTo("2026-12-22T08:10"); sent.push(question2); await tap(1);
  assert.match(body(sent.at(-1)), /Correct[^]*Question 3/);
  await tap(2); assert.match(body(sent.at(-1)), /3 out of 3/);
  assert.ok(await env.STORE.get("result:2026-12-22:0001"));
  goTo("2026-12-22T09:00"); await say("done"); assert.match(body(sent.at(-1)), /Question 1/, "Done now means lesson 2");
});

test("after midnight, a lesson already finished isn't named again", async () => {
  goTo("2026-12-21T21:00"); await say("done"); await tap(0); await tap(1); await tap(2);
  goTo("2026-12-22T06:00"); await say("done"); assert.doesNotMatch(body(sent.at(-1)), /Done \d/);
});

test("today's real timeline: last message 23:18 the night before", async () => {
  goTo("2026-12-20T23:18"); await say("hi"); sent = [];
  await tickAt("2026-12-21T08:00"); await tickAt("2026-12-21T12:00"); await tickAt("2026-12-21T19:00");
  assert.equal(sent.length, 3, "morning, noon and 7 PM all go out");
  await tickAt("2026-12-21T22:15"); assert.equal(sent.length, 3);
  await tickAt("2026-12-21T22:30"); assert.match(body(sent[3]), /Tap 👍/);
  await tickAt("2026-12-22T08:00"); assert.equal(sent.length, 4, "no tap: tomorrow's 8 AM message can't be sent free");
  goTo("2026-12-22T09:30"); await tap(0); assert.match(body(sent[4]), /Got it/);
  await tickAt("2026-12-22T09:45"); assert.match(body(sent[5]), /Good morning.*Lesson 2/, "a late tap still brings the morning message before 11");
});

test("bookmarks: save, list on another device, delete, and strangers are refused", async () => {
  await say("hi"); const key = keyIn(body(sent[0]));
  const mark = { lesson: 1, title: "Lesson 1", id: "abc123", text: "A line worth keeping", at: "2026-12-21T08:30:00.000Z" };
  assert.equal((await fromApp("/marks", key, mark)).status, 200);
  assert.equal((await fromApp("/marks", key, mark)).status, 200, "sending the same bookmark twice is fine");
  assert.equal((await fromApp("/marks", key, { ...mark, id: "def456", text: "Another line" })).status, 200);
  const list = await (await fromApp("/marks", key)).json();
  assert.deepEqual(list.marks["1"].items.map((x) => x.text), ["A line worth keeping", "Another line"], "no duplicate");
  assert.equal(list.marks["1"].title, "Lesson 1");
  assert.equal((await fromApp("/marks/delete", key, { lesson: 1, id: "abc123" })).status, 200);
  const after = await (await fromApp("/marks", key)).json();
  assert.deepEqual(after.marks["1"].items.map((x) => x.id), ["def456"]);
  await fromApp("/marks/delete", key, { lesson: 1, id: "def456" });
  assert.deepEqual((await (await fromApp("/marks", key)).json()).marks, {}, "an empty lesson disappears");
  // a wrong key can't read, save or delete
  await fromApp("/marks", key, mark);
  for (const r of [await fromApp("/marks", "wrong"), await fromApp("/marks", "wrong", mark), await fromApp("/marks/delete", "wrong", { lesson: 1, id: "abc123" })]) {
    assert.equal(r.status, 401); assert.equal((await r.json()).marks, undefined);
  }
  assert.equal((await (await fromApp("/marks", key)).json()).marks["1"].items.length, 1, "the stranger deleted nothing");
  // no key at all is refused too: the open door is only for I'm done
  const bare = await bot.fetch(new Request("https://bot.test/marks"), env);
  assert.equal(bare.status, 401);
});

test("highlights keep their place in the lesson; a bad place is simply dropped", async () => {
  await say("hi"); const key = keyIn(body(sent[0]));
  await fromApp("/marks", key, { lesson: 1, id: "hl0001", text: "Some words", at: "2026-12-21T08:30:00.000Z", pos: 120 });
  await fromApp("/marks", key, { lesson: 1, id: "hl0002", text: "Other words", at: "2026-12-21T08:31:00.000Z", pos: -4 });
  const items = (await (await fromApp("/marks", key)).json()).marks["1"].items;
  assert.equal(items[0].pos, 120); assert.equal("pos" in items[1], false);
});

test("bookmarks: locked lessons, very long text and bad data are refused", async () => {
  await say("hi"); const key = keyIn(body(sent[0]));
  const mark = { lesson: 1, id: "abc123", text: "Fine", at: "2026-12-21T08:30:00.000Z" };
  assert.equal((await fromApp("/marks", key, { ...mark, lesson: 2 })).status, 400, "lesson 2 isn't open yet");
  assert.equal((await fromApp("/marks", key, { ...mark, text: "x".repeat(1202) })).status, 400);
  assert.equal((await fromApp("/marks", key, { ...mark, text: "x".repeat(1201) })).status, 200);
  assert.equal((await fromApp("/marks", key, { ...mark, id: "bad id!" })).status, 400);
  assert.equal((await fromApp("/marks", key, { ...mark, text: "  " })).status, 400);
  assert.equal((await fromApp("/marks", key, { ...mark, at: "never" })).status, 400);
  const r = await bot.fetch(new Request("https://bot.test/marks", { method: "OPTIONS" }), env);
  assert.equal(r.status, 204);
});

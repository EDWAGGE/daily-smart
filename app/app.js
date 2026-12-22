// Pictures, one per lesson
const ART={
cholera:`<svg viewBox="0 0 300 180"><path d="M150 14C112 64 86 96 86 124a64 52 0 0 0 128 0c0-28-26-60-64-110z" fill="#bde9f5"/><path d="M150 30c-30 40-50 68-50 92a50 40 0 0 0 100 0c0-24-20-52-50-92z" fill="#8fd6ea"/><g fill="none" stroke="#c2410c" stroke-width="7" stroke-linecap="round"><path d="M122 110q12-14 26-4"/><path d="M160 134q14-12 26 0"/><path d="M134 146q10-12 22-6"/><path d="M168 98q10-12 22-4"/></g><g stroke="#c2410c" stroke-width="2.5" fill="none"><path d="M148 106q8 6 6 16"/><path d="M186 134q6 8 2 16"/><path d="M156 140q6 6 4 14"/><path d="M190 94q6 6 4 14"/></g><text x="150" y="176" text-anchor="middle" font-size="12" fill="#fff" font-family="Nunito" font-weight="800">comma-shaped Vibrio cholerae in water</text></svg>`,
saturn:`<svg viewBox="0 0 300 180"><circle cx="40" cy="30" r="2" fill="#fff"/><circle cx="260" cy="40" r="2.5" fill="#fff"/><circle cx="230" cy="150" r="2" fill="#fff"/><circle cx="60" cy="140" r="1.5" fill="#fff"/><ellipse cx="150" cy="92" rx="132" ry="30" fill="none" stroke="#f5d48a" stroke-width="10" transform="rotate(-12 150 92)"/><circle cx="150" cy="90" r="52" fill="#e9b864"/><path d="M100 76q50 10 100 0M98 96q52 10 104 0M104 114q46 8 92 0" stroke="#c98d3f" stroke-width="6" fill="none"/><path d="M24 116a132 30 -12 0 0 252 -54" fill="none" stroke="#f5d48a" stroke-width="10" transform="rotate(0)"/><circle cx="262" cy="128" r="9" fill="#f4a259"/><text x="262" y="152" text-anchor="middle" font-size="12" fill="#fff" font-family="Nunito" font-weight="800">Titan</text></svg>`,
gravity:`<svg viewBox="0 0 300 180"><circle cx="110" cy="96" r="50" fill="#3b82f6"/><path d="M84 76q14-10 28 0t20 18q-8 14-26 8t-22-26zM118 118q18-4 26 8-10 10-24 4z" fill="#22c55e"/><ellipse cx="110" cy="96" rx="140" ry="62" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 7"/><circle cx="246" cy="74" r="16" fill="#e5e7eb"/><circle cx="240" cy="70" r="3" fill="#cbd5e1"/><circle cx="251" cy="80" r="4" fill="#cbd5e1"/><path d="M246 50l-26-14" stroke="#ffb703" stroke-width="5" marker-end="url(#a)"/><path d="M232 80l-40 8" stroke="#fb7185" stroke-width="5" marker-end="url(#b)"/><defs><marker id="a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5 0 10z" fill="#ffb703"/></marker><marker id="b" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5 0 10z" fill="#fb7185"/></marker></defs><text x="200" y="28" font-size="12" fill="#fff" font-family="Nunito" font-weight="800">moving sideways</text><text x="168" y="112" font-size="12" fill="#fff" font-family="Nunito" font-weight="800">falling in</text></svg>`,
typhoid:`<svg viewBox="0 0 300 180"><ellipse cx="120" cy="128" rx="90" ry="22" fill="#fde68a"/><ellipse cx="120" cy="122" rx="70" ry="14" fill="#fff7d6"/><path d="M90 116q30-26 60 0" fill="#f97316"/><path d="M108 114q14-10 26 0" fill="#fb923c"/><rect x="222" y="30" width="22" height="104" rx="11" fill="#fff"/><circle cx="233" cy="140" r="20" fill="#fff"/><rect x="228" y="60" width="10" height="76" rx="5" fill="#ef4444"/><circle cx="233" cy="140" r="14" fill="#ef4444"/><g fill="#fde047" stroke="#a16207" stroke-width="2"><rect x="60" y="40" width="44" height="18" rx="9"/><rect x="126" y="56" width="40" height="16" rx="8" transform="rotate(20 146 64)"/></g><g stroke="#a16207" stroke-width="2"><path d="M60 46l-10-6M60 52l-12 2M104 46l10-6M104 52l12 4M82 40l-2-10M84 58l2 10"/></g></svg>`,
inflation:`<svg viewBox="0 0 300 180"><g fill="#fde68a" stroke="#b45309" stroke-width="3"><ellipse cx="70" cy="150" rx="30" ry="9"/><ellipse cx="70" cy="140" rx="30" ry="9"/><ellipse cx="130" cy="150" rx="30" ry="9"/><ellipse cx="130" cy="140" rx="30" ry="9"/><ellipse cx="130" cy="130" rx="30" ry="9"/><ellipse cx="130" cy="120" rx="30" ry="9"/><ellipse cx="190" cy="150" rx="30" ry="9"/><ellipse cx="190" cy="140" rx="30" ry="9"/><ellipse cx="190" cy="130" rx="30" ry="9"/><ellipse cx="190" cy="120" rx="30" ry="9"/><ellipse cx="190" cy="110" rx="30" ry="9"/><ellipse cx="190" cy="100" rx="30" ry="9"/></g><path d="M40 100L110 80 160 60 250 22" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M232 18l24 2-8 22" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="228" y="96" width="56" height="44" rx="8" fill="#fff"/><text x="256" y="116" text-anchor="middle" font-size="13" fill="#b45309" font-family="Nunito" font-weight="900">BREAD</text><text x="256" y="132" text-anchor="middle" font-size="13" fill="#b45309" font-family="Nunito" font-weight="900">price ↑</text></svg>`,
immune:`<svg viewBox="0 0 300 180"><path d="M150 14l70 26v46c0 44-30 70-70 84-40-14-70-40-70-84V40z" fill="#fecdd3"/><path d="M150 30l54 20v36c0 34-22 54-54 66-32-12-54-32-54-66V50z" fill="#fff"/><g stroke="#be123c" stroke-width="7" stroke-linecap="round" fill="none"><path d="M150 120V92M150 92l-16-20M150 92l16-20"/><path d="M118 92V72M118 72l-10-12M118 72l10-12"/><path d="M182 92V72M182 72l-10-12M182 72l10-12"/></g><circle cx="40" cy="60" r="16" fill="#86efac"/><g stroke="#16a34a" stroke-width="3"><path d="M40 40v-8M40 80v8M20 60h-8M60 60h8M26 46l-6-6M54 74l6 6M54 46l6-6M26 74l-6 6"/></g><circle cx="258" cy="130" r="13" fill="#86efac"/><g stroke="#16a34a" stroke-width="3"><path d="M258 113v-6M258 147v6M241 130h-6M275 130h6"/></g></svg>`,
water:`<svg viewBox="0 0 300 180"><circle cx="50" cy="38" r="22" fill="#ffd166"/><path d="M180 40a22 22 0 0 1 40-8 18 18 0 0 1 30 14 16 16 0 0 1-6 30h-70a18 18 0 0 1 6-36z" fill="#fff"/><g stroke="#bae6fd" stroke-width="4" stroke-linecap="round"><path d="M196 86l-6 14M214 86l-6 14M232 86l-6 14"/></g><path d="M0 150q40-14 80 0t80 0 80 0 60 0v30H0z" fill="#0ea5e9"/><path d="M180 150l30-44 26 30 18-16 46 30z" fill="#4ade80"/><g fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="5 6"><path d="M70 138q-10-50 40-70"/></g><path d="M104 64l10 4-6 9" fill="none" stroke="#fff" stroke-width="3"/><text x="40" y="118" font-size="12" fill="#fff" font-family="Nunito" font-weight="800">evaporation</text><text x="196" y="122" font-size="12" fill="#fff" font-family="Nunito" font-weight="800">rain</text></svg>`
};

// ---------- phones showing the "desktop site" ----------
// Some phone browsers (and some in-app browsers) lay the page out about 980px wide and
// shrink it to fit, so the words look tiny and the tabs sit at the top. Spot that and
// scale the page back up to the phone's real width. --vw/--vh stand in for vw/vh units,
// which would otherwise be scaled up too.
function fitPhone(){
  const html=document.documentElement,touch=matchMedia("(hover:none) and (pointer:coarse)").matches;
  const land=matchMedia("(orientation:landscape)").matches;
  const real=land?Math.max(screen.width,screen.height):Math.min(screen.width,screen.height);
  const z=touch&&real>0?html.clientWidth/real:1;
  if(z>1.25){
    html.style.zoom=z;html.classList.add("fit");
    html.style.setProperty("--vw",html.clientWidth/z/100+"px");
    html.style.setProperty("--vh",innerHeight/z/100+"px");html.style.setProperty("--svh",innerHeight/z/100+"px");
  }else if(html.classList.contains("fit")){
    html.style.zoom="";html.classList.remove("fit");
    for(const p of ["--vw","--vh","--svh"])html.style.removeProperty(p);
  }
}
fitPhone();addEventListener("resize",fitPhone);

// ---------- saved progress ----------
const K="dailysmart.v2";
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ymd=d=>d.toLocaleDateString("en-CA",{timeZone:"Africa/Lagos"}); // 2026-12-20
const addDays=(s,n)=>new Date(Date.parse(s)+n*864e5).toISOString().slice(0,10);
const today=ymd(new Date());
// A new lesson opens at 7:50 AM Lagos time. Until then, we are still on yesterday's lesson day.
const RELEASE=(7*60+50)*6e4;
const lessonDate=()=>ymd(new Date(Date.now()-RELEASE));
const released=lessonDate(); // the date of the newest lesson that has opened
const early=released<today; // after midnight, before 7:50
let save={start:today,results:[],review:null};
try{const s=JSON.parse(localStorage.getItem(K)||"null");if(s&&s.start)save=s}catch(e){}
const store=()=>{try{localStorage.setItem(K,JSON.stringify(save))}catch(e){}};
store();

// ---------- lessons and settings ----------
let config={},count=0,day=1;
const L={}; // lessons by number, only the ones already unlocked
let ui={view:"today",lesson:null,quiz:null,answers:{}};

const getJson=async(url,opts)=>{const r=await fetch(url,opts);if(!r.ok)throw new Error(url+" "+r.status);return r.json()};
const loadLesson=async n=>L[n]??=await getJson(`../lessons/${String(n).padStart(4,"0")}.json`);
const unlockedList=()=>Array.from({length:Math.max(0,Math.min(day,count))},(_,i)=>i+1);
const result=n=>save.results.filter(r=>r.lesson===n).sort((a,b)=>a.date.localeCompare(b.date)).at(-1);
const doneToday=n=>save.results.some(r=>r.lesson===n&&r.date>=released);

// Today's lesson number, an old one on a review day, or null
function todaysLesson(){
  if(day<1)return null;
  if(day<=count)return day;
  if(config.botUrl)return save.review?.date===released?save.review.lesson:null;
  if(save.review?.date!==released){
    const worst=unlockedList().map(result).filter(Boolean).sort((a,b)=>a.score/a.of-b.score/b.of||a.date.localeCompare(b.date))[0];
    save.review={date:released,lesson:worst?worst.lesson:1};store();
  }
  return save.review.lesson;
}

// The link in your WhatsApp message carries a private key. Keep it, then take it out of the address bar.
function takeKey(){
  const m=/^#key=([0-9a-f]{32})$/.exec(location.hash);
  if(!m)return false;
  save.key=m[1];store();
  // keep it in the address if the phone couldn't save it, so a reload doesn't lose it
  let kept=false;try{kept=localStorage.getItem(K).includes(m[1])}catch(e){}
  if(kept)history.replaceState(null,"",location.pathname);
  return true;
}
const linked=()=>!!(config.botUrl&&save.key);
const askBot=(path,opts={})=>fetch(config.botUrl+path,{...opts,headers:{Authorization:"Bearer "+save.key,"Content-Type":"application/json"}});

// Quiz scores live with the WhatsApp bot once it is connected
async function syncProgress(){
  if(!linked())return;
  try{const r=await askBot("/progress");if(!r.ok)throw new Error(r.status);const p=await r.json();save.results=p.results;save.review=p.review;store()}catch(e){console.warn("Could not reach the bot, showing saved progress")}
}

// ---------- screens ----------
// With the bot set up, "I'm done" always asks the bot directly, from any phone or computer.
// No WhatsApp is needed on this device: the bot sends the quiz to your number by itself.
function doneButton(n){
  if(config.botUrl||!config.botNumber)return `<button class="big" id="done-btn">I'm done for today</button><p class="note" id="done-note" role="status"></p>`;
  return whatsappButton(n,true);
}
// Backup only: a small link that opens WhatsApp, shown when the bot really couldn't be asked
function whatsappButton(n,big=false){
  // before 7:50 a plain "Done" would mean the lesson that isn't open yet, so send the number
  const text=n===todaysLesson()&&!early?"Done":"Done "+n;
  const href=`https://wa.me/${config.botNumber}?text=${encodeURIComponent(text)}`;
  if(big)return `<a class="big" id="done-link" href="${href}">I'm done for today</a><p class="note">This opens WhatsApp. Press send and your quiz will arrive there.</p>`;
  return config.botNumber?`<a class="backup" id="done-link" href="${href}" target="_blank" rel="noopener">Or send “${text}” from WhatsApp yourself</a>`:"";
}

// ---------- the story: each lesson is a list of blocks, drawn one after another ----------
const media=(n,src)=>`../lessons/media/${String(n).padStart(4,"0")}/${src}`;
const credit=b=>b.credit?`<span class="credit">Photo: <a href="${esc(b.creditUrl)}" target="_blank" rel="noopener">${esc(b.credit)}</a>, ${esc(b.licence)}</span>`:"";
const figure=(n,b,cls="")=>`<figure class="${cls}"><img src="${media(n,b.src)}" alt="${esc(b.alt)}" loading="lazy">${b.caption||b.credit?`<figcaption>${esc(b.caption||"")} ${credit(b)}</figcaption>`:""}</figure>`;
const BLOCKS={
  text:b=>`<div class="text">${b.body}</div>`,
  photo:(b,n)=>figure(n,b,"photo"),
  art:(b,n)=>figure(n,b,"art"),
  big:b=>`<p class="bigline">${esc(b.text)}</p>`,
  number:b=>`<div class="number"><b>${esc(b.value)}</b><span>${esc(b.label)}</span></div>`,
  fact:b=>`<aside class="fact"><span class="label">Fact file</span><h3>${esc(b.title)}</h3>${b.body}</aside>`,
  steps:(b,n)=>`<ol class="steps">${b.items.map((x,i)=>`<li>${x.src?`<img src="${media(n,x.src)}" alt="${esc(x.alt||"")}" loading="lazy">`:""}<div><i>${i+1}</i><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p></div></li>`).join("")}</ol>`,
  timeline:b=>`<ol class="timeline">${b.items.map(x=>`<li><b>${esc(x.when)}</b><span>${esc(x.what)}</span></li>`).join("")}</ol>`,
  compare:b=>{const max=Math.max(...b.items.map(x=>x.value));return `<div class="compare"><h3>${esc(b.title)}</h3>${b.items.map(x=>`<div class="cmp"><span>${esc(x.label)}</span><b>${esc(x.display)}</b><i style="width:${Math.max(3,x.value/max*100)}%"></i></div>`).join("")}</div>`},
  myth:b=>`<div class="myth"><div><h3>People say</h3><p>${esc(b.myth)}</p></div><div><h3>Actually</h3><p>${esc(b.truth)}</p></div></div>`,
  guess:(b,n,k)=>`<div class="guess" data-k="${k}"><h3>Take a guess</h3><p>${esc(b.question)}</p><div class="picks">${b.options.map((o,i)=>`<button data-pick="${i}">${esc(o)}</button>`).join("")}</div><p class="reveal" role="status" hidden></p></div>`,
  recap:b=>`<div class="recap"><h2>Remember this</h2><ol>${b.items.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div>`,
};
// Older lessons were cards. Show them in the new layout until they are remade.
const storyOf=l=>l.story||l.cards.flatMap(c=>[{type:"chapter",title:c.heading},{type:"text",body:c.body}]);

function lessonView(n){
  const l=L[n],d=result(n),review=day>count&&n===todaysLesson(),blocks=storyOf(l);
  const total=blocks.filter(b=>b.type==="chapter").length;
  // a new coloured band starts at each chapter
  const bands=[[]];let ch=0,lead=false;
  blocks.forEach((b,k)=>{
    if(b.type==="chapter"){ch++;bands.push([`<p class="kicker"><i>${String(ch).padStart(2,"0")}</i><span>Chapter ${ch} of ${total}</span></p><h2 class="chapter">${esc(b.title)}</h2>`])}
    else if(b.type==="recap")bands.push([BLOCKS.recap(b)]);
    else if(b.type==="text"&&!lead){lead=true;bands.at(-1).push(BLOCKS.text(b).replace('class="text"','class="text lead"'))}
    else bands.at(-1).push(BLOCKS[b.type](b,n,k));
  });
  const meta=`${review?"Review day":"Day "+n} · ${l.minutes} minute read${d?" · finished":""}`;
  const top=`<span class="tag">${esc(l.subject)}</span><h1>${esc(l.title)}</h1>`;
  // a real photo fills the first screen with the title on top; a drawn picture sits under the title
  const cover=l.hero
    ?`<header class="cover photo-cover"><div class="coverpic"><img src="${media(n,l.hero.src)}" alt="${esc(l.hero.alt)}"></div><div class="covertext">${top}<div class="meta">${meta}</div><span class="cue" aria-hidden="true">Scroll to start</span></div>${l.hero.credit?`<div class="covercredit">${credit(l.hero)}</div>`:""}</header>`
    :`<header class="cover"><div class="covertext">${top}<div class="meta">${meta}</div></div><div class="coverpic drawn">${ART[l.id]||""}</div></header>`;
  return `<article class="story" data-n="${n}" data-min="${+l.minutes||0}" style="--c:${l.color};--a:${l.accent||"#ffb703"}">
  <div class="readbar" aria-hidden="true"><i id="readbar"></i></div><div class="readpill" id="readpill" aria-hidden="true"></div>
  ${cover}
  ${l.intro?`<div class="standfirst"><p>${esc(l.intro)}</p></div>`:""}
  ${bands.filter(x=>x.length).map((x,i)=>`<section class="band b${i%4}">${x.join("")}</section>`).join("")}
  <div id="marks-box" class="marksband">${marksGroup(n,true)}</div>
  <section class="finish"><h2>You made it to the end</h2>${doneButton(n)}${l.source?.name?`<p class="note">Main source: <a href="${esc(l.source.url)}" target="_blank" rel="noopener">${esc(l.source.name)}</a></p>`:""}</section>
  <div id="quiz-box"></div></article>`;
}

// The in-app quiz is used only until the WhatsApp bot is connected
function quizView(n){
  const l=L[n];
  const qs=l.quiz.map((q,k)=>{
    const a=ui.answers[k];
    const opts=q.options.map((o,j)=>{let cls="opt";if(a!=null){if(j===q.answer)cls+=" right";else if(j===a)cls+=" wrong"}return `<button class="${cls}" data-q="${k}" data-o="${j}" ${a!=null?"disabled":""}>${esc(o)}</button>`}).join("");
    return `<div class="q"><b>${k+1}. ${esc(q.question)}</b>${opts}${a!=null?`<div class="why">${a===q.answer?"Correct! ":"Not quite. "}${esc(q.explanation)}</div>`:""}</div>`;
  }).join("");
  let end="";
  if(Object.keys(ui.answers).length===l.quiz.length){
    const score=l.quiz.filter((q,k)=>ui.answers[k]===q.answer).length;
    if(!doneToday(n)){save.results.push({date:today,lesson:n,score,of:l.quiz.length});store()}
    const msg=score===l.quiz.length?"Perfect score. Well done!":score>=l.quiz.length*.6?"Nice one, well done!":"Good effort. Tomorrow's another chance.";
    end=`<div class="score">${score} out of ${l.quiz.length}. ${msg}</div>`;
  }
  return `<div class="quiz"><h2>Quick quiz</h2><div style="color:var(--soft)">${l.quiz.length} questions to think about.</div>${qs}${end}</div>`;
}

// How long until a locked lesson opens
function unlocks(n){
  const days=n-day-(early?1:0);
  return days>0?`Unlocks in ${days} day${days>1?"s":""}`:"Unlocks at 7:50 AM";
}

function libraryView(){
  const open=unlockedList().reverse().map(n=>{
    const l=L[n],d=result(n);
    const pic=l.hero?`<img src="${media(n,l.hero.src)}" alt="" loading="lazy">`:ART[l.id]?`<span class="art">${ART[l.id]}</span>`:"";
    return `<button class="tile" style="--c:${l.color};--a:${l.accent||"#ffb703"}" data-open="${n}">${pic}<span class="tb"><span class="s">Day ${n} · ${esc(l.subject)}</span><span class="t">${esc(l.title)}</span><span class="d">${d?"Done · "+d.score+" of "+d.of:"Ready to read"}</span></span></button>`;
  });
  const from=Math.max(1,day+1),locked=Array.from({length:Math.max(0,Math.min(6,count-from+1))},(_,k)=>from+k)
    .map(n=>`<div class="tile locked"><span class="tb"><span class="s">Day ${n}</span><span class="t">A surprise</span><span class="d">${unlocks(n)}</span></span></div>`);
  return `<h3 class="section">Your lessons</h3><div class="grid">${[...open,...locked].join("")}</div><p class="note">A new lesson unlocks each morning. More lessons get added in batches.</p>`;
}

// ---------- bookmarks: words you highlight in a lesson and keep ----------
// They are kept by the WhatsApp bot, so every phone or computer opened from your link sees them.
// This phone keeps a copy too, for reading offline. A bookmark marked "pending" hasn't reached the bot yet.
const MK="dailysmart.marks",MKG="dailysmart.marks.gone",MAXLEN=1200;
let marks={}; // {lesson number: {title, items:[{id,text,at,pending}]}}
let gone=[];  // deleted here, still to be deleted at the bot: [{lesson,id}]
try{const m=JSON.parse(localStorage.getItem(MK)||"null");if(m&&typeof m==="object")marks=m}catch(e){}
try{const g=JSON.parse(localStorage.getItem(MKG)||"null");if(Array.isArray(g))gone=g}catch(e){}
const storeMarks=()=>{try{localStorage.setItem(MK,JSON.stringify(marks));localStorage.setItem(MKG,JSON.stringify(gone.slice(-500)));return true}catch(e){return false}};
const marksOf=n=>marks[n]?.items||[];
// only lessons that are already open, newest first
const markedLessons=()=>Object.keys(marks).map(Number).filter(n=>n>=1&&n<=day&&marksOf(n).length).sort((a,b)=>b-a);
async function sendMark(n,x){
  const r=await askBot("/marks",{method:"POST",body:JSON.stringify({lesson:n,title:marks[n]?.title||"",id:x.id,text:x.text,at:x.at,pos:x.pos})});
  if(r.ok){delete x.pending;storeMarks()}
  return r.ok;
}
function addMark(n,text,pos){
  text=text.replace(/[ \t\u00a0]+/g," ").replace(/\s*\n\s*/g,"\n").trim();
  if(text.length<2)return "short";
  let cut=false;if(text.length>MAXLEN){text=text.slice(0,MAXLEN).trimEnd()+"…";cut=true}
  const g=marks[n]??={title:"",items:[]};
  if(L[n])g.title=L[n].title;
  if(g.items.some(x=>x.text===text))return "dup";
  const item={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),text,at:new Date().toISOString(),pending:true};
  if(Number.isInteger(pos))item.pos=pos;
  g.items.push(item);
  if(!storeMarks()){g.items.pop();if(!g.items.length)delete marks[n];return "fail"}
  if(linked())sendMark(n,item).catch(()=>console.warn("Could not reach the bot, the bookmark will be sent later"));
  return cut?"cut":"ok";
}
function removeMark(n,id){
  if(!marks[n])return;
  marks[n].items=marks[n].items.filter(x=>x.id!==id);
  if(!marks[n].items.length)delete marks[n];
  gone.push({lesson:n,id});storeMarks();
  if(linked())syncMarks();
}
// Send what's waiting, then take the bot's list (keeping anything added here meanwhile)
let syncing=null;
function syncMarks(){
  if(!linked())return Promise.resolve(false);
  return syncing??=(async()=>{
    try{
      for(const [n,g] of Object.entries(marks))for(const x of g.items.filter(x=>x.pending))await sendMark(+n,x);
      for(const d of gone.slice()){const r=await askBot("/marks/delete",{method:"POST",body:JSON.stringify(d)});if(r.ok)gone=gone.filter(x=>x!==d)}
      const r=await askBot("/marks");if(!r.ok)throw new Error(r.status);
      const server=(await r.json()).marks||{},dead=new Set(gone.map(x=>x.id));
      for(const [n,g] of Object.entries(marks))for(const x of g.items.filter(x=>x.pending)){
        const s=server[n]??={title:g.title,items:[]};
        if(!s.items.some(y=>y.id===x.id))s.items.push(x);
      }
      for(const n of Object.keys(server)){server[n].items=server[n].items.filter(x=>!dead.has(x.id));if(!server[n].items.length)delete server[n]}
      marks=server;storeMarks();return true;
    }catch(e){console.warn("Could not reach the bot, showing saved bookmarks");return false}
    finally{syncing=null}
  })();
}
const when=s=>new Date(s).toLocaleDateString(undefined,{day:"numeric",month:"short",timeZone:"Africa/Lagos"});
const marksList=n=>`<ol class="mlist">${marksOf(n).map(x=>`<li><p class="mtext">${esc(x.text)}</p><div class="mrow"><span>Saved ${when(x.at)}</span><button data-mcopy="${n}" data-id="${x.id}">Copy</button><button data-mdel="${n}" data-id="${x.id}">Delete</button></div></li>`).join("")}</ol>`;
// One lesson's bookmarks, folded away under its title until you tap it
function marksGroup(n,inLesson,open=false){
  const k=marksOf(n).length;if(!k)return "";
  if(inLesson)return `<details class="marks" data-marks="${n}" data-in="1"${open?" open":""}><summary>My bookmarks <b>${k}</b></summary>${marksList(n)}</details>`;
  const l=L[n],title=l?.title||marks[n].title;
  // name="mg": opening one title folds the others, so a long list stays short
  return `<details class="mgroup" name="mg" data-marks="${n}"${open?" open":""}${l?` style="--c:${l.color};--a:${l.accent||"#ffb703"}"`:""}><summary><span class="s">Day ${n}</span><span class="t">${esc(title)}</span><span class="k">${k} saved</span></summary>${marksList(n)}<button class="mopen" data-open="${n}">Open the lesson</button></details>`;
}
// The Bookmarks tab: one folded title per lesson, newest lesson first
function bookmarksView(){
  const ns=markedLessons(),total=ns.reduce((a,n)=>a+marksOf(n).length,0);
  const here=config.botUrl&&!linked()?` These are only on this device for now. Open the app from your WhatsApp link to keep them on all your devices.`:"";
  if(!ns.length)return `<div class="empty mempty"><svg width="80" height="80" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#12a150"/><path d="M14 10h12v20l-6-5-6 5z" fill="#fff"/></svg><h2>No bookmarks yet</h2><p>Keep the bits you want to remember.</p><ol><li>While you read a lesson, select any words.</li><li>They light up like a highlighter pen and are saved straight away.</li><li>Find them here, under the lesson's title.</li></ol></div>`;
  return `<h3 class="mhead">Bookmarks</h3><p class="note mhint">${total} saved from ${ns.length} lesson${ns.length>1?"s":""}. Tap a title to see what you saved.${here}</p><div class="mgroups">${ns.map(n=>marksGroup(n,false)).join("")}</div>`;
}
// Redraw one lesson's bookmarks wherever they are on screen, keeping them open if they were
function refreshMarks(n){
  const box=$("marks-box"),story=document.querySelector(".story");
  if(box&&story&&+story.dataset.n===n){const was=box.querySelector("details")?.open;box.innerHTML=marksGroup(n,true,was);paintHighlights(n)}
  // the Bookmarks tab: redraw it all (counts at the top, or the empty-page tip once the last one is gone)
  if(ui.view==="bookmarks"&&!story){
    const y=scrollY,open=document.querySelector(".mgroup[open]")?.dataset.marks;
    $("view").innerHTML=bookmarksView();
    if(open)document.querySelector(`.mgroup[data-marks="${open}"]`)?.setAttribute("open","");
    scrollTo(0,y);
  }
}
async function copyText(t){
  try{await navigator.clipboard.writeText(t);return true}catch(e){}
  const a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.cssText="position:fixed;top:0;opacity:0";
  document.body.append(a);a.select();let ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();return ok;
}

// ---------- highlights: select words in a lesson and they light up, saved as a bookmark ----------
// A highlight is a bookmark (same list, same syncing). To find it again we search the lesson's
// words for it, ignoring spaces and line breaks. "pos" (where it started) picks the right one when
// the same words appear twice. Older bookmarks without "pos" light up where they first appear.
const NOHL="button,a,svg,script,style,.guess,#quiz-box,#marks-box,.finish,.readbar,.readpill,.covercredit,.credit,.cue";
const BLOCK="p,li,h1,h2,h3,figcaption,aside,blockquote,header,section,div";
const nows=s=>s.replace(/\s+/g,"");
// Every letter you can highlight, in order: {s: all of them run together, nodes:[{node,start,offs}]}
function indexStory(story){
  const nodes=[];let s="";
  const w=document.createTreeWalker(story,NodeFilter.SHOW_TEXT,{acceptNode:t=>t.parentElement.closest(NOHL)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
  for(let t;(t=w.nextNode());){
    const offs=[];let chars="";
    for(let i=0;i<t.data.length;i++)if(!/\s/.test(t.data[i])){offs.push(i);chars+=t.data[i]}
    if(offs.length){nodes.push({node:t,start:s.length,offs});s+=chars}
  }
  return {s,nodes};
}
// The selected letters, as a stretch [a, b) of that index
function rangeToIdx(r,ix){
  let a=null,b=null;
  for(const e of ix.nodes){
    if(!r.intersectsNode(e.node))continue;
    const from=e.node===r.startContainer?r.startOffset:0,to=e.node===r.endContainer?r.endOffset:e.node.length;
    e.offs.forEach((o,i)=>{if(o>=from&&o<to){if(a==null)a=e.start+i;b=e.start+i+1}});
  }
  return a==null?null:{a,b};
}
// Each piece of text inside [a, b): {node, from, to}
function pieces(ix,a,b){
  const out=[];
  for(const e of ix.nodes){
    const end=e.start+e.offs.length;if(end<=a||e.start>=b)continue;
    const i0=Math.max(a,e.start)-e.start,i1=Math.min(b,end)-e.start;
    out.push({node:e.node,from:e.offs[i0],to:e.offs[i1-1]+1});
  }
  return out;
}
// The words of [a, b) as you would read them: a line break between paragraphs
function textOf(ix,a,b){
  let out="",last=null,prev=null;
  for(const p of pieces(ix,a,b)){
    const blk=p.node.parentElement.closest(BLOCK);
    // same paragraph: keep the space that sat between two pieces (e.g. before a bold word)
    const gap=prev&&(/^\s/.test(prev.node.data.slice(prev.to))||/\s$/.test(p.node.data.slice(0,p.from)));
    out+=(last?(blk!==last?"\n":gap?" ":""):"")+p.node.data.slice(p.from,p.to);last=blk;prev=p;
  }
  return out;
}
function paintHighlights(n){
  const story=document.querySelector(".story");
  if(!story||+story.dataset.n!==n)return;
  story.querySelectorAll("mark.hl").forEach(m=>{const p=m.parentNode;m.replaceWith(...m.childNodes);p.normalize()});
  for(const x of marksOf(n)){
    const ix=indexStory(story),want=nows(x.text.replace(/…$/,""));
    if(want.length<2)continue;
    let best=-1;
    for(let i=ix.s.indexOf(want);i>=0;i=ix.s.indexOf(want,i+1)){if(best<0||Math.abs(i-(x.pos??0))<Math.abs(best-(x.pos??0)))best=i;if(x.pos==null)break}
    if(best<0)continue; // the lesson changed, or it was saved from somewhere we don't highlight: it stays in Bookmarks
    for(const p of pieces(ix,best,best+want.length).reverse()){
      const r=document.createRange();r.setStart(p.node,p.from);r.setEnd(p.node,p.to);
      const m=document.createElement("mark");m.className="hl";m.dataset.hl=x.id;r.surroundContents(m);
    }
  }
}

// The little bar at the bottom: "Saved to Bookmarks", or "Remove highlight" after tapping one
const selbar=document.createElement("div");
selbar.className="selbar";selbar.hidden=true;
selbar.innerHTML=`<span id="sel-msg" role="status"></span><button id="sel-remove" type="button">Remove highlight</button>`;
document.body.append(selbar);
selbar.addEventListener("mousedown",e=>e.preventDefault());
let selTimer,tapped=null;
const hideSelbar=()=>{clearTimeout(selTimer);selbar.hidden=true;tapped=null;document.querySelectorAll("mark.hl.on").forEach(m=>m.classList.remove("on"))};
const toast=(t,ms=2200)=>{hideSelbar();$("sel-msg").textContent=t;selbar.classList.add("done");selbar.hidden=false;selTimer=setTimeout(hideSelbar,ms)};

// Selecting: with a mouse, the highlight goes on when you let go of the button. On a phone it goes on
// when you stop adjusting the selection for a moment, or tap elsewhere to finish.
let cand=null,idle,ptr="mouse",down=false;
document.addEventListener("pointerdown",e=>{ptr=e.pointerType||"mouse";down=true},true);
document.addEventListener("pointerup",e=>{down=false;if((e.pointerType||"mouse")==="mouse")setTimeout(commit,0)},true);
document.addEventListener("pointercancel",()=>{down=false},true);
document.addEventListener("selectionchange",()=>{
  const s=getSelection(),story=document.querySelector(".story");
  clearTimeout(idle);
  if(!story||!s||s.isCollapsed||!s.rangeCount){if(cand&&ptr!=="mouse")commit();cand=null;return}
  const ix=indexStory(story),hit=rangeToIdx(s.getRangeAt(0),ix);
  if(!hit||hit.b-hit.a<2){cand=null;return}
  cand={n:+story.dataset.n,...hit};
  idle=setTimeout(()=>{if(!(down&&ptr==="mouse"))commit()},ptr==="mouse"?900:1500);
});
function commit(){
  clearTimeout(idle);
  let c=cand;cand=null;
  const story=document.querySelector(".story"),s=getSelection();
  if(story&&s&&!s.isCollapsed&&s.rangeCount){ // read the selection as it is right now
    const hit=rangeToIdx(s.getRangeAt(0),indexStory(story));
    c=hit&&hit.b-hit.a>=2?{n:+story.dataset.n,...hit}:null;
  }
  if(!c||!story||+story.dataset.n!==c.n)return;
  try{getSelection().removeAllRanges()}catch(e){}
  const ix=indexStory(story),ps=pieces(ix,c.a,c.b);
  if(ps.every(p=>p.node.parentElement.closest("mark.hl")))return; // already highlighted
  const r=addMark(c.n,textOf(ix,c.a,c.b),c.a);
  refreshMarks(c.n);
  toast({ok:"Highlighted and saved to Bookmarks ✓",cut:"Highlighted (the first part, it was very long) ✓",dup:"Already in your Bookmarks",short:"Select a few more words",fail:"Couldn't save. This phone's storage may be full."}[r]);
}
// Tapping a highlight offers one button to remove it (which removes the bookmark too)
document.addEventListener("click",e=>{
  const m=e.target.closest?.("mark.hl");
  if(!m){if(tapped&&!selbar.contains(e.target))hideSelbar();return}
  if(!getSelection().isCollapsed)return;
  hideSelbar();
  const story=m.closest(".story");tapped={n:+story.dataset.n,id:m.dataset.hl};
  story.querySelectorAll(`mark.hl[data-hl="${tapped.id}"]`).forEach(x=>x.classList.add("on"));
  $("sel-msg").textContent="In your Bookmarks";selbar.classList.remove("done");selbar.hidden=false;
  selTimer=setTimeout(hideSelbar,6000);
});
$("sel-remove").addEventListener("click",()=>{
  if(!tapped)return;
  const {n,id}=tapped;
  removeMark(n,id);refreshMarks(n);paintHighlights(n);
  toast("Highlight removed",1500);
});

// Copy and delete buttons on a bookmark
document.addEventListener("click",async e=>{
  const c=e.target.closest("[data-mcopy]"),d=e.target.closest("[data-mdel]");
  if(c){const ok=await copyText(marksOf(+c.dataset.mcopy).find(x=>x.id===c.dataset.id)?.text||"");c.textContent=ok?"Copied ✓":"Couldn't copy";setTimeout(()=>{if(c.isConnected)c.textContent="Copy"},1500);return}
  if(d&&confirm("Delete this bookmark?")){const n=+d.dataset.mdel;removeMark(n,d.dataset.id);refreshMarks(n)}
});
// Opening a title folds the one above it, which can push the new one off the top: bring it back into view
document.addEventListener("toggle",e=>{
  const d=e.target;
  if(d.classList?.contains("mgroup")&&d.open&&d.getBoundingClientRect().top<0)d.querySelector("summary").scrollIntoView({block:"start"});
},true);

function streak(){
  const days=new Set(save.results.map(r=>r.date));
  let s=0,d=days.has(today)?today:addDays(today,-1);
  while(days.has(d)){s++;d=addDays(d,-1)}
  return s;
}

function progressView(){
  const open=unlockedList(),done=open.map(result).filter(Boolean);
  const right=done.reduce((a,x)=>a+x.score,0),of=done.reduce((a,x)=>a+x.of,0);
  const subs=[...new Set(open.map(n=>L[n].subject))].map(s=>{const ns=open.filter(n=>L[n].subject===s);return{s,c:L[ns[0]].color,n:ns.filter(result).length,t:ns.length}});
  return `<div class="stats"><div class="stat"><b>${streak()}</b><span>day streak</span></div><div class="stat"><b>${done.length}</b><span>lessons done</span></div><div class="stat"><b>${of?Math.round(right/of*100)+"%":"–"}</b><span>quiz score</span></div></div>
  <div class="bars"><h3 class="section">Subjects so far</h3>${subs.map(x=>`<div class="bar"><div style="display:flex;justify-content:space-between;background:none;height:auto;margin-bottom:4px"><span>${x.s}</span><span>${x.n} of ${x.t}</span></div><div><i style="width:${x.n/x.t*100}%;background:${x.c}"></i></div></div>`).join("")}</div>
  <p class="note">${config.botUrl?"Your scores come from your WhatsApp quizzes.":"Your progress is saved on this phone."}</p>`;
}

const message=(title,text,button="")=>`<div class="empty"><svg width="90" height="90" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#ffb703"/><path d="M12 21l6 6 11-13" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><h2>${title}</h2><p>${text}</p>${button}</div>`;

// The phone's top bar takes the lesson's colour while you read
const paintBar=c=>document.querySelector('meta[name="theme-color"]').content=c||"#16110d";
async function render(){
  paintBar();hideSelbar();
  document.querySelectorAll("nav button").forEach(b=>{if(b.dataset.v===ui.view)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
  const v=$("view"),view=ui.view,asked=ui.lesson;
  try{
    if(view==="bookmarks"){
      // only the lessons you saved from, for their colours and titles (a missing one keeps its saved title)
      await Promise.all(markedLessons().map(n=>loadLesson(n).catch(()=>{})));
      if(ui.view===view)v.innerHTML=bookmarksView();
      return;
    }
    if(view!=="today"){
      await Promise.all(unlockedList().map(loadLesson));
      if(ui.view===view)v.innerHTML=view==="library"?libraryView():progressView();
      return;
    }
    const n=asked??todaysLesson();
    if(n==null){v.innerHTML=day<1?(day===0&&early?message("Almost time","Your lesson arrives at 7:50 AM."):message("Almost time","Your first lesson unlocks soon.")):message("You're all caught up","New lessons are on the way.");return}
    await loadLesson(n);
    if(ui.view!==view||ui.lesson!==asked)return; // you moved on while it was loading
    if(asked==null&&doneToday(n)&&ui.quiz!==n){
      v.innerHTML=message("You're done for today",`Your next surprise lesson unlocks ${early?"at 7:50 AM":"tomorrow morning"}.`,`<button class="big" style="background:${L[n].color}" data-open="${n}">Read today's lesson again</button>`);
      return;
    }
    v.innerHTML=lessonView(n);
    paintBar(L[n].color);
    wireLesson(n);
  }catch(e){
    console.error(e);
    v.innerHTML=message("Couldn't load this","Check your internet connection, then open the app again.");
  }
}

function wireLesson(i){
  const story=document.querySelector(".story");
  story.addEventListener("click",e=>{
    const b=e.target.closest("[data-pick]");if(!b)return;
    const box=b.closest(".guess"),g=storyOf(L[i])[+box.dataset.k],pick=+b.dataset.pick,out=box.querySelector(".reveal");
    box.querySelectorAll("button").forEach((x,k)=>{x.disabled=true;if(k===g.answer)x.classList.add("right");else if(k===pick)x.classList.add("wrong")});
    out.textContent=(pick===g.answer?"You got it! ":"Surprise! ")+g.reveal;out.hidden=false;
  });
  updateReadbar();
  paintHighlights(i);
  if(config.botUrl){$("done-btn").onclick=()=>tellBot(i);return} // the quiz happens in WhatsApp
  if(config.botNumber)return;
  const showQuiz=()=>{$("quiz-box").innerHTML=quizView(i)};
  $("done-btn").onclick=()=>{ui.quiz=i;showQuiz();$("quiz-box").scrollIntoView({behavior:"smooth",block:"start"})};
  if(ui.quiz===i)showQuiz();
  $("quiz-box").addEventListener("click",e=>{const b=e.target.closest(".opt");if(!b)return;ui.answers[+b.dataset.q]=+b.dataset.o;showQuiz()});
}

// "I'm done": tell the bot, which sends the quiz to WhatsApp
// It works with or without the private key from your WhatsApp link. Without it, the bot only
// accepts today's lesson, once a day.
async function tellBot(n){
  const b=$("done-btn"),note=$("done-note");
  b.disabled=true;b.textContent="Sending your quiz…";
  const opts={method:"POST",body:JSON.stringify({lesson:n})};
  const plain=()=>fetch(config.botUrl+"/done",{...opts,headers:{"Content-Type":"application/json"},cache:"no-store"});
  let status=0,said="";
  try{
    let r=linked()?await askBot("/done",opts):await plain();
    if(r.status===401&&linked())r=await plain(); // an old key: try the keyless way
    status=r.status;said=(await r.json().catch(()=>({}))).status||"";
  }catch(e){console.warn("Could not reach the bot")}
  if(!b.isConnected)return; // you moved to another screen
  const again=t=>{b.disabled=false;b.textContent="I'm done for today";note.innerHTML=t};
  if(status===200){b.textContent="Done! ✓";note.textContent=said==="finished"?"You've already finished today's quiz in WhatsApp.":"Your quiz is on its way to WhatsApp.";return}
  if(status===425)return again(early?"Your quiz opens at 8 AM. Then find this lesson in your Library and tap I'm done again.":"Your quiz opens at 8 AM. Tap I'm done again then.");
  if(status===409)return again(`WhatsApp only lets the bot write to you for 24 hours after your last message to it. Send the bot any message, then tap I'm done again. ${whatsappButton(n)}`);
  if(status===403)return again(`On this device, I'm done works for today's lesson. For this one, open the app from your WhatsApp link. ${whatsappButton(n)}`);
  again(`Couldn't reach the bot just now. Check your internet and tap again. ${whatsappButton(n)}`);
}

// The thin line at the top that fills as you read, and the little "chapter 2 of 6" label
function updateReadbar(){
  const bar=$("readbar"),story=document.querySelector(".story");
  if(!bar||!story)return;
  const r=story.getBoundingClientRect(),len=r.height-innerHeight;
  const done=len>0?Math.max(0,Math.min(1,-r.top/len)):1;
  bar.style.width=done*100+"%";
  const pill=$("readpill"),cover=story.querySelector(".cover"),fin=story.querySelector(".finish");
  if(!pill||!cover||!fin)return;
  const on=cover.getBoundingClientRect().bottom<0&&fin.getBoundingClientRect().top>innerHeight*.6;
  pill.classList.toggle("on",on);
  if(!on)return;
  const ks=[...story.querySelectorAll(".kicker")],now=ks.filter(k=>k.getBoundingClientRect().top<innerHeight*.4).length;
  const left=Math.max(1,Math.ceil((+story.dataset.min||1)*(1-done)));
  pill.textContent=(now?`Chapter ${now} of ${ks.length} · `:"")+`${left} min left`;
}
addEventListener("scroll",()=>requestAnimationFrame(updateReadbar),{passive:true});

// ---------- start ----------
const VIEWS=["today","library","bookmarks","progress"];
const show=(view,lesson=null)=>{ui={view,lesson,quiz:null,answers:{}};return render()};
document.querySelector("nav").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;history.replaceState(null,"","#"+b.dataset.v);show(b.dataset.v)});
$("view").addEventListener("click",async e=>{const b=e.target.closest("[data-open]");if(!b)return;await show("today",+b.dataset.open);window.scrollTo(0,0)});
addEventListener("hashchange",async()=>{if(takeKey()){await Promise.all([syncProgress(),syncMarks()]);show("today");return}const h=location.hash.slice(1);if(VIEWS.includes(h)&&h!==ui.view)show(h)});
// 7:50 has passed while the app was open: start again, which opens the new lesson
function openNewLesson(){
  if(lessonDate()===released)return false;
  if(!location.hash.startsWith("#key="))history.replaceState(null,"",location.pathname);
  location.reload();
  return true;
}
setInterval(()=>{if(!document.hidden)openNewLesson()},5000);
// Coming back to the app: load the new day, or the score you just got in WhatsApp
document.addEventListener("visibilitychange",async()=>{
  if(document.hidden)return;
  if(openNewLesson())return;
  if(ymd(new Date())!==today){location.reload();return}
  const before=JSON.stringify(save.results),marksBefore=JSON.stringify(marks);
  await Promise.all([syncProgress(),syncMarks()]);
  if(JSON.stringify(save.results)!==before){show(ui.view,ui.lesson);return}
  // bookmarks saved or deleted on another device
  if(JSON.stringify(marks)!==marksBefore){if(ui.view==="bookmarks"){await Promise.all(markedLessons().map(n=>loadLesson(n).catch(()=>{})));refreshMarks(0)}else{const n=+document.querySelector(".story")?.dataset.n;if(n)refreshMarks(n)}}
});

(async()=>{
  takeKey();
  try{
    let index;
    [config,index]=await Promise.all([getJson("../config.json",{cache:"no-cache"}),getJson("../lessons/index.json",{cache:"no-cache"})]);
    count=index.count;
  }catch(e){
    console.error(e);
    $("view").innerHTML=message("Couldn't load this","Check your internet connection, then open the app again.");
    return;
  }
  day=Math.round((Date.parse(released)-Date.parse(config.startDate||save.start))/864e5)+1;
  $("today-date").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long",timeZone:"Africa/Lagos"})+(day>0?" · Day "+day:"");
  await Promise.all([syncProgress(),syncMarks()]);
  const h=location.hash.slice(1);
  show(VIEWS.includes(h)?h:"today");
})();

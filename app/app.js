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

const K="dailysmart.v1";
const pad=n=>String(n).padStart(2,"0");
const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const parse=s=>{const[a,b,c]=s.split("-").map(Number);return new Date(a,b-1,c)};
const today=ymd(new Date());
let save={start:today,done:{}};
try{const s=JSON.parse(localStorage.getItem(K)||"null");if(s&&s.start)save=s}catch(e){}
const store=()=>{try{localStorage.setItem(K,JSON.stringify(save))}catch(e){}};
store();
const dayNo=Math.max(0,Math.round((parse(today)-parse(save.start))/864e5));
const unlocked=i=>i<=dayNo;

let ui={view:"today",lesson:null,quiz:null,answers:{}};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

$("today-date").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long"})+" · Day "+(dayNo+1);

function todaysLesson(){
  for(let i=0;i<L.length;i++){if(unlocked(i)&&!save.done[L[i].id])return i}
  return -1;
}

function lessonView(i){
  const l=L[i],n=l.cards.length,d=save.done[l.id];
  const cards=l.cards.map((c,k)=>`<article class="card" id="card-${k}"><div class="step">${k+1} of ${n}</div><h2>${c[0]}</h2>${c[1]}${k===n-1?`<button class="big" id="done-btn">I'm done for today</button>`:""}</article>`).join("");
  return `<section style="--c:${l.c}">
  <div class="hero" style="background:${l.c}"><div><span class="tag">${l.subject}</span><h1>${l.title}</h1><div class="meta">Day ${i+1} · about ${l.mins} minutes${d?" · finished":""}</div></div>${ART[l.id]}</div>
  <div class="track" id="track" tabindex="0" aria-label="Lesson cards">${cards}</div>
  <div class="ctrl"><button id="prev" aria-label="Previous card">Back</button><div class="dots" id="dots">${l.cards.map(()=>"<i></i>").join("")}</div><button id="next" aria-label="Next card">Next</button></div>
  <div id="quiz-box"></div></section>`;
}

function quizView(i){
  const l=L[i];
  const qs=l.quiz.map((q,k)=>{
    const a=ui.answers[k];
    const opts=q.o.map((o,j)=>{let cls="opt";if(a!=null){if(j===q.a)cls+=" right";else if(j===a)cls+=" wrong"}return `<button class="${cls}" data-q="${k}" data-o="${j}" ${a!=null?"disabled":""}>${esc(o)}</button>`}).join("");
    return `<div class="q"><b>${k+1}. ${esc(q.q)}</b>${opts}${a!=null?`<div class="why">${a===q.a?"Correct! ":"Not quite. "}${esc(q.why)}</div>`:""}</div>`;
  }).join("");
  const answered=Object.keys(ui.answers).length;
  let end="";
  if(answered===l.quiz.length){
    const score=l.quiz.filter((q,k)=>ui.answers[k]===q.a).length;
    if(!save.done[l.id]){save.done[l.id]={score,of:l.quiz.length,date:today};store()}
    const msg=score===l.quiz.length?"Perfect score. Well done!":score>=2?"Nice one, well done!":"Good effort. Tomorrow's another chance.";
    end=`<div class="score">${score} out of ${l.quiz.length}. ${msg}</div><p class="note">Your next lesson unlocks tomorrow morning. Soon this quiz will come to you on WhatsApp instead.</p>`;
  }
  return `<div class="quiz"><h2>Quick quiz</h2><div style="color:var(--soft)">Three questions on ${esc(l.title.toLowerCase())}.</div>${qs}${end}</div>`;
}

function libraryView(){
  return `<h3 style="margin-top:0">Your lessons</h3><div class="grid">${L.map((l,i)=>{
    if(!unlocked(i))return `<div class="tile locked"><span class="s">Day ${i+1}</span><span class="t">A surprise</span><span class="d">Unlocks in ${i-dayNo} day${i-dayNo>1?"s":""}</span></div>`;
    const d=save.done[l.id];
    return `<button class="tile" style="background:${l.c}" data-open="${i}"><span class="s">Day ${i+1} · ${l.subject}</span><span class="t">${l.title}</span><span class="d">${d?"Done · "+d.score+" of "+d.of:"Ready to read"}</span></button>`;
  }).join("")}</div><p class="note">A new lesson unlocks each morning. More lessons get added in batches.</p>`;
}

function streak(){
  let s=0,d=parse(today);
  const days=new Set(Object.values(save.done).map(x=>x.date));
  if(!days.has(ymd(d)))d.setDate(d.getDate()-1);
  while(days.has(ymd(d))){s++;d.setDate(d.getDate()-1)}
  return s;
}

function progressView(){
  const done=Object.values(save.done);
  const right=done.reduce((a,x)=>a+x.score,0),of=done.reduce((a,x)=>a+x.of,0);
  const subs=[...new Set(L.map(l=>l.subject))].map(s=>{const ls=L.filter(l=>l.subject===s);return{s,c:ls[0].c,n:ls.filter(l=>save.done[l.id]).length,t:ls.length}});
  return `<div class="stats"><div class="stat"><b>${streak()}</b><span>day streak</span></div><div class="stat"><b>${done.length}</b><span>lessons done</span></div><div class="stat"><b>${of?Math.round(right/of*100)+"%":"–"}</b><span>quiz score</span></div></div>
  <div class="bars"><b style="font-size:18px">Subjects covered</b>${subs.map(x=>`<div class="bar"><div style="display:flex;justify-content:space-between;background:none;height:auto;margin-bottom:4px"><span>${x.s}</span><span>${x.n} of ${x.t}</span></div><div><i style="width:${x.t?x.n/x.t*100:0}%;background:${x.c}"></i></div></div>`).join("")}</div>
  <p class="note">Your progress is saved on this phone.</p>`;
}

function render(){
  document.querySelectorAll("nav button").forEach(b=>{if(b.dataset.v===ui.view)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
  const v=$("view");
  if(ui.view==="library"){v.innerHTML=libraryView();return}
  if(ui.view==="progress"){v.innerHTML=progressView();return}
  let i=ui.lesson!=null?ui.lesson:todaysLesson();
  if(i<0){
    const last=L.reduce((a,l,k)=>save.done[l.id]&&save.done[l.id].date===today?k:a,-1);
    v.innerHTML=`<div class="empty"><svg width="90" height="90" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#ffb703"/><path d="M12 21l6 6 11-13" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><h2>You're done for today</h2><p>${dayNo+1>=L.length?"You've finished this week's batch. New lessons are on the way.":"Your next surprise lesson unlocks tomorrow morning."}</p>${last>=0?`<button class="big" style="--c:${L[last].c};background:${L[last].c}" data-open="${last}">Read today's lesson again</button>`:""}</div>`;
    return;
  }
  v.innerHTML=lessonView(i);
  wireLesson(i);
}

function wireLesson(i){
  const t=$("track"),dots=[...$("dots").children],n=dots.length;
  // distance from one card to the next, including the gap, so long lessons count correctly
  const cur=()=>n<2?0:Math.round(t.scrollLeft/($("card-1").offsetLeft-$("card-0").offsetLeft));
  const upd=()=>{const c=cur();dots.forEach((d,k)=>d.classList.toggle("on",k===c));$("prev").disabled=c===0;$("next").disabled=c===n-1};
  const go=k=>{const el=$("card-"+Math.max(0,Math.min(n-1,k)));el&&t.scrollTo({left:el.offsetLeft-t.offsetLeft-16+16,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})};
  t.addEventListener("scroll",()=>requestAnimationFrame(upd),{passive:true});
  // remember where we are heading, so quick taps are not lost while the cards are still sliding
  let aim=null,timer;
  const step=by=>{aim=Math.max(0,Math.min(n-1,(aim??cur())+by));go(aim);clearTimeout(timer);timer=setTimeout(()=>{aim=null},600)};
  $("prev").onclick=()=>step(-1);
  $("next").onclick=()=>step(1);
  t.addEventListener("keydown",e=>{if(e.key==="ArrowRight"){e.preventDefault();step(1)}if(e.key==="ArrowLeft"){e.preventDefault();step(-1)}});
  upd();
  const showQuiz=()=>{$("quiz-box").innerHTML=quizView(i)};
  $("done-btn").onclick=()=>{ui.quiz=i;showQuiz();$("quiz-box").scrollIntoView({behavior:"smooth",block:"start"})};
  if(ui.quiz===i||save.done[L[i].id]){
    if(save.done[L[i].id]&&ui.quiz!==i){ui.answers={};L[i].quiz.forEach((q,k)=>ui.answers[k]=q.a)}
    showQuiz();
  }
  $("quiz-box").addEventListener("click",e=>{const b=e.target.closest(".opt");if(!b)return;ui.answers[+b.dataset.q]=+b.dataset.o;showQuiz()});
}

document.querySelector("nav").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;ui.view=b.dataset.v;ui.lesson=null;ui.quiz=null;ui.answers={};location.hash=ui.view;render()});
$("view").addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(!b)return;ui.view="today";ui.lesson=+b.dataset.open;ui.quiz=null;ui.answers={};render();window.scrollTo(0,0)});
addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(["today","library","progress"].includes(h)&&h!==ui.view){ui.view=h;ui.lesson=null;render()}});

const h=location.hash.slice(1);
if(["today","library","progress"].includes(h))ui.view=h;
render();

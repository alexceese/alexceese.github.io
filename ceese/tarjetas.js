/*
  TARJETAS · el "Anki" del reto, dentro de la web
  ─────────────────────────────────────────────
  - Repaso espaciado: las que fallas vuelven pronto; las que sabes, tardan más.
  - Temporizador con pausa (se pausa solo si sales de la página).
  - Todo se guarda en el propio dispositivo.
*/
(()=>{
const KEY="ceese-tarjetas";
// Palabras nuevas del día: empiezan altas y bajan hasta el último día ([inicio, fin]).
const NUEVAS_DIA=(ruta,dia)=>{const R=window.RETO||{}, N=R.dias||30, n=(R.rutas&&R.rutas[ruta]&&R.rutas[ruta].nuevas)||10;
  if(!Array.isArray(n)) return n; const [a,b]=n; return Math.max(b,Math.round(a-(a-b)*(Math.min(dia,N)-1)/Math.max(1,N-1)))};
const PREMIO=dia=>{const R=window.RETO||{}, N=R.dias||30, p=R.premios&&R.premios[N]; return dia>=N&&p&&p.codigo?p:null};
const DAY=()=>{const n=new Date();return Math.floor((n-n.getTimezoneOffset()*60000)/864e5)};

/* Mazos → tarjetas con id estable */
const deck=(arr,p)=>(arr||[]).map((c,i)=>({id:p+i,en:c[0],es:c[1],ej:c[2]||"",ejEs:c[3]||""}));
const MAZOS={basico:()=>deck(window.MAZO_BASICO,"b"), phrasal:()=>deck(window.MAZO_PHRASAL,"p"), intermedio:()=>deck(window.MAZO_INTERMEDIO,"i")};
// Palabras que el alumno guarda desde las minihistorias ("Añadir a mis tarjetas")
const MIAS=()=>Object.entries((D&&D.u)||{}).map(([id,c])=>Object.assign({id},c));
const ALL=()=>Object.values(MAZOS).flatMap(f=>f()).concat(MIAS());
// Orden de las tarjetas nuevas según el nivel: ["basico:45","phrasal"] = básico desde la 46ª, luego phrasal verbs
const SECUENCIA=ruta=>{
  const r=(window.RETO&&window.RETO.rutas&&window.RETO.rutas[ruta])||{};
  return (r.mazos||["basico","phrasal"]).flatMap(m=>{const [n,desde]=m.split(":");return (MAZOS[n]?MAZOS[n]():[]).slice(+desde||0)});
};

let D; const load=()=>{try{D=JSON.parse(localStorage.getItem(KEY))}catch(e){} D=D||{c:{},hoy:{}}; if(!D.c)D.c={}; if(!D.hoy)D.hoy={}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};

/* Estilos (misma hoja que el resto del reto) */
const css=`
.tj{position:fixed;inset:0;background:var(--bg,#fff);z-index:9;display:flex;flex-direction:column;padding:max(14px,env(safe-area-inset-top)) clamp(22px,6vw,72px) max(18px,env(safe-area-inset-bottom))}
.tj[hidden]{display:none}
.tj-top{display:flex;justify-content:space-between;align-items:center}
.tj-top button{font-size:14px;font-weight:300;color:var(--mute);padding:12px 0}
.tj-top button:hover{color:var(--ink)}
.tj-clock{display:flex;align-items:center;gap:12px}
.tj-time{font-size:17px;font-weight:400;font-variant-numeric:tabular-nums;letter-spacing:.02em;color:var(--ink)}
.tj-pp{display:grid;place-items:center;width:40px;height:40px;border:1px solid var(--rule);border-radius:50%;padding:0!important;color:var(--ink)!important}
.tj-pp svg{width:14px;height:14px;fill:currentColor}
.tj-count{text-align:center;font-size:13px;font-weight:300;color:var(--mute);margin:4px 0 0;letter-spacing:.02em}
.tj-count b{font-weight:400;color:var(--ink)}
.tj-card{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;max-width:620px;width:100%;margin:0 auto;transition:filter .3s,opacity .3s}
.tj.paused .tj-card{filter:blur(10px);opacity:.25;pointer-events:none}
.tj-en{font-weight:500;font-size:clamp(38px,8vw,64px);line-height:1.1;letter-spacing:-.02em;margin:0}
.tj-say{margin-top:14px;width:44px;height:44px;border-radius:50%;border:1px solid var(--rule);display:grid;place-items:center;color:var(--mute)}
.tj-say:hover{color:var(--ink);border-color:var(--mute)}
.tj-say svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.3}
.tj-slot{display:grid;place-items:center;margin-top:22px;min-height:64px;width:100%}
.tj-slot>*{grid-area:1/1}
.tj-hint{font-size:14px;font-weight:300;color:var(--mute);padding:10px;border-bottom:1px solid var(--rule)}
.tj-hint:hover{color:var(--ink)}
.tj-ej{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:clamp(20px,2.4vw,24px);margin:0;line-height:1.4}
.tj-off{visibility:hidden}
.tj-back{margin-top:22px;padding-top:24px;border-top:1px solid var(--rule);width:100%}
.tj-es{font-size:clamp(22px,3vw,28px);font-weight:500;margin:0;letter-spacing:-.01em}
.tj-tr{font-size:15px;font-weight:300;color:var(--mute);margin:10px 0 0}
.tj-err{position:absolute;left:clamp(22px,6vw,72px);bottom:max(6px,env(safe-area-inset-bottom));font-size:13px;font-weight:300;letter-spacing:.03em;color:var(--mute);padding:10px 0}
.tj{padding-bottom:max(46px,calc(env(safe-area-inset-bottom) + 40px))!important}
.tj-err:hover{color:var(--ink)}
.tj-foot{max-width:620px;width:100%;margin:0 auto}
.tj-foot{height:58px;display:flex;align-items:center;justify-content:center}
.tj-show{font-size:15px;letter-spacing:.03em;padding:12px 0;border-bottom:1px solid var(--ink);transition:opacity .3s}
.tj-show:hover{opacity:.55}
.tj-ans{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%}
.tj-ans button{height:58px;padding:0 4px;border:0!important;border:1px solid var(--rule);font-size:14px;line-height:1.3;transition:border-color .2s}
.tj-ans button:hover{opacity:.55}
.tj-ans small{display:block;font-size:11.5px;font-weight:300;color:var(--mute);margin-top:8px}
.tj-ans .g span{border-bottom:1px solid var(--ink);padding-bottom:3px}
.tj-ans button:first-child{color:var(--mute)}
.tj-pause{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;pointer-events:none}
.tj-pause[hidden]{display:none}
.tj-pause p{margin:0 0 6px;font-size:clamp(24px,3vw,32px);font-weight:500}
.tj-pause span{font-size:14px;font-weight:300;color:var(--mute)}
.tj-end{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.tj-end h2{margin:0}
.tj-end .q{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:clamp(19px,2.2vw,24px);margin:16px 0 36px}
.tj-end .go{font-size:15px;letter-spacing:.03em;padding:14px 0;border-bottom:1px solid var(--ink)}
@media (max-width:420px){.tj-ans button{font-size:13px}}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const el=document.createElement("div");el.className="tj";el.hidden=true;
el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");el.setAttribute("aria-label","Tarjetas");
document.body.appendChild(el);

const I={
  play:'<svg viewBox="0 0 14 14"><path d="M3 1.5v11l9-5.5z"/></svg>',
  pause:'<svg viewBox="0 0 14 14"><rect x="2.5" y="1.5" width="3" height="11"/><rect x="8.5" y="1.5" width="3" height="11"/></svg>',
  say:'<svg viewBox="0 0 24 24"><path d="M5 9.5h3l4-3.5v12l-4-3.5H5z"/><path d="M15.5 9.5a3.5 3.5 0 0 1 0 5"/><path d="M17.8 7.3a6.6 6.6 0 0 1 0 9.4"/></svg>',
};

/* Voz del navegador (sin archivos de audio) */
let voice=null;
const pickVoice=()=>{const vs=speechSynthesis.getVoices();voice=vs.find(v=>/en[-_]US/i.test(v.lang)&&/Samantha|Google|Natural/i.test(v.name))||vs.find(v=>/^en[-_]/i.test(v.lang))||null};
if("speechSynthesis" in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
const say=t=>{if(!("speechSynthesis" in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-US";if(voice)u.voice=voice;u.rate=.85;speechSynthesis.speak(u)};

/* Sesión */
let S=null, tick=null;
const fmt=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const ivlTxt=d=>d<1?"<10 min":d<30?Math.round(d)+" d":Math.round(d/30)+" m";

function buildQueue(ruta,dia){
  const today=DAY(), all=ALL(), byId={};all.forEach(c=>byId[c.id]=c);
  const due=Object.keys(D.c).filter(id=>byId[id]&&D.c[id].d<=today).map(id=>byId[id]);
  due.sort(()=>Math.random()-.5);
  const pool=SECUENCIA(ruta);
  const left=Math.max(0,NUEVAS_DIA(ruta,dia)-(D.hoy.nuevas||0));
  // El último día, la única palabra nueva es el código de la entrada de Alex
  const pr=PREMIO(dia);
  // Se presenta como una palabra normal: que es el código se descubre al terminar el día, en el inicio.
  const fresh=pr?(D.hoy.nuevas?[]:[{id:"code",en:pr.codigo.toLowerCase(),es:pr.es||"",ej:pr.ej||"",ejEs:pr.ejEs||""}])
                  :MIAS().filter(c=>!D.c[c.id]).concat(pool.filter(c=>!D.c[c.id]).slice(0,left));
  // Mezcla: una nueva cada pocos repasos
  const q=[];let i=0,j=0;
  while(i<due.length||j<fresh.length){ if(j<fresh.length&&(q.length%3===0||i>=due.length))q.push(fresh[j++]);else q.push(due[i++]); }
  return q;
}

function counts(){
  let n=0,r=0;S.q.forEach(c=>{const s=D.c[c.id];if(!s)n++;else r++});
  return '<b>'+n+'</b> nuevas · <b>'+r+'</b> repasos';
}

function previews(c){
  const s=D.c[c.id];
  if(!s||s.s!=="rev") return ["<1 min","<10 min",s&&s.step?"1 d":"<10 min"];
  const e=s.e,i=s.i;return ["<10 min",ivlTxt(Math.max(i+1,i*1.2)),ivlTxt(Math.max(i+1,i*e))];
}

function answer(g){
  const c=S.q.shift(), today=DAY();
  if(c.id==="code"){D.hoy.nuevas=1;save();return next()}
  D.hist=D.hist||{}; D.hist[today]=(D.hist[today]||0)+1;
  let s=D.c[c.id];
  if(!s){s=D.c[c.id]={s:"learn",step:0,i:0,e:2.5,d:today};D.hoy.nuevas=(D.hoy.nuevas||0)+1}
  const again=(pos)=>{S.q.splice(Math.min(pos,S.q.length),0,c)};
  if(s.s!=="rev"){
    if(g===1){s.step=0;again(3)}
    else if(g===2){again(5)}
    else if(g===3){ if(s.step>=1){s.s="rev";s.i=s.relearn?1:1;s.d=today+1;delete s.relearn} else {s.step=1;again(7)} }
  } else {
    if(g===1){s.e=Math.max(1.3,s.e-.2);s.s="learn";s.step=0;s.relearn=1;again(3)}
    else{
      if(g===2){s.e=Math.max(1.3,s.e-.15);s.i=Math.max(s.i+1,s.i*1.2)}
      if(g===3){s.i=Math.max(s.i+1,s.i*s.e)}
      s.i=Math.round(s.i);s.d=today+s.i;
    }
  }
  save(); next();
}

function renderCard(){
  const c=S.q[0]; S.shown=false; S.hint=false;
  el.querySelector(".tj-count").innerHTML=counts();
  const card=el.querySelector(".tj-card");
  // Todo ocupa su sitio desde el principio: al revelar, nada se mueve.
  card.innerHTML='<p class="tj-en"></p><button type="button" class="tj-say" aria-label="Escuchar">'+I.say+'</button>'+
    '<div class="tj-slot">'+(c.ej?'<button type="button" class="tj-hint">Ver pista</button><p class="tj-ej tj-off"></p>':'')+'</div>'+
    '<div class="tj-back tj-off"><p class="tj-es"></p><p class="tj-tr"></p></div>';
  card.querySelector(".tj-en").textContent=c.en;
  card.querySelector(".tj-say").onclick=()=>say(c.en);
  if(c.ej){
    const h=card.querySelector(".tj-hint"), ej=card.querySelector(".tj-ej");
    ej.textContent=c.ej;
    h.onclick=()=>{S.hint=true;h.classList.add("tj-off");h.disabled=true;ej.classList.remove("tj-off");say(c.ej)};
  }
  card.querySelector(".tj-es").textContent=c.es;
  card.querySelector(".tj-tr").textContent=c.ejEs||"";
  el.querySelector(".tj-err").onclick=()=>{ if(!window.reportarError) return; setPaused(true);
    reportarError("Tarjeta: "+c.en+" → "+c.es+(c.ej?" ("+c.ej+" → "+c.ejEs+")":"")) };
  const foot=el.querySelector(".tj-foot");
  foot.innerHTML='<button type="button" class="tj-show">Mostrar respuesta</button>';
  foot.firstChild.onclick=reveal;
}

function reveal(){
  if(S.shown||!S.q.length) return; S.shown=true;
  const c=S.q[0], card=el.querySelector(".tj-card");
  const h=card.querySelector(".tj-hint"), ej=card.querySelector(".tj-ej");
  if(h){h.classList.add("tj-off");h.disabled=true} if(ej)ej.classList.remove("tj-off");
  card.querySelector(".tj-back").classList.remove("tj-off");
  const p=previews(c), names=["Otra vez","Difícil","Bien"];
  const foot=el.querySelector(".tj-foot");
  foot.innerHTML='<div class="tj-ans">'+names.map((n,i)=>'<button type="button" data-g="'+(i+1)+'"'+(i===2?' class="g"':'')+'><span>'+n+'</span><small>'+p[i]+'</small></button>').join("")+'</div>';
  foot.querySelectorAll("button").forEach(b=>b.onclick=()=>answer(+b.dataset.g));
}

function next(){ if(!S.q.length) return finish("cards"); renderCard(); }

function setPaused(p){
  if(!S||S.ended) return; S.paused=p; el.classList.toggle("paused",p);
  el.querySelector(".tj-pause").hidden=!p;
  const b=el.querySelector(".tj-pp"); b.innerHTML=p?I.play:I.pause; b.setAttribute("aria-label",p?"Seguir":"Pausar");
  S.last=Date.now(); persist();
}
function persist(){ if(S){D.hoy.rest=S.rest;save()} }

function loop(){
  if(!S||S.paused||S.ended) {if(S)S.last=Date.now();return}
  const now=Date.now(); S.rest-=(now-S.last)/1000; S.last=now;
  el.querySelector(".tj-time").textContent=fmt(S.rest);
  if(Math.floor(S.rest)%5===0) persist();
  if(S.rest<=0) finish("time");
}

function finish(why){
  if(S.ended) return; S.ended=true; clearInterval(tick);
  D.hoy.rest=Math.max(0,S.rest); D.hoy.done=true; save();
  const total=Object.keys(D.c).length;
  el.innerHTML='<div class="tj-top"><span></span><span></span></div><div class="tj-end"><h2></h2><p class="q"></p><button type="button" class="go">Volver al día</button></div>';
  el.querySelector("h2").textContent=why==="time"?"Tiempo cumplido.":why==="ya"?"Hoy ya está hecho.":"No quedan tarjetas por hoy.";
  el.querySelector(".q").textContent=total+(total===1?" palabra vista":" palabras vistas")+" hasta ahora.";
  el.querySelector(".go").onclick=close;
  const cb=S.onComplete; S.onComplete=null; cb&&cb();
}

function close(){
  if(S&&!S.ended){persist()}
  clearInterval(tick); if("speechSynthesis" in window)speechSynthesis.cancel();
  el.hidden=true; el.innerHTML=""; const c=S&&S.onClose; S=null; c&&c();
}

function open({ruta,dia,minutos,onComplete,onClose}){
  load();
  const today=DAY();
  if(D.hoy.day!==today) D.hoy={day:today,nuevas:0,rest:minutos*60,done:false};
  if(D.hoy.rest==null) D.hoy.rest=minutos*60;
  save();
  S={q:buildQueue(ruta,dia),rest:D.hoy.rest,paused:false,ended:false,last:Date.now(),onComplete,onClose};
  el.innerHTML='<div class="tj-top"><button type="button" class="tj-x">← Salir</button><div class="tj-clock"><span class="tj-time"></span><button type="button" class="tj-pp" aria-label="Pausar">'+I.pause+'</button></div></div>'+
    '<p class="tj-count"></p><div class="tj-card"></div><div class="tj-pause" hidden><p>En pausa</p><span>Pulsa ▶ para seguir</span></div><div class="tj-foot"></div><button type="button" class="tj-err">¿Algún error?</button>';
  el.querySelector(".tj-x").onclick=close;
  el.querySelector(".tj-pp").onclick=()=>setPaused(!S.paused);
  el.querySelector(".tj-time").textContent=fmt(S.rest);
  el.hidden=false;
  if(D.hoy.done||S.rest<=0){return finish("ya")}
  next();
  clearInterval(tick); tick=setInterval(loop,250);
}

document.addEventListener("visibilitychange",()=>{ if(S&&!S.ended&&document.hidden) setPaused(true) });
addEventListener("pagehide",persist);
addEventListener("keydown",e=>{
  if(!S||S.ended||el.hidden) return;
  if(e.key==="Escape") return close();
  if(S.paused) { if(e.key===" "){e.preventDefault();setPaused(false)} return }
  if(e.key===" "||e.key==="Enter"){e.preventDefault(); if(!S.shown) reveal(); else answer(3)}
  else if(S.shown&&/^[1-3]$/.test(e.key)) answer(+e.key);
  else if(!S.shown&&e.key.toLowerCase()==="p"){const h=el.querySelector(".tj-hint");h&&h.click()}
});

function addMia(c){load(); D.u=D.u||{}; const id="u:"+c.en.toLowerCase(); if(!D.u[id]){D.u[id]={en:c.en,es:c.es,ej:c.ej||"",ejEs:c.ejEs||""};save()} return id}
function hasWord(en){load(); const k=en.toLowerCase(); if(D.u&&D.u["u:"+k]) return "mia";
  const hit=Object.values(MAZOS).flatMap(f=>f()).find(c=>c.en.toLowerCase().replace(/^to /,"").replace(/\s*\(.*\)/,"")===k.replace(/^to /,""));
  return hit&&D.c[hit.id]?"vista":""}
window.Tarjetas={open, add:addMia, tiene:hasWord, hist:()=>{load();return D.hist||{}}, vistas:()=>{load();return Object.keys(D.c).length}, day:DAY, estado:()=>{load();return D.hoy.day===DAY()?D.hoy:{}}, reset:()=>{localStorage.removeItem(KEY)}};
})();

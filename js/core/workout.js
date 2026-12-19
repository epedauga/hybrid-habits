// HYBRID HABITS — js/core/workout.js
const LOG_KEY = "nba_bar_log_v1";
const PLAN_KEY = "nba_plan_mode_v1";
let planMode = localStorage.getItem(PLAN_KEY) || "full";
if(!PLAN_ORDER.includes(planMode)) planMode = "full";

function getLog(){ try{ return JSON.parse(localStorage.getItem(LOG_KEY)) || {}; }catch(e){ return {}; } }
function logEntry(key){ return getLog()[key] || null; }
function writeLog(key, patch){
  const l=getLog();
  l[key]=Object.assign({}, l[key], patch);
  localStorage.setItem(LOG_KEY, JSON.stringify(l));
}

function weekDate(d){
  const todayNum = new Date().getDay() || 7;
  const dt = new Date();
  dt.setDate(dt.getDate() + (d - todayNum));
  return dt;
}
function dateKeyForChip(d){ return dateKeyFromDate(weekDate(d)); }
function dayOffset(d){
  const todayNum = new Date().getDay() || 7;
  return d - todayNum;
}

function barHistory(){
  const offsets=[];
  for(let i=1;i<=7;i++){
    const dt=new Date(); dt.setDate(dt.getDate()-i);
    const e=logEntry(dateKeyFromDate(dt));
    if(e && e.bar) offsets.push(i);
  }
  return offsets;
}

function shortBlocks(d){
  const full=routine[d];
  const head=full.filter(b=>b.key==="casa"||b.key==="basquet");
  const focus=full.find(b=>b.type==="focus");
  return head.concat([encendidoLite], shortCalistenia[d]||[], focus?[focus]:[]);
}
function liteBlocks(d){
  const full=routine[d];
  return full.filter(b=>b.key==="casa"||b.key==="basquet").concat([mantenimientoBlock]);
}

/* Bloque de fin de semana en modo Smart: full body o mantenimiento */
function weekendSmartBlocks(d){
  const base = routine[d];
  const head = base.filter(b => b.key==="casa" || b.key==="basquet");
  const h = barHistory();
  const count = h.length;
  const gap = count ? Math.min.apply(null,h) : 99;

  if(count >= 3){
    /* Ya cumpliste la cuota semanal → mantenimiento */
    return head.concat([mantenimientoBlock]);
  }
  if(gap >= 4){
    /* Hueco grande → full body con badge CLAVE */
    return head.concat([weekendFullBody, weekendFocus]);
  }
  /* Hueco razonable → full body normal */
  return head.concat([weekendFullBody, weekendFocus]);
}

function dayInfo(d){
  if(planMode==="fixed3"){
    const active=[1,3,5].includes(d);
    return { active, tag:"3 FIJOS", known:true, force:false,
      reason: active
        ? `Patrón fijo LUN-MIÉ-VIE: sesión corta de barra, series recortadas y sin potencia.`
        : (d>5 ? `Patrón fijo: fin de semana libre. Si querés moverte, hacé el full body de emergencia del modo Smart.`
              : `Patrón fijo: hoy solo Básquet + mantenimiento de 4'. Se sostiene el hábito sin acumular fatiga de codo.`) };
  }

  if(planMode!=="smart") return {active:true, tag:"", reason:"", known:true, force:false};

  const off = dayOffset(d);

  /* Días pasados: mirar el log */
  if(off < 0){
    const e = logEntry(dateKeyForChip(d));
    if(e && e.bar) return {active:true, tag:"HECHO", known:true, reason:`Sesión registrada (${e.n||"?"} de ${e.t||"?"} ejercicios). Cuenta para la cuota semanal.`};
    if(e) return {active:false, tag:"MANTEN.", known:true, reason:`Día de mantenimiento registrado. No suma cuota, pero cortó bien la racha: eso también entrena.`};
    return {active:false, tag:"SIN DATO", known:false, reason:`No hay calistenia marcada ese día. Si entrenaste, completá los boxes: la recomendación se calcula con eso.`};
  }

  /* Días futuros: proyección */
  if(off > 0){
    if(d > 5) return {active:true, tag:"PROYECCIÓN", known:true, reason:`Proyección fin de semana: full body de emergencia si hace falta, o descanso.`};
    const active=[1,3,5].includes(d);
    return {active, tag:"PROYECCIÓN", known:true, reason:`Proyección: se recalcula cada mañana según lo que vayas marcando.`};
  }

  /* Hoy: decisión real */
  const h = barHistory();
  const count = h.length;
  const gap = count ? Math.min.apply(null,h) : 99;

  if(count >= 3) return {active:false, tag:"CUOTA OK", known:true,
    reason:`${count} sesiones de barra en 7 días: cuota cumplida. Hoy descanso o mantenimiento ligero, que el tendón cobra después.`};
  if(gap >= 4) return {active:true, tag:"CLAVE", force:true, known:true,
    reason:`Hace ${gap>=8?"más de una semana":gap+" días"} que no tocás la barra. Hoy full body aunque sea fin de semana: con este hueco el muscle-up no avanza, retrocede.`};
  if(gap <= 1) return {active:false, tag:"RECUPERA", known:true,
    reason:`Ayer hubo tracción. Hoy el codo se adapta: descanso o caminata. Entrenar seguido sin descanso no es disciplina, es préstamo con interés.`};
  return {active:true, tag:"HOY", known:true,
    reason:`${gap} días desde tu última barra y ${count} de 3 sesiones en 7 días. Espaciado ideal: toca sesión.`};
}

function dayBlocks(d){
  if(planMode==="full") return routine[d];
  if(planMode==="fixed3" && d>5) return routine[d];
  if(planMode==="smart" && d>5) return weekendSmartBlocks(d);
  const info = dayInfo(d);
  const base = info.active ? shortBlocks(d) : liteBlocks(d);
  return info.reason ? [{key:"rec",block:"Recomendación",sub:info.tag,meta:"Hoy",type:"focus",items:[info.reason]}].concat(base) : base;
}
function dayMinutes(d){ let m=0; dayBlocks(d).forEach(s=>{const x=s.meta.match(/(\d+)\s*min/i); if(x)m+=parseInt(x[1]);}); return m; }
function idsForDay(d){
  const set={};
  dayBlocks(d).forEach(s=>{ if(s.type==="focus")return; s.items.forEach((_,i)=>{ set[`d${d}-${s.key}-i${i}`]=true; }); });
  return set;
}
function isReduceOn(){ return planMode!=="full"; }

const DAYS = ["LUN","MAR","MIÉ","JUE","VIE","SÁB","DOM"];
const DAYS_SHORT = ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"];
const MODULE_NAMES = { workout:'RUTINA', nutrition:'NUTRICIÓN', sleep:'SUEÑO', timer:'TIMER' };
const KEY = "nba_workout_pro_v48";
const SLEEP_KEY = "nba_sleep_data_v2";
const TIMER_KEY = "nba_timer_cfg_v10";

let currentMode = sessionStorage.getItem('lastMode') || 'workout';
let nutritionOption = localStorage.getItem('nutritionOption') || 'B';
let currentDay = new Date().getDay() || 7;
let today = currentDay;

function pad2(n){ return String(n).padStart(2,'0'); }
function dateKeyFromDate(d){ return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`; }
function defaultNightKey(){
  const now = new Date();
  if(now.getHours() < 12){ now.setDate(now.getDate() - 1); }
  return dateKeyFromDate(now);
}

function getSleepData(){ try { return JSON.parse(localStorage.getItem(SLEEP_KEY)) || {nights:[]}; } catch(e){ return {nights:[]}; } }
function saveSleepData(d){ localStorage.setItem(SLEEP_KEY, JSON.stringify(d)); }
function getNightByKey(key){ return getSleepData().nights.find(n=>n.date===key); }
function formatDuration(m){ const h=Math.floor(m/60); const mm=m%60; return h>0?`${h}h ${mm}m`:`${mm}m`; }
function calculateDuration(b,w){ const [bh,bm]=b.split(':').map(Number); const [wh,wm]=w.split(':').map(Number); let bd=bh*60+bm, wk=wh*60+wm; if(wk<=bd) wk+=1440; return wk-bd; }
function getSleepStats(){ const d=getSleepData(); const last=d.nights.slice(-7); if(!last.length) return {avg:0,count:0,best:0,debt:0}; const tot=last.reduce((s,n)=>s+n.duration,0); const avg=Math.round(tot/last.length); const best=Math.max(...last.map(n=>n.duration)); const debt=Math.max(0,Math.round((450*last.length-tot)/60*10)/10); return {avg,count:last.length,best,debt}; }
function getLast7Nights(){ const d=getSleepData(); const out=[]; for(let i=6;i>=0;i--){ const dt=new Date(); dt.setDate(dt.getDate()-i); const key=dateKeyFromDate(dt); const night=d.nights.find(n=>n.date===key); out.push({date:key,label:DAYS_SHORT[(dt.getDay()+6)%7],num:dt.getDate(),night:night||null}); } return out; }
function renderQualityBars(level,cls){ const bars=[{h:7,a:level>=1},{h:13,a:level>=2},{h:19,a:level>=3}]; return `<div class="quality-bars">${bars.map((b,i)=>`<div class="quality-bar b${i+1} ${b.a?cls:''}"></div>`).join('')}</div>`; }
function parseItem(raw){ const parens=[]; const name=raw.replace(/\s*\(([^)]*)\)/g,(m,p)=>{parens.push(p.trim());return '';}).trim(); let sets=null,detail=null; for(const p of parens){ const s=p.match(/^(\d+)\s*[xX]\s*(.+)$/); if(s&&!sets){ const t=s[2].split(/,\s*|\s+\/\s+/); sets=`${s[1]}×${t[0].trim()}`; const rest=t.slice(1).join(', ').trim(); if(rest&&!detail) detail=rest; } else if(!detail){ detail=p; } } return {name,sets,detail}; }
function applyDeload(item){ return item.replace(/(\d+)\s*[xX]\s*(\d+)/g,(m,s,r)=>`${Math.max(1,Math.floor(s/2))}x${Math.max(1,Math.floor(r/2))}`); }
function dayStats(d){ let total=0,done=0; document.querySelectorAll(`#content .item input[type="checkbox"]`).forEach(cb=>{ if(cb.id.startsWith(`d${d}-`)){ total++; if(cb.checked)done++; } }); return {total,done}; }

function getDayTheme(d){
  const blocks = dayBlocks(d);
  if(!blocks || !blocks.length) return 'Descanso';
  const cal = blocks.find(b => b.key==='calistenia');
  if(cal) return cal.sub;
  const first = blocks.find(b => b.type === 'normal');
  return first ? first.sub : blocks[0].sub;
}

function syncBarLog(d){
  const secs = dayBlocks(d);
  const bar = secs.find(s=>s.counts);
  const key = dateKeyForChip(d);
  if(!bar){ writeLog(key,{bar:false}); return; }
  const prefix = `d${d}-${bar.key}-`;
  let total=0, done=0;
  document.querySelectorAll(`#content .item input[type="checkbox"]`).forEach(cb=>{
    if(cb.id.startsWith(prefix)){ total++; if(cb.checked) done++; }
  });
  if(!total) return;
  writeLog(key, { bar: done/total >= 0.5, n:done, t:total, mode:planMode, ts:Date.now() });
}

// HYBRID HABITS — js/app.js
function setPlan(mode){
  if(!PLAN_ORDER.includes(mode)) return;
  planMode = mode;
  localStorage.setItem(PLAN_KEY, planMode);
  syncPlanCard();
  saveState();
  render();
  broadcast();
  const msg = {full:"5 días · calistenia completa", fixed3:"3 fijos · LUN-MIÉ-VIE", smart:"Smart · se ajusta solo (incluye fines de semana)"};
  toast(msg[mode]);
}

function syncPlanCard(){
  const card = document.getElementById('planCard');
  const pill = document.getElementById('planPill');
  const idx = PLAN_ORDER.indexOf(planMode);
  if(pill) pill.style.transform = `translateX(${idx * 100}%)`;
  document.querySelectorAll('.plan-seg').forEach(seg => {
    seg.classList.toggle('active', seg.dataset.plan === planMode);
  });
  const meta = PLAN_META[planMode];
  document.getElementById('planIcon').setAttribute('href', meta.icon);
  let sub = meta.sub;
  if(planMode === "smart"){
    const todayNum = new Date().getDay() || 7;
    const i = dayInfo(todayNum);
    const isWeekend = todayNum > 5;
    if(isWeekend){
      sub = i.active ? `Hoy → <strong>full body de emergencia</strong> (tirón + empuje + pierna + core)` : `Hoy → <strong>descanso o mantenimiento</strong> (ya cumpliste la cuota)`;
    } else {
      sub = `Hoy → <strong>${i.active ? "sesión corta de barra" : "mantenimiento de 4'"}</strong>`;
    }
  }
  document.getElementById('planSub').innerHTML = sub;
  card.classList.toggle('on', planMode !== "full");
}

function setMode(mode,btn){
  currentMode=mode;
  sessionStorage.setItem('lastMode', mode);
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  if(btn) btn.classList.add('active');
  else { const map={workout:'navWorkout',nutrition:'navNutrition',sleep:'navSleep',timer:'navTimer'}; if(map[mode]) document.getElementById(map[mode]).classList.add('active'); }
  document.body.classList.remove('mode-nutrition','mode-economy','mode-sleep','mode-timer');
  document.getElementById('planCard').style.display=mode==='workout'?'block':'none';
  document.getElementById('nutritionCard').style.display=mode==='nutrition'?'flex':'none';
  document.getElementById('sleepQuickCard').style.display=mode==='sleep'?'flex':'none';
  document.getElementById('tabsContainer').style.display=mode==='workout'?'block':'none';
  const iconMap={workout:'#i-barbell',nutrition:'#i-apple',sleep:'#i-moon',timer:'#i-timer'};
  document.getElementById('header-icon').setAttribute('href',iconMap[mode]);
  document.getElementById('moduleBadge').textContent = MODULE_NAMES[mode];
  if(mode==='nutrition'){ document.body.classList.add('mode-nutrition'); if(nutritionOption==='A') document.body.classList.add('mode-economy'); document.getElementById('nutriOptionSwitch').checked=(nutritionOption==='A'); updateNutritionToggleUI(); }
  else if(mode==='sleep'){ document.body.classList.add('mode-sleep'); selectedSleepDate=dateKeyFromDate(new Date()); updateSleepStatus(); }
  else if(mode==='timer'){ document.body.classList.add('mode-timer'); }
  render();
}
function toggleNutritionOption(){ nutritionOption=document.getElementById('nutriOptionSwitch').checked?'A':'B'; localStorage.setItem('nutritionOption',nutritionOption); if(nutritionOption==='A'){document.body.classList.add('mode-economy');toast('Modo Ahorro');} else {document.body.classList.remove('mode-economy');toast('Modo Full');} updateNutritionToggleUI(); render(); }
function updateNutritionToggleUI(){ const p=nutritionPlan[nutritionOption]; document.getElementById('nutriToggleLabel').textContent=p.name; document.getElementById('nutriToggleSub').textContent=p.sub; }
function render(){ if(currentMode==='nutrition') renderNutrition(); else if(currentMode==='sleep') renderSleep(); else if(currentMode==='timer') renderTimer(); else renderWorkout(); }

function renderTabs(){
  const todayNum = new Date().getDay() || 7;
  const saved = JSON.parse(localStorage.getItem(KEY)||'{}');
  document.getElementById('tabs').innerHTML = DAYS.map((n,i) => {
    const d = i + 1;
    const dt = weekDate(d);
    let cls = 'day-chip';
    if(d === currentDay) cls += ' active';
    if(d === todayNum) cls += ' today';
    else if(d < todayNum) cls += ' past';
    else cls += ' future';
    const valid = idsForDay(d);
    const daySaved = saved[`day_${d}`]||{};
    const total = Object.keys(valid).length;
    const done = Object.keys(daySaved).filter(k=>k.startsWith(`d${d}-`) && valid[k]).length;
    if(total > 0 && done === total) cls += ' done';
    const info = (planMode!=="full") ? dayInfo(d) : null;
    let dot = `<span class="chip-name" style="font-size:0.44rem;opacity:0">·</span>`;
    if(info && info.active){
      if(d > 5) dot = `<span class="chip-name" style="font-size:0.44rem;color:var(--red);margin-top:1px">${info.force?'CLAVE':'FB'}</span>`;
      else dot = `<span class="chip-name" style="font-size:0.44rem;color:var(--red);margin-top:1px">${info.force?'CLAVE':'3D'}</span>`;
    }
    return `<button class="${cls}" data-day="${d}" onclick="showDay(${d})">
      <span class="chip-name">${n}</span>
      <span class="chip-date">${dt.getDate()}</span>
      ${dot}
    </button>`;
  }).join('');
}

function showDay(d){ currentDay=d; document.querySelectorAll('.day-chip').forEach(t=>t.classList.toggle('active',+t.dataset.day===d)); window.scrollTo({top:0,behavior:'smooth'}); render(); }
function onCheck(){ saveState(); syncBarLog(currentDay); broadcast(); renderTabs(); const {total,done}=dayStats(currentDay); updateSecondaryStat('workout',{done,total,mins:dayMinutes(currentDay)}); }

function selectSleepDate(key){ selectedSleepDate = key; render(); const card=document.querySelector('.sleep-register-card'); if(card) card.scrollIntoView({behavior:'smooth',block:'center'}); }
function cancelSleepEdit(){ selectedSleepDate = dateKeyFromDate(new Date()); render(); toast('Formulario limpio'); }
function saveSleepEntry(){
  const b=document.getElementById('bedtimeInput').value; const w=document.getElementById('wakeTimeInput').value; const q=document.querySelector('input[name="sleepQuality"]:checked');
  if(!b||!w){ toast('Completa ambas horas'); return; } if(!q){ toast('Selecciona la calidad'); return; }
  const key=selectedSleepDate;
  const duration=calculateDuration(b,w); const entry={date:key,bedtime:b,wakeTime:w,duration,quality:q.value,timestamp:Date.now()};
  const data=getSleepData();
  const idx=data.nights.findIndex(n=>n.date===key);
  if(idx>=0) data.nights[idx]=entry; else data.nights.push(entry);
  data.nights.sort((a,c)=>a.date<c.date?-1:1);
  if(data.nights.length>30) data.nights=data.nights.slice(-30);
  saveSleepData(data);
  selectedSleepDate = dateKeyFromDate(new Date());
  updateSleepStatus(); render(); toast('Noche registrada');
}
function updateSleepStatus(){
  const ts=getNightByKey(defaultNightKey());
  const statusEl=document.getElementById('sleepStatus');
  const subEl=document.getElementById('sleepQuickSub');
  if(ts){
    const ql={good:'Óptima',fair:'Regular',poor:'Deficiente'}[ts.quality]||'';
    statusEl.classList.remove('empty');
    statusEl.innerHTML=`<svg><use href="#i-check"/></svg><span>${formatDuration(ts.duration)}</span>`;
    subEl.textContent=`${ts.bedtime} → ${ts.wakeTime} · ${ql}`;
  } else {
    statusEl.classList.add('empty');
    statusEl.innerHTML=`<svg><use href="#i-moon"/></svg><span>Pendiente</span>`;
    subEl.textContent='Sin registro';
  }
}

document.getElementById('resetBtn').addEventListener('click',()=>{
  if(currentMode==='workout'){
    document.querySelectorAll(`#content .item input[type="checkbox"]`).forEach(cb=>cb.checked=false);
    saveState(); render(); renderTabs(); broadcast(); toast('Checks reiniciados');
  } else if(currentMode==='timer'){
    timerResetToDefaults();
  } else if(currentMode==='sleep'){
    selectedSleepDate = dateKeyFromDate(new Date());
    render();
    toast('Formulario limpio');
  } else if(currentMode==='nutrition'){
    toast('Plan fijo');
  }
});

let toastTimer; function toast(msg){ const t=document.getElementById('toast'); document.getElementById('toastMsg').textContent=msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),2200); }

function saveState(){
  if(currentMode!=='workout')return;
  const saved=JSON.parse(localStorage.getItem(KEY)||'{}');
  const dayChecks={};
  document.querySelectorAll('#content .item input[type="checkbox"]').forEach(cb=>{ if(cb.checked) dayChecks[cb.id]=true; });
  saved[`day_${currentDay}`]=dayChecks;
  saved.deload=planMode!=="full";
  saved.plan=planMode;
  localStorage.setItem(KEY,JSON.stringify(saved));
}
function loadStateForDay(d){
  if(currentMode!=='workout')return;
  const saved=JSON.parse(localStorage.getItem(KEY)||'{}');
  const dayChecks=saved[`day_${d}`]||{};
  document.querySelectorAll('#content .item input[type="checkbox"]').forEach(cb=>{ cb.checked=!!dayChecks[cb.id]; });
}

const CHANNEL='myworkouts-sync'; let syncing=false, bc=null;
if('BroadcastChannel' in window){ bc=new BroadcastChannel(CHANNEL); bc.onmessage=e=>{ if(e.data&&e.data.type==='state') applyRemoteState(e.data.payload); }; }
window.addEventListener('storage',e=>{ if(e.key===KEY&&e.newValue&&!syncing){ try{applyRemoteState(JSON.parse(e.newValue));}catch(_){} } });
function broadcast(){ if(!bc)return; const raw=localStorage.getItem(KEY); if(raw) bc.postMessage({type:'state',payload:JSON.parse(raw)}); }
function applyRemoteState(state){ syncing=true; try{ const p=PLAN_ORDER.includes(state.plan)?state.plan:(state.deload?"fixed3":"full"); if(p!==planMode){ planMode=p; localStorage.setItem(PLAN_KEY,p); syncPlanCard(); renderTabs(); } document.querySelectorAll('#content .item input[type="checkbox"]').forEach(cb=>{const should=!!(state[`day_${currentDay}`]&&state[`day_${currentDay}`][cb.id]); if(cb.checked!==should)cb.checked=should;}); if(currentMode==='workout') render(); } finally{ syncing=false; } }

timerState.countdownLeft=timerCfg.countdown;
syncPlanCard();
renderTabs();
setMode(currentMode,null);

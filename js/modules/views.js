// HYBRID HABITS — js/modules/views.js
function updateSecondaryStat(mode,data){
  const el=document.getElementById('statSecondary');
  if(mode==='nutrition'){ const t=data; el.innerHTML=`
    <div class="mini-macro"><span class="mm-label">P</span><div class="mm-bar"><div class="mm-fill" style="width:${Math.min(100,t.pro*4/t.kcal*100)}%"></div></div><span class="mm-val">${t.pro}g</span></div>
    <div class="mini-macro"><span class="mm-label">C</span><div class="mm-bar"><div class="mm-fill" style="width:${Math.min(100,t.car*4/t.kcal*100)}%"></div></div><span class="mm-val">${t.car}g</span></div>
    <div class="mini-macro"><span class="mm-label">G</span><div class="mm-bar"><div class="mm-fill" style="width:${Math.min(100,t.fat*9/t.kcal*100)}%"></div></div><span class="mm-val">${t.fat}g</span></div>`; }
  else if(mode==='sleep'){ const s=data; el.innerHTML=`
    <div class="stat-row"><span class="stat-row-label">Noches</span><span class="stat-row-value">${s.count}<small>/7</small></span></div>
    <div class="stat-row"><span class="stat-row-label">Deuda</span><span class="stat-row-value">${s.debt>0?s.debt+'h':'0h'}</span></div>`; }
  else if(mode==='timer'){ const s=data; el.innerHTML=`
    <div class="stat-row"><span class="stat-row-label">Modo</span><span class="stat-row-value">${s.modeLabel}</span></div>
    <div class="stat-row"><span class="stat-row-label">Total</span><span class="stat-row-value">${s.total}</span></div>`; }
  else { const d=data; el.innerHTML=`
    <div class="stat-row"><span class="stat-row-label">Ejercicios</span><span class="stat-row-value">${d.done}<small>/${d.total}</small></span></div>
    <div class="stat-row"><span class="stat-row-label">Duración</span><span class="stat-row-value">${d.mins}<small>min</small></span></div>`; }
}

function renderWorkout(){
  const content=document.getElementById('content');
  const info = (planMode!=="full") ? dayInfo(currentDay) : null;
  const {total,done}=dayStats(currentDay);
  const mins=dayMinutes(currentDay);
  const activeDay = !!(info && info.active);
  const isWeekend = currentDay > 5;
  const badgeText = activeDay ? (info.force ? "CLAVE" : (isWeekend ? "FB" : "3D")) : "";
  document.getElementById('statDay').textContent=DAYS[currentDay-1];
  document.getElementById('statLabel').textContent='HOY';
  document.getElementById('statTimeLabel').textContent='TIEMPO';
  updateSecondaryStat('workout',{done,total,mins});
  const tagDay = info ? ` · ${info.active?(isWeekend?'FULL BODY':'BARRA'):'MANTENIMIENTO'}` : '';
  let html=`<div class="day-head"><h2 class="day-title">Rutina del Día</h2><span class="day-date">${getDayTheme(currentDay)}${tagDay}</span></div>`;
  dayBlocks(currentDay).forEach((section)=>{
    const isFocus=section.type==='focus'; const icon=ICONS[section.key]||"#i-target";
    html+=`<div class="block ${isFocus?'focus':''}"><div class="block-head"><div class="block-title-group"><div class="block-icon"><svg width="19" height="19"><use href="${icon}"/></svg></div><div style="min-width:0;flex:1"><h3>${section.block}</h3><div class="sub">${section.sub}</div></div></div>${section.meta?`<span class="meta">${isFocus?'<svg width="13" height="13"><use href="#i-shield"/></svg>':''}${section.meta}</span>`:''}</div><div class="block-body">`;
    section.items.forEach((raw,iIdx)=>{
      const id=`d${currentDay}-${section.key}-i${iIdx}`; let item=raw, badge='';
      if(badgeText && section.counts) badge=`<span class="deload-badge">${badgeText}</span>`;
      if(isFocus){ html+=`<div class="focus-text"><svg width="16" height="16"><use href="#i-shield"/></svg><span>${item}</span></div>`; }
      else { const {name,sets,detail}=parseItem(item); html+=`<div class="item"><input type="checkbox" id="${id}" onchange="onCheck()"><label for="${id}"><span class="name">${name}${detail?` <span style="color:var(--muted);font-weight:500">(${detail})</span>`:''}</span>${badge}</label>${sets?`<span class="sets-badge">${sets}</span>`:''}</div>`; }
    });
    html+=`</div></div>`;
  });
  content.innerHTML=html;
  loadStateForDay(currentDay);
  renderTabs();
}

function renderNutrition(){
  const content=document.getElementById('content');
  const plan=nutritionPlan[nutritionOption]; const t=plan.total;
  document.getElementById('statDay').textContent=`${t.kcal}`;
  document.getElementById('statLabel').textContent='KCAL';
  document.getElementById('statTimeLabel').textContent='MACROS';
  updateSecondaryStat('nutrition',t);
  const tips=["Pesa los alimentos después de cocinarlos.","Bebe al menos 3 litros de agua al día.","Dormir 7-8h mejora la sensibilidad a la insulina.","Si tienes hambre, aumenta las verduras."];
  const tip=tips[Math.floor(Math.random()*tips.length)];
  let html=`<div class="day-head"><h2 class="day-title">Plan Alimenticio</h2><span class="day-date">${nutritionOption==='B'?'Mixta':'Económica'}</span></div>`;
  plan.meals.forEach(meal=>{
    html+=`<div class="meal-card"><div class="meal-header"><div class="meal-title-group"><div class="meal-icon"><svg width="18" height="18"><use href="#i-clock"/></svg></div><div style="min-width:0;flex:1"><div class="meal-title">${meal.title}</div><div class="meal-subtitle">${meal.time}</div></div></div><div class="meal-calories">${meal.macros.kcal} kcal</div></div><div class="meal-body">`;
    meal.items.forEach(it=>{ html+=`<div class="meal-item"><div class="meal-item-info"><div class="meal-item-name">${it.name}</div>${it.detail?`<div class="meal-item-detail">${it.detail}</div>`:''}</div><div class="meal-item-amount"><div class="meal-item-weight">${it.amount}</div><div class="meal-item-kcal">${it.kcal} kcal</div></div></div>`; });
    html+=`<div class="meal-macros"><span class="meal-macro-badge">P: ${meal.macros.pro}g</span><span class="meal-macro-badge">C: ${meal.macros.car}g</span><span class="meal-macro-badge">G: ${meal.macros.fat}g</span></div></div></div>`;
  });
  html+=`<div class="tip-card"><div class="tip-title"><svg width="13" height="13"><use href="#i-lightbulb"/></svg> Tip del día</div><div class="tip-text">${tip}</div></div>`;
  content.innerHTML=html;
}

let selectedSleepDate = dateKeyFromDate(new Date());

function renderSleep(){
  const content=document.getElementById('content');
  const stats=getSleepStats();
  const activeNight = getNightByKey(selectedSleepDate);
  const isEditing = !!activeNight;

  document.getElementById('statDay').textContent=stats.avg>0?formatDuration(stats.avg):'—';
  document.getElementById('statLabel').textContent='PROM';
  document.getElementById('statTimeLabel').textContent='SEMANAL';
  updateSecondaryStat('sleep',stats);

  const tips=["Dormir menos de 7h reduce la testosterona un 15%.","Evita pantallas 45 min antes de dormir.","Última comida 2-3h antes de acostarte.","Horarios regulares mejoran la eficiencia.","Cafeína: evita después de las 14h.","Dormir bien facilita la pérdida de grasa."];
  const tip=tips[Math.floor(Math.random()*tips.length)];

  const todaySleep = getNightByKey(defaultNightKey());
  const corr=[];
  if(todaySleep){
    if(todaySleep.duration<420) corr.push({icon:'#i-zap',text:`<strong>Recuperación reducida.</strong> ${formatDuration(todaySleep.duration)} de sueño. Prioriza técnica hoy.`});
    else if(todaySleep.duration>=450) corr.push({icon:'#i-trend',text:`<strong>Recuperación óptima.</strong> ${formatDuration(todaySleep.duration)}. Listo para alta intensidad.`});
    if(todaySleep.quality==='poor') corr.push({icon:'#i-moon',text:`<strong>Calidad deficiente.</strong> Reduce cafeína y pantallas antes de dormir.`});
  } else corr.push({icon:'#i-moon',text:`<strong>Sin registro.</strong> Registra tus horas para ver correlaciones.`});
  if(stats.debt>3) corr.push({icon:'#i-flame',text:`<strong>Deuda: ${stats.debt}h.</strong> Prioriza 8h esta noche.`});

  const todayNum = new Date().getDay() || 7;
  const now = new Date();
  let chipsHtml = '';
  DAYS.forEach((n, i) => {
    const d = i + 1;
    const dt = weekDate(d);
    const key = dateKeyFromDate(dt);
    const night = getNightByKey(key);
    const isActive = key === selectedSleepDate;
    const isToday = d === todayNum;
    const hasRecord = !!night;
    let cls = 'day-chip';
    if(isActive) cls += ' active';
    if(isToday) cls += ' today';
    else if(d < todayNum) cls += ' past';
    else cls += ' future';
    if(hasRecord) cls += ' done';
    chipsHtml += `<button class="${cls}" onclick="selectSleepDate('${key}')">
      <span class="chip-name">${n}</span>
      <span class="chip-date">${dt.getDate()}</span>
    </button>`;
  });

  const selDay = DAYS_SHORT[(new Date(selectedSleepDate+'T12:00:00').getDay()+6)%7];
  const selNum = new Date(selectedSleepDate+'T12:00:00').getDate();
  const statusText = isEditing
    ? `Editando ${selDay} ${selNum} · ${activeNight.bedtime}→${activeNight.wakeTime}`
    : `Nuevo registro · ${selDay} ${selNum}`;

  let html=`<div class="day-head"><h2 class="day-title">Control de Sueño</h2><span class="day-date">${stats.count} de 7 noches</span></div>
    <div class="sleep-register-card">
      <div class="sleep-register-title"><svg width="15" height="15"><use href="#i-moon"/></svg> Selecciona la noche</div>
      <div class="sleep-day-chips">${chipsHtml}</div>
      <div class="sleep-form-status ${isEditing?'editing':''}">${isEditing?'✎ ':'+ '}${statusText}</div>
      <div class="sleep-time-row"><div class="sleep-time-field"><label>Me acosté</label><input type="time" id="bedtimeInput" value="${activeNight?activeNight.bedtime:'23:30'}"></div><div class="sleep-time-field"><label>Me levanté</label><input type="time" id="wakeTimeInput" value="${activeNight?activeNight.wakeTime:'07:00'}"></div></div>
      <div class="sleep-quality-row"><label>Calidad del sueño</label><div class="sleep-quality-options">
        <div class="quality-option"><input type="radio" name="sleepQuality" id="q-good" value="good" ${activeNight&&activeNight.quality==='good'?'checked':''}><label for="q-good">${renderQualityBars(3,'active-good')}<span>Óptima</span></label></div>
        <div class="quality-option"><input type="radio" name="sleepQuality" id="q-fair" value="fair" ${activeNight&&activeNight.quality==='fair'?'checked':''}><label for="q-fair">${renderQualityBars(2,'active-fair')}<span>Regular</span></label></div>
        <div class="quality-option"><input type="radio" name="sleepQuality" id="q-poor" value="poor" ${activeNight&&activeNight.quality==='poor'?'checked':''}><label for="q-poor">${renderQualityBars(1,'active-poor')}<span>Deficiente</span></label></div>
      </div></div>
      <button class="sleep-save-btn" onclick="saveSleepEntry()">${isEditing?'Actualizar registro':'Guardar noche'}</button>
      ${isEditing?'<button class="sleep-cancel-btn" onclick="cancelSleepEdit()">Cancelar edición</button>':''}
    </div>
    <div class="sleep-timeline-card"><div class="sleep-timeline-title">Historial semanal</div><div class="sleep-timeline">`;

  const last7 = getLast7Nights();
  last7.forEach(n=>{
    if(n.night){
      const [bh,bm]=n.night.bedtime.split(':').map(Number); const [wh,wm]=n.night.wakeTime.split(':').map(Number);
      let bd=bh*60+bm, wk=wh*60+wm; if(wk<=bd) wk+=1440;
      const ws=1200, we=2160, wr=we-ws;
      let left=Math.max(0,Math.min(100,(bd-ws)/wr*100)); let w=Math.max(5,Math.min(100-left,(wk-bd)/wr*100));
      html+=`<div class="sleep-night-row" onclick="selectSleepDate('${n.date}')"><div class="sleep-night-label">${n.label}</div><div class="sleep-night-bar-wrap"><div class="sleep-night-bar quality-${n.night.quality}" style="left:${left}%;width:${w}%"></div></div><div class="sleep-night-hours">${formatDuration(n.night.duration)}<small>${n.night.bedtime}→${n.night.wakeTime}</small></div></div>`;
    } else html+=`<div class="sleep-night-row" onclick="selectSleepDate('${n.date}')"><div class="sleep-night-label">${n.label}</div><div class="sleep-night-bar-wrap"></div><div class="sleep-night-hours" style="color:var(--muted-2);font-weight:500">+<small>agregar</small></div></div>`;
  });

  html+=`</div></div>
    <div class="sleep-correlation-card"><div class="sleep-correlation-title"><svg width="13" height="13"><use href="#i-trend"/></svg> Correlación · rendimiento</div>`;
  corr.forEach(c=>{ html+=`<div class="correlation-item"><div class="correlation-icon"><svg width="15" height="15"><use href="${c.icon}"/></svg></div><div class="correlation-text">${c.text}</div></div>`; });
  html+=`</div><div class="tip-card"><div class="tip-title"><svg width="13" height="13"><use href="#i-lightbulb"/></svg> Tip del día</div><div class="tip-text">${tip}</div></div>`;
  content.innerHTML=html;
}

function buildTicks(){
  let s='';
  for(let i=0;i<60;i++){
    s+=`<line x1="110" y1="6" x2="110" y2="12" transform="rotate(${i*6} 110 110)"/>`;
  }
  return `<g class="timer-ticks">${s}</g>`;
}

function getTapText(){
  if(timerState.done) return 'tocar para reiniciar';
  if(timerState.running) return 'tocar para pausar';
  return 'tocar para iniciar';
}

function getTimeClass(){
  if(timerState.done) return 'done';
  if(timerState.preCountdown > 0) return 'run';
  if(!timerState.running) return '';
  if(timerState.mode==='countdown') return 'run';
  return timerState.phase==='rest' ? 'rest' : 'run';
}

function renderTimer(){
  const content=document.getElementById('content');
  const m=timerState.mode;
  const total=timerTotalSeconds();
  const timerLabel=m==='countdown'?fmtTime(timerCfg.countdown):`${fmtTime(timerCfg.work)}×${timerCfg.rounds}`;
  const statDayEl=document.getElementById('statDay');
  statDayEl.textContent=timerLabel;
  statDayEl.classList.remove('small-text','tiny-text');
  if(timerLabel.length>8) statDayEl.classList.add('tiny-text');
  else if(timerLabel.length>6) statDayEl.classList.add('small-text');
  document.getElementById('statLabel').textContent='TIMER';
  document.getElementById('statTimeLabel').textContent='CONFIG';
  updateSecondaryStat('timer',{modeLabel:m==='countdown'?'Regresiva':'Intervalos',total:fmt(total)});

  const R=90, CIRC=2*Math.PI*R;
  const isPre = timerState.preCountdown > 0;
  let phaseClass, timeStr, progress;
  if(isPre){
    timeStr = timerState.preCountdown; progress = 0; phaseClass = '';
  } else if(m==='countdown'){
    const left=timerState.countdownLeft!=null?timerState.countdownLeft:timerCfg.countdown;
    timeStr=fmt(left); progress=timerCfg.countdown?left/timerCfg.countdown:0; phaseClass=timerState.done?'phase-done':'';
  } else {
    if(timerState.done){ timeStr='00:00'; progress=0; phaseClass='phase-done'; }
    else if(timerState.phase==='work'){ timeStr=fmt(timerState.workLeft); progress=timerCfg.work?timerState.workLeft/timerCfg.work:0; phaseClass=''; }
    else { timeStr=fmt(timerState.restLeft); progress=timerCfg.rest?timerState.restLeft/timerCfg.rest:0; phaseClass='phase-rest'; }
  }
  const offset=CIRC-(CIRC*progress);
  const tClass = getTimeClass();
  const restHint = (tClass==='rest') ? ' rest' : '';

  let cfgRows='';
  if(m==='countdown'){
    cfgRows=`<div class="timer-config-row"><div><div class="timer-config-label">Tiempo total</div><div class="timer-config-sub">Cuenta regresiva</div></div><div class="stepper"><button onclick="stepTime('countdown',-1)">−</button><span>${fmtTime(timerCfg.countdown)}</span><button onclick="stepTime('countdown',1)">+</button></div></div>`;
  } else {
    cfgRows=`
      <div class="timer-config-row"><div><div class="timer-config-label">Trabajo</div><div class="timer-config-sub">por ronda</div></div><div class="stepper"><button onclick="stepTime('work',-1)">−</button><span>${fmtTime(timerCfg.work)}</span><button onclick="stepTime('work',1)">+</button></div></div>
      <div class="timer-config-row"><div><div class="timer-config-label">Descanso</div><div class="timer-config-sub">entre rondas</div></div><div class="stepper"><button onclick="stepTime('rest',-1)">−</button><span>${fmtTime(timerCfg.rest)}</span><button onclick="stepTime('rest',1)">+</button></div></div>
      <div class="timer-config-row"><div><div class="timer-config-label">Rondas</div><div class="timer-config-sub">máx. 10</div></div><div class="stepper"><button onclick="stepRounds(-1)">−</button><span>${timerCfg.rounds}</span><button onclick="stepRounds(1)">+</button></div></div>`;
  }

  const roundsLabel = m==='intervals' ? `Ronda <span>${Math.min(timerState.round,timerCfg.rounds)} / ${timerCfg.rounds}</span>` : 'Regresiva';

  content.innerHTML=`
    <div class="day-head"><h2 class="day-title">Timer</h2><span class="day-date">${m==='intervals'?'Intervalos':'Regresiva'}</span></div>
    <div class="timer-card">
      <div class="timer-modes">
        <button class="timer-mode-btn ${m==='intervals'?'active':''}" onclick="setTimerMode('intervals')">Intervalos</button>
        <button class="timer-mode-btn ${m==='countdown'?'active':''}" onclick="setTimerMode('countdown')">Regresiva</button>
      </div>
      <div class="timer-rounds-label" id="timerRounds">${roundsLabel}</div>
      <div class="timer-display" onclick="timerTap()" role="button" aria-label="Tocar para iniciar o pausar">
        <svg viewBox="0 0 220 220">
          ${buildTicks()}
          <g transform="rotate(-90 110 110)">
            <circle class="timer-ring-bg" cx="110" cy="110" r="${R}" fill="none" stroke-width="9"/>
            <circle class="timer-ring-fg ${phaseClass}" id="timerRing" cx="110" cy="110" r="${R}" fill="none" stroke-width="9" stroke-dasharray="${CIRC}" stroke-dashoffset="${offset}"/>
          </g>
        </svg>
        <div class="timer-center">
          <div class="timer-time ${tClass}" id="timerTime">${timeStr}</div>
          <div class="timer-tap${restHint}" id="timerTapTxt">${getTapText()}</div>
        </div>
      </div>
      <div class="timer-total-label" id="timerTotal">Total: <strong>${fmt(calcRemainingTotal())}</strong></div>
      <div class="timer-config">${cfgRows}</div>
      <div class="timer-controls">
        <button class="timer-btn secondary" onclick="timerRestartRound()"><svg width="14" height="14"><use href="#i-rotate"/></svg> Reiniciar</button>
        <button class="timer-sound-toggle ${soundOn?'':'off'}" onclick="toggleSound()"><svg width="15" height="15"><use href="${soundOn?'#i-volume':'#i-volume-off'}"/></svg> ${soundOn?'Sonido activo':'Sonido apagado'}</button>
      </div>
    </div>`;
}
function renderTimerLive(){
  const tEl=document.getElementById('timerTime'); const tapEl=document.getElementById('timerTapTxt'); const rEl=document.getElementById('timerRing'); const rdEl=document.getElementById('timerRounds'); const ttEl=document.getElementById('timerTotal');
  if(!tEl) return;
  const m=timerState.mode; const R=90, CIRC=2*Math.PI*R;
  const isPre = timerState.preCountdown > 0;
  let timeStr, phaseClass, progress;
  if(isPre){
    timeStr = timerState.preCountdown; progress = 0; phaseClass = '';
  } else if(m==='countdown'){
    const left=timerState.countdownLeft; timeStr=fmt(left); progress=timerCfg.countdown?left/timerCfg.countdown:0; phaseClass=timerState.done?'phase-done':'';
  } else {
    if(timerState.done){ timeStr='00:00'; progress=0; phaseClass='phase-done'; }
    else if(timerState.phase==='work'){ timeStr=fmt(timerState.workLeft); progress=timerCfg.work?timerState.workLeft/timerCfg.work:0; phaseClass=''; }
    else { timeStr=fmt(timerState.restLeft); progress=timerCfg.rest?timerState.restLeft/timerCfg.rest:0; phaseClass='phase-rest'; }
  }
  const tClass = getTimeClass();
  tEl.textContent=timeStr;
  tEl.className = 'timer-time ' + tClass;
  if(tapEl){ tapEl.textContent = getTapText(); tapEl.className = 'timer-tap' + (tClass==='rest'?' rest':''); }
  if(rEl){ rEl.setAttribute('stroke-dashoffset', CIRC-(CIRC*progress)); rEl.setAttribute('class','timer-ring-fg '+phaseClass); }
  if(rdEl) rdEl.innerHTML = m==='intervals' ? `Ronda <span>${Math.min(timerState.round,timerCfg.rounds)} / ${timerCfg.rounds}</span>` : 'Regresiva';
  if(ttEl) ttEl.innerHTML = `Total: <strong>${fmt(calcRemainingTotal())}</strong>`;
}
function toggleSound(){ soundOn=!soundOn; ensureAudio(); renderTimer(); }

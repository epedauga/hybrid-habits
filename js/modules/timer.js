// HYBRID HABITS — js/modules/timer.js
const TIME_OPTIONS = [15, 30, 45, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330, 360, 390, 420, 450, 480, 510, 540, 570, 600];
const REST_OPTIONS = [0, 15, 30, 45, 60, 90, 120, 150, 180];
const PRE_COUNTDOWN_SECONDS = 10;
const PRE_COUNTDOWN_BEEP_FROM = 5;

function fmtTime(s){
  if(s === 0) return '0s';
  if(s < 60) return `${s}s`;
  const m = s / 60;
  return m === Math.floor(m) ? `${m}m` : `${Math.floor(m)}:${pad2(s%60)}`;
}

const TIMER_DEFAULTS = { mode:'intervals', work:15, rest:0, rounds:1, countdown:15 };

let timerCfg = JSON.parse(JSON.stringify(TIMER_DEFAULTS));
let timerCfgInitial = JSON.parse(JSON.stringify(timerCfg));
let timerState = { running:false, mode:'intervals', phase:'work', workLeft:timerCfg.work, restLeft:timerCfg.rest, round:1, interval:null, countdownLeft:timerCfg.countdown, lastCountdownSec:-1, preCountdown:0, hasStarted:false, done:false };
let preCountdownTimer = null;

function saveTimerCfg(){ localStorage.setItem(TIMER_KEY, JSON.stringify(timerCfg)); }
function fmt(s){ const m=Math.floor(s/60); const sec=s%60; return `${pad2(m)}:${pad2(sec)}`; }
// The clock uses wall time, not the number of interval callbacks. Mobile browsers
// may suspend callbacks while the screen is locked or another app is foregrounded.
const TIMER_SESSION_KEY = 'hybrid-habits-timer-session-v1';
let phaseDeadline = null;

function timerTotalSeconds(){
  if(timerState.mode==='countdown') return timerCfg.countdown;
  return timerCfg.rounds*timerCfg.work + (timerCfg.rounds-1)*timerCfg.rest;
}

function calcRemainingTotal(){
  if(timerState.mode==='countdown') return Math.max(0,timerState.countdownLeft);
  const elapsed=(timerState.round-1)*(timerCfg.work+timerCfg.rest)
    +(timerState.phase==='work' ? timerCfg.work-timerState.workLeft
      : timerCfg.work+timerCfg.rest-timerState.restLeft);
  return Math.max(0,timerTotalSeconds()-elapsed);
}

function persistTimerSession(){
  try {
    sessionStorage.setItem(TIMER_SESSION_KEY, JSON.stringify({
      cfg:timerCfg,
      state:{...timerState,interval:null},
      deadline:phaseDeadline
    }));
  } catch(error){ console.warn('No se pudo guardar el temporizador:',error); }
}

function clearTimerLoop(){
  if(timerState.interval){clearInterval(timerState.interval);timerState.interval=null;}
}

function clearPreCountdown(){
  if(preCountdownTimer){clearInterval(preCountdownTimer);preCountdownTimer=null;}
}

function resetTimerClock(){
  phaseDeadline=null;
  timerState.round=1;
  timerState.phase='work';
  timerState.workLeft=timerCfg.work;
  timerState.restLeft=timerCfg.rest;
  timerState.countdownLeft=timerCfg.countdown;
  timerState.lastCountdownSec=-1;
  timerState.done=false;
  timerState.hasStarted=false;
  timerState.preCountdown=0;
  persistTimerSession();
}

function timerRestartRound(){stopAll();resetTimerClock();renderTimer();}

function timerResetToDefaults(){
  stopAll();
  timerCfg={...TIMER_DEFAULTS};
  timerCfgInitial={...TIMER_DEFAULTS};
  saveTimerCfg();
  timerState.mode='intervals';
  resetTimerClock();
  renderTimer();
  toast('Valores restaurados');
}

function stopAll(){
  timerState.running=false;
  clearTimerLoop();
  clearPreCountdown();
  phaseDeadline=null;
  persistTimerSession();
}

function finishTimer(announce){
  timerState.done=true;
  timerState.running=false;
  timerState.preCountdown=0;
  timerState.countdownLeft=0;
  timerState.workLeft=0;
  timerState.restLeft=0;
  phaseDeadline=null;
  clearTimerLoop();
  persistTimerSession();
  if(announce) beepFinish();
}

function phaseSecondsLeft(){
  return timerState.mode==='countdown' ? timerState.countdownLeft
    : timerState.phase==='work' ? timerState.workLeft : timerState.restLeft;
}

function updatePhaseSeconds(seconds){
  if(timerState.mode==='countdown') timerState.countdownLeft=seconds;
  else if(timerState.phase==='work') timerState.workLeft=seconds;
  else timerState.restLeft=seconds;
}

function nextTimerPhase(){
  if(timerState.phase==='work'){
    if(timerState.round>=timerCfg.rounds) return false;
    if(timerCfg.rest>0){
      timerState.phase='rest';
      timerState.restLeft=timerCfg.rest;
    } else {
      timerState.round++;
      timerState.workLeft=timerCfg.work;
    }
  } else {
    timerState.round++;
    timerState.phase='work';
    timerState.workLeft=timerCfg.work;
  }
  timerState.lastCountdownSec=-1;
  return true;
}

function timerTick(){
  if(!timerState.running || phaseDeadline===null) return;
  const now=Date.now();
  const previous=timerState.preCountdown>0 ? timerState.preCountdown : phaseSecondsLeft();
  let transitioned=false;
  let finished=false;
  const wasPreparing=timerState.preCountdown>0;

  if(timerState.preCountdown>0){
    const left=Math.max(0,Math.ceil((phaseDeadline-now)/1000));
    timerState.preCountdown=left;
    if(left===0){
      timerState.hasStarted=true;
      phaseDeadline+=timerState.mode==='countdown' ? timerCfg.countdown*1000 : timerCfg.work*1000;
      transitioned=true;
    }
  }

  if(timerState.preCountdown===0 && timerState.hasStarted){
    // Catch up across every phase missed while the page was suspended.
    // Deadlines accumulate from the original schedule to avoid drift.
    while(now>=phaseDeadline){
      if(timerState.mode==='countdown' || !nextTimerPhase()){
        finished=true;
        break;
      }
      phaseDeadline+=phaseSecondsLeft()*1000;
      transitioned=true;
    }
    if(finished){
      finishTimer(!document.hidden && previous>0 && now-phaseDeadline<1500);
      if(!document.hidden && typeof currentMode!=='undefined' && currentMode==='timer') renderTimer();
      return;
    }
    updatePhaseSeconds(Math.max(0,Math.ceil((phaseDeadline-now)/1000)));
  }

  // Never play a burst of missed alerts when returning from the background.
  if(!document.hidden){
    const remaining=timerState.preCountdown>0 ? timerState.preCountdown : phaseSecondsLeft();
    if(transitioned && !wasPreparing && now < phaseDeadline &&
       Math.abs(phaseSecondsLeft() - (timerState.phase==='rest' ? timerCfg.rest : timerCfg.work)) <= 1){
      if(timerState.phase==='rest') beepWork();
      else beepRest();
    } else if(transitioned && wasPreparing && now < phaseDeadline &&
              Math.abs(phaseSecondsLeft() - (timerState.mode==='countdown' ? timerCfg.countdown : timerCfg.work)) <= 1){
      beepStart();
    } else if(!transitioned && remaining>0 && remaining<=5 && remaining<previous){
      if(timerState.preCountdown>0) beepLast5();
      else beepFinalCountdown();
    }
  }
  if(transitioned || finished || Math.ceil((phaseDeadline-now)/1000)!==previous) persistTimerSession();
  if(typeof currentMode!=='undefined' && currentMode==='timer') renderTimerLive();
}

function runTimerLoop(){
  clearTimerLoop();
  timerState.interval=setInterval(timerTick,250);
}

function startPreCountdown(){
  timerState.preCountdown=PRE_COUNTDOWN_SECONDS;
  timerState.running=true;
  phaseDeadline=Date.now()+PRE_COUNTDOWN_SECONDS*1000;
  runTimerLoop();
  persistTimerSession();
  if(typeof currentMode!=='undefined' && currentMode==='timer') renderTimerLive();
}

function timerTap(){
  ensureAudio();
  if(timerState.done){resetTimerClock();startPreCountdown();return;}
  if(timerState.running){
    timerTick();
    timerState.running=false;
    clearTimerLoop();
    // Remaining seconds are now frozen until resumed.
    phaseDeadline=null;
    persistTimerSession();
    renderTimerLive();
    return;
  }
  if(timerState.preCountdown>0 || timerState.hasStarted){
    timerState.running=true;
    const remaining=timerState.preCountdown>0 ? timerState.preCountdown : phaseSecondsLeft();
    phaseDeadline=Date.now()+remaining*1000;
    runTimerLoop();
    persistTimerSession();
    renderTimerLive();
  } else startPreCountdown();
}

function restoreTimerSession(){
  try {
    const saved=JSON.parse(sessionStorage.getItem(TIMER_SESSION_KEY)||'null');
    if(!saved || !saved.cfg || !saved.state) return;
    const cfg=saved.cfg;
    if(!['intervals','countdown'].includes(cfg.mode) ||
       ![cfg.work,cfg.rest,cfg.rounds,cfg.countdown].every(Number.isFinite)) return;
    timerCfg={...TIMER_DEFAULTS,...cfg};
    timerState={...timerState,...saved.state,interval:null};
    timerState.mode=timerCfg.mode;
    phaseDeadline=Number.isFinite(saved.deadline)?saved.deadline:null;
    if(timerState.running){
      if(phaseDeadline===null){timerState.running=false;}
      else {timerTick();if(timerState.running)runTimerLoop();}
    }
  } catch(error){console.warn('No se pudo recuperar el temporizador:',error);}
}

// Reconcile immediately when returning from a locked screen or another app.
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden && timerState.running) timerTick();
});
window.addEventListener('pageshow',()=>{
  if(timerState.running) timerTick();
});
restoreTimerSession();

function setTimerMode(m){ timerCfg.mode=m; timerState.mode=m; saveTimerCfg(); timerRestartRound(); }
function stepTime(field, dir){
  const arr = field === 'rest' ? REST_OPTIONS : TIME_OPTIONS;
  const idx = arr.indexOf(timerCfg[field]);
  const currentIdx = idx===-1 ? 0 : idx;
  const newIdx = Math.max(0, Math.min(arr.length-1, currentIdx + dir));
  timerCfg[field] = arr[newIdx];
  saveTimerCfg();
  timerRestartRound();
}
function stepRounds(delta){
  timerCfg.rounds = Math.max(1, Math.min(10, timerCfg.rounds + delta));
  saveTimerCfg();
  timerRestartRound();
}

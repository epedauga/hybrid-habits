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
function timerTotalSeconds(){ if(timerState.mode==='countdown') return timerCfg.countdown; return (timerCfg.work+timerCfg.rest)*timerCfg.rounds; }

function calcRemainingTotal(){
  if(timerState.mode==='countdown') return Math.max(0, timerState.countdownLeft);
  const planned = timerCfg.rounds*timerCfg.work + (timerCfg.rounds-1)*timerCfg.rest;
  let elapsed = (timerState.round-1)*(timerCfg.work + timerCfg.rest);
  if(timerState.phase==='work') elapsed += (timerCfg.work - timerState.workLeft);
  else elapsed += timerCfg.work + (timerCfg.rest - timerState.restLeft);
  return Math.max(0, planned - elapsed);
}

function clearPreCountdown(){
  if(preCountdownTimer){ clearInterval(preCountdownTimer); preCountdownTimer = null; }
}

function resetTimerClock(){
  timerState.round = 1;
  timerState.phase = 'work';
  timerState.workLeft = timerCfg.work;
  timerState.restLeft = timerCfg.rest;
  timerState.countdownLeft = timerCfg.countdown;
  timerState.lastCountdownSec = -1;
  timerState.done = false;
  timerState.hasStarted = false;
  timerState.preCountdown = 0;
}

function timerRestartRound(){
  stopAll();
  resetTimerClock();
  renderTimer();
}

function timerResetToDefaults(){
  stopAll();
  timerCfg = JSON.parse(JSON.stringify(TIMER_DEFAULTS));
  timerCfgInitial = JSON.parse(JSON.stringify(TIMER_DEFAULTS));
  saveTimerCfg();
  timerState.mode = 'intervals';
  resetTimerClock();
  renderTimer();
  toast('Valores restaurados');
}

function stopAll(){
  timerState.running = false;
  if(timerState.interval){ clearInterval(timerState.interval); timerState.interval = null; }
  clearPreCountdown();
}

function runPreCountdownInterval(){
  preCountdownTimer = setInterval(() => {
    if(!timerState.running) return;
    timerState.preCountdown--;
    if(timerState.preCountdown <= PRE_COUNTDOWN_BEEP_FROM && timerState.preCountdown >= 1){
      beepLast5();
    }
    if(timerState.preCountdown <= 0){
      clearPreCountdown();
      timerState.running = true;
      timerState.hasStarted = true;
      timerState.lastCountdownSec = -1;
      beepStart();
      timerState.interval = setInterval(timerTick, 1000);
      renderTimer();
    } else {
      renderTimerLive();
    }
  }, 1000);
}

function startPreCountdown(){
  timerState.preCountdown = PRE_COUNTDOWN_SECONDS;
  timerState.running = true;
  renderTimerLive();
  runPreCountdownInterval();
}

function timerTap(){
  ensureAudio();
  if(timerState.done){
    resetTimerClock();
    startPreCountdown();
    return;
  }
  if(timerState.running){
    timerState.running = false;
    if(timerState.interval){ clearInterval(timerState.interval); timerState.interval = null; }
    clearPreCountdown();
    renderTimerLive();
    return;
  }
  if(timerState.preCountdown > 0){
    timerState.running = true;
    runPreCountdownInterval();
    renderTimerLive();
  } else if(timerState.hasStarted){
    timerState.running = true;
    timerState.interval = setInterval(timerTick, 1000);
    renderTimerLive();
  } else {
    startPreCountdown();
  }
}

function timerTick(){
  if(timerState.mode==='countdown'){
    timerState.countdownLeft--;
    if(timerState.countdownLeft<=5 && timerState.countdownLeft>0 && timerState.countdownLeft!==timerState.lastCountdownSec){
      timerState.lastCountdownSec = timerState.countdownLeft;
      beepFinalCountdown();
    }
    if(timerState.countdownLeft<=0){
      timerState.countdownLeft=0;
      timerState.done=true;
      stopAll();
      beepFinish();
      renderTimer();
      return;
    }
  } else {
    if(timerState.phase==='work'){
      timerState.workLeft--;
      if(timerState.workLeft<=5 && timerState.workLeft>0 && timerState.workLeft!==timerState.lastCountdownSec){
        timerState.lastCountdownSec = timerState.workLeft;
        beepFinalCountdown();
      }
      if(timerState.workLeft<=0){
        if(timerState.round>=timerCfg.rounds){
          timerState.done=true;
          stopAll();
          beepFinish();
          renderTimer();
          return;
        }
        if(timerCfg.rest === 0){
          timerState.round++;
          timerState.phase='work';
          timerState.workLeft=timerCfg.work;
          timerState.lastCountdownSec = -1;
          beepRest();
        } else {
          timerState.phase='rest';
          timerState.restLeft=timerCfg.rest;
          timerState.lastCountdownSec = -1;
          beepWork();
        }
      }
    } else {
      timerState.restLeft--;
      if(timerState.restLeft<=5 && timerState.restLeft>0 && timerState.restLeft!==timerState.lastCountdownSec){
        timerState.lastCountdownSec = timerState.restLeft;
        beepFinalCountdown();
      }
      if(timerState.restLeft<=0){
        timerState.round++;
        timerState.phase='work';
        timerState.workLeft=timerCfg.work;
        timerState.lastCountdownSec = -1;
        beepRest();
      }
    }
  }
  renderTimerLive();
}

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

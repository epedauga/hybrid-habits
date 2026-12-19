// HYBRID HABITS — js/core/audio.js
let audioCtx=null, soundOn=true;
function ensureAudio(){
  if(!audioCtx){ try { audioCtx=new (window.AudioContext||window.webkitAudioContext)(); } catch(e){} }
  if(audioCtx&&audioCtx.state==='suspended') audioCtx.resume();
}

let englishVoices = [];
function loadVoices(){
  if(!('speechSynthesis' in window)) return;
  englishVoices = window.speechSynthesis.getVoices().filter(v => v.lang.startsWith('en'));
}
if('speechSynthesis' in window){
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
  setTimeout(loadVoices, 500);
  setTimeout(loadVoices, 1500);
  setTimeout(loadVoices, 3000);
}

function speak(text, delay){
  if(!soundOn || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  setTimeout(() => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.75;
    utterance.pitch = 1.2;
    utterance.volume = 1.0;
    if(englishVoices.length > 0){
      const energetic = englishVoices.find(v => /samantha|karen|moira|tessa|fiona|google us english|microsoft zira|microsoft helen/i.test(v.name));
      const male = englishVoices.find(v => /daniel|fred|alex|david|mark|google uk english male/i.test(v.name));
      utterance.voice = energetic || male || englishVoices[0];
    }
    window.speechSynthesis.speak(utterance);
  }, delay || 0);
}

function smartBuzzer(freq, dur, vol, when){
  if(!soundOn||!audioCtx) return;
  when = when||0;
  const t = audioCtx.currentTime + when;
  const o1 = audioCtx.createOscillator();
  const g1 = audioCtx.createGain();
  o1.type = 'sine';
  o1.frequency.setValueAtTime(freq, t);
  g1.gain.setValueAtTime(vol * 0.6, t);
  g1.gain.setValueAtTime(vol * 0.6, t + dur);
  g1.gain.setValueAtTime(0.0001, t + dur + 0.01);
  o1.connect(g1); g1.connect(audioCtx.destination);
  o1.start(t); o1.stop(t + dur + 0.05);
}

function smartTick(freq, dur, vol, when){
  if(!soundOn||!audioCtx) return;
  when = when||0;
  const t = audioCtx.currentTime + when;
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  o.type = 'square';
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(vol, t);
  g.gain.setValueAtTime(vol, t + dur);
  g.gain.setValueAtTime(0.0001, t + dur + 0.01);
  o.connect(g); g.connect(audioCtx.destination);
  o.start(t); o.stop(t + dur + 0.02);
}

function beepGo(){
  speak('LET\'S GO', 0);
  smartBuzzer(1400, 1.2, 0.35, 0.8);
}
function beepLast5(){ smartBuzzer(600, 0.28, 0.55, 0); }

function beepStart(){ beepGo(); }
function beepFinalCountdown(){ beepLast5(); }
function beepWork(){ smartBuzzer(300, 1.5, 0.3, 0.8); speak('REST', 0); }
function beepRest(){ beepGo(); }
function beepFinish(){ smartBuzzer(600, 1.0, 0.35, 0.8); speak('WELL DONE', 0); }

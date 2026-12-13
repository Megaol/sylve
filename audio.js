// Sylve - bruitages synthetises (WebAudio), aucun fichier audio. Active apres la premiere touche (exigence iOS).
const AU={ctx:null,on:localStorage.getItem('sylveMute')!=='1',last:{}};
function auInit(){if(!AU.ctx){try{AU.ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AU.ctx&&AU.ctx.state==='suspended')AU.ctx.resume()}
function tone(f1,f2,d,type,vol,delay){const c=AU.ctx,t=c.currentTime+(delay||0),o=c.createOscillator(),gn=c.createGain();
 o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);
 gn.gain.setValueAtTime(vol,t);gn.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(gn);gn.connect(c.destination);o.start(t);o.stop(t+d+0.02)}
const SFX={shoot:()=>tone(600,300,.06,'square',.04),luciole:()=>tone(900,1300,.1,'sine',.07),ronce:()=>tone(160,80,.1,'sawtooth',.05),
 kill:()=>tone(400,800,.08,'triangle',.07),hurt:()=>tone(130,55,.2,'sawtooth',.12),place:()=>tone(300,520,.12,'square',.06),
 up:()=>{tone(400,400,.08,'square',.05);tone(520,520,.08,'square',.05,.08);tone(680,680,.12,'square',.05,.16)},
 wave:()=>tone(180,320,.3,'sine',.1),over:()=>tone(300,50,.7,'sawtooth',.12)};
function sfx(n){if(!AU.on||!AU.ctx)return;const now=performance.now();if(AU.last[n]&&now-AU.last[n]<70)return;AU.last[n]=now;SFX[n]()}
function toggleSound(){AU.on=!AU.on;localStorage.setItem('sylveMute',AU.on?'0':'1');if(AU.on)sfx('up')}

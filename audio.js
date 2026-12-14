// Sylve - bruitages synthetises (WebAudio), aucun fichier audio. Active apres la premiere touche (exigence iOS).
const AU={ctx:null,on:localStorage.getItem('sylveMute')!=='1',last:{}};
function auInit(){if(!AU.ctx){try{AU.ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AU.ctx&&AU.ctx.state==='suspended')AU.ctx.resume();if(AU.ctx)musicStart()}
function tone(f1,f2,d,type,vol,delay){const c=AU.ctx,t=c.currentTime+(delay||0),o=c.createOscillator(),gn=c.createGain();
 o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);
 gn.gain.setValueAtTime(vol,t);gn.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(gn);gn.connect(c.destination);o.start(t);o.stop(t+d+0.02)}
const SFX={shoot:()=>tone(600,300,.06,'square',.04),luciole:()=>tone(900,1300,.1,'sine',.07),ronce:()=>tone(160,80,.1,'sawtooth',.05),
 kill:()=>tone(400,800,.08,'triangle',.07),hurt:()=>tone(130,55,.2,'sawtooth',.12),place:()=>tone(300,520,.12,'square',.06),
 up:()=>{tone(400,400,.08,'square',.05);tone(520,520,.08,'square',.05,.08);tone(680,680,.12,'square',.05,.16)},
 wave:()=>tone(180,320,.3,'sine',.1),over:()=>tone(300,50,.7,'sawtooth',.12),
 boss:()=>{tone(90,55,.6,'sawtooth',.12);tone(120,70,.5,'square',.05,.12)},
 bossMarais:()=>{for(let i=0;i<3;i++)tone(150,85,.12,'square',.09,i*.16)},
 bossHiver:()=>{tone(210,70,.7,'sawtooth',.11);tone(1300,500,.5,'sine',.03,.1)},
 bossNuit:()=>{tone(620,280,.9,'sine',.07);tone(628,270,.9,'triangle',.05,.06)},
 bossAbime:()=>{tone(70,40,1,'sawtooth',.12);tone(1400,300,.8,'sine',.03,.2)},
 bossCendres:()=>{tone(700,1700,.25,'sawtooth',.06);tone(1700,450,.35,'square',.04,.22)},
 summon:()=>tone(240,110,.12,'square',.06),ghost:()=>tone(900,200,.3,'sine',.05),
 revive:()=>{tone(300,600,.15,'triangle',.07);tone(450,900,.15,'triangle',.07,.12);tone(600,1300,.3,'triangle',.07,.24)},
 bossKill:()=>{[523,659,784,1046].forEach((f,i)=>tone(f,f,.14,'square',.05,i*.1))}};
function sfx(n){if(!AU.on||!AU.ctx)return;const now=performance.now();if(AU.last[n]&&now-AU.last[n]<70)return;AU.last[n]=now;if(SFX[n])SFX[n]()}
function toggleSound(){AU.on=!AU.on;localStorage.setItem('sylveMute',AU.on?'0':'1');if(AU.on)sfx('up')}

// Musique generative qui change avec le monde (foret, marais, hiver, nuit). Aucun fichier audio.
AU.mus=localStorage.getItem('sylveMus')!=='1';AU.bi=0;AU.step=0;AU.timer=null;AU.nextT=0;
const MUS=[
 {bpm:76,root:261.63,sc:[0,2,4,7,9],prog:[0,-3,-7,-5],type:'triangle',oct:[1,2],p:0.55,pad:'sine'},
 {bpm:62,root:293.66,sc:[0,3,5,7,10],prog:[0,-2,-5,-2],type:'sine',oct:[1,2],p:0.45,pad:'triangle'},
 {bpm:54,root:440,sc:[0,3,5,7,10],prog:[0,-4,-7,-2],type:'sine',oct:[2,4],p:0.35,pad:'sine'},
 {bpm:46,root:130.81,sc:[0,1,5,7,8],prog:[0,1,-4,-2],type:'sawtooth',oct:[1,2],p:0.3,pad:'sawtooth'},
 {bpm:40,root:110,sc:[0,1,3,6,7],prog:[0,-1,-6,-5],type:'triangle',oct:[1,2],p:0.25,pad:'sawtooth'},
 {bpm:34,root:98,sc:[0,1,4,6,7],prog:[0,6,1,-5],type:'sine',oct:[1,3],p:0.22,pad:'sawtooth'}];
function mnote(f,t,d,type,vol){const c=AU.ctx,o=c.createOscillator(),gn=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=type==='sawtooth'?500:2400;
 o.type=type;o.frequency.value=f;gn.gain.setValueAtTime(0.0001,t);gn.gain.exponentialRampToValueAtTime(vol,t+Math.min(0.08,d/3));gn.gain.exponentialRampToValueAtTime(0.0001,t+d);
 o.connect(lp);lp.connect(gn);gn.connect(c.destination);o.start(t);o.stop(t+d+0.05)}
function musicTick(){if(!AU.ctx||!AU.on||!AU.mus||AU.ctx.state!=='running')return;const M=MUS[AU.bi]||MUS[0],c=AU.ctx,beat=60/M.bpm/2;
 if(AU.nextT<c.currentTime)AU.nextT=c.currentTime+0.05;
 while(AU.nextT<c.currentTime+0.6){const t=AU.nextT,st=AU.step++,chord=M.prog[(st>>3)&3],cf=M.root*Math.pow(2,chord/12);
  if((st&7)===0){[0,7].forEach(s=>mnote(cf*Math.pow(2,s/12)/2,t,beat*8.5,M.pad,0.018))}
  if(Math.random()<M.p){const n=M.sc[Math.floor(Math.random()*M.sc.length)],o=M.oct[Math.floor(Math.random()*M.oct.length)];mnote(cf*Math.pow(2,n/12)*(o/2),t,beat*2.5,M.type,0.025)}
  AU.nextT+=beat}}
function musicStart(){if(!AU.timer)AU.timer=setInterval(musicTick,150)}
function toggleMusic(){AU.mus=!AU.mus;localStorage.setItem('sylveMus',AU.mus?'0':'1')}
document.addEventListener('visibilitychange',()=>{if(!AU.ctx)return;if(document.hidden)AU.ctx.suspend();else AU.ctx.resume()});

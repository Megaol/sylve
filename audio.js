// Sylve - sons synthetises (WebAudio), aucun fichier audio. Active apres la premiere touche (exigence iOS).
// Chaine : sfx/musique/ambiance -> (sec + reverb) -> compresseur -> sortie.
const AU={ctx:null,on:localStorage.getItem('sylveMute')!=='1',last:{}};
function auBus(){const c=AU.ctx;const comp=c.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=4;comp.attack.value=0.005;comp.release.value=0.2;
 const master=c.createGain();master.gain.value=1.6;master.connect(comp);comp.connect(c.destination);
 const len=Math.floor(c.sampleRate*2.4),ir=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++){const t=i/len;d[i]=(Math.random()*2-1)*Math.pow(1-t,3.2)*(i<c.sampleRate*0.01?i/(c.sampleRate*0.01):1)}}
 const rev=c.createConvolver();rev.buffer=ir;const wet=c.createGain();wet.gain.value=0.55;rev.connect(wet);wet.connect(master);
 const mk=(dry,send)=>{const gn=c.createGain();gn.gain.value=dry;gn.connect(master);const s=c.createGain();s.gain.value=send;gn.connect(s);s.connect(rev);return gn};
 AU.sfxB=mk(1,0.18);AU.musB=mk(0.9,0.5);AU.ambB=mk(0.8,0.35);
 const nl=c.sampleRate*2,nb=c.createBuffer(1,nl,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nl;i++)nd[i]=Math.random()*2-1;AU.noise=nb}
function auInit(){if(!AU.ctx){try{AU.ctx=new(window.AudioContext||window.webkitAudioContext)();auBus()}catch(e){}}if(AU.ctx&&AU.ctx.state==='suspended')AU.ctx.resume();if(AU.ctx)musicStart()}
function env(gn,t,a,d,vol){gn.gain.setValueAtTime(0.0001,t);gn.gain.exponentialRampToValueAtTime(vol,t+a);gn.gain.exponentialRampToValueAtTime(0.0001,t+a+d)}
function tone(f1,f2,d,type,vol,delay,bus){const c=AU.ctx,t=c.currentTime+(delay||0),o=c.createOscillator(),gn=c.createGain();
 o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);env(gn,t,0.004,d,vol);o.connect(gn);gn.connect(bus||AU.sfxB);o.start(t);o.stop(t+d+0.05)}
function nz(d,vol,ft,f1,f2,q,delay,bus){const c=AU.ctx,t=c.currentTime+(delay||0),s=c.createBufferSource(),f=c.createBiquadFilter(),gn=c.createGain();s.buffer=AU.noise;s.loop=true;
 f.type=ft;f.frequency.setValueAtTime(f1,t);f.frequency.exponentialRampToValueAtTime(Math.max(30,f2),t+d);f.Q.value=q||1;env(gn,t,0.003,d,vol);s.connect(f);f.connect(gn);gn.connect(bus||AU.sfxB);s.start(t,Math.random()*1.5);s.stop(t+d+0.05)}
function bell(f,d,vol,delay,bus,ratio){const c=AU.ctx,t=c.currentTime+(delay||0),o=c.createOscillator(),m=c.createOscillator(),mg=c.createGain(),gn=c.createGain();
 o.frequency.value=f;m.frequency.value=f*(ratio||3.5);mg.gain.setValueAtTime(f*2.2,t);mg.gain.exponentialRampToValueAtTime(1,t+d);m.connect(mg);mg.connect(o.frequency);env(gn,t,0.003,d,vol);o.connect(gn);gn.connect(bus||AU.sfxB);o.start(t);m.start(t);o.stop(t+d+0.05);m.stop(t+d+0.05)}
function pluck(f,d,vol,delay,bus,type){const c=AU.ctx,t=c.currentTime+(delay||0),o=c.createOscillator(),lp=c.createBiquadFilter(),gn=c.createGain();o.type=type||'triangle';o.frequency.value=f;
 lp.type='lowpass';lp.frequency.setValueAtTime(Math.min(9000,f*8),t);lp.frequency.exponentialRampToValueAtTime(Math.max(200,f*1.2),t+d*0.7);lp.Q.value=2;env(gn,t,0.003,d,vol);o.connect(lp);lp.connect(gn);gn.connect(bus||AU.sfxB);o.start(t);o.stop(t+d+0.05)}
const SFX={
 shoot:()=>{nz(.07,.05,'highpass',2500,6000,1);tone(900,500,.05,'triangle',.025)},
 shoot_archer:()=>{nz(.08,.06,'bandpass',3500,1200,3);pluck(330,.12,.05)},
 shoot_abeille:()=>{tone(220,260,.06,'sawtooth',.018);nz(.04,.02,'bandpass',1800,2400,6)},
 shoot_chouette:()=>{nz(.16,.06,'bandpass',900,300,2);tone(500,260,.12,'triangle',.03)},
 shoot_givre:()=>{bell(1800,.25,.03);nz(.1,.03,'highpass',5000,8000,1)},
 shoot_herisson:()=>{for(let i=0;i<3;i++)nz(.04,.04,'bandpass',2600+i*400,1500,4,i*.03)},
 luciole:()=>{nz(.18,.05,'bandpass',600,2200,1.5);tone(700,1200,.12,'sine',.04)},
 ronce:()=>{nz(.14,.07,'lowpass',1400,200,1);tone(140,70,.12,'triangle',.06)},
 kill:()=>{tone(520,1040,.06,'sine',.06);nz(.05,.04,'bandpass',3000,1500,2)},
 hurt:()=>{tone(110,45,.25,'sine',.2);nz(.18,.12,'lowpass',900,120,1)},
 place:()=>{tone(220,180,.08,'sine',.12);nz(.06,.06,'bandpass',900,700,4);pluck(440,.25,.04,.05)},
 up:()=>{[523,659,784].forEach((f,i)=>{pluck(f,.3,.05,i*.07);bell(f*2,.25,.012,i*.07)})},
 wave:()=>{[196,294].forEach((f,i)=>{const c=AU.ctx,t=c.currentTime,o=c.createOscillator(),lp=c.createBiquadFilter(),gn=c.createGain();o.type='sawtooth';o.frequency.value=f*(1+i*0.003);lp.type='lowpass';lp.frequency.setValueAtTime(300,t);lp.frequency.linearRampToValueAtTime(1100,t+.35);lp.frequency.linearRampToValueAtTime(300,t+.9);gn.gain.setValueAtTime(0.0001,t);gn.gain.exponentialRampToValueAtTime(.05,t+.25);gn.gain.exponentialRampToValueAtTime(0.0001,t+1);o.connect(lp);lp.connect(gn);gn.connect(AU.sfxB);o.start(t);o.stop(t+1.05)})},
 over:()=>{[392,330,262,196].forEach((f,i)=>pluck(f,.7,.07,i*.22,null,'sawtooth'));tone(98,40,1.4,'sine',.15,.3)},
 boss:()=>{tone(90,55,.6,'sawtooth',.1);nz(.8,.08,'lowpass',400,60,1);tone(120,70,.5,'square',.04,.12)},
 bossMarais:()=>{for(let i=0;i<3;i++){tone(150,85,.14,'square',.07,i*.16);nz(.1,.04,'lowpass',500,150,2,i*.16)}},
 bossHiver:()=>{tone(210,70,.7,'sawtooth',.09);nz(1.2,.06,'bandpass',800,2500,3);bell(1300,.8,.03,.1)},
 bossNuit:()=>{tone(620,280,.9,'sine',.06);tone(628,270,.9,'triangle',.05,.06);bell(311,1.2,.03,.2,null,1.41)},
 bossAbime:()=>{tone(70,40,1.2,'sawtooth',.1);nz(1.2,.08,'lowpass',300,40,1);bell(1400,.8,.02,.2,null,1.07)},
 bossCendres:()=>{nz(.6,.08,'bandpass',500,3000,1.5);tone(700,1700,.25,'sawtooth',.04);tone(1700,450,.35,'square',.03,.22)},
 summon:()=>{tone(240,110,.14,'square',.04);nz(.12,.04,'lowpass',700,200,3)},ghost:()=>{tone(900,200,.4,'sine',.04);tone(905,198,.4,'sine',.03)},
 revive:()=>{[300,450,600].forEach((f,i)=>{bell(f*2,.35,.03,i*.12);pluck(f,.3,.05,i*.12)})},
 bossKill:()=>{[523,659,784,1046].forEach((f,i)=>{bell(f,.9,.035,i*.09);pluck(f,.4,.04,i*.09)})}};
function sfx(n){if(!AU.on||!AU.ctx)return;const now=performance.now();if(AU.last[n]&&now-AU.last[n]<70)return;AU.last[n]=now;(SFX[n]||(n.startsWith('shoot')&&SFX.shoot)||(()=>{}))()}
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
 o.connect(lp);lp.connect(gn);gn.connect(AU.musB);o.start(t);o.stop(t+d+0.05)}
function musicTick(){if(!AU.ctx||!AU.on||!AU.mus||AU.ctx.state!=='running')return;const M=MUS[AU.bi]||MUS[0],c=AU.ctx,beat=60/M.bpm/2;
 if(AU.nextT<c.currentTime)AU.nextT=c.currentTime+0.05;
 while(AU.nextT<c.currentTime+0.6){const t=AU.nextT,st=AU.step++,chord=M.prog[(st>>3)&3],cf=M.root*Math.pow(2,chord/12);
  if((st&7)===0){[0,7].forEach(s=>mnote(cf*Math.pow(2,s/12)/2,t,beat*8.5,M.pad,0.018))}
  if(Math.random()<M.p){const n=M.sc[Math.floor(Math.random()*M.sc.length)],o=M.oct[Math.floor(Math.random()*M.oct.length)];mnote(cf*Math.pow(2,n/12)*(o/2),t,beat*2.5,M.type,0.025)}
  AU.nextT+=beat}}
function musicStart(){if(!AU.timer)AU.timer=setInterval(musicTick,150)}
function toggleMusic(){AU.mus=!AU.mus;localStorage.setItem('sylveMus',AU.mus?'0':'1')}
document.addEventListener('visibilitychange',()=>{if(!AU.ctx)return;if(document.hidden)AU.ctx.suspend();else AU.ctx.resume()});

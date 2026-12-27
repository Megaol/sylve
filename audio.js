// Sylve - sons synthetises (WebAudio), aucun fichier audio. Active apres la premiere touche (exigence iOS).
// Chaine : sfx/musique/ambiance -> (sec + reverb) -> compresseur -> sortie.
const AU={ctx:null,on:localStorage.getItem('sylveMute')!=='1',last:{}};
function auBus(){const c=AU.ctx;const comp=c.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=4;comp.attack.value=0.005;comp.release.value=0.2;
 const master=c.createGain();master.gain.value=1.6;master.connect(comp);comp.connect(c.destination);
 const len=Math.floor(c.sampleRate*2.4),ir=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++){const t=i/len;d[i]=(Math.random()*2-1)*Math.pow(1-t,3.2)*(i<c.sampleRate*0.01?i/(c.sampleRate*0.01):1)}}
 const rev=c.createConvolver();rev.buffer=ir;const wet=c.createGain();wet.gain.value=0.55;rev.connect(wet);wet.connect(master);
 const mk=(dry,send)=>{const gn=c.createGain();gn.gain.value=dry;gn.connect(master);const s=c.createGain();s.gain.value=send;gn.connect(s);s.connect(rev);return gn};
 AU.sfxB=mk(1,0.18);AU.musB=mk(0.6,0.45);AU.ambB=mk(1.4,0.35);auVol();
 const nl=c.sampleRate*2,nb=c.createBuffer(1,nl,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nl;i++)nd[i]=Math.random()*2-1;AU.noise=nb}
const VOLS=[0,0.35,0.7,1],VBASE={s:1,m:0.6,a:1.4};AU.vol=(()=>{try{return Object.assign({s:3,m:3,a:3},JSON.parse(localStorage.getItem('sylveVol')||'{}'))}catch(e){return {s:3,m:3,a:3}}})();
function auVol(){const B2={s:AU.sfxB,m:AU.musB,a:AU.ambB};for(const k in B2)if(B2[k])B2[k].gain.value=VBASE[k]*VOLS[AU.vol[k]]}
function auVolStep(k){AU.vol[k]=(AU.vol[k]+3)%4;try{localStorage.setItem('sylveVol',JSON.stringify(AU.vol))}catch(e){}auVol();if(k==='s')sfx('up')}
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
 ui:()=>{tone(1200,1500,.04,'square',.02)},
 shoot_archer:()=>{nz(.08,.06,'bandpass',3500,1200,3);pluck(330,.12,.05)},
 shoot_abeille:()=>{tone(220,260,.06,'sawtooth',.018);nz(.04,.02,'bandpass',1800,2400,6)},
 shoot_chouette:()=>{nz(.16,.06,'bandpass',900,300,2);tone(500,260,.12,'triangle',.03)},
 shoot_givre:()=>{bell(1800,.25,.03);nz(.1,.03,'highpass',5000,8000,1)},
 shoot_herisson:()=>{for(let i=0;i<3;i++)nz(.04,.04,'bandpass',2600+i*400,1500,4,i*.03)},
 shoot_morille:()=>{tone(420,180,.14,'sine',.05);nz(.12,.025,'lowpass',900,300,2,.02)},
 luciole:()=>{nz(.18,.05,'bandpass',600,2200,1.5);tone(700,1200,.12,'sine',.04)},
 ronce:()=>{nz(.14,.07,'lowpass',1400,200,1);tone(140,70,.12,'triangle',.06)},
 kill:()=>{tone(520,1040,.06,'sine',.06);nz(.05,.04,'bandpass',3000,1500,2)},firework:()=>{tone(300,1400,.35,'sine',.025);nz(.5,.07,'lowpass',2400,300,1,.35);bell(1760+Math.random()*600,.8,.02,.38)},
 hurt:()=>{tone(110,45,.25,'sine',.2);nz(.18,.12,'lowpass',900,120,1)},
 place:()=>{tone(220,180,.08,'sine',.12);nz(.06,.06,'bandpass',900,700,4);pluck(440,.25,.04,.05)},
 up:()=>{[523,659,784].forEach((f,i)=>{pluck(f,.3,.05,i*.07);bell(f*2,.25,.012,i*.07)})},
 wave:()=>{[196,294].forEach((f,i)=>{const c=AU.ctx,t=c.currentTime,o=c.createOscillator(),lp=c.createBiquadFilter(),gn=c.createGain();o.type='sawtooth';o.frequency.value=f*(1+i*0.003);lp.type='lowpass';lp.frequency.setValueAtTime(300,t);lp.frequency.linearRampToValueAtTime(1100,t+.35);lp.frequency.linearRampToValueAtTime(300,t+.9);gn.gain.setValueAtTime(0.0001,t);gn.gain.exponentialRampToValueAtTime(.05,t+.25);gn.gain.exponentialRampToValueAtTime(0.0001,t+1);o.connect(lp);lp.connect(gn);gn.connect(AU.sfxB);o.start(t);o.stop(t+1.05)})},
 over:()=>{[392,330,262,196].forEach((f,i)=>pluck(f,.7,.07,i*.22,null,'sawtooth'));tone(98,40,1.4,'sine',.15,.3)},
 boss:()=>{tone(90,55,.6,'sawtooth',.1);nz(.8,.08,'lowpass',400,60,1);tone(120,70,.5,'square',.04,.12)},
 bossMarais:()=>{for(let i=0;i<3;i++){tone(150,85,.14,'square',.07,i*.16);nz(.1,.04,'lowpass',500,150,2,i*.16)}},
 bossHiver:()=>{tone(210,70,.7,'sawtooth',.09);nz(1.2,.06,'bandpass',800,2500,3);bell(1300,.8,.03,.1)},
 bossNuit:()=>{tone(620,280,.9,'sine',.06);tone(628,270,.9,'triangle',.05,.06);bell(311,1.2,.03,.2,null,1.41)},
 bossCoeur:()=>{tone(55,40,1.1,'sawtooth',.1);tone(82,60,.25,'sine',.12,.0);tone(82,60,.25,'sine',.12,.32);nz(.8,.06,'lowpass',400,90,1,.1)},
 bossAurore:()=>{bell(880,1.2,.05,0,null,1.5);bell(1320,1.2,.04,.15,null,1.5);tone(110,55,1,'triangle',.08)},
 shield:()=>{bell(1760,.4,.03,0,null,2.01);nz(.3,.03,'highpass',3000,6000,1)},
 bossAbime:()=>{tone(70,40,1.2,'sawtooth',.1);nz(1.2,.08,'lowpass',300,40,1);bell(1400,.8,.02,.2,null,1.07)},
 bossCendres:()=>{nz(.6,.08,'bandpass',500,3000,1.5);tone(700,1700,.25,'sawtooth',.04);tone(1700,450,.35,'square',.03,.22)},
 heal:()=>{tone(520,780,.25,'sine',.035);tone(780,1040,.3,'triangle',.02)},summon:()=>{tone(240,110,.14,'square',.04);nz(.12,.04,'lowpass',700,200,3)},ghost:()=>{tone(900,200,.4,'sine',.04);tone(905,198,.4,'sine',.03)},
 revive:()=>{[300,450,600].forEach((f,i)=>{bell(f*2,.35,.03,i*.12);pluck(f,.3,.05,i*.12)})},
 record:()=>{[523,659,784,1046,1318].forEach((f,i)=>pluck(f,.35,.045,i*.07));bell(2093,1,.03,.4);bell(1568,1,.025,.48)},
 mile:()=>{[392,494,587].forEach(f=>pluck(f,.3,.035,0));[523,659,784].forEach(f=>{pluck(f,.6,.04,.2);bell(f*2,.8,.015,.2)})},
 world:()=>{tone(196,392,.9,'sine',.05);[784,988,1175,1568].forEach((f,i)=>bell(f,1.4,.028,.25+i*.22))},
 bossKill:()=>{[523,659,784,1046].forEach((f,i)=>{bell(f,.9,.035,i*.09);pluck(f,.4,.04,i*.09)})}};
SFX.spin=()=>{for(let i=0;i<9;i++)tone(500+i*45,560+i*45,.05,'square',.02,i*.07)};SFX.jackpot=()=>{[523,659,784,1047,1319].forEach((f,i)=>bell(f,.7,.05,i*.09))};
function sfx(n){if(!AU.on||!AU.ctx)return;const now=performance.now();if(AU.last[n]&&now-AU.last[n]<70)return;AU.last[n]=now;(SFX[n]||(n.startsWith('shoot')&&SFX.shoot)||(()=>{}))()}
function toggleSound(){AU.on=!AU.on;localStorage.setItem('sylveMute',AU.on?'0':'1');if(AU.on)sfx('up')}

// Musique generative par monde : accords, basse, nappe, motif melodique repete et varie, percussions douces.
AU.mus=localStorage.getItem('sylveMus')!=='1';AU.bi=0;AU.step=0;AU.timer=null;AU.nextT=0;AU.motif=null;
const MUS=[
 {bpm:84,root:261.63,sc:[0,2,4,5,7,9,11],prog:[0,5,3,4],lead:'pluck',bass:1,perc:'shaker',pad:.012,lv:.05,den:.7},
 {bpm:70,root:220,sc:[0,2,3,5,7,9,10],prog:[0,3,6,4],lead:'flute',bass:1,perc:'drip',pad:.014,lv:.035,den:.55},
 {bpm:60,root:293.66,sc:[0,2,3,5,7,8,10],prog:[0,5,2,6],lead:'bell',bass:0,perc:null,pad:.02,lv:.03,den:.5},
 {bpm:54,root:196,sc:[0,1,3,5,7,8,10],prog:[0,1,5,0],lead:'flute',bass:1,perc:'kick',pad:.016,lv:.03,den:.45},
 {bpm:66,root:174.61,sc:[0,2,3,5,7,8,11],prog:[0,5,4,0],lead:'saw',bass:1,perc:'both',pad:.014,lv:.03,den:.55},
 {bpm:44,root:146.83,sc:[0,1,3,5,6,8,10],prog:[0,6,1,0],lead:'bell2',bass:1,perc:null,pad:.022,lv:.025,den:.35},
 {bpm:72,root:246.94,sc:[0,2,4,6,7,9,11],prog:[0,4,5,3],lead:'bell',bass:1,perc:'shaker',pad:.02,lv:.03,den:.5},
 {bpm:52,root:130.81,sc:[0,2,3,5,7,8,10],prog:[0,5,3,4],lead:'flute',bass:1,perc:'kick',pad:.022,lv:.028,den:.4}];
function deg(M,d){const n=M.sc.length,o=Math.floor(d/n),k=((d%n)+n)%n;return M.root*Math.pow(2,(M.sc[k]+12*o)/12)}
function flute(f,dl,d,vol){const c=AU.ctx,t=c.currentTime+dl,o=c.createOscillator(),v=c.createOscillator(),vg=c.createGain(),gn=c.createGain(),lp=c.createBiquadFilter();o.type='sine';o.frequency.value=f;v.frequency.value=5;vg.gain.value=f*0.008;v.connect(vg);vg.connect(o.frequency);
 lp.type='lowpass';lp.frequency.value=f*3;gn.gain.setValueAtTime(0.0001,t);gn.gain.exponentialRampToValueAtTime(vol,t+0.09);gn.gain.setValueAtTime(vol,t+d*0.6);gn.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(lp);lp.connect(gn);gn.connect(AU.musB);
 nz(0.08,vol*0.25,'bandpass',f*2,f*2,3,dl,AU.musB);o.start(t);v.start(t);o.stop(t+d+0.05);v.stop(t+d+0.05)}
function padChord(fs,dl,d,vol){const c=AU.ctx,t=c.currentTime+dl,lp=c.createBiquadFilter(),gn=c.createGain();lp.type='lowpass';lp.frequency.value=900;gn.gain.setValueAtTime(0.0001,t);gn.gain.exponentialRampToValueAtTime(vol,t+d*0.3);gn.gain.exponentialRampToValueAtTime(0.0001,t+d);lp.connect(gn);gn.connect(AU.musB);
 fs.forEach(f=>[-6,6].forEach(cents=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=cents;o.connect(lp);o.start(t);o.stop(t+d+0.05)}))}
function newMotif(M){const L=[];let d=Math.floor(Math.random()*5);for(let i=0;i<8;i++){if(Math.random()>M.den&&i>0){L.push(null);continue}d+=[-2,-1,-1,0,1,1,2,3][Math.floor(Math.random()*8)];d=Math.max(-2,Math.min(9,d));L.push(d)}return L}
function lead(M,f,dl,d){const v=M.lv;if(M.lead==='pluck')pluck(f,d*1.6,v,dl,AU.musB);else if(M.lead==='flute')flute(f,dl,d*1.8,v);else if(M.lead==='bell')bell(f*2,d*3,v*0.8,dl,AU.musB);else if(M.lead==='bell2')bell(f*2,d*4,v*0.8,dl,AU.musB,1.41);else pluck(f,d*1.4,v*0.8,dl,AU.musB,'sawtooth')}
function musicTick(){if(!AU.ctx||!AU.on||!AU.mus||AU.ctx.state!=='running')return;const M0=MUS[AU.bi]||MUS[0],M=AU.boss?Object.assign({},M0,{bpm:M0.bpm*1.35,perc:'both',bass:2,den:.85,lv:M0.lv*1.1}):M0,c=AU.ctx,beat=60/M.bpm/2;
 if(AU.mbi!==AU.bi){AU.mbi=AU.bi;AU.step=0;AU.motif=null}
 if(AU.nextT<c.currentTime)AU.nextT=c.currentTime+0.05;
 while(AU.nextT<c.currentTime+0.6){const dl=AU.nextT-c.currentTime,st=AU.step++,bar=(st>>3)&3,pos=st&7,ch=M.prog[bar];
  if((st&31)===0&&(!AU.motif||Math.random()<0.5))AU.motif=newMotif(M);
  if(pos===0)padChord([deg(M,ch)/2,deg(M,ch+2)/2,deg(M,ch+4)/2],dl,beat*8.4,M.pad);
  if(M.bass&&(pos===0||(M.bass===2&&pos%2===0)||(pos===4&&Math.random()<0.6)))pluck(deg(M,ch)/4,beat*3,0.09,dl,AU.musB,'triangle');
  const mo=AU.motif;if(mo&&bar<3){let d=mo[pos];if(d!=null){if(bar===2&&pos>4)d+=Math.random()<0.5?2:-1;lead(M,deg(M,d+ch%2),dl,beat)}}
  else if(bar===3&&pos%2===0&&Math.random()<0.5)lead(M,deg(M,ch+4+pos/2),dl,beat);
  if(M.perc==='shaker'||M.perc==='both'){if(pos%2===1)nz(0.05,pos===3||pos===7?0.025:0.012,'highpass',6000,8000,1,dl,AU.musB)}
  if(M.perc==='kick'||M.perc==='both'){if(pos===0||(M.perc==='both'&&pos===4))tone(110,45,0.25,'sine',0.08,dl,AU.musB)}
  if(AU.boss&&pos===6)tone(160,70,0.18,'triangle',0.07,dl,AU.musB);
  if(M.perc==='drip'&&Math.random()<0.15)bell(1400+Math.random()*900,0.3,0.012,dl,AU.musB,2.01);
  AU.nextT+=beat}}
// Ambiance sonore par monde : un fond continu (vent, marais, bourdon) + des evenements (oiseaux, grenouilles, grillons, crepitements).
const AMBS=[{bed:['lowpass',500,.012,.08]},{bed:['lowpass',320,.016,.05]},{bed:['bandpass',800,.02,.13]},{bed:['lowpass',260,.01,.04]},{bed:['lowpass',180,.02,.07]},{bed:['lowpass',140,.012,.03],drone:1},{bed:['bandpass',1400,.008,.1]},{bed:['lowpass',220,.016,.43],drone:1}];
function ambBed(bi){const c=AU.ctx;if(AU.amb){const o=AU.amb;o.g.gain.setTargetAtTime(0.0001,c.currentTime,0.6);setTimeout(()=>{try{o.src.forEach(x=>x.stop())}catch(e){}},3000);AU.amb=null}
 const A=AMBS[bi];if(!A)return;const t=c.currentTime,s=c.createBufferSource(),f=c.createBiquadFilter(),gn=c.createGain(),l=c.createOscillator(),lg=c.createGain(),srcs=[s,l];s.buffer=AU.noise;s.loop=true;f.type=A.bed[0];f.frequency.value=A.bed[1];f.Q.value=A.bed[0]==='bandpass'?1.5:0.7;
 l.frequency.value=A.bed[3];lg.gain.value=A.bed[1]*0.5;l.connect(lg);lg.connect(f.frequency);gn.gain.setValueAtTime(0.0001,t);gn.gain.exponentialRampToValueAtTime(A.bed[2],t+2.5);s.connect(f);f.connect(gn);gn.connect(AU.ambB);s.start(t);l.start(t);
 if(A.drone)[55,55.7,82.4].forEach(fq=>{const o=c.createOscillator(),og=c.createGain();o.frequency.value=fq;og.gain.value=0.025;o.connect(og);og.connect(gn);o.start(t);srcs.push(o)});AU.amb={g:gn,src:srcs}}
function ambTick(){const c=AU.ctx,bi=AU.bi,R=Math.random;
 if(bi===0&&R()<.05){const n=2+Math.floor(R()*4),b=2200+R()*1600;for(let i=0;i<n;i++)tone(b,b*(1.2+R()*.3),.06,'sine',.012,i*.09+R()*.02,AU.ambB)}
 if(bi===1&&R()<.035){const f=70+R()*40,n=3+Math.floor(R()*4);for(let i=0;i<n;i++)tone(f,f*0.9,.05,'square',.012,i*.07,AU.ambB)}
 if(bi===1&&R()<.03)bell(1500+R()*800,.25,.008,0,AU.ambB,2.01);
 if(bi===2&&R()<.02)bell(2600+R()*1500,1.2,.006,0,AU.ambB,1.5);
 if(bi===3&&R()<.08){const f=4200+R()*600;for(let i=0;i<5;i++)tone(f,f,.025,'sine',.006,i*.045,AU.ambB)}
 if(bi===3&&R()<.006){tone(420,400,.35,'sine',.025,0,AU.ambB);tone(410,380,.5,'sine',.025,.5,AU.ambB)}
 if(bi===4&&R()<.35){for(let i=0;i<1+Math.floor(R()*3);i++)nz(.012,.03+R()*.03,'highpass',3000,2500,1,R()*.12,AU.ambB)}
 if(bi===5&&R()<.012)nz(1.4,.02,'bandpass',300+R()*400,900+R()*900,6,0,AU.ambB)}
function musicStart(){if(!AU.timer)AU.timer=setInterval(()=>{musicTick();if(!AU.ctx||!AU.on||!AU.mus||AU.ctx.state!=='running'){if(AU.amb&&AU.ctx){ambBed(-1);AU.abi=-1}return}if(AU.abi!==AU.bi){AU.abi=AU.bi;ambBed(AU.bi)}ambTick()},150)}
function toggleMusic(){AU.mus=!AU.mus;localStorage.setItem('sylveMus',AU.mus?'0':'1')}
document.addEventListener('visibilitychange',()=>{if(!AU.ctx)return;if(document.hidden)AU.ctx.suspend();else AU.ctx.resume()});

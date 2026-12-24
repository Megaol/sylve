// Sylve - Projectiles, impacts, effets visuels, chiffres flottants (decoupe de game.js, v1.23 ; ordre de chargement dans index.html)
const PSP={archer:520,luciole:360,abeille:520,chouette:600,givre:380,herisson:460,morille:340,renard:560};
function shoot(u,G,p,m,dmg,fn){u.fire=1;u.fa=Math.atan2(m.y-p.y,m.x-p.x);PROJ.push({k:u.type,x:p.x,y:p.y-6,m,tx:m.x,ty:m.y,sp:PSP[u.type]||400,fn,a:0,t:0})}
function impact(k,x,y){if(!OPT.fx)return;if(k==='archer'){FX.push({k:'flash',x,y,r:12,t:0,T:0.12,c:'#f4ecd8'});spark(x,y,'#c98d4a',6,80,80,3,0.4);spark(x,y,'#f4ecd8',3,50,0,2,0.25)}
 else if(k==='luciole'){FX.push({k:'ring',x,y,r:6,R:34,t:0,T:0.35,c:'#f2d649',f:'rgba(242,214,73,.25)'});spark(x,y,'#fff6b0',10,90,-30,3,0.5)}
 else if(k==='abeille'){spark(x,y,'#f2d649',4,60,50,3,0.25)}
 else if(k==='chouette'){FX.push({k:'flash',x,y,r:22,t:0,T:0.18,c:'#ffffff'});spark(x,y,'#8a5a3a',7,50,30,4,0.9);spark(x,y,'#e0b070',4,40,25,3,0.8)}
 else if(k==='givre'){FX.push({k:'ring',x,y,r:8,R:44,t:0,T:0.4,c:'#d8f4ff',f:'rgba(140,203,240,.25)'});spark(x,y,'#8ccbf0',10,110,0,4,0.45);spark(x,y,'#ffffff',5,70,0,3,0.35)}
 else if(k==='heal'){spark(x,y,'#7dff7d',6,40,-30,3,0.5);spark(x,y,'#ffffff',2,20,-20,2,0.4)}
 else spark(x,y,'#5e3b28',6,90,70,3,0.3)}
function updFX(dt){for(const f of FX)f.t+=dt;if(FX.some(f=>f.t>=f.T))FX=FX.filter(f=>f.t<f.T)}
function drawFX(){for(const f of FX){const a=f.t/f.T;g.globalAlpha=1-a;
 if(f.k==='ring'){const rr=f.r+(f.R-f.r)*a;if(f.f){g.fillStyle=f.f;g.beginPath();g.arc(f.x,f.y,rr,0,6.283);g.fill()}g.strokeStyle=f.c;g.lineWidth=3;g.beginPath();g.arc(f.x,f.y,rr,0,6.283);g.stroke();g.lineWidth=1}
 else if(f.k==='flash'){g.fillStyle=f.c;const r=f.r*(1-a*0.5);g.fillRect(f.x-r/2,f.y-1.5,r,3);g.fillRect(f.x-1.5,f.y-r/2,3,r);g.fillRect(f.x-r/4,f.y-r/4,r/2,r/2)}
 else if(f.k==='pulse'){g.strokeStyle='#8cc76a';g.lineWidth=3;g.beginPath();g.ellipse(f.x,f.y,f.r*a,f.r*a*0.8,0,0,6.283);g.stroke();g.lineWidth=1;g.globalAlpha=(1-a)*0.18;g.fillStyle='#8cc76a';g.fill()}else if(f.k==='thorn'){const n=14,h=a<0.4?a/0.4:1;for(let i=0;i<n;i++){const an=i/n*6.283+f.x,px=f.x+Math.cos(an)*f.r*0.9,py=f.y+Math.sin(an)*f.r*0.8;const hh=12*h;g.fillStyle='#2b1d2a';g.fillRect(px-3,py-hh+2,6,hh);g.fillRect(px-1,py-hh-1,2,3);g.fillStyle='#7a4aa0';g.fillRect(px-2,py-hh+3,4,hh-2);g.fillStyle='#b89ad8';g.fillRect(px-1,py-hh+1,1,hh-3);g.fillStyle='#4a2a6a';g.fillRect(px+1,py-hh+3,1,hh-3)}}
 g.globalAlpha=1}}
function drawSupport(T){S.guards.forEach(u=>{const G=gEff(u);if(!G.zone)return;const p=slotPos(u.slot),R=G.range*(1+0.05*(u.lv-1));g.globalAlpha=0.2+0.06*Math.sin(T*2);g.fillStyle='#5fa05a';g.beginPath();g.ellipse(p.x,p.y,R,R*0.85,0,0,6.283);g.fill();g.globalAlpha=0.85;g.strokeStyle='#3f7a45';g.lineWidth=2;g.setLineDash([3,5]);g.lineDashOffset=-T*6;g.stroke();g.setLineDash([]);g.lineWidth=1;g.globalAlpha=1;for(let i=0;i<6;i++){const a=i/6*6.283+T*0.3,r=R*(0.4+0.5*((T*0.4+i*0.37)%1));g.fillStyle='#9ad06e';g.fillRect(Math.round(p.x+Math.cos(a)*r),Math.round(p.y+Math.sin(a)*r*0.85),2,2)}});const F=S.guards.filter(u=>gEff(u).support);if(!F.length)return;
 F.forEach((f,fi)=>{const p=slotPos(f.slot),G=gEff(f);S.guards.forEach((q,qi)=>{if(q===f||gEff(q).support)return;const o=slotPos(q.slot);
  g.globalAlpha=0.38;g.strokeStyle='#f0a0d0';g.setLineDash([3,4]);g.lineDashOffset=-T*14;g.beginPath();g.moveTo(p.x,p.y-4);g.lineTo(o.x,o.y-4);g.stroke();g.setLineDash([]);g.globalAlpha=1;
  const k=(T*0.7+qi*0.23+fi*0.5)%1,x=p.x+(o.x-p.x)*k,y=p.y-4+(o.y-p.y)*k;g.fillStyle='#ffd0ec';g.fillRect(Math.round(x)-1,Math.round(y)-1,3,3);g.fillStyle='#f0a0d0';g.fillRect(Math.round(x)-2,Math.round(y),1,1);g.fillRect(Math.round(x)+2,Math.round(y),1,1);
  const a=0.5+0.5*Math.sin(T*4+qi);g.globalAlpha=a*0.8;g.fillStyle='#ffd0ec';g.fillRect(Math.round(o.x+11),Math.round(o.y-18),2,2);g.globalAlpha=1});
  if(G.heal){const a=0.4+0.2*Math.sin(T*3);g.globalAlpha=a;g.strokeStyle='#7dff7d';g.lineWidth=2;g.beginPath();g.ellipse(CX,CY+8,40+Math.sin(T*2)*3,12,0,0,6.283);g.stroke();g.lineWidth=1;g.globalAlpha=1}})}
function healShots(dt){S.guards.forEach(u=>{const G=gEff(u);if(!G.heal)return;u.hc=(u.hc||0)+dt;if(u.hc>0.9&&S.hp<S.maxhp){u.hc=0;const p=slotPos(u.slot);PROJ.push({k:'heal',x:p.x,y:p.y-8,m:null,tx:CX+(Math.random()*20-10),ty:CY-40,sp:150,fn:()=>{},a:0,t:0})}})}
function updProj(dt){for(const q of PROJ){(q.h=q.h||[]).push(q.x,q.y);if(q.h.length>8)q.h.splice(0,2);if(q.k==='heal'){}else if(q.m&&q.m.hp>0&&S.mons.includes(q.m)){q.tx=q.m.x;q.ty=q.m.y}else q.m=null;const dx=q.tx-q.x,dy=q.ty-q.y,d=Math.hypot(dx,dy),st=q.sp*dt;q.t+=dt;q.a=Math.atan2(dy,dx);
 if(d<=st+6||q.t>2){q.x=q.tx;q.y=q.ty;if(!q.m&&q.k!=='heal'){let b=null,bd=22;S.mons.forEach(o=>{const e=Math.hypot(o.x-q.x,o.y-q.y);if(o.hp>0&&e<bd){bd=e;b=o}});q.m=b}impact(q.k,q.x,q.y);q.fn({x:q.x,y:q.y,m:q.m});q.done=1}else{q.x+=dx/d*st;q.y+=dy/d*st}}
 if(PROJ.some(q=>q.done))PROJ=PROJ.filter(q=>!q.done)}
function drawProj(){for(const q of PROJ){if(OPT.fx&&q.h&&q.h.length>2){const c={luciole:'#f2d649',givre:'#d8f4ff',chouette:'#e0b070',archer:'#f4ecd8'}[q.k];if(c){g.fillStyle=c;for(let i=0;i<q.h.length;i+=2){g.globalAlpha=0.15+0.4*i/q.h.length;g.fillRect(Math.round(q.h[i])-1,Math.round(q.h[i+1])-1,2,2)}g.globalAlpha=1}}g.save();g.translate(Math.round(q.x),Math.round(q.y));g.rotate(q.a);const k=q.k;
 if(k==='archer'){g.fillStyle='#2b1d2a';g.fillRect(-7,-1.5,13,3);g.fillStyle='#c98d4a';g.fillRect(-6,-0.5,10,1);g.fillStyle='#d0d0d8';g.fillRect(4,-1.5,3,3);g.fillStyle='#f4ecd8';g.fillRect(-8,-2.5,3,2);g.fillRect(-8,0.5,3,2)}
 else if(k==='luciole'){const f=0.6+0.4*Math.sin(performance.now()/60);g.globalAlpha=0.35*f;g.fillStyle='#f2d649';g.fillRect(-5,-5,10,10);g.globalAlpha=1;g.fillStyle='#fff6b0';g.fillRect(-2,-2,4,4);g.fillStyle='#f2d649';g.fillRect(-3,-1,1,2);g.fillRect(2,-1,1,2)}
 else if(k==='abeille'){g.fillStyle='#2b1d2a';g.fillRect(-3,-1.5,7,3);g.fillStyle='#f2d649';g.fillRect(-2,-0.5,2,1);g.fillRect(1,-0.5,1,1);g.fillStyle='#d0d0d8';g.fillRect(4,-0.5,2,1)}
 else if(k==='chouette'){g.fillStyle='#2b1d2a';g.fillRect(-7,-2,14,4);g.fillStyle='#8a5a3a';g.fillRect(-6,-1,12,2);g.fillStyle='#e0b070';g.fillRect(-4,-1,7,1);g.fillStyle='#f4ecd8';g.fillRect(5,-1,2,2)}
 else if(k==='givre'){g.fillStyle='#2b1d2a';g.fillRect(-5,-3,10,6);g.fillStyle='#8ccbf0';g.fillRect(-4,-2,8,4);g.fillStyle='#d8f4ff';g.fillRect(-2,-1,5,2);g.fillStyle='#fff';g.fillRect(2,-1,2,1)}
 else if(k==='heal'){g.rotate(-q.a);g.globalAlpha=0.4;g.fillStyle='#7dff7d';g.fillRect(-5,-5,10,10);g.globalAlpha=1;g.fillStyle='#2b1d2a';g.fillRect(-1.5-1,-4,5,8);g.fillRect(-4,-1.5-1,8,5);g.fillStyle='#7dff7d';g.fillRect(-1.5,-3,3,6);g.fillRect(-3,-1.5,6,3)}
 else{g.fillStyle='#2b1d2a';g.fillRect(-5,-1,10,2);g.fillStyle='#e0b070';g.fillRect(2,-0.5,3,1)}
 g.restore()}}
function fmtI(v){v=Math.floor(v||0);return v<10000?String(v):fmtN(v)}
function offCost(){const O=B.offering;return Math.ceil(O.base*Math.pow(O.growth,S.off||0)*(1+stage())*costM())}
// Offrande au choix (v1.33) : graines, chance de charme, ou temps d'herbier
function offK(){const L=offList();return L.includes(S.offK)?S.offK:'graines'}
function offList(){const L=['graines'];if(B.charms&&chOk())L.push('charme');if(hbOk())L.push('herbier');return L}
function offTxt(K){const O=B.offering;return K==='charme'?'Charme '+Math.round(O.charmP*100)+'%':K==='herbier'?'Herbier -'+offMin()+' min':'Offrande +'+offGain()+'g'}
function offMin(){return Math.round(B.offering.herbMin*(1+stage()*0.5))}
function offDo(){const K=offK(),O=B.offering;S.off=(S.off||0)+1;S.stats.offer=(S.stats.offer||0)+1;if(K==='charme'){const n0=JSON.stringify(S.charms),s0=S.seeds;chDrop(O.charmP,true);if(JSON.stringify(S.charms)===n0&&S.seeds===s0){const n=Math.max(1,Math.round(offGain()/2));S.seeds+=n;return '+'+n+' graines (pas de charme)'}return S.seeds!==s0?'Charme deja au max : graines':'Charme !'}
 if(K==='herbier'){if(hbAny()){S.herb[hbFirst()].end-=offMin()*60000;hbCheck();return 'Herbier -'+offMin()+' min'}const n=offGain();S.seeds+=n;return '+'+n+' graines (pas de recherche)'}
 const n=offGain();S.seeds+=n;return '+'+n+' graines'}
function offGain(){return Math.max(1,Math.round(seedGainN(Math.max(S.wave,5))*B.offering.frac))}
function fmtN(v){return v>=1e9?(v/1e9).toFixed(1)+'G':v>=1e6?(v/1e6).toFixed(1)+'M':v>=1e4?Math.round(v/1e3)+'k':v>=1e3?(v/1e3).toFixed(1)+'k':v>=10?String(Math.round(v)):v.toFixed(1)}
const PERF={avg:16,low:0};function busy(){return PERF.low||(S&&S.mons&&S.mons.length>18)}function partCap(){return PERF.low?150:busy()?250:400}
function num(x,y,v,c,big){if(!OPT.nums)return {};if(busy()&&!big&&NUM.length>20)return {};if(NUM.length>(PERF.low?25:60))NUM.shift();const n={x,y,v,c,big,t:0};NUM.push(n);return n}
function updNum(dt){for(const n of NUM){n.t+=dt;n.y-=(n.big?26:20)*dt}if(NUM.some(n=>n.t>0.9))NUM=NUM.filter(n=>n.t<=0.9)}
function drawNum(){g.textAlign='center';for(const n of NUM){const a=n.t<0.6?1:1-(n.t-0.6)/0.3,s=typeof n.v==='number'?(n.pre||'')+fmtN(n.v):n.v,z=n.z||(n.big?14:10),k=n.big&&n.t<0.12?1.4-n.t*3:1;g.globalAlpha=Math.max(0,a);g.font=''+Math.round(z*k)+'px Pix,monospace';g.fillStyle='#2b1d2a';g.fillText(s+(n.big?'!':''),n.x+1,n.y+1);g.fillStyle=n.c;g.fillText(s+(n.big?'!':''),n.x,n.y)}g.globalAlpha=1;g.textAlign='left'}

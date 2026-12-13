// Sylve - prototype v2 : 3 gardiens, 3 monstres, graines. Equilibrage: data/balance.json
const cv=document.getElementById('c'),g=cv.getContext('2d'),W=360,H=640,CX=180,CY=300;
let B,S;
const SAVE='sylve2';
function fresh(seeds){return{sap:20,total:0,hp:B.treeHp,wave:0,timer:3,guards:[],mons:[],shots:[],over:false,gained:0,pick:null,seeds:seeds||0,t:Date.now()}}
function stage(){let s=0;B.stages.forEach((x,i)=>{if(S.total>=x.sap)s=i});return s}
function bonus(){return 1+B.seedBonus*S.seeds}
const ANG=[0,180,60,120,-60,-120];
function slotPos(i){const a=ANG[i]*Math.PI/180;return{x:CX+Math.cos(a)*118,y:CY+15+Math.sin(a)*105}}
function save(){S.t=Date.now();localStorage.setItem(SAVE,JSON.stringify(S))}
function pickType(){const ok=Object.entries(B.monsters).filter(([k,m])=>S.wave>=m.from);let w=ok.reduce((a,[k,m])=>a+m.weight,0),r=Math.random()*w;
 for(const [k,m] of ok){r-=m.weight;if(r<=0)return k}return ok[0][0]}
function spawn(){S.wave++;const n=B.perWave+S.wave;for(let i=0;i<n;i++){const a=Math.random()*6.283,d=260+Math.random()*60,k=pickType(),t=B.monsters[k];
 const hp=B.monsterBaseHp*Math.pow(B.monsterHpGrowth,S.wave)*t.hp;
 S.mons.push({k,x:CX+Math.cos(a)*d,y:CY+Math.sin(a)*d*0.9,hp,slow:0})}}
function update(dt){
 if(S.over)return;
 S.timer-=dt;if(S.timer<=0&&S.mons.length==0){spawn();S.timer=B.waveDelay}
 S.guards.forEach(u=>{u.cd-=dt;if(u.cd>0)return;const G=B.guardians[u.type],p=slotPos(u.slot);let best=null,bd=G.range;
  S.mons.forEach(m=>{const d=Math.hypot(m.x-p.x,m.y-p.y);if(d<bd){bd=d;best=m}});
  if(!best)return;u.cd=G.rate;const dmg=G.damage*(1+0.5*(u.lv-1))*bonus();
  if(G.all){S.mons.forEach(m=>{if(Math.hypot(m.x-p.x,m.y-p.y)<G.range)m.hp-=dmg});S.shots.push({x1:p.x,y1:p.y,r:G.range,t:0.12,c:G.color})}
  else if(G.aoe){S.mons.forEach(m=>{if(Math.hypot(m.x-best.x,m.y-best.y)<G.aoe){m.hp-=dmg;m.slow=1.5}});S.shots.push({x1:best.x,y1:best.y,r:G.aoe,t:0.15,c:G.color})}
  else{best.hp-=dmg;S.shots.push({x1:p.x,y1:p.y,x2:best.x,y2:best.y,t:0.1,c:G.color})}});
 S.mons.forEach(m=>{const T=B.monsters[m.k],d=Math.hypot(CX-m.x,CY-m.y);m.slow=Math.max(0,m.slow-dt);
  if(d<26){S.hp-=T.damage;m.hp=-1;m.hit=1}else{const sp=T.speed*(m.slow>0?0.5:1);m.x+=(CX-m.x)/d*sp*dt;m.y+=(CY-m.y)/d*sp*dt}});
 S.mons=S.mons.filter(m=>{if(m.hp<=0){if(!m.hit){const s=B.monsters[m.k].sap*bonus();S.sap+=s;S.total+=s}return false}return true});
 S.shots.forEach(s=>s.t-=dt);S.shots=S.shots.filter(s=>s.t>0);
 if(S.hp<=0){S.over=true;S.gained=Math.max(1,S.wave-2);S.seeds+=S.gained;save()}
}
function btn(i){return{x:12+i*116,y:560,w:108,h:44}}
function draw(){
 const st=stage(),dark=Math.min(1,(S.wave+st*3)/40);
 g.imageSmoothingEnabled=false;const T=performance.now()/1000;g.drawImage(BG,0,0);g.fillStyle=`rgba(20,0,40,${(dark*0.6).toFixed(2)})`;g.fillRect(0,0,W,H);
 drawTree(g,CX,CY,st,dark);
 for(let i=0;i<B.stages[st].slots;i++){const p=slotPos(i),u=S.guards.find(x=>x.slot==i);
  g.fillStyle='#8a8a8a';g.fillRect(p.x-14,p.y-14,28,28);g.fillStyle='#b8b8b0';g.fillRect(p.x-14,p.y-14,28,3);g.fillRect(p.x-14,p.y-14,3,28);g.fillStyle='#5a5a5a';g.fillRect(p.x-14,p.y+11,28,3);g.fillRect(p.x+11,p.y-14,3,28);g.fillStyle='#6f6f68';g.fillRect(p.x-11,p.y-11,22,22);
  if(S.pick===i){g.strokeStyle='#fff';g.strokeRect(p.x-15,p.y-15,30,30)}
  if(u){const im=SPR[u.type];shadow(g,p.x,p.y+11,10,4);g.drawImage(im,Math.round(p.x-im.width/2),Math.round(p.y-im.height/2-2+Math.sin(T*3+i)*1.2));g.fillStyle='#fff';g.font='bold 11px monospace';g.fillText(u.lv,p.x+5,p.y+13)}}
 S.mons.forEach(m=>{const im=SPR[m.k];shadow(g,m.x,m.y+im.height/2-2,im.width/2.2,3);g.drawImage(im,Math.round(m.x-im.width/2),Math.round(m.y-im.height/2+Math.sin(T*8+m.x)*1.5));if(m.slow>0){g.strokeStyle='#f2d649';g.strokeRect(m.x-im.width/2-2,m.y-im.height/2-2,im.width+4,im.height+4)}});
 S.shots.forEach(s=>{g.strokeStyle=s.c;g.beginPath();if(s.r)g.arc(s.x1,s.y1,s.r,0,6.283);else{g.moveTo(s.x1,s.y1);g.lineTo(s.x2,s.y2)}g.stroke()});
 g.fillStyle='#fff';g.font='16px monospace';
 g.fillText('Seve: '+Math.floor(S.sap),12,24);g.fillText(B.stages[st].name+' - vague '+S.wave,12,46);
 g.textAlign='right';g.fillText('Graines: '+S.seeds,348,24);g.textAlign='left';
 g.fillStyle='#400';g.fillRect(12,56,336,8);g.fillStyle='#e04040';g.fillRect(12,56,336*Math.max(0,S.hp/B.treeHp),8);
 if(S.pick!==null){Object.values(B.guardians).forEach((G,i)=>{const b=btn(i);g.fillStyle=S.sap>=G.cost?G.color:'#555';g.fillRect(b.x,b.y,b.w,b.h);
  g.fillStyle='#fff';g.font='13px monospace';g.fillText(G.label,b.x+8,b.y+18);g.fillText(G.cost+' seve',b.x+8,b.y+35)})}
 else{g.fillStyle='#e8d9a0';g.font='13px monospace';g.fillText('Touche un emplacement: poser / ameliorer',12,H-14)}
 if(S.over){g.fillStyle='rgba(0,0,0,.7)';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='22px monospace';g.fillText("L'arbre est tombe",70,280);
  g.font='15px monospace';g.fillText('+'+S.gained+' graine(s) : bonus permanent',50,315);g.fillText('Total: '+S.seeds+' (+'+Math.round(B.seedBonus*S.seeds*100)+'% degats et seve)',30,340);
  g.font='14px monospace';g.fillText('Touche pour renaitre',100,380)}
}
function tap(e){
 const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 if(S.over){S=fresh(S.seeds);return}
 if(S.pick!==null){Object.keys(B.guardians).forEach((k,i)=>{const b=btn(i),G=B.guardians[k];
  if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h&&S.sap>=G.cost){S.sap-=G.cost;S.guards.push({slot:S.pick,type:k,lv:1,cd:0});S.pick=null}});}
 const st=stage();let hit=false;
 for(let i=0;i<B.stages[st].slots;i++){const p=slotPos(i);if(Math.abs(x-p.x)<18&&Math.abs(y-p.y)<18){hit=true;
  const u=S.guards.find(q=>q.slot==i);
  if(!u){S.pick=S.pick===i?null:i}
  else{const c=Math.floor(B.upgradeBase*Math.pow(B.upgradeGrowth,u.lv-1));if(S.sap>=c&&u.lv<5){S.sap-=c;u.lv++}S.pick=null}
  break}}
 if(!hit&&y<540)S.pick=null;
}
cv.addEventListener('pointerdown',tap);
fetch('data/balance.json?v=7').then(r=>r.json()).then(b=>{B=b;
 try{S=JSON.parse(localStorage.getItem(SAVE))}catch(e){}
 if(!S)S=fresh();else if(S.over)S=fresh(S.seeds);
 else{S.pick=null;const away=Math.min(8*3600,(Date.now()-S.t)/1000);S.sap+=Math.floor(away*0.05*(1+stage()));S.mons=[]}
 let last=performance.now(),acc=0;
 (function loop(n){const dt=Math.min(0.1,(n-last)/1000);last=n;update(dt);draw();acc+=dt;if(acc>5){save();acc=0}requestAnimationFrame(loop)})(last);
});

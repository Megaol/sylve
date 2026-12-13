// Sylve - prototype (carres et chiffres). Equilibrage: data/balance.json
const cv=document.getElementById('c'),g=cv.getContext('2d'),W=360,H=640,CX=180,CY=300;
let B,S;
const SAVE='sylve1';
function fresh(){return{sap:20,total:0,hp:null,wave:0,timer:3,guards:[],mons:[],shots:[],over:false,t:Date.now()}}
function stage(){let s=0;B.stages.forEach((x,i)=>{if(S.total>=x.sap)s=i});return s}
function slotPos(i){const a=i*2*Math.PI/6-Math.PI/2,r=70;return{x:CX+Math.cos(a)*r,y:CY+Math.sin(a)*r}}
function save(){S.t=Date.now();localStorage.setItem(SAVE,JSON.stringify(S))}
function spawn(){S.wave++;const n=B.monster.perWave+S.wave;for(let i=0;i<n;i++){const a=Math.random()*6.283,d=260+Math.random()*60;
S.mons.push({x:CX+Math.cos(a)*d,y:CY+Math.sin(a)*d*0.9,hp:B.monster.hp*Math.pow(B.monster.hpGrowth,S.wave)})}}
function update(dt){
 if(S.over)return;
 S.timer-=dt;if(S.timer<=0&&S.mons.length==0){spawn();S.timer=B.waveDelay}
 S.guards.forEach(u=>{u.cd-=dt;if(u.cd<=0){const p=slotPos(u.slot);let best=null,bd=B.guardian.range;
  S.mons.forEach(m=>{const d=Math.hypot(m.x-p.x,m.y-p.y);if(d<bd){bd=d;best=m}});
  if(best){best.hp-=B.guardian.damage*(1+0.5*(u.lv-1));u.cd=B.guardian.rate;S.shots.push({x1:p.x,y1:p.y,x2:best.x,y2:best.y,t:0.1})}}});
 S.mons.forEach(m=>{const d=Math.hypot(CX-m.x,CY-m.y);if(d<18){S.hp-=B.monster.damage;m.hp=-1;m.hit=1}else{m.x+=(CX-m.x)/d*B.monster.speed*dt;m.y+=(CY-m.y)/d*B.monster.speed*dt}});
 S.mons=S.mons.filter(m=>{if(m.hp<=0){if(!m.hit){S.sap+=B.monster.sap;S.total+=B.monster.sap}return false}return true});
 S.shots.forEach(s=>s.t-=dt);S.shots=S.shots.filter(s=>s.t>0);
 if(S.hp<=0)S.over=true;
}
function draw(){
 const st=stage(),dark=Math.min(1,(S.wave+st*3)/40);
 g.fillStyle=`rgb(${Math.round(70-45*dark)},${Math.round(130-80*dark)},${Math.round(80-45*dark)})`;g.fillRect(0,0,W,H);
 const sz=14+st*9;g.fillStyle='#6b4a2b';g.fillRect(CX-sz/4,CY-sz/2,sz/2,sz);g.fillStyle='#3f9a4a';g.beginPath();g.arc(CX,CY-sz/2,sz*0.8,0,6.283);g.fill();
 for(let i=0;i<B.stages[st].slots;i++){const p=slotPos(i),u=S.guards.find(x=>x.slot==i);
  g.strokeStyle='#e8d9a0';g.strokeRect(p.x-12,p.y-12,24,24);
  if(u){g.fillStyle='#c0504a';g.fillRect(p.x-9,p.y-9,18,18);g.fillStyle='#fff';g.font='11px monospace';g.fillText(u.lv,p.x-3,p.y+4)}}
 g.fillStyle='#222';S.mons.forEach(m=>g.fillRect(m.x-6,m.y-6,12,12));
 g.strokeStyle='#ffe066';S.shots.forEach(s=>{g.beginPath();g.moveTo(s.x1,s.y1);g.lineTo(s.x2,s.y2);g.stroke()});
 g.fillStyle='#fff';g.font='16px monospace';
 g.fillText('Seve: '+Math.floor(S.sap),12,24);g.fillText(B.stages[st].name+' - vague '+S.wave,12,46);
 g.fillStyle='#400';g.fillRect(12,56,336,8);g.fillStyle='#e04040';g.fillRect(12,56,336*Math.max(0,S.hp/B.treeHp),8);
 g.fillStyle='#e8d9a0';g.font='13px monospace';g.fillText('Touche un emplacement: poser / ameliorer',12,H-14);
 if(S.over){g.fillStyle='rgba(0,0,0,.7)';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='22px monospace';g.fillText("L'arbre est tombe",70,300);g.font='14px monospace';g.fillText('Touche pour recommencer',90,330)}
}
function tap(e){
 const r=cv.getBoundingClientRect(),t=e.touches?e.touches[0]:e,x=(t.clientX-r.left)*W/r.width,y=(t.clientY-r.top)*H/r.height;
 if(S.over){S=fresh();S.hp=B.treeHp;return}
 const st=stage();
 for(let i=0;i<B.stages[st].slots;i++){const p=slotPos(i);if(Math.abs(x-p.x)<18&&Math.abs(y-p.y)<18){
  const u=S.guards.find(q=>q.slot==i);
  if(!u){if(S.sap>=B.guardian.cost){S.sap-=B.guardian.cost;S.guards.push({slot:i,lv:1,cd:0})}}
  else{const c=Math.floor(B.guardian.upgradeBase*Math.pow(B.guardian.upgradeGrowth,u.lv-1));if(S.sap>=c&&u.lv<5){S.sap-=c;u.lv++}}
  return}}
}
cv.addEventListener('pointerdown',tap);
fetch('data/balance.json').then(r=>r.json()).then(b=>{B=b;
 try{S=JSON.parse(localStorage.getItem(SAVE))}catch(e){}
 if(!S||S.over){S=fresh();S.hp=B.treeHp}
 else{const away=Math.min(8*3600,(Date.now()-S.t)/1000);S.sap+=Math.floor(away*0.05*(1+stage()));S.mons=[]}
 let last=performance.now(),acc=0;
 (function loop(n){const dt=Math.min(0.1,(n-last)/1000);last=n;update(dt);draw();acc+=dt;if(acc>5){save();acc=0}requestAnimationFrame(loop)})(last);
});

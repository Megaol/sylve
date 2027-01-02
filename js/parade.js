// Sylve - Parade (v2.08, N37) : garder le doigt sur l'arbre leve ses racines ; un monstre qui arrive rebondit au lieu de le blesser (il reste a tuer), un tir est arrete. Un simple toucher ouvre toujours la croissance.
// Donnees : B.parry {from (1re vague), max (s de reserve), fill (s rendues par seconde, racines baissees), min (reserve qu'il faut pour lever), push (vitesse du rebond), dur (s de rebond), stun (s), boss (rebond d'un boss x), back (s rendues a la reserve, une fois par monstre repousse : le bon moment se paie, sans pouvoir durer toujours), times (un meme monstre n'est repousse qu'autant de fois : sinon des appuis parfaits tiennent une partie perdue pendant des heures)}
// Etat : S.pd reserve en s (absente = pleine), m.kb (s de rebond restantes), m.pk (fois ou il a ete repousse). PDH = on veut parer (doigt pose, ou robot), PDU = racines levees (pas sauvegardes). Auto ne pare jamais
let PDH=false,PDU=false,PDP=null,PDB=0;
function pdOk(){return !!B.parry&&S.wave>=B.parry.from&&S.chal!=='calme'&&!S.over}
function pdLeft(){return S.pd==null?B.parry.max:S.pd}
function pdTick(dt){const X=B.parry;if(!pdOk()){PDU=false;return}const r=pdLeft();if(PDB>0)PDB-=dt;
 if(PDH&&(PDU||r>=X.min)&&r>0){if(!PDU){sfx('shield');S.stats.pdN=(S.stats.pdN||0)+1}PDU=true;S.pd=Math.max(0,r-dt);if(S.pd<=0){PDU=false;PDH=false}}
 else{PDU=false;S.pd=Math.min(X.max,r+X.fill*dt)}}
// Un tir ou une flambee arrive : vrai = arrete
function pdStop(){if(!PDU)return false;pdFx(CX,CY-40);return true}
function pdFx(x,y){PDB=0.25;S.stats.pdK=(S.stats.pdK||0)+1;burst(x,y,'#c98d4a',8);SHAKE=Math.max(SHAKE,0.1);sfx('place')}
// Appele par update() pour chaque monstre, juste avant le contact ; vrai = il rebondit
function pdHit(m,T,d,dt){const X=B.parry;if(!X)return false;
 if(!(m.kb>0)){if(d>=26||!PDU||m.gold)return false;if((m.pk||0)>=X.times){S.texts.push({x:m.x,y:m.y-18,t:1,s:'PASSE !'});return false}m.kb=X.dur;m.pk=(m.pk||0)+1;if(m.pk===1)S.pd=Math.min(X.max,pdLeft()+X.back);m.stun=Math.max(m.stun||0,X.dur+X.stun);pdFx(m.x,m.y-4)}
 m.kb-=dt;const v=X.push*(T.boss?X.boss:1)*dt,q=d||1;m.x-=(CX-m.x)/q*v;m.y-=(CY-m.y)/q*v;return true}
// Doigt : rester sur l'arbre (0,16 s) leve les racines ; relacher avant = toucher ordinaire
function pdDown(e,x,y){if(!pdOk()||!fldFree()||S.bi||Math.hypot(x-CX,y-(CY-30))>=34)return false;auInit();PDP={e:{clientX:e.clientX,clientY:e.clientY},on:0};const p=PDP;p.to=setTimeout(()=>{p.on=1;PDH=true;if(pdLeft()<B.parry.min)sfx('ui')},160);return true}
function pdUp(t){const p=PDP;if(!p)return false;PDP=null;clearTimeout(p.to);PDH=false;if(t&&!p.on)tap(p.e);return true}
// Racines levees en couronne, et reserve en arc sous l'arbre (visible quand elle n'est pas pleine)
function drawParry(T){if(!pdOk())return;const X=B.parry,f=pdLeft()/X.max,y0=CY+4;
 if(PDU){const b=PDB>0?3:0;if(OPT.fx){g.globalAlpha=0.16+0.06*Math.sin(T*9);g.fillStyle=b?'#ffe680':'#8cc76a';g.beginPath();g.ellipse(CX,y0,34+b,20+b,0,0,6.283);g.fill();g.globalAlpha=1}
  for(let i=0;i<12;i++){const a=i/12*6.283+0.26,x=Math.round(CX+Math.cos(a)*(31+b)),y=Math.round(y0+Math.sin(a)*(17+b)),h=14+((i*5)%3)*3,l=Math.cos(a)>0?2:-2;
   g.fillStyle='#2b1d2a';g.fillRect(x-4,y-h,8,h+3);g.fillRect(x-3+l,y-h-5,6,6);g.fillStyle='#8a5a3a';g.fillRect(x-2,y-h,4,h+1);g.fillRect(x-1+l,y-h-3,3,4);g.fillStyle='#c98d4a';g.fillRect(x-2,y-h,2,h)}}
 if(f<0.995||PDU){const w=40,x=CX-w/2,y=CY+27;g.fillStyle='#2b1d2a';g.fillRect(x-2,y-2,w+4,8);g.fillStyle='#4a3046';g.fillRect(x,y,w,4);g.fillStyle=pdLeft()<X.min?'#e0705a':'#c98d4a';g.fillRect(x,y,Math.round(w*f),4);g.fillStyle='#2b1d2a';g.fillRect(Math.round(x+w*X.min/X.max),y,1,4)}}

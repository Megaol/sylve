// Sylve - Carrefour (v1.60, chantier profondeur etape 3) : avant chaque nouveau monde, le joueur choisit 1 chemin parmi 3.
// Un chemin = une regle pour tout le monde qui commence. Toujours 3 panneaux : le Sentier (rien ne change), un pari (plus dur, plus riche) et un chemin prudent (plus sur, plus pauvre).
// Donnees : B.variants (pick, autoWait, lock, list ; safe:1 = Sentier, kind = pari ou prudent). Etat : S.cfP {o,sel,t,a,s,bi,fa} choix ouvert, S.cfN chemin pris pour le monde qui arrive,
// Bifurcation (v1.92, N22) : au milieu de chaque monde (B.variants.mid, vagues), on peut garder son chemin ou en changer jusqu'a la fin du monde : S.cfP.mid=1, S.cfM {monde:cle}.
// S.cfW vague deja traitee, S.cfH {monde:cle} chemins de la partie, S.cfA cote du Defile, S.var chemin du monde en cours (lu par varO(), wxV() et cfV()).
function cfT(k){return B.variants.list.find(q=>q.key===k)}
function cfV(f){const v=varO();return (v&&v[f])||0}
function cfOk(q){if(q.boon&&!B.boons)return false;if(q.only){const w=S.wave+1,bi=biomeIdx(w);if(!Object.values(B.monsters).some(m=>m[q.only]&&!m.boss&&(m.from||0)<=w&&(m.minBiome||0)<=bi))return false}if(q.front&&(!B.front||S.wave+1<B.front.from))return false;return true}
function cfMidW(w){const X=B.variants;return !!(X&&X.mid&&X.mid.includes(w))}
function cfDue(){const X=B.variants;if(!X||!X.pick||!S.tutDone)return false;const w=S.wave+1,bi=biomeIdx(w);return (bi!==biomeIdx(S.wave)||cfMidW(w))&&bi>=X.minBiome&&(S.best||0)>=X.from&&(S.cfW||0)<w}
function cfRoll(mid){const X=B.variants,s=X.list.find(q=>q.safe),pk=kd=>{const L=X.list.filter(q=>q.kind===kd&&cfOk(q));return L.length?L[Math.floor(Math.random()*L.length)].key:null};
 // bifurcation : garder son chemin ; sur le Sentier, un pari ou un prudent ; sur un autre chemin, revenir au Sentier ou passer a l'autre sorte
 const v=varO();if(mid&&v)return [v.key,s&&s.key,pk(v.kind==='pari'?'prudent':'pari')].filter(k=>k);
 return [s&&s.key,pk('pari'),pk('prudent')].filter(k=>k)}
function cfOpen(){const mid=biomeIdx(S.wave+1)===biomeIdx(S.wave)?1:0,o=cfRoll(mid);S.cfW=S.wave+1;if(o.length<2)return false;const D=B.front?B.front.dirs:[0];S.cfP={o,mid,sel:-1,t:0,a:0,s:0,bi:biomeIdx(S.wave+1),fa:D[Math.floor(Math.random()*D.length)]};S.pick=null;S.grow=false;S.evo=null;if(typeof INFO!=='undefined')INFO=null;if(typeof DRG!=='undefined')DRG=null;sfx('world');return true}
// Chemins pris dans la partie, dans l'ordre (avant le monde bi si donne), bifurcations comprises
function cfPast(bi){const L=[];Object.keys(S.cfH||{}).concat(Object.keys(S.cfM||{}).map(i=>+i+0.5)).map(Number).sort((a,b)=>a-b).filter(i=>bi==null||i<bi).forEach(i=>{const k=i%1?S.cfM[i-0.5]:S.cfH[i],v=cfT(k);if(v&&!(i%1&&L.length&&L[L.length-1]===v))L.push(v)});return L}
function cfCur(){const v=varO();return v?v.key:B.variants.list.find(q=>q.safe).key}
function cfTake(k){const v=cfT(k),P=S.cfP;if(!v||!P)return;if(P.mid){(S.cfM=S.cfM||{})[P.bi]=k;if(k===cfCur()){S.cfP=null;S.timer=Math.max(S.timer||0,1.2);toast('Tu gardes ton chemin : '+v.name);sfx('ui');save();return}S.stats.mids=(S.stats.mids||0)+1}else(S.cfH=S.cfH||{})[P.bi]=k;S.cfN=k;S.cfP=null;S.timer=Math.max(S.timer||0,v.front?2.5:1.2);
 if(v.boon&&B.boons)S.bnQ=(S.bnQ||0)+v.boon;if(v.heal&&S.hp<S.maxhp){const h0=S.hp;S.hp=Math.min(S.maxhp,S.hp+S.maxhp*v.heal);num(CX,CY-64,'+'+Math.round(S.hp-h0),'#8cf0b0',true)}if(v.front&&B.front){S.cfA=P.fa;S.fr=cfFr(v,P.fa);if(S.auto&&autoOk())frFace()}
 const c=v.color||'#b8d89a';burst(CX,CY-30,c,18);FX.push({k:'ring',x:CX,y:CY-20,r:10,R:90,c,t:0,T:0.6});toast('Chemin : '+v.name+(v.safe?'':' - '+cfDesc(v,P.fa)));sfx('up');save()}
// Regle du monde qui commence (appele par spawn() au changement de monde)
function cfEnter(){const k=S.cfN,v=k&&B.variants?cfT(k):null;S.cfN=null;S.var=null;if(!v||v.safe)return;S.var=k;S.stats.vars=(S.stats.vars||0)+1;S.texts.push({x:180,y:186,t:4,s:v.name.toUpperCase()})}
// Changement de chemin en milieu de monde (appele par spawn()) : quitter le Defile rend un front tire au sort
function cfMid(){const o=varO();if(!S.cfN)return;if(o&&o.front){S.fr=null;S.frN=null;S.frB=null;S.frNb=null}cfEnter()}
function cfFr(v,a){return{k:v.front===2?'tenaille':'assaut',a:v.front===2?a%180:a}}
function cfFront(){const v=varO();return v&&v.front&&B.front?cfFr(v,S.cfA||0):null}
function cfWave(){const rg=cfV('regen');if(rg&&S.hp>0&&S.hp<S.maxhp){const h0=S.hp;S.hp=Math.min(S.maxhp,S.hp+S.maxhp*rg);num(CX,CY-64,'+'+Math.round(S.hp-h0),'#8cf0b0',true);if(OPT.fx)FX.push({k:'ring',x:CX,y:CY-20,r:8,R:50,c:'#8cf0b0',t:0,T:0.5})}}
function cfDesc(v,fa){if(!v.front||!B.front)return v.desc;const N=B.front.names,d=frDirs(cfFr(v,fa)).map(a=>N[String(((a%360)+360)%360)]||'un cote');return v.desc.replace('#',d.join(' et '))}
function cfTick(dt){const P=S.cfP,X=B.variants,d=dt/(S.speed||1);P.t+=d;P.a+=d;P.s+=d;const w=window.BNWAIT!=null?window.BNWAIT:X.autoWait;if(S.auto&&autoOk()&&P.t>=w){const s=P.mid?cfT(cfCur()):X.list.find(q=>q.safe)||cfT(P.o[0]);cfTake(s.key);S.texts.push({x:180,y:0,t:3,s:"L'Esprit "+(P.mid?'garde':'prend')+' le chemin '+s.name})}}
// Ecran de choix : 3 panneaux (toucher puis retoucher pour confirmer) et la route de la partie en bas
function cfCard(r,k,sel,fa,keep){const v=cfT(k),c=v.color||'#b8d89a',tg=keep?'Garder':v.safe?'':(B.variants.tags||{})[v.kind]||'';
 icCard(r,{k:v.key,t:v.name,c,sel,fx:v.ic,none:'Rien ne change',sub:v.hint,txt:sel?cfDesc(Object.assign({},v,{desc:(keep&&v.keep)||v.long||v.desc}),keep&&v.front?S.cfA||0:fa):null,ft:'Touche encore pour partir'});
 g.font='11px Pix,monospace';g.textAlign='right';g.fillStyle=c;g.fillText(tg,r.x+r.w-(v.kind?32:12),r.y+24);if(v.kind)icn(v.kind,r.x+r.w-19,r.y+20,Z15);g.textAlign='left'}
function cfRoute(y,cur){const n=B.biomes.length,H=S.cfH||{},x0=30,dx=(W-60)/(n-1);g.fillStyle='#4a3a4a';g.fillRect(x0,y+3,W-60,2);for(let i=0;i<n;i++){const x=Math.round(x0+i*dx),k=H[i],v=k&&cfT(k),here=i===cur,past=i<cur;
  g.fillStyle='#2b1d2a';g.fillRect(x-5,y-1,10,10);g.fillStyle=here?(Math.floor(performance.now()/350)%2?'#f2d649':'#fff'):v?(v.color||'#b8d89a'):past?'#8a8a98':'#4a3a4a';g.fillRect(x-4,y,8,8);if(v&&!here){icn(v.key,x,y+4,Z15);hot(x-14,y-12,28,32,()=>({k:v.key,c:v.color,t:B.biomes[i].name+' : '+v.name,s:v.long||v.desc}))}else if(here)hot(x-14,y-12,28,32,()=>({k:bIc(i),t:'Monde '+(i+1)+' sur '+n,s:B.biomes[i].name+'. Record : vague '+(S.best||0)+'.'}))}}
function drawCf(){const P=S.cfP,X=B.variants;if(!P||!X)return;const bm=B.biomes[P.bi],nx=B.biomes[P.bi+1];g.fillStyle='rgba(10,6,20,.82)';g.fillRect(0,0,W,H);g.textAlign='center';pbanner(P.mid?'Bifurcation':'Carrefour',180,92,'#5a4a2a');
 icn(bIc(P.bi),P.mid?104:112,126,Z15);g.font='14px Pix,monospace';g.fillStyle='#e8d9a0';g.textAlign='left';g.fillText(bm.name,P.mid?120:128,131);g.font='12px Pix,monospace';g.fillStyle='#8a8a98';g.textAlign='right';g.fillText((P.mid?S.wave+1:bm.from)+(nx?'-'+(nx.from-1):'+'),340,131);g.textAlign='left';
 bnRects(P.o.length).forEach((r,i)=>cfCard(r,P.o[i],P.sel===i,P.fa,P.mid&&P.o[i]===cfCur()));
// Boss et menace du monde qui arrive : dessins et vagues, le detail est dans l'infobulle
 {const b=cfBoss(P.bi);if(b){icBox('boss',16,512,30,b.t.color||'#e04040',2);fitImg(b.im,68,527,34,32);g.font='11px Pix,monospace';g.fillStyle='#ddd';g.fillText(b.n,90,532,70);hot(14,508,146,38,()=>({k:'boss',c:b.t.color||'#e04040',t:b.t.label,s:'Boss, '+b.w+(b.d?' : '+b.d:'')+'.'}))}}
 {const t=S.mnNb===P.bi?mnT(S.mnN):null,L=t&&mnWeakN(t)?t.weak:[];if(t){icBox(t.key,176,512,30,'#e04040',2);L.forEach((k,i)=>{fitImg(SPR[k],226+i*36,527,30,30);mnSign(240+i*36,533,'#ff5a4a')});if(!L.length)icn('prudent',224,527,2);hot(174,508,170,38,()=>({k:t.key,c:'#e04040',t:'Menace : '+t.name,s:t.desc+(L.length?'. Gardiens genes : '+mnWeakN(t)+'.':', '+mnOff(t)+'.'),g:L}))}}
 cfRoute(568,P.bi);g.textAlign='center';g.font='10px Pix,monospace';
 if(S.auto&&autoOk()){const w=window.BNWAIT!=null?window.BNWAIT:X.autoWait,s=X.list.find(q=>q.safe);g.fillStyle='#e0b070';g.fillText("Mode Auto : l'Esprit "+(P.mid?'gardera ton chemin':'prendra le '+(s?s.name:'premier chemin'))+' dans '+Math.max(0,Math.ceil(w-P.t))+' s',180,600)}g.textAlign='left'}
// Boss du monde qui arrive (v1.70, affichage seul) : nom, vagues ou il vient et ce qu'il fait
function cfBoss(bi){const bm=B.biomes[bi],nx=B.biomes[bi+1],E=B.bossEvery;if(!bm||!E)return null;const k=(B.monsters[bm.boss]&&bm.boss)||'boss',t=B.monsters[k];if(!t)return null;const L=[];for(let w=Math.ceil(Math.max(bm.from,S.wave+1,1)/E)*E;(nx?w<nx.from:!L.length)&&L.length<4;w+=E)L.push(w);if(!L.length)return null;
 const a=t.desc?[t.desc]:monAb(t);return{t,im:SPR[k]||SPR.boss,n:L.join(' '),w:(L.length>1?'vagues ':'vague ')+L.join(', ').replace(/, (\d+)$/,' et $1'),d:a[0]||''}}
function cfTap(x,y){const P=S.cfP,X=B.variants;if(P.a<(X.lock||0.7))return;const i=bnRects(P.o.length).findIndex(r=>x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.h);if(i<0){P.sel=-1;return}if(P.sel===i){if(P.s>=0.3)cfTake(P.o[i]);return}P.sel=i;P.s=0;P.t=0;sfx('ui')}

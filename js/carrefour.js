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
function cfOpen(){const mid=biomeIdx(S.wave+1)===biomeIdx(S.wave)?1:0,o=cfRoll(mid);S.cfW=S.wave+1;if(o.length<2)return false;const D=B.front?B.front.dirs:[0];S.cfP={o,mid,sel:-1,t:0,a:0,s:0,bi:biomeIdx(S.wave+1),fa:D[Math.floor(Math.random()*D.length)]};S.pick=null;S.grow=false;S.evo=null;S.bnS=0;if(typeof INFO!=='undefined')INFO=null;if(typeof DRG!=='undefined')DRG=null;sfx('world');return true}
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
function cfCard(r,k,sel,fa,keep){const v=cfT(k),c=v.color||'#b8d89a';ppanel(r.x,r.y,r.w,r.h,sel?'#2c3a26':'#221a2e');g.fillStyle=c;g.fillRect(r.x+5,r.y+5,6,r.h-10);if(sel){g.strokeStyle='#f2d649';g.lineWidth=2;g.strokeRect(r.x+1,r.y+1,r.w-2,r.h-2);g.lineWidth=1}
 g.textAlign='left';g.font='16px Pix,monospace';g.fillStyle='#f4ecd8';g.fillText(v.name,r.x+20,r.y+25);g.font='11px Pix,monospace';g.textAlign='right';g.fillStyle=c;g.fillText(keep?'Garder':v.safe?'Sans risque':(B.variants.tags||{})[v.kind]||'',r.x+r.w-12,r.y+24);g.textAlign='left';
 g.font='10px Pix,monospace';g.fillStyle=c;g.fillText(v.hint||'',r.x+20,r.y+40);g.font='11px Pix,monospace';g.fillStyle='#ddd';wrapT(cfDesc(Object.assign({},v,{desc:(keep&&v.keep)||v.long||v.desc}),keep&&v.front?S.cfA||0:fa),48).slice(0,3).forEach((s,i)=>g.fillText(s,r.x+20,r.y+58+i*15));
 if(sel){g.textAlign='center';g.font='12px Pix,monospace';g.fillStyle='#f2d649';g.fillText('Touche encore pour confirmer',r.x+r.w/2,r.y+r.h-8);g.textAlign='left'}}
function cfRoute(y,cur){const n=B.biomes.length,H=S.cfH||{},x0=30,dx=(W-60)/(n-1);g.fillStyle='#4a3a4a';g.fillRect(x0,y+3,W-60,2);for(let i=0;i<n;i++){const x=Math.round(x0+i*dx),k=H[i],v=k&&cfT(k),here=i===cur,past=i<cur;
  g.fillStyle='#2b1d2a';g.fillRect(x-5,y-1,10,10);g.fillStyle=here?(Math.floor(performance.now()/350)%2?'#f2d649':'#fff'):v?(v.color||'#b8d89a'):past?'#8a8a98':'#4a3a4a';g.fillRect(x-4,y,8,8)}}
function drawCf(){const P=S.cfP,X=B.variants;if(!P||!X)return;const bm=B.biomes[P.bi],nx=B.biomes[P.bi+1];g.fillStyle='rgba(10,6,20,.82)';g.fillRect(0,0,W,H);g.textAlign='center';pbanner(P.mid?'Bifurcation':'Carrefour',180,92,'#5a4a2a');
 g.font='11px Pix,monospace';g.fillStyle='#e8d9a0';g.fillText(P.mid?'Milieu du monde '+bm.name+' : garder ou changer ?':'Nouveau monde : '+bm.name+'. Quel chemin prends-tu ?',180,122);g.fillStyle='#8a8a98';g.fillText((P.mid?'Jusqu a la fin de ce monde (vagues '+(S.wave+1):'Il vaut pour tout ce monde (vagues '+bm.from)+(nx?' a '+(nx.from-1):' et +')+'). Record : '+(S.best||0),180,136);g.textAlign='left';
 bnRects(P.o.length).forEach((r,i)=>cfCard(r,P.o[i],P.sel===i,P.fa,P.mid&&P.o[i]===cfCur()));
 g.textAlign='center';{const b=cfBoss(P.bi);if(b){g.font='11px Pix,monospace';g.fillStyle=b.t.color||'#e04040';g.fillText('Boss ('+b.w+') : '+b.t.label,180,514);g.font='10px Pix,monospace';g.fillStyle='#8a8a98';g.fillText(b.d,180,526)}}
 {const t=S.mnNb===P.bi?mnT(S.mnN):null;if(t){g.font='11px Pix,monospace';g.fillStyle=t.color||'#ff8a7a';g.fillText('Menace : '+t.name+(mnWeakN(t)?'. Genes : '+mnWeakN(t):' ('+mnOff(t)+')'),180,541);g.font='10px Pix,monospace';g.fillStyle='#8a8a98';g.fillText(t.desc,180,553)}else{g.font='10px Pix,monospace';g.fillStyle='#8a8a98';g.fillText('Ta route : monde '+(P.bi+1)+' sur '+B.biomes.length,180,548)}}g.font='10px Pix,monospace';cfRoute(562,P.bi);
 {const L=cfPast(P.bi).filter(v=>!v.safe).map(v=>v.name);g.fillStyle='#b8d89a';g.fillText(L.length?'Deja pris : '+L.join(', '):'Pari : plus dur, plus riche. Prudent : plus sur, plus pauvre.',180,585)}
 if(S.auto&&autoOk()){const w=window.BNWAIT!=null?window.BNWAIT:X.autoWait,s=X.list.find(q=>q.safe);g.fillStyle='#e0b070';g.fillText("Mode Auto : l'Esprit "+(P.mid?'gardera ton chemin':'prendra le '+(s?s.name:'premier chemin'))+' dans '+Math.max(0,Math.ceil(w-P.t))+' s',180,600)}g.textAlign='left'}
// Boss du monde qui arrive (v1.70, affichage seul) : nom, vagues ou il vient et ce qu'il fait
function cfBoss(bi){const bm=B.biomes[bi],nx=B.biomes[bi+1],E=B.bossEvery;if(!bm||!E)return null;const k=(B.monsters[bm.boss]&&bm.boss)||'boss',t=B.monsters[k];if(!t)return null;const L=[];for(let w=Math.ceil(Math.max(bm.from,S.wave+1,1)/E)*E;(nx?w<nx.from:!L.length)&&L.length<4;w+=E)L.push(w);if(!L.length)return null;
 const a=t.desc?[t.desc]:monAb(t);return{t,w:(L.length>1?'vagues ':'vague ')+L.join(', ').replace(/, (\d+)$/,' et $1'),d:a[0]||''}}
function cfTap(x,y){const P=S.cfP,X=B.variants;if(P.a<(X.lock||0.7))return;const i=bnRects(P.o.length).findIndex(r=>x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.h);if(i<0){P.sel=-1;return}if(P.sel===i){if(P.s>=0.3)cfTake(P.o[i]);return}P.sel=i;P.s=0;P.t=0;sfx('ui')}

// Robot "coherent" pour les benedictions (charge dans la page par tests/check.js et tests/boons.js).
// Il represente un joueur qui lit les cartes : il suit une famille (resonance), evite ce qui dessert son equipe,
// relance un tirage sans carte de sa famille, pose ses gardiens en consequence et remplace ceux qui ne vont plus avec son plan.
window.bnFocus=function(){const c={};B.boons.list.forEach(t=>{const l=bnL(t.key);if(l)c[t.fam]=(c[t.fam]||0)+10+l});let f=null,b=0;for(const k in c)if(c[k]>b){b=c[k];f=k}return f};
window.bnBest=function(o){const f=bnFocus(),has=k=>bnL(k)>0,types=S.guards.map(u=>u.type),nb=k=>types.filter(t=>t===k).length;
 const open={brume:3,percant:3,elite:3,lianes:3,ecorce:2.6,canopee:2.6,pacte:2.4,gel:2.2,rempart:2,venin:2,meute:2,colere:1.5,eclats:1.5,marque:1};
 const sc=k=>{const w=typeof bnSw==='function'&&bnSw(k);if(w){const gn=sc(w.n)-sc(w.o);return gn>=1.5?1.2+gn:-1}
  const t=bnT(k);if(!t.fam)return 1.2;
  // une benediction qui annule la menace du monde (ou celle qui arrive) pour un gardien deja pose : Lianes contre les Volants
  if(window.MNBOT&&B.threats&&B.threats.list.some(q=>q.unless===k&&(q.key===S.mn||q.key===S.mnN)&&q.weak.some(w=>nb(w)>0)))return 3.2;
  if(k==='meute'&&f&&f!=='chasse')return -1;
  if(k==='canopee'&&has('meute'))return -1;
  if(k==='marque'&&!has('brume')&&!has('gel'))return f==='givre'?1:-1;
  if(k==='eclats'&&!has('brume')&&f!=='givre')return 0;
  if(k==='venin'&&f!=='epine'&&nb('ronce')+nb('herisson')<2)return -1;
  if(k==='lianes'&&f!=='epine'&&nb('ronce')<2)return 0;
  if(!f)return open[k]||1;
  if(t.fam===f)return has(k)?3:4;
  return has(k)?1.5:0.8};
 const r=o.map(k=>[sc(k)+Math.random()*0.3,k]).sort((a,b)=>b[0]-a[0])[0];return{k:r[1],s:r[0]}};
window.bnBot=function(o){return bnBest(o).k};
// Decision complete sur le choix ouvert : relance si rien ne sert le plan, puis prend la meilleure carte
window.bnPick=function(){if(S.bnP.rg){bnTake(rgBot()?S.bnP.o[0]:'rg:non');return}let b=bnBest(S.bnP.o);const need=bnFocus()?2.9:2.3;while(!twBot(b)&&b.s<need&&bnRr()>0&&bnReroll())b=bnBest(S.bnP.o);const d=twBot(b);if(d)S.bnP.tw=1;bnTake(b.k);if(d&&S.bnP&&S.bnP.n2)bnTake(bnBest(S.bnP.o).k)};
// v1.99 Regne : le robot coherent ouvre celui de sa famille principale. window.RG force la conduite : 0 refuse toujours, 1 ouvre toujours
window.rgBot=function(){return window.RG===0?false:window.RG===1?true:S.bnP.rg===bnFocus()};
// v1.91 double benediction (une relance contre une 2e carte) : le robot coherent double quand la 2e carte sert aussi sa famille. window.TW force la conduite : 0 jamais, 2 toujours
window.twBot=function(b){if(typeof twCan!=='function'||!twCan()||window.TW===0)return false;if(window.TW===2)return true;return b.s>=2.9&&bnBest(S.bnP.o.filter(k=>k!==b.k)).s>=(window.TWN||2.9)};
// Plan de pose selon la famille suivie (null = varier les types)
window.bnPlan=function(){const f=bnFocus();
 if(f==='epine')return{slots:['ronce','archer','ronce','luciole','ronce','herisson']};
 if(f==='chasse')return{slots:bnL('meute')?['archer','archer','abeille','abeille','archer','abeille']:['archer','luciole','abeille','archer','chouette','abeille']};
 return null};
// Le plan compare a l'equipe posee (les places changent avec les assauts : on compte les types, pas les dalles)
window.bnMissing=function(){const plan=bnPlan();if(!plan)return null;const n=B.stages[stage()].slots,have=S.guards.map(u=>u.type),miss=[];plan.slots.slice(0,n).forEach(t=>{const i=have.indexOf(t);if(i>=0)have.splice(i,1);else miss.push(t)});return{miss:miss.filter(t=>!glk(B.guardians[t])&&!mnAvoid(t)),extra:have}};
// Type a poser sur une dalle vide : celui qui manque au plan, sinon un type pas encore pose. null = attendre la seve
// Menaces (v1.61) : un type gene par la menace du monde ou par celle qui est annoncee n'est pas pose tant qu'un autre type existe
window.bnPose=function(usePlan){const all=Object.keys(B.guardians).filter(k=>!glk(B.guardians[k])),fine=all.filter(k=>!mnAvoid(k)),ok=(fine.length?fine:all).filter(k=>S.sap>=B.guardians[k].cost),used=S.guards.map(g=>g.type),nb=k=>used.filter(t=>t===k).length,M=usePlan?bnMissing():null,w=M&&M.miss[0];if(w)return ok.includes(w)?w:null;
 return ok.find(k=>!used.includes(k))||(fine.length&&fine.length<all.length?ok.slice().sort((a,b)=>nb(a)-nb(b))[0]:ok[ok.length-1])||null};
// Pivot : entre deux vagues, retire un gardien peu avance qui n'est plus dans le plan (la pose suivante met le type manquant)
window.bnPivot=function(){const M=bnMissing();if(!M||!M.miss.length||!M.extra.length||!B.rearr||S.mons.length)return false;const w=M.miss[0],u=S.guards.filter(q=>M.extra.includes(q.type)&&q.evo==null&&q.lv<=5).sort((a,b)=>a.lv-b.lv)[0];if(!u||S.sap+rrRefund(u)<B.guardians[w].cost)return false;S.rm={slot:u.slot};rrRemove();S.pick=null;return true};
// Carrefour (v1.60) : le robot lit les panneaux. Un pari (plus dur, plus riche) se prend tot dans la partie, un chemin prudent
// (plus sur, plus pauvre) quand on approche de son record ; le reste depend de l'equipe et de l'etat de l'arbre. Sentier = 0, note < 0 = a eviter
window.cfScore=function(k){const v=cfT(k),types=S.guards.map(u=>u.type),nb=t=>types.filter(x=>x===t).length,hp=S.hp/S.maxhp,n=types.length||1,late=S.wave+1>=0.6*(S.best||0),prud=v.kind==='prudent';
 if(v.safe)return 0;
 if(prud)return late?(v.front?2.5:v.heal?(hp<0.8?2.2:1.5):2):v.heal&&hp<0.35?1:-1;
 if(late)return -1;
 if(v.only==='plate')return (nb('abeille')+nb('luciole')+nb('herisson'))/n<=0.34?1.8:0.4;
 if(v.rcap)return (nb('archer')+nb('chouette')*2)/n<=0.34?2:0.5;
 if(v.hp&&v.sap)return 2;
 if(v.boon)return 1.5;
 if(v.speed)return nb('givre')+nb('luciole')+nb('saule')>=1?1.6:0.6;
 if(v.elite)return 0.3;
 return 0.2};
window.cfBot=function(o){return o.map(k=>[cfScore(k)+Math.random()*0.2,k]).sort((a,b)=>b[0]-a[0])[0][1]};
// Joueur moyen au carrefour : il regarde seulement son arbre (en forme = pari, blesse = prudent, entre les deux = Sentier)
window.cfAvg=function(o){const hp=S.hp/S.maxhp,kd=hp>0.7?'pari':hp<0.5?'prudent':null;return o.find(k=>kd&&cfT(k).kind===kd)||o.find(k=>cfT(k).safe)||o[0]};
// Menaces (v1.61) : le robot lit l'annonce (window.MNBOT). Entre deux vagues il remplace un gardien gene par la menace du monde
// ou par celle qui arrive (tous=false : seulement ceux qui ne sont pas evolues) ; la pose suivante met un type qui n'est pas gene
window.mnAvoid=function(k){return !!(window.MNBOT&&B.threats&&(mnBad(k)||(mnSoon()&&mnBad(k,1))))};
window.mnPivot=function(tous){if(!window.MNBOT||!B.threats||!B.rearr||S.mons.length)return false;const u=S.guards.filter(q=>mnAvoid(q.type)&&(tous||q.evo==null)).sort((a,b)=>a.lv-b.lv)[0];if(!u)return false;
 if(!Object.keys(B.guardians).some(k=>!glk(B.guardians[k])&&!mnAvoid(k)&&S.sap+rrRefund(u)>=B.guardians[k].cost))return false;S.rm={slot:u.slot};rrRemove();S.pick=null;return true};
// Robot explorateur (tests/boons.js) : chaque dalle recoit un type tire au hasard parmi tous les types debloques (doublons permis),
// pour faire jouer les equipes que les autres robots ne posent jamais et trouver celles qui s'emballent
window.exPose=function(i){const P=S._ex=S._ex||{},all=Object.keys(B.guardians).filter(k=>!glk(B.guardians[k])&&!mnAvoid(k));if(!all.length)return null;if(!P[i]||!all.includes(P[i]))P[i]=all[Math.floor(Math.random()*all.length)];return S.sap>=B.guardians[P[i]].cost?P[i]:null};
// Appel de la proie (v1.73) : le joueur qui lit le jeu appelle entre deux vagues, arbre en forme, et s'arrete apres une proie qui a touche l'arbre
window.prBot=function(){if(typeof prCan!=='function'||!prCan())return;if(S.hp>S.maxhp*0.8&&!S.mons.length&&(S.prK||0)>=(S.prN||0))prCall()};
// v1.87 cible designee : le robot coherent vise le monstre le plus proche de l arbre quand il n a pas de cible (mesure : +0,3 a +2,6 vagues au record 50)
// v2.00 : il vise d'abord les lanceurs arretes. window.LCF force la conduite : 0 ne vise jamais un lanceur, -1 ne vise jamais rien
// v2.03 porte-etendard : vise d'abord. window.ETF=0 = ne le vise jamais expres
window.focBot=function(){if(typeof focOk!=='function'||window.LCF===-1)return;const lc=m=>!!B.monsters[m.k].throw;if(window.CRF!==0&&typeof crOn==='function'){if(focOk()&&FOC.cr)return;for(const m of S.mons){const c=crOn(m)[0];if(c&&m.hp>0&&Math.hypot(m.x-CX,m.y-CY)<(window.CRR||240)){FOC=c;return}}}if(window.ETF!==0&&typeof ETD!=='undefined'&&ETD&&ETD.hp>0&&S.mons.includes(ETD)&&Math.hypot(ETD.x-CX,ETD.y-CY)<(window.ETR||200)){FOC=ETD;return}if(window.LCF!==0){const L=S.mons.find(m=>m.hp>0&&lc(m)&&m.lt>0);if(L){FOC=L;return}}if(focOk())return;let b=null,bd=1e9;S.mons.forEach(m=>{const d=Math.hypot(m.x-CX,m.y-CY);if(m.hp>0&&!(m.bur>0)&&!(m.et&&typeof ETS!=='undefined'&&ETS)&&d<bd&&!(window.LCF===0&&lc(m))){bd=d;b=m}});FOC=b};
// v1.89 defi du boss : le robot coherent defie dans la premiere partie de sa course (boss avant 65 % du record), pas pres du record (mesure dans BACKLOG.md, N15)
window.drBot=function(){if(typeof drOk!=='function'||!drOk())return;if((drNext()<=0.65*(S.best||0))!==drOn())drToggle()};
// v1.90 appel de la vague suivante : le robot coherent appelle quand il reste 4 monstres au plus, tous loin de l arbre, et que l arbre est en forme (tot : appelle des que possible)
window.cwBot=function(tot){if(typeof cwCan!=='function'||!cwCan())return;if(tot||(S.hp>S.maxhp*0.6&&S.mons.length<=4&&!S.mons.some(m=>Math.hypot(m.x-CX,m.y-CY)<60)))cwCall()};
// v1.93 offrir un gardien : arbre sous 25 %, le robot coherent offre le plus petit gardien qui rend au moins 25 % des PV (abus : le plus gros, des que l'arbre est sous 90 %)
window.ofBot=function(abus){if(typeof ofOk!=='function'||!ofOk()||S.hp>S.maxhp*(abus?0.9:0.25))return;const L=S.guards.slice().sort((a,b)=>guSpent(a)-guSpent(b)),u=abus?L[L.length-1]:L.find(q=>ofHeal(q)>=S.maxhp*0.25);if(u)ofGive(u)};

// v2.04 rayon de lumiere : le robot coherent essaie de tete chaque echange avec la dalle eclairee (ou qui va l'etre, en fin de vague) et garde le meilleur : force du gardien x part du chemin des monstres a sa portee, doublee sous le rayon.
// window.RYF force la conduite : 0 ne bouge personne, 2 fait le pire echange
window.ryPow=function(u){const G=gEff(u);return G.support||!G.damage?0:guDmg(u,G,1)/ryD(u)/G.rate*(G.all?2.5:G.aoe?2:G.multi?Math.min(2,G.multi):1)};
window.ryPath=function(w){const F=frBk(w)===frBk(S.wave)?S.fr:S.frN,P=[],D=F?frDirs(F):[0,60,120,180,240,300];D.forEach(a=>[-35,0,35].forEach(e=>{if(!F&&e)return;const r=(a+e)*Math.PI/180;for(let d=35;d<230;d+=15)P.push([CX+Math.cos(r)*d,CY+Math.sin(r)*d*0.9])}));return P};
window.ryBot=function(){if(typeof ryHold!=='function'||!B.ray||window.RYF===0)return;const nx=S.ry==null,t=!nx?S.ry:S.ryN&&S.mons.length<=3?S.ryN.i:null;if(t==null||S.ryK===t||S.guards.length<2)return;
 const P=ryPath(nx?S.wave+1:S.wave),I=S.guards.map(u=>({u,p:ryPow(u),r:gEff(u).range/ryR(u)})),V=L=>I.reduce((a,o)=>{const s=L.get(o.u),q=slotPos(s),r=o.r*(s===t?1+B.ray.range:1);return a+o.p*(s===t?1+B.ray.dmg:1)*P.filter(c=>Math.hypot(c[0]-q.x,c[1]-q.y)<r).length},0);
 const base=new Map(I.map(o=>[o.u,o.u.slot])),oc=S.guards.find(u=>u.slot===t),R=I.map(o=>{const L=new Map(base);if(oc)L.set(oc,o.u.slot);L.set(o.u,t);return{u:o.u,v:V(L)*(o.u===oc?1:0.97)}}).sort((a,b)=>b.v-a.v),u=(window.RYF===2?R[R.length-1]:R[0]).u;if(u.slot===t)S.ryK=t;else rrMove(u,t)};

// v2.05 fruit de lumiere : le robot coherent cueille le fruit mur quand la horde est pres de l'arbre (force restante des monstres a moins de 150 pas), ou un peu avant s'il risque de tomber.
// window.FUF force la conduite : 0 ne cueille jamais, 1 cueille des qu'un fruit pousse, 2 cueille des qu'il est mur
window.fuBot=function(){if(typeof fuCan!=='function'||!fuCan()||window.FUF===0)return;const n=S.fu.n,M=B.fruit.sec.length;if(window.FUF===1){fuPick();return}if(window.FUF===2){if(n===M)fuPick();return}
 const near=S.mons.filter(m=>m.hp>0&&Math.hypot(m.x-CX,m.y-CY)<(window.FUR||150)),tot=S.mons.filter(m=>m.hp>0).length,bo=near.some(m=>B.monsters[m.k].boss||m.mb||m.el);if(n===M&&(near.length>=(window.FUN||6)||bo))fuPick();else if(n>=2&&S.fu.l>=S.maxhp*B.fruit.drop*0.5&&near.length>=3)fuPick()};

// v2.08 parade : le robot coherent leve les racines quand un monstre va toucher l'arbre dans la seconde (il decide une fois par seconde), et les baisse sinon.
// window.PDF force la conduite : 0 ne pare jamais, 1 leve des que la reserve est pleine et qu'il y a des monstres (au mauvais moment)
window.pdBot=function(){if(typeof pdOk!=='function'||!pdOk())return;if(window.PDF===0){PDH=false;return}if(window.PDF===1){PDH=S.mons.length>0&&(PDU||pdLeft()>=B.parry.max*0.99);return}
 PDH=S.mons.some(m=>{if(!(m.hp>0)||m.gold||m.stun>0.9)return false;const T=B.monsters[m.k],d=Math.hypot(m.x-CX,m.y-CY),v=T.speed*(m.sm||1)*(m.slow>0?0.5:1);return d-26<v*(window.PDS||1)})};

// v2.07 deferlante : le robot coherent tourne l'equipe vers elle des la fin de la vague d'avant. Renvoie vrai si l'equipe est a tourner vers elle. window.SGF=0 = ne fait rien
window.sgBot=function(){if(typeof sgDir!=='function'||window.SGF===0)return false;const on=S.sg!=null&&S.mons.some(m=>m.sg&&m.hp>0);if(!on&&!(S.sgN&&S.mons.length<=3))return false;frFace({k:'assaut',a:on?S.sg:S.sgN.a});return true};

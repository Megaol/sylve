// Sylve - Offrir un gardien a l'arbre (v1.93, N23) : au lieu de reprendre la seve d'un gardien retire, on l'offre a l'arbre, qui regagne des PV.
// Plus le gardien pese dans la seve de l'equipe, plus l'arbre en regagne ; chaque offrande de la partie rend moins que la precedente. Auto n'offre jamais.
// Ces PV sont payes : ni le blocage apres un coup (B.healLock) ni le plafond de soins par vague (B.healWave) ne les limitent.
// Donnees : B.sacri {minBest, k (PV rendus = k x part de la seve), cap (part des PV max au plus), decay (par offrande), cd (secondes)}. Etat : S.ofN (offrandes de la partie), S.ofCd (attente)
function ofVis(){return !!(B.sacri&&S.tutDone&&!S.over&&(S.best||0)>=B.sacri.minBest)}
// Raison qui empeche d'offrir, ou null
function ofNo(){if(S.guards.length<2)return"C'est ton dernier gardien";if(S.ofCd>0)return'Prochaine offrande dans '+Math.ceil(S.ofCd)+' s';if(S.hp>=S.maxhp)return"L'arbre a deja tous ses PV";return null}
function ofOk(){return ofVis()&&!ofNo()}
function ofHeal(u){const X=B.sacri,tot=S.guards.reduce((a,q)=>a+guSpent(q),0)||1;return Math.min(S.maxhp-S.hp,S.maxhp*Math.min(X.cap,X.k*guSpent(u)/tot)*Math.pow(X.decay,S.ofN||0))}
function ofGive(u){if(!ofOk()||!S.guards.includes(u))return false;const v=ofHeal(u),p=slotPos(u.slot),c='#8cf0b0';S.hp=Math.min(S.maxhp,S.hp+v);S.guards=S.guards.filter(q=>q!==u);S.ofN=(S.ofN||0)+1;S.ofCd=B.sacri.cd;S.stats.sacri=(S.stats.sacri||0)+1;
 burst(p.x,p.y,c,18);burst(CX,CY-30,c,14);FX.push({k:'ring',x:CX,y:CY-20,r:10,R:90,c,t:0,T:0.6});num(CX,CY-64,'+'+fmtN(v)+' PV',c,true);sfx('up');save();return true}
// Bouton vert sous Retirer / Annuler (drawRm dans deplacer.js)
function drawOf(u,r){const no=ofNo();pbtn(r.x,r.y,r.w,r.h,no?'#33333a':'#2f6a4a');g.font='13px Pix,monospace';g.fillStyle=no?'#888':'#fff';g.fillText("Offrir a l'arbre"+(no?'':' : +'+Math.max(1,Math.round(ofHeal(u)/S.maxhp*100))+' % PV'),180,r.y+17,r.w-10);g.font='10px Pix,monospace';g.fillStyle=no?'#888':'#c8f0d8';g.fillText(no||'Sans seve. La suivante : -'+Math.round((1-B.sacri.decay)*100)+" % d'effet",180,r.y+32,r.w-10)}

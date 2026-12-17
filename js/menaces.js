// Sylve - Menaces (v1.61, chantier profondeur : de vrais contres) : chaque monde (des le Marais) a une menace annoncee un monde a l'avance.
// Une menace gene 1 a 3 types de gardiens (coups qui ricochent, tirs qui ratent, monstres hors d'atteinte) : le joueur y repond
// en remplacant ces gardiens (glisser vers Retirer), par son chemin au carrefour ou par ses benedictions. Les boss ne sont pas concernes.
// Donnees : B.threats {from (record a partir duquel les menaces existent), refund (part rendue au retrait d'un gardien gene), minBiome, hp, announce, list:[{key,name,desc,weak:[gardiens genes],res (degats restants),mul:{monstre:poids},noSlow,word,
// unless (benediction qui annule la gene : Lianes contre les Volants)}]}.
// Etat : S.mn menace du monde en cours, S.mnN / S.mnNb menace annoncee pour le monde suivant (indice du monde).
function mnT(k){return B.threats&&k?B.threats.list.find(q=>q.key===k):null}
function mnO(){return S.mn?mnT(S.mn):null}
function mnW(k){const t=mnO();return (t&&t.mul&&t.mul[k])||1}
function mnHp(){return mnO()?(B.threats.hp||1):1}
function mnOk(t,bi){const w=B.biomes[bi].from;return !t.mul||Object.keys(t.mul).some(k=>{const m=B.monsters[k];return m&&(m.from||0)<=w+2&&(m.minBiome||0)<=bi})}
function mnRoll(bi){const X=B.threats;if(!X||bi<X.minBiome||!B.biomes[bi]||(S.best||0)<(X.from||0))return null;if(window.MNFORCE!==undefined)return window.MNFORCE;const L=X.list.filter(t=>mnOk(t,bi)&&t.key!==S.mn);return L.length?L[Math.floor(Math.random()*L.length)].key:null}
// Appele par spawn() a chaque vague : au changement de monde la menace annoncee devient celle du monde, et la suivante est tiree
// (pas de menace dans une Epreuve ; une partie deja en cours lors de la mise a jour garde son monde sans menace)
function mnTick(bi,chg){if(!B.threats||!S.tutDone||S.chal)return;const first=S.mnNb==null;if(!first&&!chg)return;S.mn=first?(S.wave>1&&!S.guards.length?mnRoll(bi):null):S.mnNb===bi?(S.mnN||null):mnRoll(bi);S.mnN=mnRoll(bi+1);S.mnNb=bi+1;
 if(mnO()){S.stats.threats=(S.stats.threats||0)+1;S.mnA=3.2}}
// L'annonce passe apres les messages du nouveau monde (nom, seuil, chemin), sinon elle est cachee derriere eux
function mnAnn(dt){if(!(S.mnA>0))return;S.mnA-=dt;if(S.mnA<=0){const t=mnO();if(t)S.texts.push({x:180,y:246,t:4.5,s:'MENACE : '+t.name.toUpperCase()})}}
// Gardien gene par la menace du monde (next : par celle du monde suivant)
function mnWk(t,type){return !!(t&&t.weak&&t.weak.includes(type)&&!(t.unless&&bnL(t.unless)>0))}
function mnBad(type,next){return mnWk(next?mnT(S.mnN):mnO(),type)}
// Part des degats qui passe quand le gardien u frappe le monstre m (1 = normal)
function mnRes(m,u){const t=mnO();return t&&t.res&&u&&mnWk(t,u.type)&&!B.monsters[m.k].boss?t.res:1}
function mnNoSlow(m){const t=mnO();return !!(t&&t.noSlow&&!B.monsters[m.k].boss)}
function mnWeakN(t){return t.unless&&bnL(t.unless)>0?null:t.weak.map(k=>(B.guardians[k]||{}).label||k).join(', ')}
function mnOff(t){return 'sans effet grace a '+bnT(t.unless).name}
// Lignes d'etat : la menace du monde suivant, annoncee pendant les dernieres vagues du monde
function mnSoon(){const X=B.threats,nb=B.biomes[S.mnNb];return !!(X&&nb&&S.mnN&&S.wave>0&&nb.from-S.wave<=(X.announce||3)&&nb.from>S.wave)}
function mnLabel(){if(!mnSoon())return null;const t=mnT(S.mnN),w=mnWeakN(t);return{s:'Monde suivant : '+t.name+(w?' gene '+w:' ('+mnOff(t)+')'),c:t.color||'#f2d649'}}
// Petit signe rouge au-dessus des gardiens genes par la menace en cours (clignote en jaune si c'est celle qui arrive)
function drawMnMarks(T){const t=mnO(),nx=mnSoon()?mnT(S.mnN):null;if(!t&&!nx)return;S.guards.forEach(u=>{const b=mnWk(t,u.type),n=!b&&mnWk(nx,u.type);if(!b&&!(n&&Math.sin(T*5)>-0.2))return;const p=slotPos(u.slot),x=Math.round(p.x),y=Math.round(p.y-30+Math.sin(T*3)*1.5);
  mnSign(x,y,b?'#ff5a4a':'#f2d649')})}
function mnSign(x,y,c){g.fillStyle='#2b1d2a';g.fillRect(x-4,y-8,7,14);g.fillRect(x-5,y-7,9,12);g.fillStyle=c;g.fillRect(x-2,y-6,3,6);g.fillRect(x-2,y+1,3,3)}

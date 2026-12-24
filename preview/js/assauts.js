// Sylve - Assauts (v1.59, chantier profondeur etape 2) : par blocs de 5 vagues, les monstres arrivent de partout (comme avant),
// d'un seul cote (assaut) ou de deux cotes opposes (tenaille). Le bloc suivant est annonce une vague avant.
// Donnees : B.front. Etat : S.fr {k,a} front du bloc en cours (null = de partout), S.frB bloc en cours, S.frN / S.frNb front annonce
function frBk(w){return Math.floor((w-1)/B.front.block)}
function frRoll(w){const X=B.front;if(!X||w<X.from)return null;const r=Math.random();if(r<X.pAssaut)return{k:'assaut',a:X.dirs[Math.floor(Math.random()*X.dirs.length)]};if(r<X.pAssaut+X.pTenaille)return{k:'tenaille',a:X.dirs[Math.floor(Math.random()*X.dirs.length/2)]};return null}
function frDirs(F){return F?(F.k==='tenaille'?[F.a,F.a+180]:[F.a]):[]}
function frName(F){const N=B.front.names,d=frDirs(F).map(a=>N[String(((a%360)+360)%360)]||'');return F.k==='tenaille'?'Tenaille : '+d.join(' et '):'Assaut par '+d[0]}
// Appele par spawn() quand la vague vient de changer
function frTick(){const X=B.front;if(!X)return;const b=frBk(S.wave),D=cfFront(),o=S.fr,nw=S.frB!==b;if(nw){S.frB=b;S.fr=S.frNb===b?(S.frN||null):frRoll(S.wave);S.frN=frRoll((b+1)*X.block+1);S.frNb=b+1}
 if(D){S.fr=D;if(biomeIdx(S.frNb*X.block+1)===biomeIdx(S.wave))S.frN=D}else if(!nw)return;
 if(S.fr&&!(D&&o&&o.k===D.k&&o.a===D.a)){S.stats.fronts=(S.stats.fronts||0)+1;S.texts.push({x:180,y:212,t:4,s:frName(S.fr).toUpperCase()});if(S.auto&&autoOk()&&frFace())S.texts.push({x:180,y:228,t:3,s:"Auto : l'equipe se tourne"})}}
// Un assaut ou une tenaille amene plus de monstres (et donc plus de seve)
function frMore(){const v=cfFront()&&varO();return S.fr&&B.front?1+(v&&v.more!=null?v.more:(B.front.more||0)):1}
// Angle d'apparition d'un monstre (radians)
function frAng(){const F=S.fr;if(!F||!B.front)return Math.random()*6.283;const D=frDirs(F),a=D[Math.floor(Math.random()*D.length)]+(Math.random()*2-1)*B.front.spread;return a*Math.PI/180}
// Ecart d'une dalle avec le front (degres)
function frGap(i,F){return Math.min(...frDirs(F).map(a=>Math.abs(((ANG[i]-a)%360+540)%360-180)))}
// Tourne l'equipe vers le front : courte portee devant, longue portee derriere, soutien (Fee) au fond. Renvoie le nombre de gardiens deplaces
function frFace(){const F=S.fr;if(!F||S.guards.length<2)return 0;const n=B.stages[stage()].slots,sl=[];for(let i=0;i<n;i++)sl.push(i);sl.sort((i,j)=>frGap(i,F)-frGap(j,F)||i-j);
 const pr=u=>{const G=B.guardians[u.type];return G.support&&!G.zone?-1:1000-G.range},L=S.guards.slice().sort((u,v)=>pr(v)-pr(u)||frGap(u.slot,F)-frGap(v.slot,F));let mv=0;
 L.forEach((u,k)=>{if(u.slot!==sl[k]){u.slot=sl[k];u.cd=Math.max(u.cd||0,B.rearr?B.rearr.settle:1.5);u.fire=0;mv++}});return mv}
// Fleches au bord du terrain (dans le monde, sous le zoom) : rouges = front en cours, jaunes pointillees = front du bloc suivant
function frArrow(a,c,T,solid){const r=a*Math.PI/180,ca=Math.cos(r),sa=Math.sin(r);for(let k=0;k<3;k++){const d=168-k*13-(solid?((T*14)%13):0),x=CX+ca*d,y=CY+15+sa*d*0.9,px=-sa,py=ca;g.globalAlpha=solid?0.95-k*0.2:0.7-k*0.15;g.beginPath();g.moveTo(x+px*11+ca*8,y+py*11+sa*8);g.lineTo(x,y);g.lineTo(x-px*11+ca*8,y-py*11+sa*8);g.strokeStyle='#2b1d2a';g.lineWidth=solid?6:4;g.stroke();g.strokeStyle=c;g.lineWidth=solid?3:2;g.stroke()}g.globalAlpha=1;g.lineWidth=1}
function drawFront(T){const X=B.front;if(!X||!S.tutDone)return;if(S.fr)frDirs(S.fr).forEach(a=>frArrow(a,'#ff6a5a',T,1));
 if(S.frN&&!(S.fr&&S.fr.k===S.frN.k&&S.fr.a===S.frN.a)&&S.frNb===frBk(S.wave)+1&&S.wave>0&&(S.wave%X.block===0||S.wave%X.block>=X.block-1)&&Math.sin(T*5)>-0.3)frDirs(S.frN).forEach(a=>frArrow(a,'#f2d649',T,0))}
// Ligne d'etat sous la barre d'objectifs
function frLabel(){const X=B.front;if(!X||!S.tutDone||S.wave<X.from-X.block)return null;const end=S.frNb===frBk(S.wave)+1&&S.wave>0&&(S.wave%X.block===0||S.wave%X.block>=X.block-1);if(end&&S.frN&&!(S.fr&&S.fr.k===S.frN.k&&S.fr.a===S.frN.a))return{s:'Ensuite : '+frName(S.frN).toLowerCase(),c:'#f2d649'};if(end&&S.fr&&!S.frN)return{s:'Ensuite : de partout',c:'#f2d649'};const mo=Math.round((frMore()-1)*100);return S.fr?{s:frName(S.fr)+(mo?' (+'+mo+' % de monstres)':''),c:'#ff8a7a'}:null}

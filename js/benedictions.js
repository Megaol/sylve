// Sylve - Benedictions (v1.57, chantier profondeur etape 1) : toutes les 5 vagues, choix 1 parmi 3, valable pour la partie.
// Donnees : B.boons (balance.json). Etat de partie : S.bn {cle:rang}, S.bnP (choix en attente), S.bnQ (choix en file, portail), S.bnW (derniere vague servie)
function bnT(k){const X=B.boons;return X?(k===X.generic.key?X.generic:X.list.find(q=>q.key===k)):null}
function bnL(k){return (S&&S.bn&&S.bn[k])||0}
// Resonance : chaque autre benediction portee de la meme famille renforce celle-ci (B.boons.reson). plus=1 : calcule comme si k etait deja portee
function bnFamN(k,plus){const X=B.boons,t=bnT(k);if(!t||!t.fam)return 0;return X.list.filter(q=>q.fam===t.fam&&(bnL(q.key)||(plus&&q.key===k))).length}
function bnRes(k,plus){const X=B.boons;return 1+(X.reson||0)*Math.max(0,bnFamN(k,plus)-1)}
function bnRaw(t,l){return Array.isArray(t.v)?t.v[Math.min(Math.max(l,1),t.v.length)-1]:t.v*l}
function bnV(k){const t=bnT(k),l=bnL(k);if(!t||!l)return 0;const v=bnRaw(t,l);return t.int?v:Math.min(t.cap||1e9,v*bnRes(k))}
function bnCol(k){const t=bnT(k),f=t&&B.boons.fams[t.fam];return f?f.color:'#8cc76a'}
function bnRom(n){return ['','I','II','III','IV','V'][n]||String(n)}
function bnPct(v){const p=v*100;return p>=10||Math.abs(p-Math.round(p))<0.01?String(Math.round(p)):p.toFixed(1)}
function bnDesc(t,l){return bnF(t,l,t.desc)}
// Effets en icones (champ ic de B.boons) avec les memes nombres que le texte
function bnFx(t,l){return (t.ic||[]).map(e=>[e[0],bnF(t,l,e[1]),e[2]])}
function bnF(t,l,s){const r=bnRes(t.key,1),v0=Array.isArray(t.v)?bnRaw(t,l):t.v,v=t.int?v0:Math.min(t.cap||1e9,v0*r);return s.replace('{v}',bnPct(v)).replace('{n}',String(Math.round(v*10)/10)).replace('{c}',bnPct(t.cost||0)).replace('{p}',bnPct(Math.min(1,(t.pct||0)*(t.int?r:1)))).replace('{m}',String(t.mul||0))}
// Effets lus par le combat
function bnD(u){if(!S.bn)return 1;let m=1+bnV('bourgeon');const t=u.type,b=S.bn;
 if(b.meute){const n=S.guards.filter(q=>q.type===t).length-1;m*=n>0?1+bnV('meute')*n:1-bnT('meute').cost}
 if(b.canopee)m*=1+bnV('canopee')*new Set(S.guards.map(q=>q.type)).size;
 if(b.rempart){const R=bnT('rempart');m*=S.hp<S.maxhp*R.hp?1+bnV('rempart'):1-R.cost}
 if(b.venin&&bnT('venin').g.includes(t))m*=1-bnT('venin').cost;
 if(b.gel&&bnT('gel').g.includes(t))m*=1-bnT('gel').cost;
 return m}
function bnR(u){if(!S||!S.bn)return 1;return (S.bn.lianes&&u.type==='ronce'?1+bnV('lianes'):1)*(S.bn.brume?1-bnT('brume').cost:1)}
function bnRt(u){return S.bn&&S.bn.lianes&&u.type==='ronce'?1+bnT('lianes').cost:1}
function bnFog(m,T,d){const v=bnV('brume');if(!v||T.noSlow||d>bnT('brume').r)return;const f=1-v;m.slowF=m.slow>0?Math.min(m.slowF||1,f):f;m.slow=Math.max(m.slow,0.25)}
function drawBnFx(T){if(!bnL('brume')||!OPT.fx)return;const r=bnT('brume').r;g.globalAlpha=0.07+0.02*Math.sin(T*1.3);g.fillStyle='#9fdcff';g.beginPath();g.ellipse(CX,CY,r,r,0,0,6.283);g.fill();g.globalAlpha=0.35;g.strokeStyle='#9fdcff';g.setLineDash([2,7]);g.lineDashOffset=T*5;g.stroke();g.setLineDash([]);g.globalAlpha=1}
function bnMark(m){if(!S.bn||!S.bn.marque)return 1;return m.slow>0||m.stun>0?1+bnV('marque'):1-bnT('marque').cost}
function bnPierce(u,m,dmg,cr){const n=bnV('percant');if(!n)return;const t=bnT('percant');if(!t.g.includes(u.type))return;const L=S.mons.filter(q=>q!==m&&q.hp>0&&!(q.bur>0)&&Math.hypot(q.x-m.x,q.y-m.y)<t.r).sort((a,c)=>Math.hypot(a.x-m.x,a.y-m.y)-Math.hypot(c.x-m.x,c.y-m.y)).slice(0,n);let px=m.x,py=m.y;const pc=Math.min(1,t.pct*bnRes('percant'));L.forEach(o=>{hurt(o,dmg*pc,u,cr);if(OPT.fx)S.shots.push({x1:px,y1:py,x2:o.x,y2:o.y,t:0.12,c:'#f4ecd8'});px=o.x;py=o.y})}
// Budget commun : venin, ecorce et eclats ne retirent pas plus de B.boons.pctMax des PV max d'un monstre a eux tous (sinon les vagues ne comptent plus)
function bnBud(m,fr){const c=(B.boons.pctMax||0.5)*m.max,d=Math.max(0,Math.min(fr*m.max,c-(m.bp||0)));m.bp=(m.bp||0)+d;return d}
function bnPo(m,u){const v=bnV('venin');if(!v)return;const t=bnT('venin');if(!t.g.includes(u.type)||m.hp<=0)return;if(m.vn)return;m.vn=1;m.vr=bnBud(m,v*((B.monsters[m.k].boss||m.mb)?t.boss:1))/t.dur;m.vu=u;m.vt=t.dur}
function bnBark(){const v=bnV('ecorce');if(!v)return;const t=bnT('ecorce');S.mons.forEach(o=>{if(o.hp<=0||o.ec||Math.hypot(o.x-CX,o.y-CY)>t.r)return;o.ec=1;const h0=o.hp;hurt(o,bnBud(o,v*((B.monsters[o.k].boss||o.mb)?t.boss:1)),null,false);if(h0>o.hp)num(o.x,o.y-12,h0-o.hp,'#c080e0',true)});FX.push({k:'thorn',x:CX,y:CY-10,r:t.r,t:0,T:0.4})}
function bnShard(m){const v=bnV('eclats');if(!v||!(m.slow>0))return;const t=bnT('eclats');S.mons.forEach(o=>{if(o===m||o.hp<=0||o.bsh||Math.hypot(o.x-m.x,o.y-m.y)>t.r)return;o.bsh=1;hurt(o,bnBud(o,v*Math.min(1,m.max/o.max)*((B.monsters[o.k].boss||o.mb)?t.boss:1)),null,false)});if(OPT.fx)FX.push({k:'ring',x:m.x,y:m.y,r:6,R:t.r,c:'#9fdcff',t:0,T:0.35})}
function bnCr(u){const v=bnV('elite');return v&&bnT('elite').g.includes(u.type)?v:0}
function bnCrM(u){return bnL('elite')&&bnT('elite').g.includes(u.type)?bnT('elite').mul:2}
function bnKill(m){bnShard(m);const v=bnV('colere');if(v&&S.wrathCd>0)S.wrathCd=Math.max(0,S.wrathCd-v)}
function bnSlow(f){return S.bn&&S.bn.gel?Math.max(Math.min(f,B.boons.slowMin||0.2),f*(1-bnV('gel'))):f}
function bnGelT(){return S.bn&&S.bn.gel?0.5:1}
// Tirage, ouverture et prise
function bnAvail(t){return !t.need||t.need.some(k=>S.guards.some(u=>u.type===k)||!glk(B.guardians[k]))}
// Echange (v1.72, main pleine) : 'sw:ancienne:nouvelle', la nouvelle prend le rang de l'ancienne (aucun gain de puissance maximale). Le Pacte (PV max) n'entre ni ne sort par echange
function bnSw(k){if(typeof k!=='string'||k.slice(0,3)!=='sw:')return null;const a=k.split(':');return{o:a[1],n:a[2]}}
function bnNm(k){const w=bnSw(k);return w?'Echange : '+bnT(w.o).name+' > '+bnT(w.n).name:bnT(k).name}
function bnSwaps(own,ex){const X=B.boons,bn=S.bn,free=X.list.filter(t=>!bn[t.key]&&bnAvail(t)&&t.key!=='pacte').map(t=>t.key),sh=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]),O=sh(own.filter(t=>t.key!=='pacte').map(t=>t.key)),F=sh(free),r=[];
 O.forEach((o,i)=>{if(r.length<2&&F.length){const n=F[(i+r.length)%F.length];const k='sw:'+o+':'+n;if(!(ex&&ex.includes(k)))r.push(k)}});return r}
function bnSwap(k){const w=bnSw(k);if(!w)return false;const l=bnL(w.o);if(!l||bnL(w.n))return false;if(w.o==='pacte'||w.n==='pacte')return false;delete S.bn[w.o];S.bn[w.n]=l;S.stats.bnSw=(S.stats.bnSw||0)+1;return true}
function bnRoll(ex){const X=B.boons,bn=S.bn||{},own=X.list.filter(t=>bn[t.key]),sh=a=>a.map(v=>[Math.random()+(ex&&ex.includes(v)?1:0),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);
 const U=sh(own.filter(t=>bn[t.key]<X.ranks&&rgUp(t)).map(t=>t.key)),N=own.length<X.max?sh(X.list.filter(t=>!bn[t.key]&&bnAvail(t)).map(t=>t.key)):[],o=[];
 if(U.length)o.push(U.shift());while(o.length<3&&N.length)o.push(N.shift());
 if(own.length>=X.max&&X.swap){const sw=bnSwaps(own,ex);while(o.length<2&&U.length)o.push(U.shift());if(sw.length)o.push(sw.shift());if(o.length<3)o.push(X.generic.key);if(o.length<3&&sw.length)o.push(sw.shift())}
 while(o.length<3&&U.length)o.push(U.shift());
 if(!o.length)return null;if(o.length<3)o.push(X.generic.key);return o.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1])}
// Relances : B.boons.rerolls par partie (S.bnR ; absent d'une vieille sauvegarde = plein)
function bnRr(){const X=B.boons;return S.bnR==null?(X&&X.rerolls)||0:S.bnR}
function bnReroll(){const P=S.bnP;if(!P||P.rg||bnRr()<=0)return false;const o=bnRoll(P.o);if(!o)return false;S.bnR=bnRr()-1;if(P.tw&&!twCan())P.tw=0;P.o=o;P.sel=-1;P.t=0;P.s=0;sfx('ui');save();return true}
function bnDue(){const X=B.boons;return !!(X&&S.tutDone&&S.wave>=X.first&&S.wave%X.every===0&&(S.bnW||0)<S.wave)}
function bnOpen(){const X=B.boons;if(!X)return false;if(!S.bn)S.bn={};const o=bnRoll();if(!o){bnGive(X.generic.key);return false}S.bnP={o,sel:-1,t:0};S.pick=null;S.grow=false;S.evo=null;if(typeof INFO!=='undefined')INFO=null;if(typeof DRG!=='undefined')DRG=null;sfx('world');return true}
function bnGive(k){const t=bnT(k);if(!t)return;if(!S.bn)S.bn={};const first=!S.bn[k];S.bn[k]=(S.bn[k]||0)+1;if(k==='pacte'&&first){S.maxhp=Math.max(1,Math.round(S.maxhp*(1-t.cost)));S.hp=Math.min(S.hp,S.maxhp)}S.stats.boons=(S.stats.boons||0)+1}
// Double benediction (js/double.js) : P.tw = une 2e carte suit, contre des PV max
function bnTake(k){if(k.slice(0,3)==='rg:'){rgTake(k);return}const P=S.bnP;S.rgC=1;bnTake1(k);if(P&&P.tw&&!S.bnP)twNext(P,k)}
function bnTake1(k){const w=bnSw(k);if(w){bnSwap(k);S.bnP=null;S.timer=Math.max(S.timer||0,1.2);const c=bnCol(w.n);burst(CX,CY-30,c,24);FX.push({k:'ring',x:CX,y:CY-20,r:10,R:90,c,t:0,T:0.6});toast(bnNm(k)+' '+bnRom(bnL(w.n)));sfx('up');save();return}const t=bnT(k);if(!t)return;bnGive(k);S.bnP=null;S.timer=Math.max(S.timer||0,1.2);const c=bnCol(k);burst(CX,CY-30,c,24);FX.push({k:'ring',x:CX,y:CY-20,r:10,R:90,c,t:0,T:0.6});toast('Benediction : '+t.name+(Array.isArray(t.v)?' '+bnRom(bnL(k)):' x'+bnL(k)));sfx('up');save()}
function bnTick(dt){const P=S.bnP,X=B.boons,d=dt/(S.speed||1);P.t+=d;P.a=(P.a||0)+d;P.s=(P.s||0)+d;const w=window.BNWAIT!=null?window.BNWAIT:X.autoWait;if(S.auto&&autoOk()&&P.t>=w){if(P.rg){rgTake('rg:non');return}const A=P.o.filter(q=>!bnSw(q)),k=A.length?A[Math.floor(Math.random()*A.length)]:B.boons.generic.key;P.tw=0;bnTake(k);S.texts.push({x:180,y:0,t:3,s:"L'Esprit a choisi : "+bnNm(k)})}}
function bnPortal(W){const X=B.boons;if(!X)return;S.bnW=S.wave;S.bnQ=(S.bnQ||0)+Math.min(X.portalMax,Math.floor(W/X.portalPer))}
// Ecran de choix : 3 cartes, toucher une carte puis la retoucher pour confirmer
function bnRects(n){return Array.from({length:n},(_,i)=>({x:16,y:146+i*122,w:328,h:112}))}
// v1.94 : icone, nom, rang et effets en icones ; la carte touchee montre son texte complet
function bnFrame(r,sel,L){ppanel(r.x,r.y,r.w,r.h,sel?'#2c3a26':'#221a2e');L.forEach((c,i)=>{g.fillStyle=c;const h=(r.h-10)/L.length;g.fillRect(r.x+5,r.y+5+i*h,6,h)});if(sel){g.strokeStyle='#f2d649';g.lineWidth=2;g.strokeRect(r.x+1,r.y+1,r.w-2,r.h-2);g.lineWidth=1}}
// Carte commune (benedictions et chemins) : k icone, k0 icone remplacee (echange), t titre, fx effets, none texte sans effet, txt texte complet (carte touchee), sub sous-titre, ft phrase de confirmation
function icCard(r,o){const c=o.c;bnFrame(r,o.sel,o.bars||[c]);g.textAlign='left';
 if(o.txt){icn(o.k,r.x+30,r.y+20,2);g.font='16px Pix,monospace';g.fillStyle='#f4ecd8';g.fillText(o.t,r.x+48,r.y+25,176);g.font='11px Pix,monospace';g.fillStyle=c;if(o.sub)g.fillText(o.sub,r.x+20,r.y+43,r.w-32);g.fillStyle='#ddd';wrapT(o.txt,48).slice(0,3).forEach((s,i)=>g.fillText(s,r.x+20,r.y+(o.sub?58:46)+i*14,r.w-32));
  if(o.ft){g.textAlign='center';g.font='12px Pix,monospace';g.fillStyle='#f2d649';g.fillText(o.ft,r.x+r.w/2,r.y+r.h-7);g.textAlign='left'}return}
 const s=56,x=r.x+18,y=Math.round(r.y+(r.h-s)/2),tx=x+s+12;icBox(o.k,x,y,s,c,4,'#1a1424');if(o.k0){icBox(o.k0,x-5,y-9,24,'#8a8a98',Z15);icn('relance',x+s-3,y+s-3,1)}
 g.font='16px Pix,monospace';g.fillStyle='#f4ecd8';g.fillText(o.t,tx,r.y+38,r.x+r.w-64-tx);if(o.fx&&o.fx.length)icFx(o.fx,tx-2,r.y+74,r.x+r.w-12-tx,2);else if(o.none){g.font='12px Pix,monospace';g.fillStyle='#aaa';g.fillText(o.none,tx,r.y+74)}}
function bnConf(){return S.bnP&&S.bnP.tw?'Touche encore : 1re carte (la 2e ensuite)':'Touche encore pour prendre'}
function bnCard(r,k,sel){if(k.slice(0,3)==='rg:')return rgCard(r,k,sel);if(bnSw(k))return bnSwCard(r,k,sel);const t=bnT(k),X=B.boons,f=X.fams[t.fam],l=bnL(k),c=f?f.color:'#8cc76a',gen=!Array.isArray(t.v),L=l+1,n=bnFamN(k,1);
 icCard(r,{k:bnIc(k),t:t.name,c,sel,fx:bnFx(t,L),txt:sel?bnDesc(t,L):null,sub:f?'Famille '+f.name+(n>1?' x'+n+' : effets +'+bnPct((n-1)*(X.reson||0))+' %':''):'Toujours utile',ft:bnConf()});bnTag(r,gen?null:l,0,c,L,sel?0:n)}
// En haut a droite de la carte : rang en pastilles (la suivante clignote), en dessous le nombre de cartes de la famille (resonance)
function bnTag(r,l,own,c,gn,n){const X=B.boons;if(l==null){g.font='12px Pix,monospace';g.textAlign='right';g.fillStyle=c;g.fillText('x'+gn,r.x+r.w-12,r.y+22);g.textAlign='left'}else icPips(r.x+r.w-11-X.ranks*10,r.y+13,l,X.ranks,c,!own);
 if(n>1){g.font='10px Pix,monospace';g.textAlign='right';g.fillStyle=c;g.fillText('famille x'+n,r.x+r.w-12,r.y+36);g.textAlign='left'}}
function bnSwCard(r,k,sel){const w=bnSw(k),t=bnT(w.n),o=bnT(w.o),f=B.boons.fams[t.fam],l=bnL(w.o),c=f?f.color:'#8cc76a';
 icCard(r,{k:bnIc(w.n),k0:bnIc(w.o),bars:[bnCol(w.o),c],t:t.name,c,sel,fx:bnFx(t,l),txt:sel?bnDesc(t,l):null,sub:'Remplace '+o.name+(f?' (famille '+f.name+')':''),ft:bnConf()});bnTag(r,l,1,c,0,0)}
function drawBoon(){const P=S.bnP,X=B.boons;if(!P||!X)return;g.fillStyle='rgba(10,6,20,.82)';g.fillRect(0,0,W,H);g.textAlign='center';pbanner(P.rg?"Un Regne s'ouvre":P.n2?'Ta 2e benediction':'Benediction de la foret',180,92,'#3a5a2a');
 g.font='12px Pix,monospace';g.fillStyle='#e8d9a0';g.fillText(P.rg?'Une seule offre par partie':P.n2?'Choisis encore une carte':'Touche une carte pour lire son effet',180,130);g.textAlign='left';
 bnRects(P.o.length).forEach((r,i)=>bnCard(r,P.o[i],P.sel===i));
 {const n=X.max+(bnL(X.generic.key)?1:0),K=bnKeys(),x0=180-n*17+2;for(let i=0;i<n;i++)bnEmpty(x0+i*34,514);K.forEach((k,i)=>bnMini(k,x0+(k===X.generic.key?X.max:i)*34,514))}g.textAlign='center';
 if(X.rerolls&&!P.n2&&!P.rg){const rr=bnRr(),r=bnRrRect();pbtn(r.x,r.y,r.w,r.h,rr>0?'#3a4a6a':'#33333a');g.globalAlpha=rr>0?1:0.45;icn('relance',r.x+r.w/2-14,r.y+r.h/2-1,Z15);g.globalAlpha=1;g.font='14px Pix,monospace';g.fillStyle=rr>0?'#fff':'#888';g.fillText('x'+rr,r.x+r.w/2+14,r.y+r.h/2+4);hot(r.x,r.y,r.w,r.h,()=>({k:'relance',t:'Relancer',s:'Change les 3 cartes. Il te reste '+bnRr()+' relance(s) pour cette partie.'}),1)}g.font='10px Pix,monospace';drawTwin();g.font='11px Pix,monospace';
 if(S.auto&&autoOk()){const w=window.BNWAIT!=null?window.BNWAIT:X.autoWait;g.fillStyle='#e0b070';g.fillText((P.rg?"Mode Auto : l'Esprit refusera dans ":"Mode Auto : l'Esprit choisira au hasard dans ")+Math.max(0,Math.ceil(w-P.t))+' s',180,600)}g.textAlign='left'}
function bnTap(x,y){const P=S.bnP,X=B.boons;if((P.a||0)<X.lock)return;if(twTap(x,y))return;{const r=bnRrRect();if(X.rerolls&&!P.n2&&!P.rg&&y>r.y-4&&y<r.y+r.h+4&&x>r.x-4&&x<r.x+r.w+4){if(!bnReroll())toast('Plus de relance pour cette partie');return}}const i=bnRects(P.o.length).findIndex(r=>x>r.x&&x<r.x+r.w&&y>r.y&&y<r.y+r.h);if(i<0){P.sel=-1;return}if(P.sel===i){if((P.s||0)>=0.3)bnTake(P.o[i]);return}P.sel=i;P.s=0;P.t=0;sfx('ui')}
function bnKeys(){const X=B.boons;if(!X||!S.bn)return [];const K=X.list.filter(t=>bnL(t.key)).map(t=>t.key);if(bnL(X.generic.key))K.push(X.generic.key);return K}
// Benedictions portees : icones avec leur rang en points, toucher une icone ouvre son infobulle
function bnMini(k,x,y,s){s=s||30;icBox(bnIc(k),x,y,s,bnCol(k),s<30?Z15:2);bnDots(k,x+4,y+s-6);hot(x-2,y-2,s+4,s+4,()=>bnBul(k))}
function bnEmpty(x,y){g.fillStyle='rgba(10,6,14,.6)';g.fillRect(x,y,30,30);g.strokeStyle='#4a4252';g.strokeRect(x+0.5,y+0.5,29,29)}
function bnDots(k,x,y){const l=Math.min(4,bnL(k));for(let j=0;j<l;j++){g.fillStyle='#2b1d2a';g.fillRect(x-1+j*5,y-1,5,5);g.fillStyle='#fff';g.fillRect(x+j*5,y,3,3)}}
function bnBul(k){const t=bnT(k),f=B.boons.fams[t.fam],l=bnL(k);return{k:bnIc(k),c:bnCol(k),t:t.name+(Array.isArray(t.v)?' '+bnRom(l):' x'+l),s:bnDesc(t,l)+(f?'. Famille '+f.name+'.':'.')}}
function drawBnHud(){const f=rgO(),K=bnKeys();if(f){const x=331-K.length*25;icBox(rgIc(f),x,88,23,'#f2d649',Z15);hot(x-1,86,25,29,rgBul)}K.forEach((k,i)=>{const x=331-i*25,y=88;icBox(bnIc(k),x,y,23,bnCol(k),Z15);bnDots(k,x+3,y+18);hot(x-1,y-2,25,29,()=>bnBul(k))})}

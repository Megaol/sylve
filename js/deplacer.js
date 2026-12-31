// Sylve - Deplacer / retirer un gardien (v1.58, chantier profondeur etape 2) : glisser un gardien vers une autre dalle, ou vers "Retirer" en bas.
// Donnees : B.rearr {refund, settle}. Etat : DRG (glisser en cours, non sauvegarde), S.rm {slot} (confirmation de retrait)
let DRG=null;
function rrOk(){return !!(B.rearr&&S&&S.tutDone&&!S.title&&!S.over&&!S.menu&&!S.away&&!S.news&&!S.gift&&!S.qd&&!S.bnP&&!S.cfP&&!S.rm&&S.evo==null&&!S.grow&&S.pick===null)}
// Seve depensee pour un gardien (pose + niveaux payes + evolution), et part rendue au retrait
function guSpent(u){let s=B.guardians[u.type].cost;for(let l=1+rtL('racines');l<u.lv;l++)s+=guCost({lv:l});if(u.evo!=null)s+=evoCost();return s}
// (un gardien gene par la menace du monde, ou par celle qui est annoncee, rend B.threats.refund)
function rrRate(u){const X=B.threats;return X&&X.refund&&(mnBad(u.type)||(mnSoon()&&mnBad(u.type,1)))?Math.max(X.refund,B.rearr.refund):B.rearr.refund}
function rrRefund(u){return Math.floor(guSpent(u)*rrRate(u))}
function rrSlotAt(x,y){const q=zw(x,y);for(let i=0;i<B.stages[stage()].slots;i++){const p=slotPos(i);if(Math.abs(q.x-p.x)<25&&Math.abs(q.y-p.y)<23)return i}return -1}
function rrZone(x,y){return y>540&&y<594&&x>60&&x<300}
function rrMove(u,j){const o=S.guards.find(q=>q.slot==j),i=u.slot,st=B.rearr.settle;u.slot=j;u.cd=Math.max(u.cd||0,st);u.fire=0;if(o){o.slot=i;o.cd=Math.max(o.cd||0,st);o.fire=0}
 ryMoved(i,j);S.stats.moves=(S.stats.moves||0)+1;[i,j].forEach(k=>{const p=slotPos(k);burst(p.x,p.y,'#f2d649',8)});const sp=synPick(j,u.type);if(sp.length){S.synShow={t:4,s:[j,...nbSlots(j)]};S.seenSyn=S.seenSyn||{};sp.forEach(r=>S.seenSyn[r.name]=1)}
 S.texts.push({x:slotPos(j).x,y:slotPos(j).y-24,t:1.4,s:o?'echange':'deplace'});sfx('place');save()}
function rrDrop(x,y){const D=DRG;DRG=null;if(!D||!rrOk())return;const u=D.u;if(!S.guards.includes(u))return;if(rrZone(x,y)){S.rm={slot:u.slot};sfx('ui');return}const j=rrSlotAt(x,y);if(j>=0&&j!==u.slot)rrMove(u,j)}
function rrRemove(){const R=S.rm;S.rm=null;if(!R)return;const u=S.guards.find(q=>q.slot==R.slot);if(!u)return;const v=rrRefund(u),p=slotPos(u.slot);S.guards=S.guards.filter(q=>q!==u);S.sap+=v;S.stats.removed=(S.stats.removed||0)+1;
 burst(p.x,p.y,'#b8f080',14);S.texts.push({x:p.x,y:p.y-24,t:1.6,s:'+'+fmtN(v)+' seve'});S.pick=u.slot;S.prev=null;sfx('ui');save()}
// Dessin dans le monde (sous le zoom) : dalles en surbrillance pendant le glisser
function drawDragW(T){if(!DRG)return;const h=rrSlotAt(DRG.x,DRG.y);for(let i=0;i<B.stages[stage()].slots;i++){const p=slotPos(i),on=i===h&&i!==DRG.u.slot;g.strokeStyle=on?'#f2d649':'rgba(244,236,216,.55)';g.lineWidth=on?3:1.5;g.setLineDash(on?[]:[4,4]);g.lineDashOffset=-T*8;g.beginPath();g.ellipse(p.x,p.y+5,23,13,0,0,6.283);g.stroke()}g.setLineDash([]);g.lineWidth=1}
// Dessin a l'ecran : gardien sous le doigt, zone Retirer
function drawDrag(T){if(!DRG)return;if(!rrOk()||!S.guards.includes(DRG.u)){DRG=null;return}const u=DRG.u,im=anim((u.evo!=null&&SPR[u.type+'_'+u.evo])||SPR[u.type],T*2.5),z=rrZone(DRG.x,DRG.y);
 g.fillStyle='rgba(10,6,20,.8)';g.fillRect(0,522,W,70);pbtn(60,544,240,46,z?'#b03a3a':'#5a2a32');g.textAlign='center';g.font='14px Pix,monospace';g.fillStyle='#fff';g.fillText('Retirer',180,562);g.font='11px Pix,monospace';g.fillStyle=z?'#fff':'#e0b0b0';g.fillText('rend '+fmtN(rrRefund(u))+' seve ('+Math.round(rrRate(u)*100)+' %'+(rrRate(u)>B.rearr.refund?' : menace':'')+')',180,578);
 g.font='11px Pix,monospace';g.fillStyle='#f4ecd8';g.fillText('Glisse vers une autre dalle pour deplacer',180,536);g.textAlign='left';
 if(z)g.drawImage(im,Math.round(86-im.width/2),Math.round(567-im.height/2));else{g.globalAlpha=0.9;g.drawImage(im,Math.round(DRG.x-im.width/2),Math.round(DRG.y-22-im.height/2));g.globalAlpha=1}}
// Confirmation du retrait : reprendre sa seve, ou l'offrir a l'arbre (js/offrir.js)
function rmRects(){const o=ofVis();return{h:o?196:150,re:{x:46,y:326,w:126,h:36},no:{x:188,y:326,w:126,h:36},of:o?{x:46,y:372,w:268,h:40}:null}}
function drawRm(){const R=S.rm;if(!R)return;const u=S.guards.find(q=>q.slot==R.slot);if(!u){S.rm=null;return}const G=B.guardians[u.type],P=typeof evoP==='function'?evoP(u):null,Z=rmRects();g.fillStyle='rgba(10,6,20,.6)';g.fillRect(0,0,W,H);ppanel(30,232,300,Z.h,'#221a2e');g.textAlign='center';
 g.font='15px Pix,monospace';g.fillStyle='#f2d649';g.fillText('Retirer '+(P?P.name:G.label)+' niv '+u.lv+' ?',180,260);g.font='11px Pix,monospace';g.fillStyle='#b8f080';g.fillText('Tu recuperes '+fmtN(rrRefund(u))+' seve ('+Math.round(rrRate(u)*100)+' % de sa seve)',180,284);g.fillStyle='#ddd';g.fillText('Ses niveaux sont perdus. La dalle redevient libre.',180,302);
 pbtn(Z.re.x,Z.re.y,Z.re.w,Z.re.h,'#a03a3a');pbtn(Z.no.x,Z.no.y,Z.no.w,Z.no.h,'#4a4a5a');g.font='13px Pix,monospace';g.fillStyle='#fff';g.fillText('Retirer',109,349);g.fillText('Annuler',251,349);if(Z.of)drawOf(u,Z.of);g.textAlign='left'}
function rmTap(x,y){const Z=rmRects(),hit=r=>r&&x>r.x-4&&x<r.x+r.w+4&&y>r.y-4&&y<r.y+r.h+4;if(hit(Z.re)){rrRemove();return}if(hit(Z.of)){const u=S.guards.find(q=>q.slot==S.rm.slot),no=ofNo();if(no){toast(no);return}if(u&&ofGive(u)){S.rm=null;S.pick=u.slot;S.prev=null}return}S.rm=null;sfx('ui')}

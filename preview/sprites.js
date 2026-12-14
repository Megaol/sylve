// Sylve - pixel art dessine en code (aucun asset externe, aucune licence). Chaque sprite = grille de lettres.
const PAL={r:'#c0504a',w:'#f4ecd8',s:'#e8d9a0',k:'#1e1e24',y:'#f2d649',o:'#e08a2a',p:'#7a4aa0',g:'#3f7a3a',t:'#e8d9a0',b:'#5a5a8a',n:'#8a5a2a',l:'#d9b98a',x:'#9aa0a8',c:'#bfefff',f:'#f0a0d0',i:'#6fb8e8',j:'#e8f8ff',u:'#6fa04a',d:'#2d5a30',q:'#8a909c',z:'#50555f',m:'#3a2a5a'};
function hx(c){return[1,3,5].map(i=>parseInt(c.substr(i,2),16))}
function adj(c,d){return'rgb('+hx(c).map(v=>Math.max(0,Math.min(255,v+d))).join(',')+')'}
// Sprite avec relief : lumiere haut-gauche, ombre bas-droite, contour sombre
function mk(rows,sc){const h=rows.length,w=rows[0].length,c=document.createElement('canvas');c.width=(w+2)*sc;c.height=(h+2)*sc;const x=c.getContext('2d');
 const on=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&rows[j][i]!=='.';
 for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){let col=null;
  if(on(i,j)){col=PAL[rows[j][i]];if(!on(i,j-1)||!on(i-1,j))col=adj(col,45);else if(!on(i,j+1)||!on(i+1,j))col=adj(col,-55)}
  else if(on(i+1,j)||on(i-1,j)||on(i,j+1)||on(i,j-1))col='#14101c';
  if(col){x.fillStyle=col;x.fillRect((i+1)*sc,(j+1)*sc,sc,sc)}}
 return c}
const SPR={
 archer:mk(["....rrrr....","..rrrrrrrr..",".rrwwrrrwwr.","rrwwwrrrrwwr","rrrrrrrrrrrr","rrrrrrrrrrrr","..ssssssss..","..ssksssks..","..ssssssss..","..ssssssss..","...ssssss...","............"],2),
 luciole:mk(["............","..ww....ww..",".wwww..wwww.",".wwww..wwww.","..ww.yy.ww..","....yyyy....","...yyyyyy...","...yykkyy...","...yyyyyy...","....oooo....",".....oo.....","............"],2),
 ronce:mk(["t....t...t..","pt..ptt.pt..","ppt.ppppppt.",".pppppgpppp.","tpppgggpppt.","pppgggggpppp","tppgggggpppt",".pppgggpppp.","..pppppppp..","...g.gg.g...","..gg.gg.gg..","............"],2),
 ronceMonstre:mk(["..k..k..",".kkkkkk.","kkwkkwkk","kkkkkkkk","kkrrrrkk",".kkkkkk.",".k.kk.k.","........"],2),
 corbeau:mk(["b......b","bb.bb.bb","bbbbbbbb",".bbwbwb.","..bbbb..","...yy...","........","........"],2),
 limace:mk(["......k.k.","......n.n.",".nnnnnnnnn","nnllnnnnnn","nnnnnnnnnn",".llllllll."],2),
 abeille:mk(["............","...ww..ww...","..wwww.www..","...ww...ww..","...yyyyyy...","..yykyykyy..","..yyyyyyyy..","..kkkkkkkk..","..yyyyyyyy..","...yykkyy...","....kyyk....","............"],2),
 chouette:mk(["..n......n..","..nn....nn..","..nnnnnnnn..",".nwwwnnwwwn.",".nwkwyywkwn.",".nnwwnnwwnn.",".nnllllllnn.","nnnllllllnnn","nnnllnnllnnn",".nnllllllnn.","..nn.yy.nn..","............"],2),
 bucheron:mk(["...kkkk...","..kkkkkk..","..llllll..","..lkllkl..","..nnnnnn..",".rrrrrrr.x","rrrrrrrrxx",".rrrrrrr.x","..kk..kk..","..kk..kk.."],2),
 boss:mk(["...kkkk...","..kkkkkk..","..llllll..","..lkllkl..","..nnnnnn..",".rrrrrrr.x","rrrrrrrrxx",".rrrrrrr.x","..kk..kk..","..kk..kk.."],4),
 crapaud:mk(["........",".uu..uu.",".uwuuwu.","uuuuuuuu","uudddduu","uuuuuuuu",".uu..uu.","u.u..u.u"],2),
 loup:mk([".z..z...",".qqqq...","qwqqqqqz","qqqqqqqq",".qqqqqq.",".q.qq.q.",".q.qq.q.","........"],2),
 ombre:mk(["..mmmm..",".mmmmmm.","mmymmymm","mmmmmmmm","mmmmmmmm","m.mm.mm.","........","........"],2),
 fee:mk(["............","..cc....cc..",".cccc..cccc.",".cccc..cccc.","..cc.ff.cc..","....ffff....","...fkffkf...","....ffff....","...yyyyyy...","....yyyy....",".....yy.....","............"],2),
 givre:mk([".....ii.....","..i..ii..i..","...i.jj.i...","....ijji....","iiiijjjjiiii","iiiijjjjiiii","....ijji....","...i.jj.i...","..i..ii..i..",".....ii.....","............","............"],2)
};
// Fonds par biome : herbe/boue/neige/nuit, clairiere autour de l'arbre, touffes, bords assombris
function makeBG(o){const c=document.createElement('canvas');c.width=360;c.height=640;const x=c.getContext('2d');let s=7;
 const rnd=()=>(s=(s*16807)%2147483647)/2147483647,far=(px,py)=>Math.hypot((px-180)/150,(py-315)/130);
 for(let j=0;j<160;j++)for(let i=0;i<90;i++){const px=i*4+2,py=j*4+2,d=far(px,py);
  x.fillStyle=d<1?o.D[Math.floor(rnd()*4)]:o.G[Math.floor(rnd()*4)];x.fillRect(i*4,j*4,4,4);
  if(d>=1&&d<1.07){x.fillStyle=o.edge;x.fillRect(i*4,j*4,4,4)}
  if(d<0.55&&rnd()<0.08){x.fillStyle=o.spot;x.fillRect(i*4,j*4,4,4)}}
 for(let k=0;k<90;k++){const px=Math.floor(rnd()*88)*4,py=Math.floor(rnd()*156)*4;if(far(px,py)<1.1)continue;
  x.fillStyle=o.t1;x.fillRect(px,py+4,4,4);x.fillRect(px+8,py+4,4,4);x.fillStyle=o.t2;x.fillRect(px+4,py,4,8)}
 for(let k=0;k<34;k++){const px=Math.floor(rnd()*88)*4,py=Math.floor(rnd()*156)*4;if(far(px,py)<1.1)continue;
  x.fillStyle=o.dots[rnd()<0.5?0:1];x.fillRect(px,py,4,4);if(rnd()<0.3){x.fillStyle=o.dot2;x.fillRect(px+4,py,4,4)}}
 const gr=x.createRadialGradient(180,320,180,180,320,460);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,10,0,'+o.vig+')');x.fillStyle=gr;x.fillRect(0,0,360,640);
 return c}
const BGS=[
 makeBG({G:['#4a8a50','#448450','#509656','#3f7a48'],D:['#7a5a38','#70522f','#84633f','#6a4c2c'],edge:'#2f5f38',spot:'#8f6e48',t1:'#2f6a3a',t2:'#5aaa62',dots:['#f4ecd8','#f2d649'],dot2:'#d98ac0',vig:.55}),
 makeBG({G:['#3f5a3a','#3a5236','#466440','#34482f'],D:['#4a4a32','#3f402b','#55553a','#383824'],edge:'#243320',spot:'#5f7a8a',t1:'#26381f',t2:'#5c7a4a',dots:['#7ab8a0','#a0d870'],dot2:'#4a6a5a',vig:.6}),
 makeBG({G:['#dfe8f0','#d4dfe9','#e9f0f6','#cbd7e3'],D:['#9aa8b8','#8f9eb0','#a5b2c2','#8696a8'],edge:'#7388a0',spot:'#c4d4e4',t1:'#b8c8d8',t2:'#f5fbff',dots:['#bfe8ff','#ffffff'],dot2:'#9fcce8',vig:.35}),
 makeBG({G:['#1e2a2a','#1a2626','#243232','#162020'],D:['#2a2236','#241c30','#302840','#1e1828'],edge:'#0e0a18',spot:'#3a2f4a',t1:'#0f1a1a',t2:'#2f4a4a',dots:['#7a5aa0','#c0a0ff'],dot2:'#5a3a80',vig:.75})];
function shadow(g,x,y,rx,ry){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.283);g.fill()}
// Arbre en volume : touffes de feuillage eclairees en haut a gauche, tronc avec ecorce
function drawTree(g,cx,cy,st,bi){
 const C=6,trunkH=2+st*1.5,tw=(st>=3?3:2)*C,Rc=2.5+st*1.2,top=cy-trunkH*C+8,base=cy+8;
 shadow(g,cx+6,base+2,Rc*C*1.1,Rc*C*0.32);
 g.fillStyle='#6b4a2b';g.fillRect(cx-tw/2,top,tw,base-top);
 g.fillStyle='#8f6638';g.fillRect(cx-tw/2,top,C/2,base-top);
 g.fillStyle='#43301c';g.fillRect(cx+tw/2-C/2,top,C/2,base-top);
 for(let y=top+C;y<base-C;y+=C*2){g.fillStyle='#4f381f';g.fillRect(cx-tw/2+C,y,C/2,C)}
 g.fillStyle='#6b4a2b';g.fillRect(cx-tw/2-C/2,base-C/2,C/2,C/2);g.fillRect(cx+tw/2,base-C/2,C/2,C/2);
 const pal=[['#7ad070','#46a852','#2f8040','#1e5a2c'],['#6e9a5a','#4a7a44','#355c36','#243f26'],['#f4fbff','#c8dff0','#8fb8d4','#5a86a8'],['#4a3a6a','#33284f','#241c3a','#161026']][bi||0];
 const blobs=[[0,-0.2,1],[-0.55,0.15,0.7],[0.55,0.15,0.7],[0,-0.7,0.65],[-0.4,-0.45,0.6],[0.4,-0.45,0.6]];
 blobs.forEach(([bx,by,br])=>{const r=Rc*br,ox=cx+bx*Rc*C,oy=top-Rc*C*0.35+by*Rc*C;
  for(let j=-Math.ceil(r);j<=Math.ceil(r);j++)for(let i=-Math.ceil(r);i<=Math.ceil(r);i++){const d=Math.hypot(i,j)/r;if(d>1)continue;
   const v=(i+j)/(r*1.5)+((i*7+j*13)%3)*0.08;let k=v<-0.4?0:v<0.15?1:v<0.55?2:3;if(d>0.88&&v>0)k=3;
   g.fillStyle=pal[k];g.fillRect(Math.round(ox+i*C-C/2),Math.round(oy+j*C-C/2),C,C)}});
}

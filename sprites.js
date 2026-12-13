// Sylve - pixel art dessine en code (aucun asset externe, aucune licence). Chaque sprite = grille de lettres.
const PAL={r:'#c0504a',w:'#f4ecd8',s:'#e8d9a0',k:'#1e1e24',y:'#f2d649',o:'#e08a2a',p:'#7a4aa0',g:'#3f7a3a',t:'#e8d9a0',b:'#5a5a8a',n:'#8a5a2a',l:'#d9b98a'};
function mk(rows,sc){const h=rows.length,w=rows[0].length,c=document.createElement('canvas');c.width=w*sc;c.height=h*sc;const x=c.getContext('2d');
 rows.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch!=='.'){x.fillStyle=PAL[ch];x.fillRect(i*sc,j*sc,sc,sc)}}));return c}
const SPR={
 archer:mk(["....rrrr....","..rrrrrrrr..",".rrwwrrrwwr.","rrwwwrrrrwwr","rrrrrrrrrrrr","rrrrrrrrrrrr","..ssssssss..","..ssksssks..","..ssssssss..","..ssssssss..","...ssssss...","............"],2),
 luciole:mk(["............","..ww....ww..",".wwww..wwww.",".wwww..wwww.","..ww.yy.ww..","....yyyy....","...yyyyyy...","...yykkyy...","...yyyyyy...","....oooo....",".....oo.....","............"],2),
 ronce:mk(["t....t...t..","pt..ptt.pt..","ppt.ppppppt.",".pppppgpppp.","tpppgggpppt.","pppgggggpppp","tppgggggpppt",".pppgggpppp.","..pppppppp..","...g.gg.g...","..gg.gg.gg..","............"],2),
 ronceMonstre:mk(["..k..k..",".kkkkkk.","kkwkkwkk","kkkkkkkk","kkrrrrkk",".kkkkkk.",".k.kk.k.","........"],2),
 corbeau:mk(["b......b","bb.bb.bb","bbbbbbbb",".bbwbwb.","..bbbb..","...yy...","........","........"],2),
 limace:mk(["......k.k.","......n.n.",".nnnnnnnnn","nnllnnnnnn","nnnnnnnnnn",".llllllll."],2)
};
// Fond d'herbe pre-rendu (bruit deterministe)
const BG=(()=>{const c=document.createElement('canvas');c.width=360;c.height=640;const x=c.getContext('2d'),G=['#4a8a50','#448450','#509656','#3f7a48'];let s=7;
 const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let j=0;j<160;j++)for(let i=0;i<90;i++){x.fillStyle=G[Math.floor(rnd()*4)];x.fillRect(i*4,j*4,4,4)}
 for(let k=0;k<40;k++){x.fillStyle=rnd()<0.5?'#f4ecd8':'#f2d649';x.fillRect(Math.floor(rnd()*88)*4,Math.floor(rnd()*158)*4,4,4)}
 return c})();
function drawTree(g,cx,cy,st,dark){
 const C=6,trunkH=2+st*1.5,trunkW=st>=3?3:2,Rc=2.5+st*1.2;
 g.fillStyle='#6b4a2b';g.fillRect(cx-trunkW*C/2,cy-trunkH*C+8,trunkW*C,trunkH*C);
 g.fillStyle='#4a331d';g.fillRect(cx+trunkW*C/2-C,cy-trunkH*C+8,C,trunkH*C);
 const top=cy-trunkH*C+8,sh=dark>0.5?['#2c5a34','#26502d','#33663b']:['#3f9a4a','#368a42','#4aaa55'];
 for(let j=-Math.ceil(Rc);j<=Math.ceil(Rc);j++)for(let i=-Math.ceil(Rc);i<=Math.ceil(Rc);i++){
  if(i*i+j*j<=Rc*Rc){g.fillStyle=sh[(i+j+20)%3];g.fillRect(cx+i*C-C/2,top-Rc*C+j*C,C,C)}}
}

// Sylve - Icones et infobulles (v1.94) : une icone pixel a la place du nom de chaque pouvoir, le texte passe dans une infobulle ouverte au doigt.
// Icones : dessins de 10 x 10 au plus (palette PXPAL de pixel.js, contour ajoute tout seul), ou alias [cle, couleurs remplacees]. icn(cle, centre x, centre y, zoom).
// Infobulles : hot(x,y,w,h,f,act) a chaque dessin ; f() rend {k,c,t,s} (icone, couleur, titre, texte). act=0 : toucher ouvre l'infobulle ; act=1 : toucher agit, rester appuye ouvre l'infobulle.
const ICN={
 fruit:'....gg..../...g.EE.../..yyyEE.../.yOOyyyY../yOOyyyyyY./yOyyyyyyY./yyyyyyyYa./.yyyyyYa../..YYYaa...',
 dmg:'........Ox/.......OxZ/......OxZ./.....OxZ../.y..OxZ.../.YyOxZ..../..YyZ...../..BYy...../.B..Y...../B.........',
 rate:'....ZZ..../....xx..../..xwwwwx../.xwwwkwwx./.xwwwkwwx./.xwwwkkwx./.xwwwwwwx./..xwwwwx../...xxxx...',
 range:'...wwww.../..wwnnww../.wwnkknww./wwwnkOnwww/.wwnnnnww./..wwnnww../...wwww...',
 crit:'....y..../.y..y..y./..yyOyy../..yOOOy../yyOOeOOyy/..yOOOy../..yyOyy../.y..y..y./....y....',
 slow:'....C..../.C..C..C./..C.C.C../...CcC.../CCCcOcCCC/...CcC.../..C.C.C../.C..C..C./....C....',
 hp:'.ee...ee./epOe.eeee/epeeeeeee/eeeeeeeeR/.eeeeeeR./..eeeeR../...eeR.../....R....',
 sap:'...Q.../...E.../..EEE../.EQEEE./EQEEEEg/EQEEEEg/EEEEEgg/.EEEgg./..ggg..',
 seed:'..BB.../.BWVB../BWVVWB./BWVWWWB/BWWWWWB/.BWWWBb/..BBBb.',
 speed:'c..BBB..../...BuB..../cc.BuB..../...BuBB.../c..BuuuBB./...BBuuuuB/cc.bbbbbbb',
 poison:'...p.../...N.../..NNN../.NpNNN./NpNkNkM/NpNNNNM/NNNkkMM/.NNNMM./..MMM..',
 boss:'..wwwwww../.wwwwwwww./.wkkwwkkw./.wkewwekw./.wwwkkwww./..wwwwww../..wkwwkw../..w.ww.w..',
 elite:'y...y...y/yy.yyy.yy/yyyyyyyyy/yeyyCyyey/yyyyyyyyy/YYYYYYYYY',
 gold:'..yyyy../.yOyyyY./yOyYYyyY/yyyYyyyY/yyyYYyyY/yyyyYyyY/.yyYYyY./..YYYY..',
 aoe:'a...a...a/.a.yyy.a./..yyOyy../.yyOOOyy./ayOOOOOya/.yyOOOyy./..yyOyy../.a.yyy.a./a...a...a',
 fly:'.......www/....wwwwwx/..wwwwwwx./.wwwwwwwx./wwwwwwwx../.xxwwwx.../...xxx....',
 ring:'...cc..../..cOCc.../...Cn..../..yyyy.../.yy..yy../yy....yy./y......y./yy....yY./.yy..yY../..yyYY...',
 meute:'...uu.uu.../...uu.uu.../uu.......uu/uu..uuu..uu/...uuuuu.../..uuuuuuu../..uuuuuuu../...uu.uu...',
 percant:'......O.../e.e...Ox../.ewWWWWOOx/e.ewWWWOOO/.ewWWWWOOx/e.e...Ox../......O...',
 lynx:'...yyyy.../.yyyyyyyy./yyyyykyyyy/yyyyykyyyy/yQyyykyyQy/.yyyykyyy./...yyyy...',
 brume:'...ccc..../..cOOcc.../.cOOccccc./cccccccccC/CCCCCCCCCC/........../.CC.CCCC../...CC..CC.',
 marque:'.cccccccc./cOOCCCCCCn/cOCCCCCCCn/cCkkCCkkCn/cCkkCCkkCn/cCCCCCCCCn/cCCkkkkCCn/cCCCCCCOCn/.nnnnnnnn.',
 gel:'OOOOOOOOOO/cCcCCcCCcC/cC.cC.cC.C/cC.cC.cC.C/.C.cC.cC../.C..C.cC../....C.cC../......C.../......C...',
 eclats:'....c..../.c.cOC..c/cOCcOC.cO/.C.cOC..C/...cCC.../.c..C..c./cOC...cOC/.C.....C.',
 lianes:'.EE......./E..E..QQ../E...E.QE../.E..EEE.../..EEE...../QQ..E...../QE.E...EE./..E...E..E/..EE.E...E/...EE...E.',
 venin:'N....N..../NN...NN.../.NNN..NNN./..NNNNNNNN/.MMMMMMMMM/..p...p.../..Q...Q.../.QEQ..Q.../..E..QEQ../......E...',
 epines:'u...uu...u/.u.BBBB.u./..BuBuBB../.BuuBuBBB./uBuBBuuBBu/uBuBuBuBBu/.BuuBuBBB./..BuBuBB../.u.BBBB.u./u...uu...u',
 colere:'....y..../....yy.../..a.yya../..aayyya./.aayyyyaa/.ayyOyyya/.ayOOOyya/..ayOOya./...aaaa..',
 rempart:'xx.xx.xx/xxxxxxxx/ZxxxxxxZ/.xxkkxx./.xxkkxx./.xxxxxx./.xxxxxx./ZxxxxxxZ',
 pacte:'...Qp.../...Ee.../..EEee../.EQEeee./EQEEeeeR/EQEEeeeR/EEEEeeRR/.EEEeRR./..ggRR..',
 canopee:'...QEE..../.EEQEEEg../EQQEEEEEg./EEEEEEEgg./.gEEEggg../...BB...../...BB...../..BBBb....',
 bourgeon:'EE.....EE/EQQE.EQQE/.EQEEEQE./..EEgEE../....g..../....g..../..BBBBB../.bbbbbbb.',
 sentier:'....b..../.BBBBBBB./.BuuuuuuB/.BBBBBBB./....b..../.BBBBBB../BuuuuuB../.BBBBBB../....b..../....b....',
 nuit:'..yyyy..../.yyy...O../yyy......./yyy....../yyy...O.../yyyy.....y/.yyyyyyyy./..yyyyyy..',
 tempete:'.....ccc../.......cc./cccccccc../........../ccccccccc./........cc/ccccccc.cc/......ccc.',
 taniere:'..zZZZz.../.zZzzzzz../zZzkkkkzz./zzkkkkkkzz/zkkekkekkz/zkkkkkkkkz/zkkkkkkkkz',
 autel:'....p..../..p.O.p../...pOp.../....p..../xxxxxxxxx/.ZZZZZZZ./..ZxxxZ../..ZxxxZ../.xxxxxxx.',
 carapaces:'...xxxx.../..xzxxzx../.xxzxxzxx./.zzzzzzzz./xxxzxxzxxx/xxxzxxzxxx/ZZZZZZZZZZ/.ww.ww.ww.',
 source:'....C..../...COC.../.C.CCC.C./COC.C.COC/.C..C..C./....C..../.ZxxxxxZ./.ZcCCCcZ./..ZZZZZ..',
 defile:'zz......zz/zZz.y..zZz/zZz.y..zZz/zzz.y..zzz/zZzyyy.zZz/zZz.y..zZz/zzz....zzz',
 clairiere:'....y..../.y..y..y./..yyyyy../..yOOOy../yyyOOOyyy/..yOOOy../..yyyyy../.y..y..y./....y....',
 volants:'N........N/NN.N..N.NN/NNNNNNNNNN/NNNeNNeNNN/NNNNNNNNNN/N..NNNN..N/....NN....',
 cuirasses:'xxxxxxxxx/xOOxxZZZx/xOxxxZZZx/xxxxxZZZx/xZZZxxxxx/xZZZxxxxx/.xZZxxxx./..xZxxx../....x....',
 vifs:'.....yyy/....yyy./...yyy../..yyyyyy/....yyy./...yyy../..yy..../.yy...../y.......',
 pluie:'...xxx..../..xOOxx.../.xOOxxxxx./xxxxxxxxxZ/ZZZZZZZZZZ/.C..C..C../C..C..C.../..C..C..C.',
 etoiles:'....y..../....y..../...yOy.../yyyyOyyyy/.yyOOOyy./..yyOyy../..yyyyy../.yyy.yyy./.y.....y.',
 marais:'..b...b.../..b...bb../..B...bb../..B...B..E/.EE.E.E.E./..E.E.EE../CCEEEEECCC/nCCCCCCCCn/.nnnnnnnn.',
 abime:'..MMMMMM../.MNNNNNNM./MNNkkkkNNM/MNkkNNkkNM/MNkNkkkkNM/MNkkNNNkNM/MNNkkkkNNM/.MNNNNNNM./..MMMMMM..',
 aurore:'...QQQQ.../..QCCCCQ../.QCppppCQ./QCppNNppCQ/QCpN..NpCQ/QCpN..NpCQ/QCpN..NpCQ',
 prey:'....e..../..eeeee../.e..e..e./.e.....e./eee.y.eee/.e.....e./.e..e..e./..eeeee../....e....',
 next:'c...c...../cc..cc..../ccc.ccc.../cccccccc../ccccccccc./cccccccc../ccc.ccc.../cc..cc..../c...c.....',
 zoom:'..xxxx..../.xCCCCx.../xCOCCCCx../xCCCCCCx../xCCCCCCx../.xCCCCx.../..xxxxBB../......BBB./.......BBB/........BB',
 note:'...yyyyyy/...yyyyyy/...y....y/...y....y/...y....y/.yyy..yyy/yyyy.yyyy/yyy..yyy.',
 son:'....w...../...ww..w../wwwww...w./wwwww.w.w./wwwww.w.w./wwwww...w./...ww..w../....w.....',
 quete:'.wwwwwwww./wwwwwwwwww/.ZwkkkkwZ./..wwwwww../..wkkkww../..wwwwww../..wkkkkw../.wwwwwwww./wwwwwwwwww',
 defi:'ee...nn/ee...nn/.ee.nn./..ene../..yyy../.yyOyy./.yOyyy./.yyyyY./..yYY..',
 plus:'...EE.../...EE.../...EE.../EEEEEEEE/EEEEEEEE/...EE.../...EE.../...EE...',
 relance:'..CCCCC..C/.CC...CCCC/CC.....CCC/C.....CCCC/........../CCCC.....C/CCC.....CC/CCCC...CC./C..CCCCC..',
 cartes:'.....wwwww/.....wwwww/uuuuuuewww/uwwwwueeww/uwyywuewww/uwyywuwwww/uwwwwuwwww/uwwwwu..../uuuuuu....',
 pari:'.wwwwwwww./wwwwwwwwww/wkkwwwwkkw/wkkwwwwkkw/wwwwkkwwww/wwwwkkwwww/wkkwwwwkkw/wkkwwwwkkw/wwwwwwwwww/.wwwwwwww.',
 prudent:'GGGGGGGGG/GQQEEEEEG/GQEEEEEEG/GQEEOEEEG/GEEOOOEEG/GEEEOEEEG/.GEEEEEG./..GEEEG../....G....',
 croix:'ee....ee/eee..eee/.eeeeee./..eeee../..eeee../.eeeeee./eee..eee/ee....ee',
 socle:'....Q..../..xxxxx../.xxOOxxx./xxOxxxxxx/xxxxxxxxx/ZZZZZZZZZ/.zzzzzzz.',
 nuitoff:'yyyy....../...y..yyy./..y.....y./.y..yy.y../yyyy.y.yyy/....yy....',
 croc:'wwwwwwww/wOwwwwwx/.wOwwwx./.wOwwwx./..wOwx../..wwwx../...wx.../...x....',
 plume:'.......CCc/.....CCcCC/....CCcCCn/...CCcCCn./..CCcCCn../..CcCCn.../.CcnCn..../.wnn....../w........./w.........',
 trefle:'..EE.EE../.EQEEQEE./.EEEEEEE./EEEEgEEEE/EQEgggEQE/EEEEgEEEE/.EE.g.EE./....g..../...g.....',
 ecaille:'...NN.../..NpNN../.NpNNNM./NpNNNNNM/NpNNNNNM/NNNNNNMM/.NNNNMM./..NNMM../...MM...',
 rosee:'...c.../...C.../..CCC../.COCCC./COCCCCn/COCCCCn/CCCCCnn/.CCCnn./..nnn..',
 pepite:'...aaaa../..ayyaaa./.ayOyaaaA/ayOyaaaaA/ayyaaBaaA/aaaaBBaAA/.aaaaaAA./..AAAAA..',
 gland:'....b..../..BBBBB../.BbBbBbB./BBBBBBBBB/.yyyyyyy./.yOyyyyY./.yOyyyyY./..yyyyY../...yYY.../....Y....',
 ecorce:'.BBBBBBB./BuuBuBuuB/BuBBuuBuB/BuBuBBBuB/BuBBuuBuB/BuuBuBuuB/BuBuuBBuB/.BBBBBBB.',
 miel:'..BBBBBB../..uuuuuu../.AyyyyyyA./AyOyyyyyyA/AyOywwyyyA/AyyywwyyyA/AyyyyyyyyA/.AyyyyyyA./..AAAAAA..',
 cristal:'....c..../...cOC.../..cOCCC../.cOOCCCn./.cOCCCnn./.cOCCCnn./.cCCCCnn./..cCCnn../...cnn...',
 racine:'...BB...../...BB...../..BBBB..../.BBuBBBB../BB.BB..BBB/B..BB....B/..BBBB..../.BB..BB.../BB....BB../B......B..',
 carte:'uuuu..uuu./uwwuuuwwwu/uwewwwwEwu/uwweewwwwu/uwwwwewCwu/uwwCwweeyu/uwCCwwwywu/uuuuuuuuuu',
 roche:'...ZZZ..../..ZxxZZ.../.ZxOxZZz../ZxxZZZZzz./ZxZZzZZZzz/ZZZZzzZZzz/.zzzzzzzz.',
 banniere:'BB......../BBeeeeeee./BBeeyyeee./BBeyyyyee./BBeeyyeee./BBeeeeeee./BBee..eee./BB......../BB......../BB........',
 trophee:'y.yyyyyy.y/yyyOyyyyyy/y.yOyyyy.y/yyyOyyyyyy/..yyyyyY../...yyyY.../....yY..../....yY..../...bbbb...',
 cadenas:'..xxxx../.xx..xx./.x....x./yyyyyyyy/yyykkyyy/yyykkyyy/yyyyyyyy',
 livre:'.nnnnnnnn./nCCCCCCCCn/nCwwwwwwCn/nCCCCCCCCn/nCCwwwwCCn/nCCCCCCCCn/nnnnnnnnnn/nwwwwwwwwn/.nnnnnnnn.',
 coffre:'.BBBBBBBB./BuuuuuuuuB/BuuuuuuuuB/bbbbyybbbb/BuuuyyuuuB/BuuuuuuuuB/BuuuuuuuuB/bbbbbbbbbb',
 rouage:'...xxx.../.x.xxx.x./.xxxxxxx./xxxZZZxxx/xxxZ.Zxxx/xxxZZZxxx/.xxxxxxx./.x.xxx.x./...xxx...',
 coeur8:['hp',{e:'a',p:'y',R:'A'}],coeur:['hp',{e:'E',p:'Q',R:'g'}],lune:'..aaaaa../.aayyyaa./aayyyyAaa/ayyAyyyya/ayyyyyyya/ayyyyAyya/aayAyyyaa/.aayyyaa./..aaaaa..',monde4:['nuit',{y:'N',O:'c'}],vent:['tempete'],brouillard:['brume',{c:'x',C:'Z',O:'O'}],oeil:['range',{n:'y'}],stun:['etoiles'],
 couronne:['elite'],rg_chasse:['elite',{y:'V',Y:'W',C:'e'}],rg_epine:['elite',{y:'N',Y:'M',C:'p'}],rg_givre:['elite',{y:'C',Y:'n',C:'O'}],rg_esprit:['elite',{y:'p',Y:'P',C:'O'}],graine:['seed'],plumeA:['plume',{C:'p',c:'O',n:'P'}],braise:['colere',{a:'e',y:'a',O:'y'}],aide:['livre'],hiver:['slow'],cendres:['colere',{a:'e',y:'a',O:'y'}],mhp:['hp',{e:'M',p:'p',R:'m',O:'O'}],eclatG:['roche']};
const ICC={};
function icnC(k){if(ICC[k]!==undefined)return ICC[k];let d=ICN[k],sw=null;if(Array.isArray(d)){sw=d[1];d=ICN[d[0]];if(Array.isArray(d)){sw=d[1];d=ICN[d[0]]}}if(!d)return ICC[k]=null;
 const R=d.split('/'),h=R.length,w=Math.max(...R.map(r=>r.length)),c=document.createElement('canvas');c.width=w+2;c.height=h+2;const x=c.getContext('2d'),on=(i,j)=>j>=0&&j<h&&i>=0&&R[j][i]&&R[j][i]!=='.';
 for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){if(on(i,j)){const q=R[j][i];x.fillStyle=PXPAL[(sw&&sw[q])||q]||'#ffffff'}else if(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1))x.fillStyle='#2b1d2a';else continue;x.fillRect(i+1,j+1,1,1)}return ICC[k]=c}
function icn(k,cx,cy,z){const c=icnC(k);if(!c)return 0;z=z||1;g.imageSmoothingEnabled=false;g.drawImage(c,Math.round(cx-c.width*z/2),Math.round(cy-c.height*z/2),c.width*z,c.height*z);return c.width*z}
// Zoom moyen, cale sur les pixels de l'ecran (x2 en ecran simple, x1,5 en double, x1,67 en triple)
const Z15=Math.round(1.5*RES)/RES;
// Correspondances : cle du jeu vers cle d'icone
const BNIC={elite:'lynx',ecorce:'epines'},BIC=['canopee','marais','hiver','monde4','cendres','abime','aurore','coeur8'],WXIC={brume:'brouillard'},STIC={slowed:'slow',near:'canopee'},UPIC={start:'rosee',haste:'rate',seedb:'seed'},SNIC={autel:'dmg',source:'sap',grenier:'seed',rempart:'hp',cloche:'nuitoff'};
const MNIC={ach:'trophee',col:'coffre',codex:'livre',opt:'rouage',soutien:'hp',herb:'bourgeon',sanct:'autel',forest:'canopee',chal:'defi',rt:'ring',loot:'coffre',xp:'carte'};
function bnIc(k){return BNIC[k]||k}
function bIc(i){return BIC[Math.min(BIC.length-1,Math.max(0,i|0))]}
function wxIc(k){return WXIC[k]||k}
// Cadre d'icone (pouvoir) : bord de couleur, icone au centre
function icBox(k,x,y,s,col,z,bg){g.fillStyle='rgba(10,6,14,.45)';g.fillRect(x+2,y+s,s-2,2);g.fillStyle='#2b1d2a';g.fillRect(x+1,y,s-2,s);g.fillRect(x,y+1,s,s-2);g.fillStyle=col||'#6a4a2a';g.fillRect(x+1,y+1,s-2,s-2);g.fillStyle=bg||'#221a2e';g.fillRect(x+2,y+2,s-4,s-4);icn(k,x+s/2,y+s/2,z||Z15)}
// Pastilles de rang : l pleines, nx = la suivante clignote
function icPips(x,y,l,n,c,nx){for(let i=0;i<n;i++){const X=x+i*10;g.fillStyle='#2b1d2a';g.fillRect(X,y,9,9);g.fillStyle=i<l?c:nx&&i===l&&Math.floor(performance.now()/400)%2?'#f2d649':'#4a4252';g.fillRect(X+1,y+1,7,7)}}
// Effets en icones : L = [[icone, texte, bon]], bon=1 vert, 0 rouge. Se resserre si la place manque
function icFx(L,x,y,mw,z){z=z||2;const f=z>=2?14:12;g.font=f+'px Pix,monospace';const w=L.map(e=>{const c=icnC(e[0]);return(c?c.width*z:0)+3+g.measureText(e[1]).width}),tot=w.reduce((a,b)=>a+b,0),gap=Math.max(3,Math.min(14,L.length>1?(mw-tot)/(L.length-1):14));let X=x;const ta=g.textAlign;g.textAlign='left';
 L.forEach((e,i)=>{const c=icnC(e[0]),iw=c?c.width*z:0;icn(e[0],X+iw/2,y,z);g.fillStyle=e[2]?'#9fe8a8':'#ff9a8a';g.fillText(e[1],X+iw+3,y+f*0.36,Math.max(12,x+mw-X-iw-3));X+=w[i]+gap});g.textAlign=ta}
// Infobulle
let HOT=[],BUL=null,HP=null;
function hot(x,y,w,h,f,act){HOT.push({x,y,w,h,f,act:act?1:0})}
function hotAt(x,y){for(let i=HOT.length-1;i>=0;i--){const q=HOT[i];if(x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h)return q}return null}
function bulOpen(q,foot){const d=q.f&&q.f();if(!d)return false;BUL={d,x:q.x+q.w/2,y0:q.y,y1:q.y+q.h,until:performance.now()+(foot?12000:7000),foot,r:null,scr:bulScr()};sfx('ui');return true}
// Une bulle ne survit pas a un changement d'ecran
function bulScr(){return [S.menu,S.view,S.over,!!S.qd,!!S.bnP,!!S.cfP,!!S.rm,S.pick,S.grow,S.mtab,S.colP].join()}
function drawBul(){if(!BUL)return;if(performance.now()>BUL.until||BUL.scr!==bulScr()){BUL=null;return}const d=BUL.d,GL=(d.g||[]).filter(k=>SPR[k]),L=wrapT((d.s||'').replace(/^./,c=>c.toUpperCase()),46),w=316,x=22,h=38+L.length*15+(GL.length?36:0)+(BUL.foot?18:0);let y=BUL.y1+8,up=0;if(y+h>H-6){y=BUL.y0-h-10;up=1}y=Math.max(6,Math.min(H-h-6,y));
 const c=d.c||'#f2d649',px=Math.round(Math.max(x+14,Math.min(x+w-14,BUL.x)));g.fillStyle='rgba(10,6,14,.55)';g.fillRect(x+4,y+4,w,h);g.fillStyle='#2b1d2a';g.fillRect(x-1,y-1,w+2,h+2);g.fillStyle=c;g.fillRect(x,y,w,h);for(let i=0;i<5;i++)g.fillRect(px-5+i,up?y+h+i:y-1-i,11-i*2,1);g.fillStyle='#1c1628';g.fillRect(x+2,y+2,w-4,h-4);
 g.textAlign='left';if(d.k)icn(d.k,x+21,y+20,2);g.font='15px Pix,monospace';g.fillStyle=c;g.fillText(d.t,x+(d.k?40:12),y+25,w-52);g.font='12px Pix,monospace';g.fillStyle='#e8e4f0';L.forEach((l,i)=>g.fillText(l,x+12,y+46+i*15,w-22));
 let yy=y+42+L.length*15;GL.forEach((k,i)=>{fitImg(SPR[k],x+28+i*40,yy+14,30,30);mnSign(x+43+i*40,yy+20,'#ff5a4a')});if(BUL.foot){g.textAlign='center';g.fillStyle='#f2d649';g.fillText(BUL.foot,180,y+h-9);g.textAlign='left'}BUL.r={x,y,w,h}}
// Premier usage d'un bouton sans nom : on explique d'abord, le toucher suivant agit
function icFirst(k,q){const id='i_'+k;if(!S.tips||S.tips[id])return false;S.tips[id]=1;return bulOpen(q,'Touche encore le bouton pour le faire')}
// Rangee d'etat sous les objectifs : monde, menace, chemin, meteo, assaut, epreuve. Toucher une icone l'explique. b = petit chiffre, bl = clignote (annonce)
function stItems(){const o=[],bi=biomeIdx(S.wave),bm=B.biomes[bi],nx=B.biomes[bi+1],t=mnO(),nt=mnSoon()?mnT(S.mnN):null,v=varO(),w=wxO(),X=B.front;
 o.push({k:bIc(bi),c:'#6a4a2a',t:'Monde : '+bm.name,s:(entF(S.wave)>0?"Seuil : juste apres l'entree d'un monde, les monstres sont plus solides mais donnent plus de seve. ":'')+(nx?nx.name+' commence a la vague '+nx.from+'. ':'')+'Arbre : '+B.stages[stage()].name+'.'});
 const mt=(q,s0)=>{const n=mnWeakN(q);return s0+q.desc+(n?'. Gardiens genes : '+n+'.':', '+mnOff(q)+'.')};
 if(t)o.push({k:t.key,c:'#e04040',t:'Menace : '+t.name,s:mt(t,''),g:mnWeakN(t)?t.weak:[]});if(nt)o.push({k:nt.key,c:'#f2d649',bl:1,b:B.biomes[S.mnNb].from-S.wave,t:'Prochaine menace : '+nt.name,s:mt(nt,'Dans '+(B.biomes[S.mnNb].from-S.wave)+' vague(s) : '),g:mnWeakN(nt)?nt.weak:[]});
 if(v)o.push({k:v.key,c:v.color,t:'Chemin : '+v.name,s:cfDesc(Object.assign({},v,{desc:v.keep||v.long||v.desc}),S.cfA||0)});if(w)o.push({k:wxIc(w.key),c:w.color,t:'Meteo : '+w.name,s:w.desc+', pour cette vague.'});
 if(X){const fl=frLabel();if(S.fr)o.push({a:frDirs(S.fr),c:'#ff6a5a',t:frName(S.fr),s:Math.round((frMore()-1)*100)+' % de monstres en plus, tous de ce cote. Glisse tes gardiens de courte portee vers les fleches.'});if(fl&&/^Ensuite/.test(fl.s))o.push({a:S.frN?frDirs(S.frN):[0,90,180,270],c:'#f2d649',bl:1,t:fl.s,s:'Direction des monstres pour les 5 vagues suivantes.'})}
 if(S.chal){const c=clT(S.chal);if(c)o.push({k:'defi',c:'#d8b8ff',t:'Epreuve : '+c.name,s:c.desc})}return o}
function drawStat(T){stItems().slice(0,8).forEach((q,i)=>{const x=6+i*25,y=88,s=23,c=q.bl&&Math.sin(T*5)<-0.2?'#6a5a2a':q.c;icBox(q.k,x,y,s,c,Z15);if(q.a){g.fillStyle=c;q.a.forEach(a=>{const r=a*Math.PI/180,ca=Math.cos(r),sa=Math.sin(r);for(let j=0;j<6;j++){const n=Math.min(j,3);for(let e=-n;e<=n;e++)g.fillRect(Math.round(x+s/2+ca*(9-j*1.4)-sa*e*(j>3?0.3:1)-0.5),Math.round(y+s/2+sa*(9-j*1.4)+ca*e*(j>3?0.3:1)-0.5),1.5,1.5)}})}
  if(q.b!=null){g.font='10px Pix,monospace';g.textAlign='right';g.fillStyle='#fff';g.fillText(String(q.b),x+s-2,y+s-2);g.textAlign='left'}hot(x-1,y-2,25,s+6,()=>({k:q.k,c:q.c,t:q.t,s:q.s,g:q.g}))})}
// Bouton d'action en icone (bas de l'ecran). f = part de recharge (0 a 1), txt = petit texte a droite
function icBtn(r,k,col,on,txt,tc,f){pbtn(r.x,r.y,r.w,r.h,on?col:'#33333a');if(f!=null){g.fillStyle='rgba(255,255,255,.12)';g.fillRect(r.x+2,r.y+2,(r.w-4)*f,r.h-5)}g.globalAlpha=on?1:0.45;icn(k,txt?r.x+18:r.x+r.w/2,r.y+r.h/2-1,2);g.globalAlpha=1;if(txt){g.font='13px Pix,monospace';g.textAlign='center';g.fillStyle=tc||'#fff';g.fillText(txt,r.x+32+(r.w-34)/2,r.y+r.h/2+4,r.w-34);g.textAlign='left'}}
// Barre (sur une croix rouge) pour un reglage coupe
function icOff(x,y){icn('croix',x,y,1)}
// Legende (Aide > Legende des icones)
const LEG=[['dmg','Degats'],['rate','Cadence'],['range','Portee'],['crit','Coup critique'],['slow','Ralenti'],['hp',"PV de l'arbre"],['mhp','PV des monstres'],['speed','Vitesse des monstres'],['sap','Seve'],['seed','Graines'],['poison','Poison'],['aoe','Explosion'],['percant','Cibles en plus'],['fly','Monstres volants'],['elite','Elite'],['gold','Monstre dore'],['boss','Boss'],['ring','Anneaux'],['colere','Colere de la foret'],['prey','Appeler une proie'],['next','Vague suivante'],['cartes','Benediction'],['relance','Relancer'],['pari','Pari'],['prudent','Prudent'],['quete','Objectifs'],['defi','Defi, epreuve'],['socle','Dalle speciale']];
function drawLeg(){LEG.forEach((q,i)=>{const x=22+(i%2)*166,y=94+Math.floor(i/2)*34;icBox(q[0],x,y-13,26,'#6a4a2a',Z15);g.font='12px Pix,monospace';g.fillStyle='#e8e4f0';g.textAlign='left';g.fillText(q[1],x+34,y+4,126)})}

// Sylve - Dessins du butin (v1.95) : objets, coffres, symboles de la roue et du puits, en pixel art ecrit a la main (palette PXPAL de pixel.js)
const LTI={
croc:['..oooooo..','.oOwwwwxo.','.owwwwwxo.','.owwwwxxo.','..owwwxo..','..owwxxo..','...owwxo..','...owxo...','....owo...','.....o....'],
epine:['....oo....','....oNo...','...oNNo...','...oNMo...','..oNNMo...','..oNMMoo..','.oNNMmoGo.','.oNMMmoHGo','oGGoooHGo.','.ooo..oo..'],
stalactite:['.oooooooo.','ocOcccCCno','.ocOcCCno.','.ocOcCCno.','..ocCCno..','..ocCCno..','...ocCo...','...ocno...','....oo....','....o.....'],
trefle:['...oooo...','..oHEEGo..','.ooEGGGoo.','oHEoGGoEGo','oEGGooEGGo','oGGGgoGGgo','.ooooEoooo','....oGo...','...oGo....','...oo.....'],
oeil:['..........','...oooo...','.ooyyyYoo.','oOOyoOyOOo','oOyyooyYOo','.oOyyyYOo.','..ooYYoo..','....oo....'],
dard:['.......oo.','......oOo.','.....oxo..','....oxzo..','..ooxzo...','.oyyoo....','oyoYYo....','oyYooY....','.oYYo.....','..oo......'],
flocon:['....oo....','.o.oOOo.o.','.oooCCooo.','..oCOOCo..','oocOnnOcoo','oocOnnOcoo','..oCOOCo..','.oooCCooo.','.o.oOOo.o.','....oo....'],
plume:['.......oo.','.....oocCo','....ocCno.','...ocCCno.','..ocOCno..','..ocCnno..','.oCOCno...','.oOnoo....','oOo.......','oo........'],
peau:['.ooo..ooo.','orrroorrro','orVrrrrVRo','.orrVVrRo.','.orrrrrRo.','.orVrrVRo.','.orrrrrRo.','.oRrRRrRo.','..oRooRo..','...o..o...'],
mousse:['..oooooo..','.oHHEEGGo.','oHEEEGGGgo','oEEyEGGpgo','oEGGGGGggo','oGGpGGyggo','.oGGGgggo.','..obbbbo..','..oBbbto..','...oooo...'],
carapace:['...oooo...','.ooCCCnoo.','oCOonnoCno','oCCnoonnno','ocnoCConno','oCnoCnonno','oConnnnono','.onoonnoo.','..onnnno..','...oooo...'],
coeur:['.ooo..ooo.','oeparoeero','oepeeeeero','oeeeeeeeRo','oeeeeeeRRo','.oeeeeRRo.','..oeeRRo..','...oRRo...','....oo....'],
ambre:['...oooo...','..oyyyao..','.oyOyyaao.','oyOyoyaaAo','oyyooaaaAo','oyyaoaaAAo','.oaaaaAAo.','..oaAAAo..','...oooo...'],
miel:['..oooooo..','.oWVVVVBo.','..oooooo..','.oyOyyyYo.','oyOyyyyYYo','oyyoyoyYYo','oyyyoyyYao','oyyyyyYYao','.oyYYYaao.','..oooooo..'],
perle:['..oooooo..','.oPpppPPo.','oPooooooPo','ooOOwwxooo','.oOwwwxxo.','.owwwxxlo.','ooowxxlooo','oPPooooPRo','.oPPPPRRo.','..oooooo..'],
lune:['...oooo...','..oyyoo...','.oyyo.....','oyOo...o..','oyyo..oyo.','oyyo...o..','oyyYo...oo','.oyyYoooYo','..oyyYYYo.','...ooooo..'],
graine:['...ooo....','..oWVVo...','.oWVOVVo..','oWVVVVVBo.','oWWVVVWBo.','oBWWWWWBo.','.oBWWWBo..','..oBBBo...','...ooo....'],
anneau:['...oooo...','.ooyyyYoo.','oyyooooYYo','oyo....oYo','oyo....oYo','oyo....oYo','oyyooooYYo','.ooYYYYoo.','...oooo...'],
seve:['....oo....','...oQQo...','..oQOEEo..','..oQEEEo..','.oQOEEEGo.','.oQEEEGGo.','.oEEEEGGo.','..oEGGGo..','...oooo...'],
relance:['...ooooo..','.ooCCCCnoo','oCCoooonno','oCo..oonno','oo...onnno','oCCo...ooo','oCno..onno','oCCooonnno','.oCCnnnoo.','..ooooo...'],
vide:['..........','..oooooo..','.oZzzzzzo.','oZzooooLzo','oooo..oooo','oZzZzzZzzo','ozz.zz.zzo','ozzzzzzzzo','.oooooooo.'],
coffre:['.oooooooooo.','oABAAAAAABAo','oABAAAAAABAo','oABBBBBBBBAo','ooooo11ooooo','oABAo21oABAo','oACAAooAACAo','oACCCCCCCCAo','oACAAAAAACAo','.oooooooooo.']};
const LTP=[{A:'#8a5a3a',B:'#c98d4a',C:'#5e3b28',1:'#f2d649',2:'#fff6b0'},{A:'#8a8a98',B:'#d0d0d8',C:'#5a5a68',1:'#8ccbf0',2:'#d8f4ff'},{A:'#c9962a',B:'#fff0a0',C:'#8a5a20',1:'#e04040',2:'#f0a8c0'},{A:'#6a4a90',B:'#c080e0',C:'#3a2a5a',1:'#9ae8c8',2:'#ffffff'}];
const LTIM={};function ltImg(k){if(LTIM[k])return LTIM[k];const c4=k.slice(0,6)==='coffre',R=LTI[c4?'coffre':k];if(!R)return null;const P=c4?LTP[+k[6]||0]:null,w=Math.max(...R.map(r=>r.length)),c=document.createElement('canvas');c.width=w;c.height=R.length;const x=c.getContext('2d');R.forEach((r,j)=>{for(let i=0;i<r.length;i++){const q=r[i];if(q==='.')continue;x.fillStyle=(P&&P[q])||PXPAL[q]||'#2b1d2a';x.fillRect(i,j,1,1)}});return LTIM[k]=c}
function ltDraw(k,cx,cy,z){const im=ltImg(k);if(!im)return;const s=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;const w=Math.round(im.width*z),h=Math.round(im.height*z);g.drawImage(im,Math.round(cx-w/2),Math.round(cy-h/2),w,h);g.imageSmoothingEnabled=s}

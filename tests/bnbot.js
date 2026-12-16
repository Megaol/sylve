// Robot "coherent" pour les benedictions (charge dans la page par tests/check.js et tests/boons.js).
// Il represente un joueur qui lit les cartes : il suit une famille (resonance), evite ce qui dessert son equipe,
// relance un tirage sans carte de sa famille, pose ses gardiens en consequence et remplace ceux qui ne vont plus avec son plan.
window.bnFocus=function(){const c={};B.boons.list.forEach(t=>{const l=bnL(t.key);if(l)c[t.fam]=(c[t.fam]||0)+10+l});let f=null,b=0;for(const k in c)if(c[k]>b){b=c[k];f=k}return f};
window.bnBest=function(o){const f=bnFocus(),has=k=>bnL(k)>0,types=S.guards.map(u=>u.type),nb=k=>types.filter(t=>t===k).length;
 const open={brume:3,percant:3,elite:3,lianes:3,ecorce:2.6,canopee:2.6,pacte:2.4,gel:2.2,rempart:2,venin:2,meute:2,colere:1.5,eclats:1.5,marque:1};
 const sc=k=>{const t=bnT(k);if(!t.fam)return 1.2;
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
window.bnPick=function(){let b=bnBest(S.bnP.o);const need=bnFocus()?2.9:2.3;while(b.s<need&&bnRr()>0&&bnReroll())b=bnBest(S.bnP.o);bnTake(b.k)};
// Plan de pose selon la famille suivie (null = varier les types)
window.bnPlan=function(){const f=bnFocus();
 if(f==='epine')return{slots:['ronce','archer','ronce','luciole','ronce','herisson']};
 if(f==='chasse')return{slots:bnL('meute')?['archer','archer','abeille','abeille','archer','abeille']:['archer','luciole','abeille','archer','chouette','abeille']};
 return null};
// Pivot : entre deux vagues, retire un gardien peu avance qui ne suit plus le plan (la pose suivante met le bon type)
window.bnPivot=function(){const plan=bnPlan();if(!plan||!B.rearr||S.mons.length)return;for(const u of S.guards){const w=plan.slots[u.slot];if(w&&u.type!==w&&!glk(B.guardians[w])&&u.evo==null&&u.lv<=5&&S.sap+rrRefund(u)>=B.guardians[w].cost){S.rm={slot:u.slot};rrRemove();S.pick=null;return}}};

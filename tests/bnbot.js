// Robot "coherent" pour les benedictions (charge dans la page par tests/check.js et tests/boons.js).
// Il represente un joueur qui lit les cartes : il suit une famille (resonance), evite ce qui dessert son equipe, et pose ses gardiens en consequence.
window.bnFocus=function(){const c={};B.boons.list.forEach(t=>{const l=bnL(t.key);if(l)c[t.fam]=(c[t.fam]||0)+10+l});let f=null,b=0;for(const k in c)if(c[k]>b){b=c[k];f=k}return f};
window.bnBot=function(o,force){const f=bnFocus()||force||null,ff=force||f,has=k=>bnL(k)>0,types=S.guards.map(u=>u.type),nb=k=>types.filter(t=>t===k).length;
 const open={brume:3,percant:3,elite:3,lianes:3,ecorce:2.6,canopee:2.6,pacte:2.4,gel:2.2,rempart:2,venin:2,meute:2,colere:1.5,eclats:1.5,marque:1};
 const sc=k=>{const t=bnT(k);if(!t.fam)return 1.2;
  if(k==='meute'&&f&&f!=='chasse')return -1;
  if(k==='canopee'&&has('meute'))return -1;
  if(k==='marque'&&!has('brume')&&!has('gel'))return f==='givre'?1:-1;
  if(k==='eclats'&&!has('brume')&&f!=='givre')return 0;
  if(k==='venin'&&f!=='epine'&&nb('ronce')+nb('herisson')<2)return -1;
  if(k==='lianes'&&f!=='epine'&&nb('ronce')<2)return 0;
  if(force&&t.fam===force)return has(k)?3:4;
  if(!f)return open[k]||1;
  if(t.fam===ff)return has(k)?3:4;
  return has(k)?1.5:0.8};
 return o.map(k=>[sc(k)+Math.random()*0.3,k]).sort((a,b)=>b[0]-a[0])[0][1]};
// Plan de pose selon la famille suivie (null = varier les types)
window.bnPlan=function(force){const f=force||bnFocus();
 if(f==='epine')return{slots:['ronce','archer','ronce','luciole','ronce','herisson']};
 if(f==='chasse')return{slots:bnL('meute')?['archer','archer','abeille','abeille','archer','abeille']:['archer','luciole','abeille','archer','chouette','abeille']};
 return null};

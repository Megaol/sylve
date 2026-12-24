// Sylve - Monetisation (v1.76) : pubs recompensees sur les portails (CrazyGames, Poki) et lien « Soutenir Sylve » (page itch.io, prix libre).
// Le SDK d'un portail n'est charge que si le jeu tourne chez lui (adresse ou page d'origine), ou avec ?portal=crazy|poki pour tester. Ailleurs : aucune pub, aucun script exterieur.
// Une pub n'est jamais imposee : le joueur la demande (bouton qui dit que c'est une pub), la recompense n'est donnee que si elle a ete vue. Donnees : B.pub. Etat : S.adX (pub deja vue pour cette fin de partie)
const PUB={k:null,ok:false,busy:false};
function pubPortal(){let q='';try{q=new URLSearchParams(location.search).get('portal')||''}catch(e){}const h=(location.hostname||'')+' '+(document.referrer||'');return q==='crazy'||/crazygames/i.test(h)?'crazy':q==='poki'||/poki/i.test(h)?'poki':null}
function pubInit(){const k=pubPortal();if(!k)return;PUB.k=k;const s=document.createElement('script');s.src=k==='crazy'?'https://sdk.crazygames.com/crazygames-sdk-v3.js':'https://game-cdn.poki.com/scripts/v2/poki-sdk.js';s.async=true;
 s.onload=()=>{try{if(k==='crazy'){window.CrazyGames.SDK.init().then(()=>{PUB.ok=window.CrazyGames.SDK.environment==='crazygames'}).catch(()=>{})}else{const f=()=>{PUB.ok=true;try{PokiSDK.gameLoadingFinished()}catch(e){}};PokiSDK.init().then(f).catch(f)}}catch(e){}};document.head.appendChild(s)}
function pubOk(){return PUB.ok&&!PUB.busy&&!!(B&&B.pub)}
// Moments de jeu (Poki les demande ; CrazyGames les accepte)
function pubPlay(on){if(!PUB.ok)return;try{if(PUB.k==='poki')on?PokiSDK.gameplayStart():PokiSDK.gameplayStop();else{const G=window.CrazyGames.SDK.game;on?G.gameplayStart():G.gameplayStop()}}catch(e){}}
function pubSound(off){try{if(AU.ctx)off?AU.ctx.suspend():AU.ctx.resume()}catch(e){}}
// Pub recompensee : cb() seulement si elle a ete vue jusqu'au bout
function pubReward(cb){if(!pubOk())return;PUB.busy=true;pubPlay(0);pubSound(1);const end=v=>{PUB.busy=false;pubSound(0);if(v)cb()};
 try{if(PUB.k==='poki')PokiSDK.rewardedBreak({onStart:()=>pubSound(1)}).then(end).catch(()=>end(false));else window.CrazyGames.SDK.ad.requestAd('rewarded',{adStarted:()=>pubSound(1),adFinished:()=>end(true),adError:()=>{end(false);toast('Pas de pub disponible pour le moment')}})}catch(e){end(false)}}
// Fin de partie : doubler les graines gagnees (une fois)
function pubX2Ok(){return S.over&&pubOk()&&!S.adX&&(S.gained||0)>0}
function pubX2(){pubReward(()=>{const g0=Math.round((S.gained||0)*(B.pub.seedsX-1));S.seeds+=g0;S.adX=1;S.stats.ads=(S.stats.ads||0)+1;toast('Merci ! +'+fmtI(g0)+' graines');sfx('up');save()})}
// Soutenir : pas sur les portails (leurs regles interdisent les liens vers d'autres sites)
function supOk(){return !!(B&&B.pub&&B.pub.support)&&!PUB.k}
function supOpen(){try{window.open(B.pub.support,'_blank','noopener')}catch(e){}}

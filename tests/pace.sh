#!/bin/bash
# Rythme : N essais d'une heure de jeu simule (12 par defaut), 3 en parallele. Usage : bash tests/pace.sh [N]
# Affiche pour chaque essai les minutes pour atteindre les vagues 10, 20, 30 et 40 (- = pas atteinte dans l'heure), puis les medianes des vagues 10 et 30.
# Un seul run de 8 h donne la vague 30 entre 26 et 65 min selon le hasard : le rythme se juge sur la mediane de 12 essais, jamais sur un run.
cd "$(dirname "$0")/.." || exit 1; export NODE_PATH=${NODE_PATH:-$(npm root -g)}; N=${1:-12}; T=$(mktemp)
cp tests/rapport.json "$T.rapport" 2>/dev/null   # check.js ecrase tests/rapport.json : le rapport de 8 h est remis a la fin
for i in $(seq 1 "$N"); do
 ( node tests/check.js 1 2>/dev/null | node -e "let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{try{const m=JSON.parse(d).simulation.minutes_pour_atteindre_vague;console.log([10,20,30,40].map(w=>m[w]||'-').join(' '))}catch(e){console.log('erreur')}})" >> "$T" ) &
 if (( i % 3 == 0 )); then wait; fi
done; wait
[ -f "$T.rapport" ] && cp "$T.rapport" tests/rapport.json
cat "$T"; node -e "const L=require('fs').readFileSync('$T','utf8').trim().split('\n').filter(l=>l!=='erreur').map(l=>l.split(' ').map(v=>v==='-'?999:+v));const med=i=>{const a=L.map(r=>r[i]).sort((x,y)=>x-y),n=a.length,v=n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2;return v>=999?'plus de 60':v};console.log(L.length+' essais | vague 10 : mediane '+med(0)+' min (cible : moins de 8) | vague 30 : mediane '+med(2)+' min (cible : 40 a 120)')"
rm -f "$T" "$T.rapport"

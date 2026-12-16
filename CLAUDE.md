# Sylve
Tower defense incrémental pixel art (arbre à défendre), jeu web mobile, sans build.
- Code : index.html + game.js (base, BUILD) + js/*.js dans l'ordre d'index.html : effets, regles, benedictions (choix 1 parmi 3 en partie, donnees B.boons), deplacer (glisser un gardien : deplacer, echanger, retirer ; B.rearr), assauts (direction des vagues par blocs de 5 ; B.front), menus, combat (update), dessin (draw), entrees (tap + demarrage). Scripts classiques partageant la portee globale : pas de code execute au chargement qui appelle un fichier suivant. Équilibrage uniquement dans data/balance.json.
- Design : fiche-de-jeu.md. Coût cible 0 EUR. Réponses en français.
- Garder les fichiers courts ; ne pas relire tout le dépôt, lire seulement ce qui est utile.

- IMPORTANT cache : a chaque modification, incrementer BUILD/VERSION dans game.js, "build" dans data/balance.json ?v=N dans index.html (toutes les balises script) et V dans sw.js ; un nouveau fichier js/ va aussi dans FILES de sw.js (jamais modifier un fichier sans changer son ?v).
- Fichiers : audio.js (sons + musique generative), sprites.js (pixel art en code) + sprites_ai.js (sprites IA Recraft, grilles RLE, remplacent ceux de sprites.js, fonds par biome), sw.js (hors-ligne), manifest.json + icons/ (installation).
- Fichiers (suite) : pixel.js = sprites/arbres/sols dessines a la main (actif, PXON). art.js/artload.js/sprites_ai.js/pxstyle.js = anciens essais IA, inutilises.
- Tests : node tests/check.js [heures] (smoke + simulation joueur-robot, rapport tests/rapport.json) ; node tests/loops.js (anti-boucle infinie : portail+abandon, offrandes, valeurs NaN ; rapport tests/boucles.json) ; node tests/boons.js (benedictions : robot coherent de tests/bnbot.js contre robot au hasard, echec si l'ecart passe sous x1.10 ou si une partie s'emballe ; objectif x1.15 ; rapport tests/benedictions.json) ; node tests/screens.js (chaque ecran : captures dans /tmp/ecrans, textes hors ecran = echec, chevauchements signales, rapport tests/ecrans.json). Apercu : tests/preview.sh. Icones/ecrans de lancement : node tests/icons.js.
- Amelioration de nuit : voir AUTOMATISATION.md et BACKLOG.md.
- Texte : police pixel Jersey 10 (fonts/jersey10.woff2, OFL, size-adjust 150% dans index.html) nommee 'Pix' (Tiny5 abandonnee : trop petite), canvas haute definition (RES), ombre auto du texte clair (TSH).

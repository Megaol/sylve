# Sylve
Tower defense incrémental pixel art (arbre à défendre), jeu web mobile, sans build.
- Code : index.html + game.js (canvas vanilla). Équilibrage uniquement dans data/balance.json.
- Design : fiche-de-jeu.md. Coût cible 0 EUR. Réponses en français.
- Garder les fichiers courts ; ne pas relire tout le dépôt, lire seulement ce qui est utile.

- IMPORTANT cache : a chaque modification, incrementer BUILD/VERSION dans game.js, "build" dans data/balance.json ?v=N dans index.html et V dans sw.js (jamais modifier un fichier sans changer son ?v).
- Fichiers : audio.js (sons + musique generative), sprites.js (pixel art en code) + sprites_ai.js (sprites IA Recraft, grilles RLE, remplacent ceux de sprites.js, fonds par biome), sw.js (hors-ligne), manifest.json + icons/ (installation).
- Fichiers (suite) : pixel.js = sprites/arbres/sols dessines a la main (actif, PXON). art.js/artload.js/sprites_ai.js/pxstyle.js = anciens essais IA, inutilises.
- Tests : node tests/check.js [heures] (smoke + simulation joueur-robot, rapport tests/rapport.json) ; node tests/loops.js (anti-boucle infinie : portail+abandon, offrandes, valeurs NaN ; rapport tests/boucles.json) ; node tests/screens.js (chaque ecran : captures dans /tmp/ecrans, textes hors ecran = echec, chevauchements signales, rapport tests/ecrans.json). Apercu : tests/preview.sh.
- Amelioration de nuit : voir AUTOMATISATION.md et BACKLOG.md.
- Texte : police pixel Jersey 10 (fonts/jersey10.woff2, OFL, size-adjust 150% dans index.html) nommee 'Pix' (Tiny5 abandonnee : trop petite), canvas haute definition (RES), ombre auto du texte clair (TSH).

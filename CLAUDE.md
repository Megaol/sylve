# Sylve
Tower defense incrémental pixel art (arbre à défendre), jeu web mobile, sans build.
- Code : index.html + game.js (canvas vanilla). Équilibrage uniquement dans data/balance.json.
- Design : fiche-de-jeu.md. Coût cible 0 EUR. Réponses en français.
- Garder les fichiers courts ; ne pas relire tout le dépôt, lire seulement ce qui est utile.

- IMPORTANT cache : a chaque modification, incrementer BUILD/VERSION dans game.js, "build" dans data/balance.json ?v=N dans index.html et V dans sw.js (jamais modifier un fichier sans changer son ?v).
- Fichiers : audio.js (sons + musique generative), sprites.js (pixel art en code) + sprites_ai.js (sprites IA Recraft, grilles RLE, remplacent ceux de sprites.js, fonds par biome), sw.js (hors-ligne), manifest.json + icons/ (installation).

# Fiche de jeu : « Sylve » (titre provisoire)

**Genre** : tower defense incrémental, pixel art 2D, portrait, une main.
**Plateforme** : jeu web (Phaser, JavaScript), jouable sur iPhone via Safari.
**Principe en une phrase** : un arbre grandit au centre de l'écran, tu poses des gardiens autour de lui pour le défendre, et plus il grandit, plus tu débloques et améliores d'unités.

## Boucle de jeu (2 minutes)
1. Une vague de monstres (ronces, limaces, corbeaux, bûcherons) arrive des bords vers l'arbre.
2. Les gardiens posés sur des emplacements les attaquent automatiquement.
3. Chaque monstre tué donne de la **sève** (monnaie).
4. La sève sert à : poser/améliorer des gardiens, et **nourrir l'arbre**.
5. L'arbre franchit des **stades** (graine, pousse, arbuste, jeune arbre, grand chêne, arbre-monde) : chaque stade ajoute des emplacements et débloque de nouveaux gardiens.

## Gardiens (premiers contenus)
- Champignon archer : tir à distance, bon marché.
- Luciole : dégâts de zone légers, ralentit.
- Ronce : bloque et blesse au contact.
- Chouette : forte, rare, débloquée au stade 3.
- Chaque gardien a 5 niveaux d'amélioration, coût croissant (courbe exponentielle, réglée dans un fichier de données).

## Progression longue (incrémental)
- **Hors-ligne** : l'arbre continue de produire un peu de sève quand tu quittes le jeu (plafonné).
- **Renaissance** : si l'arbre tombe ou si tu le choisis, il laisse des **graines** = bonus permanents (dégâts, gain de sève, emplacements de départ). Chaque cycle va plus loin.
- **Saisons** (plus tard) : événements qui modifient les règles.

## Monétisation (coût 0 € au départ)
- Web : prix libre / dons sur itch.io, puis publicités « regarder pour doubler les gains » sur portails web (CrazyGames, Poki).
- Option : pub récompensée et achat « sans pub » si version store.
- Aucun pay-to-win agressif : le jeu doit rester agréable.

## Visuel et son
- Pixel art 16x16 / 32x32, palette forestière (verts, bruns, lueurs dorées).
- Assets : packs libres (CC0), à vérifier licence par licence. Aucun dessin à faire soi-même.
- Sons : packs libres, ajoutés en dernier.

## Contraintes techniques
- Un seul dossier de code, fichiers courts et bien nommés.
- Tout l'équilibrage (coûts, dégâts, vagues) dans `data/balance.json`, modifiable à la main.
- Sauvegarde locale du navigateur (localStorage).
- Cible : fluide sur un iPhone ancien, chargement < 3 Mo.

## Étapes
1. Fiche de jeu + mise en place du projet (ce document).
2. Prototype avec carrés et chiffres : arbre, 1 gardien, 1 monstre, sève.
3. Contenu, pixel art, sons, sauvegarde, équilibrage.
4. Publication web gratuite, puis monétisation, puis éventuellement stores.

## Questions ouvertes
- Nom définitif du jeu.
- Ambiance : mignon / mélancolique / sombre ?
- Compte GitHub : à créer (gratuit) pour l'hébergement.

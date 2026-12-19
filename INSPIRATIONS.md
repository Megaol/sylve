# Inspirations de Corentin : Evil Hunter Tycoon et Coop TD (etude du 19/12/2026)
Corentin a beaucoup joue a ces deux jeux et trouve leurs boucles et leur difficulte tres bien equilibrees. Ce ne sont pas des modeles a copier : on en tire des principes, puis des idees propres a Sylve (pas de recreation, pas de noms, d'unites ni de visuels repris).

## Coop TD: Together (SuperMagic, 2024)
Ce qui se passe dans une partie (sources : fiche App Store, guides meowdb.com) :
- Plateau en grille, unites tirees au sort puis fusionnees (5 d'une rarete = 1 de la suivante), 5 raretes jusqu'au « dieu demon ».
- Economie DANS la partie : on embauche des mineurs qui ne tapent pas mais rapportent des pierres de chance (relances, fusions forcees). Le guide vise 3 mineurs avant la vague 5, 5 avant 10, 10 avant 20. Ouverture extreme : laisser passer des monstres expres pour miner plus longtemps.
- Boss de prime appeles par le joueur, quand il veut : 6 de plus en plus durs, or + chance de pierre. En difficile, savoir s'arreter au 4e.
- Missions cachees : avoir en meme temps sur le plateau un exemplaire de chaque sorte d'une rarete. Fusionner trop tot casse la serie : tension « fusionner maintenant ou garder la diversite ».
- Rendez-vous lisibles : vague 1 prime, vague 11 choix de voie, dieu demon vers 25, plateau final vers 35, fin a 40 (Normal), 90 (Difficile), puis Enfer. Une partie a une fin connue.
- Placement : portee en cases, le ralentissement d'une meme source ne se cumule pas, deux sources differentes oui ; auras globales ou de voisinage.
- Points faibles cites par les joueurs : hasard tres payant (5 % de reussite sur certaines etapes), saut de difficulte brutal du stage 40 au 60, recompenses de boss faibles.

## Evil Hunter Tycoon (Super Planet, 2020)
- On ne controle pas les chasseurs : ils vivent seuls (chasse, faim, fatigue, retour en ville pour manger, dormir, se soigner, acheter des potions). Le joueur construit et ameliore la ville qui les sert. Plaisir de « fourmiliere » : regarder des petits personnages s'activer.
- 4 classes de base lisibles (tank, melee offensif, tireur, mage de zone et ralentissement) ; la composition compte pour les donjons et les boss de terrain.
- Boss de terrain appele par le joueur (cor du boss), comme les primes de Coop TD.
- Progression par paliers de difficulte (Facile, Normal, Difficile, Expert, Cauchemar, Tourments) debloques par l'ensemble du groupe : « 3 chasseurs reincarnes 2 fois », pas par un seul champion. La reincarnation remet le niveau a zero mais donne puissance, traits et classe.
- Chaque chasseur a un caractere et des traits : on s'y attache, on le garde ou on le renvoie.
- Style graphique (captures des boutiques) : pixel art chibi (tetes grosses, corps de 2 tetes), vue de 3/4 sur une ville, couleurs vives et franches, contour sombre, equipement visible sur le sprite, beaucoup de petits personnages qui bougent en meme temps, chiffres de degats et bulles au-dessus des tetes. Interface en gros boutons pleins avec icones.

## Mon avis (Claude)
Les deux jeux tiennent pour la meme raison : **le joueur prend une petite decision a intervalles reguliers, et chaque decision a un cout visible** (un mineur au lieu d'une unite, appeler un boss maintenant ou plus tard, fusionner ou garder la serie). Leur difficulte parait juste parce que les paliers sont nommes et annonces : on sait ce qui vient et on s'y prepare.
Sylve a deja le rendez-vous regulier (benedictions toutes les 5 vagues, carrefour, menaces annoncees). Ce qui lui manque, c'est :
1. **Un arbitrage puissance contre economie dans la partie** (les mineurs). Aujourd'hui toute la seve va a la defense : il n'y a jamais de pari sur l'avenir.
2. **Un defi qu'on declenche soi-meme** (prime, cor du boss) : les deux jeux l'ont, c'est le geste qui donne au joueur la main sur le rythme.
3. **Une raison de garder une equipe variee** (missions cachees) plutot que d'empiler le meilleur type.
4. **Des personnages vivants a l'ecran** (EHT) : les gardiens de Sylve sont fixes ; un peu de vie (attaque animee, reaction quand l'arbre est touche) rend l'idle agreable a regarder.
Ce que je ne reprends pas : la fusion de 5 unites (Sylve a 4 a 7 dalles, pas un plateau), le hasard payant, les modes a fin fixe (Sylve est infini, ses mondes jouent deja le role de paliers).
La loi mesuree de Sylve reste vraie : un bonus de moins de x1,5 ne se voit pas dans les vagues. Les idees ci-dessous valent par la **decision** qu'elles donnent, pas par la puissance.

## Idees pour Sylve (dans la File de nuit de BACKLOG.md)
- **Racine nourriciere** (economie en partie) : une dalle peut recevoir une racine au lieu d'un gardien ; elle ne tape pas mais rapporte de la seve a chaque vague, de plus en plus. Pari : plus faible maintenant, plus fort dans 10 vagues.
- **Appel de la proie** (defi a la demande) : un bouton appelle un monstre de prime, plus dur a chaque appel ; le tuer donne une relance de benediction ou de la seve, le laisser atteindre l'arbre coute cher. Auto n'appelle jamais (option possible plus tard).
- **Harmonie** (variete) : avoir sur le plateau en meme temps un gardien de chaque famille (tireur, zone, piege, soutien) donne un choix de benediction en plus. Tension avec l'empilement et les menaces.
- **Gardiens vivants** (style EHT, dessin a la main dans pixel.js) : courte animation d'attaque (recul ou leve de bras), sursaut quand l'arbre est touche. Affichage seul.

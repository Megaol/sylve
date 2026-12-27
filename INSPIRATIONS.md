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

# King Dies Rich (Outlane, decembre 2026 ; etude du 27/12/2026)
Demande de Corentin du 27/12 : s'en inspirer fortement. Etude faite sur les fiches (Steam, App Store, Google Play), le site officiel, deux tests et un guide de joueurs ; plus 8 captures de Google Play ; jeu pas essaye. On prend les mecaniques, jamais les dessins, noms ou textes.

## Ce que c'est
- Defense roguelike en pixel art : le roi EST la tour, au centre, les morts arrivent de partout. Il tire seul ; le joueur glisse un doigt pour deplacer un cercle de visee. Meme squelette que Sylve (arbre au centre), avec un geste continu en plus.
- 7 ecoles (feu, givre, poison, foudre, garde, lames, esprits) portees par l'equipement. 3 objets d'une ecole = maitrise ; 5 = l'ecole change de REGLE et se voit : meteores, blizzard pose dans la salle, nuage de peste, anneau de fer autour du trone, volee d'archers.
- Apres un boss : 1 don parmi 3 pour la suite de la partie. Une bombe de zone est la seule action lancee a la main.
- Chaque salle a son boss a comprendre : une pleureuse invulnerable tant que les bougies brulent, un cerf dont on creve les spores pour couper l'attaque, un colosse qui se casse en morceaux.
- Ennemis de roles differents : melee, tireurs a distance, invocateurs, corps lances sur le trone.
- La mort paie : or, objets et gemmes sont gardes tout de suite, puis depenses dans un arbre de 6 batiments. Course de la semaine classee sur l'or.
- Accueil : 4,8 sur l'App Store (83 notes, fin novembre) mais 54 % d'avis positifs sur Steam (112). Reproches : salles qui se repetent, or trop lent, tri d'objets qui coupe le jeu, eclairs fatigants pour les yeux, pubs obligatoires (Google Play).

## Ce que montrent les captures (presentation)
- En combat, presque aucun texte : temps, or, monstres tues (icone crane + nombre), barre de vie en bas, un seul bouton (pause). Pas de phrase au milieu de l'ecran ; le nom du boss est ecrit petit, en haut, avec sa barre.
- Les pouvoirs sont des icones dans une case. Bord de la case = rarete ; petite pastille dans un coin = ecole (flamme, flocon, goutte, eclair). Rien n'est ecrit sur la case.
- Arbre d'ameliorations : une icone par case, des points dessous pour le niveau, une couleur par branche, seul le nom de la branche est ecrit.
- Le texte n'apparait que pour l'element choisi, dans une seule fiche a cote (bestiaire : nom, une phrase, nombre tues).
- Sol tres sombre et peu charge : monstres, or et effets ressortent. Les anneaux de portee sont fins et gris, le cercle de visee est jaune vif.
- L'or jaillit de chaque monstre et file vers le compteur ; a la mort, le tresor explose autour du trone et le total s'affiche en grand. Perdre est une petite fete : c'est le titre du jeu.

## Compare a Sylve
| King Dies Rich | Sylve |
|---|---|
| 1 don parmi 3 apres un boss | deja la, plus souvent (benedictions toutes les 5 vagues) |
| Progression gardee apres la mort, defi de la semaine | deja la (graines, Anneaux, defi et quetes hebdo) |
| Visee au doigt | en partie : toucher un monstre (N12) |
| Ecole qui change de regle a 5 objets | MANQUE : la resonance de famille ne fait que grossir des chiffres |
| Tireurs a distance | MANQUE : tous les monstres de Sylve marchent jusqu'a l'arbre (le Chamane reste en retrait mais ne tire pas) |
| Boss avec un point faible a toucher | MANQUE : les boss de Sylve ont des pouvoirs, mais rien a faire contre eux |
| Bombe de zone placee a la main | en partie : la Colere frappe partout et ne vaut qu'environ 1 vague (N14) |

## Ce qu'on prend (elements N24 a N28 de la File de nuit)
1. **Regne de famille** : s'engager dans une famille de benedictions change une regle et se voit a l'ecran.
2. **Lanceurs** : des monstres qui s'arretent a distance et tirent sur l'arbre.
3. **Boss a briser** : un point faible a toucher.
4. **Colere visee** : la poser ou l'on veut.
5. **Gains visibles** (N28, affichage seul) : la seve file vers son compteur et la fin de partie montre les graines gagnees en grand.
Pourquoi eux : ils changent ce qu'on fait et ce qu'on voit, pas un pourcentage. C'est la reponse la plus directe au retour du 16/12 (repetitif, pas assez de profondeur).

## Ce qu'on laisse
Equipement a trier et gemmes a fusionner (menus de plus, premier reproche des joueurs, et Sylve a deja charmes et reliques), or lent, pubs obligatoires, ligues en ligne (serveur, donc cout), eclairs plein ecran (tout nouvel effet doit respecter l'option Effets).

Sources : store.steampowered.com/app/5377410, apps.apple.com/us/app/king-dies-rich/id6831299400, play.google.com (com.outlane.kingdiesrich), kingdiesrich.com, niklasnotes.com (avis Steam), xpnnetwork.com, annazplays.com, clashiverse.com (guides ecoles et boss).

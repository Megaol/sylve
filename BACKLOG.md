# Backlog Sylve (classe par impact sur l'addiction et la duree de vie)
La session de nuit prend le PREMIER element non coche, le fait, puis le coche dans sa PR.
Corentin peut reordonner, ajouter ou supprimer des lignes a tout moment.

- [x] Equilibrage prestige : la simulation montre que les Anneaux font exploser la progression (36 anneaux, vague 50 -> 100 en 3 h). Viser une progression reguliere sur plusieurs jours.
- [x] Retour apres absence : gains hors-ligne plus genereux (selon le stade et les gardiens) + ecran "Pendant ton absence..." avec le detail.
- [x] Defi du jour : une regle speciale par jour (graine de date), recompense en graines, compteur de jours d'affilee.
- [x] Quetes courtes : 3 objectifs actifs (tuer X corbeaux, atteindre vague Y...) qui se renouvellent, recompense graines.
- [x] Barre "prochain deblocage" toujours visible (prochain stade, prochain gardien, prochain biome).
- [x] Lisibilite : defi + quetes regroupes dans un bandeau "Objectifs" repliable.
- [x] Evolution niveau 5 : chaque gardien choisit entre 2 specialisations (debloque au record vague 30).
- [x] Formes evoluees dessinees a la main pour les 14 specialisations (aujourd'hui : halo dore + etoile).
- [x] Reliques : les boss laissent parfois une relique (bonus permanent), collection a completer.
- [x] Monstres a capacite : volant (ignore la ronce), blinde (resiste), guerisseur (soigne les autres).
- [x] Animations 2 images (v0.38) : 2e image calculee depuis le dessin (ailes qui battent pour luciole/abeille/fee/chauve-souris, accroupi pour les autres). Ameliorable a la main.
- [x] Biome 5 apres la Nuit sans fin + courts textes d'ambiance a chaque biome.
- [x] Evenement d'hiver (v0.57, decembre au 7 janvier) : neige, guirlandes et etoile sur l'arbre, bonnets sur les monstres, cadeau (+3 graines) sur chaque boss, succes Esprit de l'hiver, annonce sur l'ecran titre. window.EVENT force on/off pour tester.
- [x] Ecran Collection (v0.41) : bestiaire (silhouettes + nombre tues), 14 formes evoluees, 10 reliques. Bouton Collection dans le menu.
- [x] Talents d'Anneaux (v0.39) : 5 talents permanents (degats, graines, seve de depart, hors-ligne, reliques) achetes avec les Anneaux, sans baisser leur bonus. Bouton 'Anneaux' dans le menu.
- [x] Boss uniques par monde (v0.40) : Souche maudite (Foret), Reine Crapaud (appelle des crapauds), Yeti de givre (cuirasse, insensible au ralenti), Spectre (intangible par moments), Phenix de cendre (vole, renait une fois).
- [x] Bilan de fin de partie (v0.42) : vague, duree, monstres, boss, graines, degats par gardien en barres + conseil automatique.
- [x] Succes de collection (v0.43) : Naturaliste, Chasseur de legendes, Anneaux de maitre, Gardien des reliques, Toutes les formes. Ecran Succes compact (20 lignes) avec progression.
- [x] Sons propres aux boss (v0.44) : cri different par boss a l'arrivee, sons d'invocation, d'intangibilite, de renaissance et fanfare de victoire.
- [x] Monde 6 Abime (v0.45, vague 100) : sol noir aux fissures bleues, arbre bleu, musique, poussiere aspiree vers l'arbre, Larve du neant (se divise en 2 ombres), boss Devoreur (mange les monstres proches pour grossir).
- [x] 8e gardien Herisson (v0.46) : debloque au 1er Anneau (stade Pousse), pique les 3 monstres les plus proches et peut les etourdir ; evolutions Porc-epic d'acier (5 cibles) et Herisson de braise (etourdit plus).
- [x] Animations dessinees a la main (v0.47) : 2e image a la main pour archer (pas), loup (course), Reine Crapaud (bouche), Devoreur (machoire), Spectre (traine) ; Phenix bat des ailes. Mecanisme : cle_f2 dans PXS, sinon image calculee.
- [x] Projectiles visibles (v0.48) : fleche, orbe de luciole, dard, plume, eclat de givre, epine ; degats appliques a l'impact.
- [x] Effets d'impact (v0.49) : eclats, anneaux lumineux/givre, flash de la chouette, epines de la ronce qui sortent du sol, trainees ; particules plafonnees a 400.
- [x] Chiffres flottants (v0.50) : degats (blancs, cumules par monstre), critiques (jaunes, gros, !), soins de l'arbre (verts), soins des champignons, 'esquive' sur le Spectre intangible.
- [x] Fee (v0.51) : liens pointilles roses animes vers les gardiens renforces, etincelles, soins visibles (croix vertes volant vers l'arbre, halo vert au pied de l'arbre).
- [x] Options (v0.52) : boutons Chiffres oui/non et Effets oui/non dans le menu (sauves a part) ; mesure : ~0,9 ms par image avec 8 gardiens et 22 monstres.
- [x] 2e cercle de talents d'Anneaux (v0.53) : Arbre ancien (+5%/niv, 20 niv), Racines profondes, Trophees, Metamorphose, Halo d'anneaux ; debloque a 20 niveaux du 1er cercle. Sim 24 h : 2e cercle entame, vague 100 toujours vers 23 h.
- [x] Bulles Astuce (v0.54) : 7 aides affichees une seule fois (graines, objectifs, evolution, transcendance, Anneaux+Herisson, Collection, reliques), non bloquantes, 9 s ou toucher pour fermer.
- [x] Defi de la semaine (v0.55) : contrainte par semaine (4 gardiens max, niv. 3 max, un seul type, moins de 25 min), vague cible 60% du record, recompense 1 Anneau + relique manquante (ou 10 graines). Dans le bandeau Objectifs.
- [x] Paliers (v0.56) : toutes les 25 vagues de record, +5% degats et seve permanents + graines, celebration ; barre 'Prochain palier' apres le dernier monde. Textes du centre empiles (3 max) et titre du haut reduit s'il deborde.
- [ ] Animation de tir des gardiens : petit recul + eclair au moment du tir (synchronise avec le projectile).
- [ ] Sons de tir distincts par gardien (arc, bourdonnement, hululement, cristal, epines), volume doux.
- [ ] Equilibrage Herisson et 2e cercle : verifier avec la sim 24 h que le Herisson n'ecrase pas les autres (part de degats via S.run).
- [ ] Records par monde dans l'ecran Succes (meilleure vague atteinte dans chaque monde, temps du record).
- [ ] Mettre a jour le jeu sur itch.io (zip) - a faire par Claude avec Corentin, pas la nuit.

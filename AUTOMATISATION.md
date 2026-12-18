# Amelioration automatique de nuit
Corentin a choisi (14/12/2026) : une amelioration par nuit, mise en ligne automatiquement si les tests passent (il ne veut plus valider lui-meme).
Le 17/12/2026, apres le chantier profondeur, il a confirme (« tu as mon feu vert pour tout ») et laisse Claude choisir la suite : la tache de nuit repart pour la profondeur en partie. Son retour du 16/12 reste la boussole : le jeu est repetitif apres le debut, il faut des choix qui comptent pendant la partie, pas de nouvelles recompenses de meta.

## Procedure (session de nuit)
1. `git pull origin main`. Lire CLAUDE.md, BACKLOG.md, puis seulement les fichiers utiles.
2. Si une PR "Nuit" precedente est encore ouverte (echec d'une nuit passee) : la reparer sur sa branche (ou traiter les commentaires de Corentin) puis la fusionner si les tests passent, sans rien coder de nouveau. Fin.
3. Branche `nuit/AAAA-MM-JJ` depuis main. Prendre le premier element non coche de la section « File de nuit » de BACKLOG.md, avec son critere, et rien ailleurs dans le fichier. Une seule amelioration, petite et finie. File vide : ne rien coder, lancer les 5 suites de l'etape 8 sur main, dire a Corentin que la file est vide. Fin.
4. Regles : equilibrage dans data/balance.json ; sprites dessines a la main dans pixel.js (palette PXPAL, grille 2 px, contour #2b1d2a, jamais d'images IA) ; bump de version complet (voir CLAUDE.md) ; sauvegardes existantes compatibles (ajouter des champs avec valeurs par defaut, jamais en supprimer).
5. Tests : `node tests/check.js 8` doit afficher OK (NODE_PATH=$(npm root -g) si besoin). Comparer la simulation a tests/rapport.json de main. Objectifs : vague 10 en moins de 8 min, vague 30 entre 40 et 120 min, progression qui continue sur 8 h sans explosion (pas plus de +30 vagues en 1 h apres 4 h). Corriger si hors cible, mais seulement si l'element de la nuit touche l'equilibrage et que l'ecart se confirme avec `bash tests/pace.sh` (12 essais d'une heure, 15 secondes, medianes des vagues 10 et 30). Un run seul ne prouve rien : la vague 30 y tombe entre 26 et 65 min selon le hasard. Etat mesure le 18/12 en v1.70 (3 series de 12 essais) : vague 30 a 45 min en mediane ; vague 10 a 3 ou 4 min quand la premiere partie passe, 7 a 11 min quand elle meurt une fois avant (environ 4 essais sur 12 : connu, a voir avec Corentin, ne pas le corriger la nuit). Un element d'affichage ou de controle ne peut pas changer le rythme : ne pas relancer la simulation pour un chiffre de rythme et ne rien recaler. Puis `node tests/loops.js` et `node tests/screens.js` doivent afficher OK (aucun texte hors ecran ; regarder les chevauchements signales et les captures /tmp/ecrans des ecrans touches).
5 bis. Element qui touche l'equilibrage : mesurer avant et apres aux 3 profils de tests/boons.js (record 50, 80, 135) et lancer boons.js deux fois de suite. Si le debut de partie est touche, juger le rythme avec `bash tests/pace.sh` avant et apres, pas sur un seul run. Critere de l'element non tenu : pas de fusion du jeu ; ecrire la mesure sous l'element dans BACKLOG.md, remplacer sa case par [~], et s'arreter (ces lignes de BACKLOG.md peuvent partir seules dans une PR de docs).
6. Capture : screenshot Playwright 360x640 d'une scene montrant la nouveaute, ajoutee dans la PR (tests/captures/).
7. Commit sur la branche, push, PR vers main avec : ce qui change pour le joueur (2-3 phrases simples, en francais), resultats de simulation avant/apres, lien d'apercu.
8. Fusion : si `node tests/check.js 8` , `node tests/loops.js`, `node tests/screens.js`, `node tests/boons.js` et `node tests/saves.js` (anciennes sauvegardes, 1 min) affichent OK et que les objectifs de l'etape 5 sont tenus, fusionner la PR soi-meme (`gh api -X PUT repos/Megaol/sylve/pulls/N/merge -f merge_method=squash`). Le jeu en ligne est mis a jour ~1 min apres. Sinon : ne pas fusionner, laisser la PR ouverte et expliquer l'echec.
9. Apercu (facultatif) : `sh tests/preview.sh`, copier /tmp/sylve-preview/* dans preview/ sur main (commit "apercu nuit"). https://megaol.github.io/sylve/preview/
10. Jamais de fusion si un test echoue, jamais de suppression de champ de sauvegarde, une seule amelioration par nuit.

## Astuces (apprises le 14/12)
- Capture d'une scene : `node tests/shot.js sortie.png "code apres chargement" ["code avant rechargement"]` (mettre S=null en fin de code avant rechargement pour eviter que la sauvegarde soit reecrite).
- La simulation desactive le defi du jour (window.NODAILY) pour rester comparable d'une nuit a l'autre. Elle est bruitee : la lancer 2 fois si un chiffre est limite.
- Fusion refusee "Base branch was modified" (HTTP 405) juste apres creation de la PR : attendre 5-10 s et refaire la fusion.
- Le robot de simulation doit utiliser toute nouvelle mecanique (comme l'evolution) sinon l'equilibrage n'est pas teste.

## Lecons de la nuit du 16 au 17/12
- Un test au hasard (boons.js, check.js) qui echoue : ne jamais le relancer jusqu'a ce qu'il passe. Lire la partie qui a echoue (equipe, benedictions), chercher la pire variante, trouver la cause dans le code. Un test qui passe cinq fois ne dit rien des equipes que les robots ne posent pas.
- Tout effet en % des PV max passe par bnBud puis hurt avec nd=2 (voir CLAUDE.md). Tout ralentissement ou soin nouveau se controle au profil record 135.
- Toute mecanique active a son geste en mode Auto, sinon loops.js et les joueurs absents en souffrent ; les robots de tests/bnbot.js doivent s'en servir.
- Mesurer une regle telle qu'elle tourne en jeu (menace tiree a chaque monde, chemin pris a tel monde), pas forcee toute la partie.
- Un changement de tests ou de docs seul ne demande ni nouvelle version ni relance des suites de jeu.
- Lire l'heure avec `TZ=Europe/Paris date`, ne pas l'estimer.

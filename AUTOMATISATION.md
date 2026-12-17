# Amelioration automatique de nuit
Corentin a choisi (14/12/2026) : une amelioration par nuit, mise en ligne automatiquement si les tests passent (il ne veut plus valider lui-meme).

## Procedure (session de nuit)
1. `git pull origin main`. Lire CLAUDE.md, BACKLOG.md, puis seulement les fichiers utiles.
2. Si une PR "Nuit" precedente est encore ouverte (echec d'une nuit passee) : la reparer sur sa branche (ou traiter les commentaires de Corentin) puis la fusionner si les tests passent, sans rien coder de nouveau. Fin.
3. Branche `nuit/AAAA-MM-JJ` depuis main. Prendre le premier element non coche de BACKLOG.md. Une seule amelioration, petite et finie.
4. Regles : equilibrage dans data/balance.json ; sprites dessines a la main dans pixel.js (palette PXPAL, grille 2 px, contour #2b1d2a, jamais d'images IA) ; bump de version complet (voir CLAUDE.md) ; sauvegardes existantes compatibles (ajouter des champs avec valeurs par defaut, jamais en supprimer).
5. Tests : `node tests/check.js 8` doit afficher OK (NODE_PATH=$(npm root -g) si besoin). Comparer la simulation a tests/rapport.json de main. Objectifs : vague 10 en moins de 8 min, vague 30 entre 40 et 120 min, progression qui continue sur 8 h sans explosion (pas plus de +30 vagues en 1 h apres 4 h). Corriger si hors cible. Puis `node tests/loops.js` et `node tests/screens.js` doivent afficher OK (aucun texte hors ecran ; regarder les chevauchements signales et les captures /tmp/ecrans des ecrans touches).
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

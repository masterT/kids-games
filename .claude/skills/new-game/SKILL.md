---
name: new-game
description: Démarrer un nouveau jeu dans ce repo kids-games à partir d'une idée. À utiliser quand on veut essayer une nouvelle idée de jeu.
---

1. Demande (ou déduis) un slug court en minuscules avec tirets et un titre en français.
2. `npm run new -- <slug> "<Titre>"`.
3. Remplis `games/<slug>/GAME.md` : l'idée en une phrase, la boucle de jeu en 3–5 étapes. Montre-le et attends l'accord.
4. Écris d'abord la logique pure dans `src/logic/` avec ses tests, puis les scènes.
5. Lis les skills Phaser utiles dans `node_modules/phaser/skills/` avant d'écrire du code Phaser.
6. Garde la palette `NEUTRAL` : pas de style tant que `STYLE.md` est vide.
7. `npm run verify` doit passer. Montre la capture `test-results/<slug>.png`.

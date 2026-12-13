---
name: new-game
description: Start a new game in this kids-games repo from an idea. Use when we want to try a new game idea.
---

1. Ask for (or infer) a short lowercase slug with dashes and a French title.
2. `npm run new -- <slug> "<Title>"`.
3. Fill in `games/<slug>/GAME.md` (in English): the idea in one sentence, the game loop in 3–5 steps. Show it and wait for approval.
4. Put every player-facing string in `src/i18n.ts` (fr first, then en).
5. Write the pure logic in `src/logic/` with its tests first, then the scenes.
6. Read the relevant Phaser skills in `node_modules/phaser/skills/` before writing Phaser code.
7. Keep the `NEUTRAL` palette: no style while `STYLE.md` is empty.
8. `npm run verify` must pass. Show the screenshot `test-results/<slug>.png`.

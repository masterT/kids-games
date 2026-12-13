---
name: new-game
description: Start a new game in this kids-games repo from an idea. Use when we want to try a new game idea.
---

1. Check the root `IDEAS.md`: the game may already be there. Set its status to `in-progress`.
2. Ask for (or infer) a short lowercase slug with dashes and a French title.
3. `npm run new -- <slug> "<Title>"`.
4. Fill in `games/<slug>/GAME.md` (in English): the idea in one sentence, the game loop in 3–5 steps. Show it and wait for approval.
5. Put every player-facing string in `src/i18n.ts` (fr first, then en).
6. Write the pure logic in `src/logic/` with its tests first, then the scenes.
7. Read the relevant Phaser skills in `node_modules/phaser/skills/` before writing Phaser code.
8. Keep the `NEUTRAL` palette: no style while `STYLE.md` is empty.
9. `npm run verify` must pass. Show the screenshot `test-results/<slug>.png`.
10. Suggest one or two first ideas for the game's `IDEAS.md`.

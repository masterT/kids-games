// Vérifie que chaque jeu respecte la structure commune.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { listGames } from './lib.mjs';

const REQUIRED = ['GAME.md', 'STYLE.md', 'index.html', 'vite.config.ts', 'src/main.ts', 'src/style.ts', 'src/scenes', 'src/logic', 'tests'];
let failed = false;
for (const game of listGames()) {
  for (const path of REQUIRED) {
    if (!existsSync(join(game.dir, path))) {
      console.error(`games/${game.slug} : il manque ${path}`);
      failed = true;
    }
  }
}
if (failed) process.exit(1);
console.log(`Structure OK (${listGames().length} jeu(x)).`);

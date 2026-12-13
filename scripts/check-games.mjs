// Checks that every game follows the shared structure.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { listGames } from './lib.mjs';

const REQUIRED = ['GAME.md', 'STYLE.md', 'index.html', 'vite.config.ts', 'src/main.ts', 'src/style.ts', 'src/i18n.ts', 'src/scenes', 'src/logic', 'tests'];
let failed = false;
for (const game of listGames()) {
  for (const path of REQUIRED) {
    if (!existsSync(join(game.dir, path))) {
      console.error(`games/${game.slug}: missing ${path}`);
      failed = true;
    }
  }
  const mapFile = join(game.dir, 'src', 'logic', 'pictures.json');
  if (existsSync(mapFile)) {
    for (const [word, code] of Object.entries(JSON.parse(readFileSync(mapFile, 'utf8')))) {
      if (!existsSync(join(game.dir, 'public', 'pictures', `${code}.svg`))) {
        console.error(`games/${game.slug}: picture for ${word} missing, run npm run pictures`);
        failed = true;
      }
    }
  }
}
if (failed) process.exit(1);
console.log(`Structure OK (${listGames().length} game(s)).`);

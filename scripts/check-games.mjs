// Checks that every game follows the shared structure.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { listGames } from './lib.mjs';

const REQUIRED = ['GAME.md', 'STYLE.md', 'IDEAS.md', 'index.html', 'vite.config.ts', 'src/main.ts', 'src/style.ts', 'src/i18n.ts', 'src/scenes', 'src/logic', 'tests'];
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
    const pictures = JSON.parse(readFileSync(mapFile, 'utf8'));
    // ARASAAC (CC BY-NC-SA) must be credited on screen and in its own folder (docs/child-safety.md).
    if (Object.values(pictures).some((c) => c.startsWith('arasaac/'))) {
      const i18n = readFileSync(join(game.dir, 'src', 'i18n.ts'), 'utf8');
      if (!i18n.includes('ARASAAC') || !existsSync(join(game.dir, 'public', 'pictures', 'arasaac', 'CREDITS.md'))) {
        console.error(`games/${game.slug}: uses ARASAAC pictures but the credits line or arasaac/CREDITS.md is missing`);
        failed = true;
      }
    }
    const decorFile = join(game.dir, 'src', 'decor.json');
    const decor = existsSync(decorFile) ? JSON.parse(readFileSync(decorFile, 'utf8')) : {};
    for (const [word, code] of [...Object.entries(pictures), ...Object.entries(decor)]) {
      const file = code.startsWith('arasaac/') ? `${code}.png` : `${code}.svg`;
      if (!existsSync(join(game.dir, 'public', 'pictures', file))) {
        console.error(`games/${game.slug}: picture for ${word} missing (${file}), run npm run pictures or npm run arasaac`);
        failed = true;
      }
    }
  }
}
for (const game of listGames()) {
  const ideas = readFileSync(join(game.dir, 'IDEAS.md'), 'utf8');
  for (const section of ideas.split(/^## /m).slice(1)) {
    if (!/^Status: (idea|next|in-progress|done \d{4}-\d{2}-\d{2}|dropped)$/m.test(section)) {
      console.error(`games/${game.slug}/IDEAS.md: "${section.split('\n')[0]}" needs a valid Status line`);
      failed = true;
    }
  }
}
if (failed) process.exit(1);
console.log(`Structure OK (${listGames().length} game(s)).`);

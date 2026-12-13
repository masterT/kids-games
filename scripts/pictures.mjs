// Copies the OpenMoji SVGs listed in games/<slug>/src/logic/pictures.json into games/<slug>/public/pictures/.
// Pictures are vendored (committed) so the game stays offline and the build needs no network.
// Usage: npm run pictures
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { listGames, ROOT } from './lib.mjs';

const SOURCE = join(ROOT, 'node_modules', 'openmoji', 'color', 'svg');
const CREDITS = `# Picture credits

All emojis designed by OpenMoji (https://openmoji.org/) – the open-source emoji and icon project.
License: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/)
`;

let failed = false;
for (const game of listGames()) {
  const mapFile = join(game.dir, 'src', 'logic', 'pictures.json');
  if (!existsSync(mapFile)) continue;
  const codes = new Set(Object.values(JSON.parse(readFileSync(mapFile, 'utf8'))));
  const outDir = join(game.dir, 'public', 'pictures');
  mkdirSync(outDir, { recursive: true });
  for (const file of readdirSync(outDir)) {
    if (file.endsWith('.svg') && !codes.has(file.slice(0, -4))) rmSync(join(outDir, file));
  }
  for (const code of codes) {
    const src = join(SOURCE, `${code}.svg`);
    if (!existsSync(src)) {
      console.error(`games/${game.slug}: no OpenMoji picture ${code}`);
      failed = true;
      continue;
    }
    copyFileSync(src, join(outDir, `${code}.svg`));
  }
  writeFileSync(join(outDir, 'CREDITS.md'), CREDITS);
  console.log(`✓ ${game.slug}: ${codes.size} picture(s)`);
}
if (failed) process.exit(1);

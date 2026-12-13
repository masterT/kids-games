// Builds each game into dist/<slug>/ plus a home page at dist/index.html.
// The home page is UI, so its text is French (default locale).
import { rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'vite';
import { listGames, ROOT } from './lib.mjs';

const out = join(ROOT, 'dist');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const games = listGames();
for (const game of games) {
  await build({ root: game.dir, logLevel: 'warn', build: { outDir: join(out, game.slug), emptyOutDir: true } });
  console.log(`✓ ${game.slug}`);
}

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const items = games
  .map((g) => `<li><a href="./${g.slug}/">${esc(g.title)}</a> <small>${esc(g.status)}</small></li>`)
  .join('\n      ');
writeFileSync(
  join(out, 'index.html'),
  `<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Nos jeux</title>
<style>body{font-family:system-ui,sans-serif;max-width:560px;margin:40px auto;padding:0 20px}li{margin:16px 0;font-size:24px}small{color:#666;font-size:14px}</style></head>
<body>
  <h1>Nos jeux</h1>
  <ul>
      ${items}
  </ul>
</body>
</html>
`,
);
console.log(`Site: dist/ (${games.length} game(s))`);

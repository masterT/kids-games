// Usage : npm run new -- <slug> "<Titre du jeu>"
import { cpSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';
import { GAMES_DIR, ROOT } from './lib.mjs';

const [slug, title] = process.argv.slice(2);
if (!slug || !/^[a-z][a-z0-9-]{1,40}$/.test(slug)) {
  console.error('Usage : npm run new -- <slug> "<Titre>"   (slug : minuscules, chiffres, tirets)');
  process.exit(1);
}
const dest = join(GAMES_DIR, slug);
if (existsSync(dest)) {
  console.error(`games/${slug} existe déjà.`);
  process.exit(1);
}

cpSync(join(ROOT, 'templates', 'phaser'), dest, { recursive: true });

const replaceIn = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) replaceIn(p);
    else {
      const text = readFileSync(p, 'utf8');
      writeFileSync(p, text.replaceAll('__SLUG__', slug).replaceAll('__TITLE__', title ?? slug));
    }
  }
};
replaceIn(dest);

execSync('npm install --no-audit --no-fund', { cwd: ROOT, stdio: 'inherit' });
console.log(`\nJeu créé : games/${slug}\n  npm run dev -- ${slug}\n  Remplis GAME.md avant de coder.`);

// Usage : npm run dev -- <slug>   (--host : testable sur le téléphone, même Wi-Fi)
import { spawn } from 'node:child_process';
import { listGames } from './lib.mjs';

const slug = process.argv[2];
const game = listGames().find((g) => g.slug === slug);
if (!game) {
  console.error(`Jeu inconnu. Jeux : ${listGames().map((g) => g.slug).join(', ') || '(aucun)'}`);
  process.exit(1);
}
spawn('npx', ['vite', '--host'], { cwd: game.dir, stdio: 'inherit' });

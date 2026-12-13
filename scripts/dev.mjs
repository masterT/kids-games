// Usage: npm run dev -- <slug>   (--host: reachable from a phone on the same Wi-Fi)
import { spawn } from 'node:child_process';
import { listGames } from './lib.mjs';

const slug = process.argv[2];
const game = listGames().find((g) => g.slug === slug);
if (!game) {
  console.error(`Unknown game. Games: ${listGames().map((g) => g.slug).join(', ') || '(none)'}`);
  process.exit(1);
}
spawn('npx', ['vite', '--host'], { cwd: game.dir, stdio: 'inherit' });

import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const ROOT = new URL('..', import.meta.url).pathname;
export const GAMES_DIR = join(ROOT, 'games');

/** Liste les jeux : un dossier games/<slug>/ avec un package.json. */
export function listGames() {
  if (!existsSync(GAMES_DIR)) return [];
  return readdirSync(GAMES_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(GAMES_DIR, d.name, 'package.json')))
    .map((d) => {
      const dir = join(GAMES_DIR, d.name);
      const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
      return { slug: d.name, dir, title: pkg.kids?.title ?? d.name, status: pkg.kids?.status ?? 'idée' };
    });
}

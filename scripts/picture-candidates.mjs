// Proposes new picture words for a game: OpenMoji pictures named with a single French word (Unicode CLDR,
// fr-CA first). Output is a CSV for a parent to review; nothing is added to the game automatically.
// Usage: npm run picture-candidates -- <slug>   →   games/<slug>/review/picture-candidates.csv
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createServer } from 'vite';
import { listGames, ROOT } from './lib.mjs';

const EXCLUDED_GROUPS = new Set(['flags', 'symbols', 'component', 'extras-openmoji', 'extras-unicode']);
const EXCLUDED_SUBGROUPS = new Set([
  'hand-fingers-open', 'hand-fingers-partial', 'hand-single-finger', 'hand-fingers-closed', 'hands',
  'place-religious', 'medical', 'other-object',
]);
// Not for a 5-year-old (weapons, alcohol, tobacco, death, scary, double meanings). See docs/child-safety.md.
const EXCLUDED_ANNOTATIONS = new Set([
  'pistol', 'water pistol', 'dagger', 'kitchen knife', 'crossed swords', 'bow and arrow', 'bomb', 'axe',
  'cigarette', 'coffin', 'funeral urn', 'syringe', 'pill', 'drop of blood', 'skull', 'skull and crossbones',
  'eggplant', 'peach', 'beer mug', 'clinking beer mugs', 'wine glass', 'cocktail glass', 'tropical drink',
  'sake', 'bottle with popping cork', 'clinking glasses', 'tumbler glass', 'face with symbols on mouth',
  'ogre', 'goblin', 'zombie', 'vampire', 'love hotel', 'military helmet', 'military medal', 'chains',
  'nazar amulet', 'hamsa', 'prayer beads', 'diya lamp', 'razor', 'firecracker', 'ghost', 'alien monster', 'imp', 'angry face with horns', 'smiling face with horns',
]);

const slug = process.argv[2];
const game = listGames().find((g) => g.slug === slug);
if (!game) {
  console.error('Usage: npm run picture-candidates -- <slug>');
  process.exit(1);
}

const read = (path) => JSON.parse(readFileSync(join(ROOT, path), 'utf8'));
const openmoji = read('node_modules/openmoji/data/openmoji.json');
const names = (locale) => read(`node_modules/cldr-annotations-full/annotations/${locale}/annotations.json`).annotations.annotations;
const frCA = names('fr-CA');
const fr = names('fr');
const existing = new Set(Object.keys(JSON.parse(readFileSync(join(game.dir, 'src/logic/pictures.json'), 'utf8'))));

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
const { isBlocked } = await vite.ssrLoadModule(join(ROOT, 'packages/lexicon-fr/src/index.ts'));
await vite.close();

const strip = (s) => s.replace(/️/g, '');
const frenchName = (emoji) => {
  const entry = frCA[emoji] ?? fr[emoji] ?? frCA[strip(emoji)] ?? fr[strip(emoji)];
  return entry?.tts?.[0];
};

const rows = [];
const seen = new Set(existing);
for (const e of openmoji) {
  if (e.skintone || EXCLUDED_GROUPS.has(e.group) || EXCLUDED_SUBGROUPS.has(e.subgroups)) continue;
  if (EXCLUDED_ANNOTATIONS.has(e.annotation)) continue;
  const name = frenchName(e.emoji);
  if (!name || !/^[\p{L}]{2,10}$/u.test(name)) continue;
  // Tiles have no Œ: we spell it OE, like the existing words (OEUF, COEUR).
  const word = name.toLocaleUpperCase('fr-CA').replaceAll('Œ', 'OE');
  if (seen.has(word) || isBlocked(word)) continue;
  seen.add(word);
  rows.push({ word, emoji: e.emoji, english: e.annotation, group: e.subgroups, code: e.hexcode });
}

const csv = ['keep,word,emoji,english,group,code', ...rows.map((r) => `yes,${r.word},${r.emoji},"${r.english}",${r.group},${r.code}`)];
const outDir = join(game.dir, 'review');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'picture-candidates.csv'), csv.join('\n') + '\n');
console.log(`${rows.length} candidate(s) → games/${slug}/review/picture-candidates.csv`);

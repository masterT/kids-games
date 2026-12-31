import { normalize } from '@kids/lexicon-fr';
import { shuffle, type Rng } from './rng';
import type { Level, Picture, Word } from './words';

export interface Round {
  target: Word;
  /** Three distinct pictures, target included, in display order. */
  choices: readonly Picture[];
}

/** Pictures a child could call by the other word, or easily mix up: never shown together. */
export const CONFUSABLE: readonly (readonly string[])[] = [
  ['AUTO', 'BUS'],
  ['BUS', 'MÉTRO', 'TRAIN'],
  ['MOTO', 'VÉLO'],
  ['ROUE', 'AUTO', 'BUS', 'TRAIN', 'AVION'],
  ['ROUE', 'MOTO', 'VÉLO'],
  ['POULE', 'COQ'],
  ['POMME', 'TOMATE', 'CERISE'],
  ['LION', 'TIGRE', 'CHAT'],
  ['LOUP', 'CHIEN', 'RENARD'],
  ['KOALA', 'PANDA', 'OURS'],
  ['LAMA', 'ÂNE', 'CHEVAL', 'LICORNE', 'MOUTON'],
  ['DRAGON', 'DINOSAURE'],
  ['POISSON', 'REQUIN', 'BALEINE'],
  ['SAPIN', 'ARBRE'],
  ['NID', 'OEUF'],
  ['DENT', 'BOUCHE'],
  ['MAISON', 'CHÂTEAU'],
];

const LEVELS: readonly Level[] = [1, 2, 3];
/** How many of the closest words the harder rounds choose from. */
const CLOSEST = 5;

export function canShareRound(a: Picture, b: Picture): boolean {
  return a.text !== b.text && !CONFUSABLE.some((group) => group.includes(a.text) && group.includes(b.text));
}

/** Ignores accents: É and E look like the same letter to her. */
export function sameFirstLetter(a: Picture, b: Picture): boolean {
  return normalize(a.text)[0] === normalize(b.text)[0];
}

function commonStart(a: string, b: string): number {
  let count = 0;
  while (count < a.length && count < b.length && a[count] === b[count]) count++;
  return count;
}

function reversed(text: string): string {
  return [...text].reverse().join('');
}

/** How far she has to read to tell two words apart: same beginning, ending, letters and length. */
export function similarity(a: Picture, b: Picture): number {
  const [x, y] = [normalize(a.text), normalize(b.text)];
  const shared = [...new Set(x)].filter((letter) => y.includes(letter)).length;
  return 3 * commonStart(x, y) + 2 * commonStart(reversed(x), reversed(y)) + shared - Math.abs(x.length - y.length);
}

/** Every word once, easiest level first, in a new order each time. */
export function buildDeck(words: readonly Word[], rng: Rng): Word[] {
  return LEVELS.flatMap((level) => shuffle(words.filter((w) => w.level === level), rng));
}

/**
 * The first letter is never enough: one distractor shares it at level 1, both do afterwards,
 * chosen among the words closest to the target.
 */
export function buildRound(target: Word, pool: readonly Picture[], rng: Rng): Round {
  const candidates = shuffle(pool.filter((p) => canShareRound(target, p)), rng);
  const same = candidates.filter((p) => sameFirstLetter(target, p));
  const other = candidates.filter((p) => !sameFirstLetter(target, p));
  const closest = [...same].sort((a, b) => similarity(target, b) - similarity(target, a));
  const ordered =
    target.level === 1
      ? [...same.slice(0, 1), ...other]
      : [...shuffle(closest.slice(0, CLOSEST), rng), ...closest.slice(CLOSEST)];
  const picked: Picture[] = [];
  for (const candidate of ordered) {
    if (picked.length < 2 && picked.every((p) => canShareRound(p, candidate))) picked.push(candidate);
  }
  return { target, choices: shuffle([target, ...picked], rng) };
}

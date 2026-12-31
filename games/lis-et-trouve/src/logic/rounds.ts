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
  ['AUTO', 'BUS', 'AMBULANCE', 'TRACTEUR'],
  ['BUS', 'MÉTRO', 'TRAIN'],
  ['MOTO', 'VÉLO'],
  ['ROUE', 'AUTO', 'BUS', 'TRAIN', 'AVION', 'AMBULANCE', 'TRACTEUR'],
  ['ROUE', 'MOTO', 'VÉLO'],
  ['POULE', 'COQ', 'DINDE', 'CANARD', 'OIE'],
  ['POMME', 'TOMATE', 'CERISE'],
  ['LIME', 'CITRON', 'MELON', 'MANGUE'],
  ['LION', 'TIGRE', 'CHAT'],
  ['LOUP', 'CHIEN', 'RENARD'],
  ['KOALA', 'PANDA', 'OURS'],
  ['LAMA', 'ÂNE', 'CHEVAL', 'LICORNE', 'MOUTON', 'ZÈBRE', 'RENNE'],
  ['DRAGON', 'DINOSAURE', 'CROCODILE', 'LÉZARD'],
  ['POISSON', 'REQUIN', 'BALEINE', 'PHOQUE'],
  ['CRABE', 'HOMARD'],
  ['SOURIS', 'CASTOR', 'HÉRISSON'],
  ['ABEILLE', 'ARAIGNÉE', 'MOUSTIQUE'],
  ['SAPIN', 'ARBRE', 'PALMIER', 'FEUILLE'],
  ['TULIPE', 'TOURNESOL', 'FEUILLE'],
  ['NID', 'OEUF'],
  ['DENT', 'BOUCHE', 'LANGUE'],
  ['PIED', 'JAMBE'],
  ['MAIN', 'MITAINE'],
  ['MAISON', 'CHÂTEAU', 'ÉCOLE', 'USINE'],
  ['BALLE', 'BALLON'],
  ['BOL', 'RIZ', 'SOUPE'],
  ['GÂTEAU', 'TARTE', 'BISCUIT'],
  ['STYLO', 'CRAYON', 'PINCEAU'],
  ['GUITARE', 'VIOLON', 'HARPE'],
  ['ROBE', 'KIMONO', 'MANTEAU'],
  ['DOUCHE', 'BAIGNOIRE'],
  ['MONTRE', 'RÉVEIL'],
  ['SAC', 'PANIER'],
];

const LEVELS: readonly Level[] = [1, 2, 3];
/** How many of the closest words the harder rounds choose from. */
const CLOSEST = 8;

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

/** The words left from last time, in order. Empty when there is nothing usable. */
export function restoreDeck(texts: readonly string[], words: readonly Word[]): Word[] {
  return texts.flatMap((text) => words.find((w) => w.text === text) ?? []);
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

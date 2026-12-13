import { shuffle, type Rng } from './rng';
import { continuations, WORDS } from './words';

const VOWELS = ['A', 'E', 'I', 'O', 'U', 'É'];
const COMMON_CONSONANTS = ['L', 'M', 'N', 'P', 'R', 'S', 'T', 'C', 'B', 'D'];
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export interface SuggestOptions {
  count: number;
  rng: Rng;
  words?: readonly string[];
}

/**
 * Picks the tiles to show:
 * 1. up to 2 letters that continue a real word,
 * 2. likely letters (vowel/consonant heuristic, to be replaced by n-grams),
 * 3. the rest at random.
 */
export function suggestTiles(letters: readonly string[], { count, rng, words = WORDS }: SuggestOptions): string[] {
  const out: string[] = [];
  const add = (c: string): void => {
    if (!out.includes(c) && out.length < count) out.push(c);
  };
  shuffle(continuations(letters, words), rng).slice(0, 2).forEach(add);
  const last = letters.at(-1);
  const likely = last === undefined || VOWELS.includes(last) ? COMMON_CONSONANTS : VOWELS;
  const likelyTarget = Math.min(count, out.length + Math.ceil(count / 2));
  for (const c of shuffle(likely, rng)) if (out.length < likelyTarget) add(c);
  shuffle(ALPHABET, rng).forEach(add);
  return shuffle(out, rng);
}

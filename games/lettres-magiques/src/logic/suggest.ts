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
 * Choisit les tuiles à afficher :
 * 1. jusqu'à 2 lettres qui continuent un vrai mot,
 * 2. des lettres probables (heuristique voyelle/consonne, à remplacer par des n-grammes),
 * 3. le reste au hasard.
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

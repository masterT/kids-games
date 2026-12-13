import { isBlocked } from '@kids/lexicon-fr';
import PICTURES from './pictures.json';
import WORDS_WITHOUT_PICTURE from './words.json';

/** Every recognized word: those with a picture (pictures.json) and those without (words.json). */
export const WORDS: readonly string[] = [...new Set([...WORDS_WITHOUT_PICTURE, ...Object.keys(PICTURES)])];

export function isWord(letters: readonly string[], words: readonly string[] = WORDS): boolean {
  const word = letters.join('');
  return letters.length > 1 && !isBlocked(word) && words.includes(word);
}

/** Letters that extend a real word starting with these letters. */
export function continuations(letters: readonly string[], words: readonly string[] = WORDS): string[] {
  const prefix = letters.join('');
  const next = words
    .filter((w) => w.length > prefix.length && w.startsWith(prefix) && !isBlocked(w))
    .map((w) => w.charAt(prefix.length));
  return [...new Set(next)];
}

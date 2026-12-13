import { isBlocked } from '@kids/lexicon-fr';
import PICTURES from './pictures.json';

const byWord: Readonly<Record<string, string>> = PICTURES;

/** OpenMoji code for a recognized word, if it has a picture. */
export function pictureFor(letters: readonly string[]): string | undefined {
  const word = letters.join('');
  return isBlocked(word) ? undefined : byWord[word];
}

export function allPictureCodes(): string[] {
  return [...new Set(Object.values(byWord))];
}

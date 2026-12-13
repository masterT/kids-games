import { isBlocked } from '@kids/lexicon-fr';
import PICTURES from './pictures.json';

const byWord: Readonly<Record<string, string>> = PICTURES;

/**
 * Picture code for a recognized word, if it has a picture:
 * an OpenMoji code (1F319), one of our drawings (toy-brick), or an ARASAAC pictogram (arasaac/2349).
 */
export function pictureFor(letters: readonly string[]): string | undefined {
  const word = letters.join('');
  return isBlocked(word) ? undefined : byWord[word];
}

/** File of a picture code, relative to public/pictures/. ARASAAC pictograms are PNG, the rest SVG. */
export function pictureFile(code: string): string {
  return code.startsWith('arasaac/') ? `${code}.png` : `${code}.svg`;
}

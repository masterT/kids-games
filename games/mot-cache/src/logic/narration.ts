import type { Word } from './words';

/** `word`, `slowWord` and `letter` are always French, like the words. `ui`: instructions, in the player's language. */
export interface Line {
  voice: 'word' | 'slowWord' | 'letter' | 'ui';
  text: string;
  /** Time before the next line, in ms. The kit's speech cuts the previous line, so it must be long enough. */
  duration: number;
}

const LETTER_MS = 1100;

function sentence(voice: Line['voice'], text: string): Line {
  return { voice, text, duration: 900 + text.length * 95 };
}

export function wordLine(word: Word): Line {
  return sentence('word', word.text);
}

export function slowWordLine(word: Word): Line {
  return sentence('slowWord', word.text);
}

export function uiLines(...texts: string[]): Line[] {
  return texts.map((text) => sentence('ui', text));
}

/** The word comes right after the letter, while the tiles rest. */
export function wrongLetterLines(letter: string, word: Word, tryAgain: string): Line[] {
  return [{ voice: 'letter', text: letter, duration: LETTER_MS }, wordLine(word), ...uiLines(tryAgain)];
}

export function totalDuration(lines: readonly Line[]): number {
  return lines.reduce((sum, { duration }) => sum + duration, 0);
}

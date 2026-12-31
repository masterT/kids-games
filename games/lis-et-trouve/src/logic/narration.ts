import { nameOf, type Picture, type Word } from './words';

/** `french`: word content, always read by the French voice. `ui`: instructions, in the player's language. */
export interface Line {
  voice: 'french' | 'ui';
  text: string;
  /** Time before the next line, in ms. The kit's speech cuts the previous line, so it must be long enough. */
  duration: number;
  /** Letter group to light up while this line plays. */
  segment?: number;
}

const SOUND_MS = 1100;
const SILENT_MS = 700;

function sentence(voice: Line['voice'], text: string): Line {
  return { voice, text, duration: 700 + text.length * 95 };
}

export function instructionLines(...texts: string[]): Line[] {
  return texts.map((text) => sentence('ui', text));
}

export function totalDuration(lines: readonly Line[]): number {
  return lines.reduce((sum, { duration }) => sum + duration, 0);
}

/** Sounds the word out. Silent letters light up with nothing said. */
export function helpLines(word: Word): Line[] {
  return word.segments.map(({ sound }, segment) => ({
    voice: 'french',
    text: sound ?? '',
    duration: sound === null ? SILENT_MS : SOUND_MS,
    segment,
  }));
}

/** `thatIs` contains {name}: "Ça, c'est une moto." */
export function otherPictureLines(picked: Picture, thatIs: string, lookAgain: string): Line[] {
  return [sentence('french', thatIs.replace('{name}', nameOf(picked))), sentence('ui', lookAgain)];
}

/** `bravo` contains {word}. The only line allowed to say the target. */
export function foundLines(word: Word, bravo: string): Line[] {
  return [sentence('french', bravo.replace('{word}', word.text.toLowerCase()))];
}

/** True when a text contains the word itself (accents matter: "de" does not reveal DÉ). */
export function reveals(text: string, word: Word): boolean {
  const spoken = text.normalize('NFC').toLowerCase().split(/[^\p{L}]+/u);
  return spoken.includes(word.text.normalize('NFC').toLowerCase());
}

/** Last check before the voice: the target word is dropped until she has found it. */
export function maySay(line: Line, target: Word, found: boolean): boolean {
  return found || !reveals(line.text, target);
}

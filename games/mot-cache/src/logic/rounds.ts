import { normalize } from '@kids/lexicon-fr';
import { wrongLetters } from './letters';
import { shuffle, type Rng } from './rng';
import type { Level, Word } from './words';

/** One hidden letter to find. */
export interface Step {
  /** Position of the gap in the word. */
  index: number;
  letter: string;
  /** Three distinct letters, the right one included, in display order. */
  tiles: readonly string[];
}

export interface Round {
  word: Word;
  /** From left to right. */
  steps: readonly Step[];
}

const LEVELS: readonly Level[] = [1, 2, 3];

/** Every way to hide letters in a word, as positions. Only single letters that are clearly heard. */
export function gapChoices(word: Word): number[][] {
  const places = word.segments.flatMap((s, order) => (s.heard && s.letters.length === 1 ? [{ ...s, order }] : []));
  if (word.level === 1) return places.filter((p) => p.order === 0).map((p) => [p.start]);
  if (word.level === 2) return places.map((p) => [p.start]);
  return places.flatMap((a) =>
    places
      .filter((b) => b.order > a.order + 1 && normalize(a.letters) !== normalize(b.letters))
      .map((b) => [a.start, b.start]),
  );
}

export function buildRound(word: Word, rng: Rng): Round {
  const gaps = shuffle(gapChoices(word), rng)[0] ?? [];
  const steps = gaps.map((index) => {
    const letter = word.text[index] ?? '';
    const wrong = shuffle(wrongLetters(word, index, gaps), rng).slice(0, 2);
    return { index, letter, tiles: shuffle([letter, ...wrong], rng) };
  });
  return { word, steps };
}

/** Every word once, easiest level first, in a new order each time. */
export function buildDeck(words: readonly Word[], rng: Rng): Word[] {
  return LEVELS.flatMap((level) => shuffle(words.filter((w) => w.level === level), rng));
}

/** The words left from last time, in order. Empty when there is nothing usable. */
export function restoreDeck(texts: readonly string[], words: readonly Word[]): Word[] {
  return texts.flatMap((text) => words.find((w) => w.text === text) ?? []);
}

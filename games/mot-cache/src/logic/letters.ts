import { isBlocked, normalize } from '@kids/lexicon-fr';
import type { Word } from './words';

const VOWELS = 'AEIOU';
/** No H (silent), Q, W, X or Y: they are never plausible wrong tiles for her. */
const CONSONANTS = 'BCDFGJKLMNPRSTVZ';

/**
 * Letters that can write the same sound, or are too close to be a fair wrong answer.
 * C and G have two sounds: the rivals of both are left out, whatever the word.
 */
const RIVALS: Record<string, string> = { C: 'KQSZ', K: 'CQ', S: 'CZ', Z: 'CS', G: 'J', J: 'G' };

/** Different sounds, but hard to tell apart: left out at level 1, welcome as a challenge later. */
const CLOSE_PAIRS = ['PB', 'TD', 'CG', 'KG', 'FV', 'MN', 'JZ', 'JS', 'LR', 'ÉI', 'UI'];

const isVowel = (letter: string | undefined): boolean => letter !== undefined && VOWELS.includes(normalize(letter));

/** In Québec, T and D before I or U sound like "ts" and "dz". */
function hissingRivals(text: string, index: number): string {
  if (!'IU'.includes(normalize(text[index + 1] ?? '-'))) return '';
  const letter = text[index] ?? '';
  if ('TD'.includes(letter)) return 'SCZ';
  return 'SCZ'.includes(letter) ? 'TD' : '';
}

/** Vowel against vowels, consonant against consonants, and never a letter that could also sound right. */
function plausibleLetters(word: Word, index: number): string[] {
  const right = word.text[index] ?? '';
  const excluded = normalize(right) + (RIVALS[right] ?? '') + hissingRivals(word.text, index);
  const tooClose = word.level === 1 ? CLOSE_PAIRS.filter((pair) => pair.includes(right)).join('') : '';
  return [...(isVowel(right) ? VOWELS : CONSONANTS)].filter((l) => !excluded.includes(l) && !tooClose.includes(l));
}

export function replaceAt(text: string, index: number, letter: string): string {
  return text.slice(0, index) + letter + text.slice(index + 1);
}

/** Every wrong letter that may be offered for the gap at `index`, whatever is put in the other gaps. */
export function wrongLetters(word: Word, index: number, gaps: readonly number[]): string[] {
  const others = gaps.filter((gap) => gap !== index);
  const missing = others.map((gap) => word.text[gap]);
  return plausibleLetters(word, index)
    .filter((letter) => !missing.includes(letter))
    .filter((letter) => {
      const base = replaceAt(word.text, index, letter);
      const spellings = others.flatMap((gap) => ['', ...plausibleLetters(word, gap)].map((l) => replaceAt(base, gap, l)));
      return ![base, ...spellings].some(isBlocked);
    });
}

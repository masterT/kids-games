import { describe, expect, it } from 'vitest';
import { isBlocked } from '@kids/lexicon-fr';
import PICTURES from '../src/logic/pictures.json';
import { gapChoices } from '../src/logic/rounds';
import { pictureOf, WORDS } from '../src/logic/words';

/** Letters that make one sound together, or are silent: found by spelling alone, to double-check the word list. */
const NOT_ALONE = [
  /CH|PH|GN|QU|GU(?=[EIÉ])|EAU|AU|OU|OI|AI|EI|OEU|EU|ILL|EIL/g,
  /(.)\1/g,
  /[AEIOUÂ][NM](?![AEIOUYÉÈÊÂNMH])/g,
  /[HWXQ]/g,
  /E$/g,
  /(?<=[^AEIOUÉ])E(?=[^AEIOUÉ][AEIOUÉ])/g,
  /(?<=..)[DTPZ]$/g,
];

describe('words', () => {
  it('has at least 100 words, each once', () => {
    expect(WORDS.length).toBeGreaterThanOrEqual(100);
    expect(new Set(WORDS.map((w) => w.text)).size).toBe(WORDS.length);
  });

  it.each(WORDS.map((w) => [w.text, w] as const))('%s: segments join back to the word', (text, word) => {
    expect(word.segments.map((s) => s.letters).join('')).toBe(text);
    for (const { letters, start } of word.segments) expect(text.slice(start, start + letters.length)).toBe(letters);
  });

  it.each(WORDS.map((w) => [w.text, w] as const))('%s: never hides a silent letter or a part of a group', (text, word) => {
    const forbidden = NOT_ALONE.flatMap((pattern) =>
      [...text.matchAll(pattern)].flatMap((m) => [...m[0]].map((_, i) => m.index + i)),
    );
    expect(gapChoices(word).length).toBeGreaterThan(0);
    expect(gapChoices(word).flat().filter((i) => forbidden.includes(i)).map((i) => text[i])).toEqual([]);
  });

  it('has no blocked word in the words or pictures', () => {
    expect([...WORDS.map((w) => w.text), ...Object.keys(PICTURES)].filter(isBlocked)).toEqual([]);
  });

  it('has one distinct OpenMoji picture per word', () => {
    expect(WORDS.map((w) => w.text).sort()).toEqual(Object.keys(PICTURES).sort());
    expect(new Set(WORDS.map(pictureOf)).size).toBe(WORDS.length);
    expect(WORDS.map(pictureOf).filter((code) => !/^[0-9A-F-]+$/.test(code))).toEqual([]);
  });
});

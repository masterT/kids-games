import { describe, expect, it } from 'vitest';
import { isBlocked } from '@kids/lexicon-fr';
import PICTURES from '../src/logic/pictures.json';
import { POOL } from '../src/logic/distractors';
import { pictureOf, WORDS } from '../src/logic/words';

describe('words', () => {
  it.each(WORDS.map((w) => [w.text, w] as const))('%s: segments join back to the word', (text, word) => {
    expect(word.segments.map((s) => s.letters).join('')).toBe(text);
    expect(word.segments.every((s) => s.sound !== '')).toBe(true);
    expect(word.segments.some((s) => s.sound !== null)).toBe(true);
  });

  it('never says a lone consonant, which the voice reads as a letter name', () => {
    const sounds = WORDS.flatMap((w) => w.segments.map((s) => s.sound ?? 'a'));
    expect(sounds.filter((s) => s.length === 1 && !'aiou'.includes(s))).toEqual([]);
  });

  it('has no blocked word in the words, sounds or pictures', () => {
    const sounds = WORDS.flatMap((w) => w.segments.map((s) => s.sound ?? ''));
    expect([...POOL.map((p) => p.text), ...sounds, ...Object.keys(PICTURES)].filter(isBlocked)).toEqual([]);
  });

  it('has one distinct picture per word, distractors included', () => {
    expect(POOL.map((p) => p.text).sort()).toEqual(Object.keys(PICTURES).sort());
    expect(new Set(POOL.map(pictureOf)).size).toBe(POOL.length);
  });
});

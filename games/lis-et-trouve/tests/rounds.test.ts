import { describe, expect, it } from 'vitest';
import { POOL } from '../src/logic/distractors';
import { buildDeck, buildRound, canShareRound, CONFUSABLE, restoreDeck, sameFirstLetter, similarity, type Round } from '../src/logic/rounds';
import { WORDS, type Picture } from '../src/logic/words';

/** Deterministic generator (Park-Miller). */
function seededRng(seed: number): () => number {
  let state = seed;
  return () => (state = (state * 48271) % 2147483647) / 2147483647;
}

const rng = seededRng(42);
const rounds = WORDS.flatMap((target) => Array.from({ length: 50 }, () => buildRound(target, POOL, rng)));

describe('rounds', () => {
  it('shows three distinct pictures, target included', () => {
    for (const { target, choices } of rounds) {
      expect(new Set(choices.map((c) => c.text)).size).toBe(3);
      expect(choices).toContain(target);
    }
  });

  it('never shows confusable pictures together', () => {
    for (const { choices } of rounds) {
      for (const a of choices) for (const b of choices) if (a !== b) expect(canShareRound(a, b)).toBe(true);
    }
  });

  it('only lists known words as confusable', () => {
    const known: string[] = POOL.map((w) => w.text);
    expect(CONFUSABLE.flat().filter((w) => !known.includes(w))).toEqual([]);
  });

  it('puts the target in every position', () => {
    for (const position of [0, 1, 2]) {
      const count = rounds.filter((r) => r.choices[position] === r.target).length;
      expect(count / rounds.length).toBeCloseTo(1 / 3, 1);
    }
  });

  const sameLetter = (r: Round) => r.choices.filter((c) => c !== r.target && sameFirstLetter(c, r.target));

  it.each(WORDS.map((w) => [w.text, w] as const))('%s: the first letter is never enough, on any seed', (_text, word) => {
    const levels = [1, 2, 3] as const;
    for (const level of levels.filter((l) => l <= word.level)) {
      for (let seed = 1; seed <= 200; seed++) {
        const round = buildRound({ ...word, level }, POOL, seededRng(seed));
        expect(round.choices).toHaveLength(3);
        expect(sameLetter(round)).toHaveLength(level === 1 ? 1 : 2);
      }
    }
  });

  it('compares first letters without accents', () => {
    const picture = (text: Picture['text']): Picture => ({ text, article: 'un' });
    expect(sameFirstLetter(picture('ÂNE'), picture('AVION'))).toBe(true);
  });

  it('varies the distractors instead of repeating the same round', () => {
    for (const target of WORDS) {
      const seen = new Set(rounds.filter((r) => r.target === target).map((r) => r.choices.map((c) => c.text).sort().join()));
      expect(seen.size).toBeGreaterThan(2);
    }
  });

  it('prefers closer words after level 1', () => {
    const word = WORDS.find((w) => w.text === 'CHAT');
    if (!word) throw new Error('CHAT missing');
    const mean = (level: 1 | 3) => {
      const scores = Array.from({ length: 200 }, (_, i) => buildRound({ ...word, level }, POOL, seededRng(i + 1)))
        .flatMap(sameLetter)
        .map((c) => similarity(word, c));
      return scores.reduce((sum, score) => sum + score, 0) / scores.length;
    };
    expect(mean(3)).toBeGreaterThan(mean(1));
  });

  it('deals every word once, easiest first', () => {
    const deck = buildDeck(WORDS, rng);
    expect(new Set(deck).size).toBe(WORDS.length);
    expect(deck.map((w) => w.level)).toEqual(deck.map((w) => w.level).sort());
  });

  it('goes on with the words left from last time, skipping unknown ones', () => {
    expect(restoreDeck(['LUNE', 'XYZ', 'MOTO'], WORDS).map((w) => w.text)).toEqual(['LUNE', 'MOTO']);
    expect(restoreDeck([''], WORDS)).toEqual([]);
  });
});

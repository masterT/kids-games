import { describe, expect, it } from 'vitest';
import { seededRng } from '../src/logic/rng';
import { suggestTiles } from '../src/logic/suggest';
import { continuations, isWord } from '../src/logic/words';

describe('suggestTiles', () => {
  it('always returns 8 unique letters', () => {
    for (let seed = 0; seed < 200; seed++) {
      const tiles = suggestTiles(['C', 'H'], { count: 8, rng: seededRng(seed) });
      expect(tiles).toHaveLength(8);
      expect(new Set(tiles).size).toBe(8);
    }
  });

  it('is deterministic with the same rng', () => {
    const a = suggestTiles(['L'], { count: 8, rng: seededRng(42) });
    const b = suggestTiles(['L'], { count: 8, rng: seededRng(42) });
    expect(a).toEqual(b);
  });

  it('offers the letter that leads to a real word', () => {
    for (let seed = 0; seed < 50; seed++) {
      expect(suggestTiles(['L', 'U'], { count: 8, rng: seededRng(seed), words: ['LUNE'] })).toContain('N');
    }
  });

  it('always offers a way forward when real words continue the letters', () => {
    for (let seed = 0; seed < 50; seed++) {
      const tiles = suggestTiles(['L', 'U'], { count: 8, rng: seededRng(seed) });
      expect(tiles.some((letter) => continuations(['L', 'U']).includes(letter))).toBe(true);
    }
  });
});

describe('words', () => {
  it('recognizes a real word', () => {
    expect(isWord(['L', 'U', 'N', 'E'])).toBe(true);
    expect(isWord(['L', 'U', 'X', 'E', 'Q'])).toBe(false);
    expect(isWord(['A'])).toBe(false);
  });

  it('finds continuations', () => {
    expect(continuations(['C', 'H'])).toEqual(expect.arrayContaining(['A', 'I']));
  });
});

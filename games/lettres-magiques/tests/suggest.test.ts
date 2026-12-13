import { describe, expect, it } from 'vitest';
import { seededRng } from '../src/logic/rng';
import { suggestTiles } from '../src/logic/suggest';
import { continuations, isWord } from '../src/logic/words';

describe('suggestTiles', () => {
  it('donne toujours 8 lettres uniques', () => {
    for (let seed = 0; seed < 200; seed++) {
      const tiles = suggestTiles(['C', 'H'], { count: 8, rng: seededRng(seed) });
      expect(tiles).toHaveLength(8);
      expect(new Set(tiles).size).toBe(8);
    }
  });

  it('est déterministe avec le même rng', () => {
    const a = suggestTiles(['L'], { count: 8, rng: seededRng(42) });
    const b = suggestTiles(['L'], { count: 8, rng: seededRng(42) });
    expect(a).toEqual(b);
  });

  it('propose la lettre qui mène vers un vrai mot', () => {
    for (let seed = 0; seed < 50; seed++) {
      expect(suggestTiles(['L', 'U'], { count: 8, rng: seededRng(seed) })).toContain('N');
    }
  });
});

describe('words', () => {
  it('reconnaît un vrai mot', () => {
    expect(isWord(['L', 'U', 'N', 'E'])).toBe(true);
    expect(isWord(['L', 'U', 'X', 'E', 'Q'])).toBe(false);
    expect(isWord(['A'])).toBe(false);
  });

  it('trouve les continuations', () => {
    expect(continuations(['C', 'H'])).toEqual(expect.arrayContaining(['A', 'I']));
  });
});

import { describe, expect, it } from 'vitest';
import { completesTrophy, retryLater, scoreOf } from '../src/logic/score';

describe('score', () => {
  it('turns every 5 stars into a trophy', () => {
    expect([0, 1, 4, 5, 12].map(scoreOf)).toEqual([
      { stars: 0, trophies: 0 },
      { stars: 1, trophies: 0 },
      { stars: 4, trophies: 0 },
      { stars: 0, trophies: 1 },
      { stars: 2, trophies: 2 },
    ]);
    expect([0, 1, 5, 9, 10].map(completesTrophy)).toEqual([false, false, true, false, true]);
  });

  it('brings a missed word back after 3 others, or at the end of a short deck', () => {
    expect(retryLater(['a', 'b', 'c', 'd'], 'x')).toEqual(['a', 'b', 'c', 'x', 'd']);
    expect(retryLater(['a'], 'x')).toEqual(['a', 'x']);
    expect(retryLater([], 'x')).toEqual(['x']);
  });
});

import { describe, expect, it } from 'vitest';
import { runProgram } from '../src/logic/board';
import { generateLevel, MAX_PROGRAM, solve, tierIndex, TIERS, turns } from '../src/logic/levels';
import { seeded } from './rng';

describe('generateLevel', () => {
  TIERS.forEach((tier, index) => {
    it(`makes solvable boards that fit tier ${index}`, () => {
      const rng = seeded(index + 1);
      for (let i = 0; i < 50; i++) {
        const level = generateLevel(index, rng);
        const path = solve(level);
        expect(path).not.toBeNull();
        expect(level.size).toBe(tier.size);
        expect(level.flowers).toHaveLength(tier.flowers);
        expect(level.obstacles).toHaveLength(tier.obstacles);
        expect(path?.length).toBeGreaterThanOrEqual(tier.minPath);
        expect(path?.length).toBeLessThanOrEqual(Math.min(tier.maxPath, MAX_PROGRAM));
        expect(turns(path ?? [])).toBeLessThanOrEqual(tier.maxTurns);
        expect(runProgram(level, path ?? []).outcome).toBe('delivered');
      }
    });
  });

  it('is deterministic for a given rng', () => {
    expect(generateLevel(3, seeded(7))).toEqual(generateLevel(3, seeded(7)));
  });

  it('gives different boards', () => {
    const rng = seeded(3);
    const boards = new Set(Array.from({ length: 10 }, () => JSON.stringify(generateLevel(2, rng))));
    expect(boards.size).toBeGreaterThan(5);
  });
});

describe('tierIndex', () => {
  it('gets harder every 3 wins and stops at the last tier', () => {
    expect([0, 2, 3, 6, 99].map(tierIndex)).toEqual([0, 0, 1, 2, TIERS.length - 1]);
  });
});

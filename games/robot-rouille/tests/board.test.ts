import { describe, expect, it } from 'vitest';
import { runProgram, type Level } from '../src/logic/board';

const level: Level = {
  size: 4,
  robot: { x: 0, y: 0 },
  flowers: [{ x: 1, y: 0 }],
  girl: { x: 2, y: 0 },
  obstacles: [{ x: 0, y: 1, kind: 'rock' }],
};

describe('runProgram', () => {
  it('picks the flower then delivers it to the girl', () => {
    const run = runProgram(level, ['right', 'right']);
    expect(run.outcome).toBe('delivered');
    expect(run.steps.map((s) => s.kind)).toEqual(['pick', 'deliver']);
  });

  it('stops at an obstacle without moving', () => {
    const run = runProgram(level, ['down', 'right']);
    expect(run.outcome).toBe('bumped');
    expect(run.steps).toEqual([{ dir: 'down', at: { x: 0, y: 0 }, kind: 'bump' }]);
  });

  it('stops at the edge of the board', () => {
    expect(runProgram(level, ['up']).outcome).toBe('bumped');
  });

  it('is unfinished when the program ends before the girl', () => {
    expect(runProgram(level, ['right']).outcome).toBe('unfinished');
  });

  it('only delivers once every flower is picked', () => {
    const twoFlowers: Level = { ...level, flowers: [{ x: 3, y: 0 }], girl: { x: 2, y: 0 } };
    const run = runProgram(twoFlowers, ['right', 'right', 'right', 'left']);
    expect(run.steps.map((s) => s.kind)).toEqual(['move', 'move', 'pick', 'deliver']);
  });

  it('ignores arrows after the delivery', () => {
    expect(runProgram(level, ['right', 'right', 'down']).steps).toHaveLength(2);
  });
});

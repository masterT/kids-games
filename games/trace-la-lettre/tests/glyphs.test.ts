import { describe, expect, it } from 'vitest';
import { distance, type Point } from '../src/logic/geometry';
import { PATH_STEP } from '../src/logic/glyphs';
import { GLYPH_SETS } from '../src/logic/sets';
import { isComplete, TOLERANCE } from '../src/logic/trace';
import { ALL_GLYPHS, BOX, drawAll, every, pathsOf } from './helpers';

const sorted = (set: keyof typeof GLYPH_SETS): string => GLYPH_SETS[set].map((g) => g.name).sort().join('');

it('has every capital letter and every digit once', () => {
  expect(sorted('uppercase')).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  expect(sorted('digits')).toBe('0123456789');
});

describe.each(ALL_GLYPHS.map((g) => g.name))('%s', (name) => {
  const paths = pathsOf(name);

  it('fits the box, with evenly spaced points', () => {
    for (const p of paths.flat()) {
      expect(p.x).toBeGreaterThanOrEqual(BOX.x - 0.01);
      expect(p.x).toBeLessThanOrEqual(BOX.x + BOX.width + 0.01);
      expect(p.y).toBeGreaterThanOrEqual(BOX.y - 0.01);
      expect(p.y).toBeLessThanOrEqual(BOX.y + BOX.height + 0.01);
    }
    for (const path of paths) {
      path.slice(1).forEach((p, i) => expect(distance(p, path[i] as Point)).toBeLessThan(PATH_STEP * 1.1));
    }
  });

  it('is completed by a good trace, dense or sparse', () => {
    for (const tolerance of Object.values(TOLERANCE)) {
      expect(isComplete(paths, drawAll(paths, tolerance, (p) => p))).toBe(true);
      expect(isComplete(paths, drawAll(paths, tolerance, (p) => every(p, 16)))).toBe(true);
    }
  });

  it('is completed by a shaky trace', () => {
    const shake = (path: Point[]): Point[] =>
      every(path, 3).map((p, i) => ({ x: p.x + 38 * Math.sin(i * 0.9), y: p.y + 38 * Math.cos(i * 0.7) }));
    expect(isComplete(paths, drawAll(paths, TOLERANCE.pen, shake))).toBe(true);
  });

  it('is not completed backwards, nor by tapping the ends', () => {
    expect(drawAll(paths, TOLERANCE.finger, (p) => [...p].reverse()).stroke).toBe(0);
    expect(drawAll(paths, TOLERANCE.finger, (p) => p.slice(-1)).stroke).toBe(0);
  });

  it('is not completed by jumping straight from the start to the end of a long stroke', () => {
    const curved = paths.filter((p) => distance(p[0] as Point, p.at(-1) as Point) < p.length * PATH_STEP * 0.7);
    for (const path of curved) {
      const jump = drawAll([path], TOLERANCE.finger, (p) => [p[0] as Point, p.at(-1) as Point]);
      expect(jump.stroke).toBe(0);
    }
  });
});

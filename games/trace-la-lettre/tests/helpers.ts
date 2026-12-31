import type { Point } from '../src/logic/geometry';
import { layoutGlyph, type Glyph } from '../src/logic/glyphs';
import { GLYPH_SETS } from '../src/logic/sets';
import { TRACE_START, traceTo, type Trace } from '../src/logic/trace';

export const BOX = { x: 76, y: 280, width: 568, height: 860 };
export const ALL_GLYPHS: readonly Glyph[] = Object.values(GLYPH_SETS).flat();

export function pathsOf(name: string): Point[][] {
  const glyph = ALL_GLYPHS.find((g) => g.name === name);
  if (!glyph) throw new Error(`No glyph ${name}`);
  return layoutGlyph(glyph, BOX);
}

/** Puts the pen down on the first point, goes through the others, lifts. */
export function draw(paths: Point[][], trace: Trace, points: readonly Point[], tolerance: number): Trace {
  let from: Point | null = null;
  let current = trace;
  for (const to of points) {
    current = traceTo(paths, current, from, to, tolerance);
    from = to;
  }
  return current;
}

/** One pen contact per stroke, each stroke's points going through `change` first. */
export function drawAll(paths: Point[][], tolerance: number, change: (path: Point[]) => Point[]): Trace {
  return paths.reduce((trace, path) => draw(paths, trace, change(path), tolerance), TRACE_START);
}

/** One point out of `n`, plus the last one: what a slow phone or a fast hand gives. */
export function every(path: Point[], n: number): Point[] {
  return path.filter((_, i) => i % n === 0 || i === path.length - 1);
}

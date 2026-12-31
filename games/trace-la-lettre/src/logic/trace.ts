import { between, distance, type Point } from './geometry';
import { PATH_STEP } from './glyphs';

/** How far from the path still counts, in design px (10 px ≈ 1.1 mm on a big phone). */
export const TOLERANCE = { pen: 62, finger: 78 } as const;

/** Path she may cut, as a multiple of the tolerance: enough to round off a sharp corner, not to skip a part. */
const LOOKAHEAD = 2.4;

/** Stopping this close to the end of a stroke finishes it. */
const END_SLACK = 30;

/** Where she is in a glyph: the current stroke, and the index of the last reached point on it. */
export interface Trace {
  readonly stroke: number;
  readonly index: number;
}

export const TRACE_START: Trace = { stroke: 0, index: 0 };

export function isComplete(paths: readonly (readonly Point[])[], trace: Trace): boolean {
  return trace.stroke >= paths.length;
}

/**
 * New position on one stroke after the pen moved `from` → `to` (`from` is null when it just touched).
 * Only the stretch right after the current position is looked at, so other parts of the glyph that
 * cross it or pass nearby never count.
 */
export function advance(path: readonly Point[], index: number, from: Point | null, to: Point, tolerance: number): number {
  const reach = Math.round((tolerance * LOOKAHEAD) / PATH_STEP);
  const last = path.length - 1;
  const steps = from ? Math.max(1, Math.ceil(distance(from, to) / PATH_STEP)) : 1;
  let current = index;
  for (let i = 1; i <= steps; i++) {
    const pen = from ? between(from, to, i / steps) : to;
    const end = Math.min(current + reach, last);
    let nearest = current;
    let best = Infinity;
    for (let k = current; k <= end; k++) {
      const d = distance(path[k] as Point, pen);
      if (d < best) {
        best = d;
        nearest = k;
      }
    }
    // Nearest at the far edge means she is further ahead than allowed: the dot waits for her.
    const tooFar = nearest === end && end < last;
    if (best <= tolerance && !tooFar) current = nearest;
  }
  return current;
}

/** Same as `advance` for a whole glyph: moves on to the next stroke when one is finished. */
export function traceTo(
  paths: readonly (readonly Point[])[],
  trace: Trace,
  from: Point | null,
  to: Point,
  tolerance: number,
): Trace {
  const path = paths[trace.stroke];
  if (!path) return trace;
  const index = advance(path, trace.index, from, to, tolerance);
  if (index >= path.length - 1 - END_SLACK / PATH_STEP) return { stroke: trace.stroke + 1, index: 0 };
  return index === trace.index ? trace : { stroke: trace.stroke, index };
}

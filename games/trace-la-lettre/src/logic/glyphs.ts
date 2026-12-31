import { resample, type Point } from './geometry';

/** Pen-down to pen-up, in drawing order. Any unit: glyphs are 100 high and `layoutGlyph` scales them. */
export type Stroke = readonly Point[];

export interface Glyph {
  /** What it is: 'A', '7'… Also what the voice says. */
  readonly name: string;
  readonly strokes: readonly Stroke[];
}

export interface Box {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/** Distance between two points of a laid-out path, in design px. */
export const PATH_STEP = 5;

/** Scales a glyph to fit the box, centers it, and gives each stroke as evenly spaced points. */
export function layoutGlyph(glyph: Glyph, box: Box): Point[][] {
  const all = glyph.strokes.flat();
  const left = Math.min(...all.map((p) => p.x));
  const top = Math.min(...all.map((p) => p.y));
  const width = Math.max(...all.map((p) => p.x)) - left;
  const height = Math.max(...all.map((p) => p.y)) - top;
  const scale = Math.min(box.width / Math.max(width, 1), box.height / height);
  const dx = box.x + (box.width - width * scale) / 2;
  const dy = box.y + (box.height - height * scale) / 2;
  return glyph.strokes.map((stroke) =>
    resample(stroke.map((p) => ({ x: dx + (p.x - left) * scale, y: dy + (p.y - top) * scale })), PATH_STEP),
  );
}

export interface Point {
  readonly x: number;
  readonly y: number;
}

/** Points per curve when describing a glyph; `resample` evens them out afterwards. */
const CURVE_POINTS = 48;

export function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/** Point at ratio `t` (0 to 1) between two points. */
export function between(a: Point, b: Point, t: number): Point {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

/** Straight lines through x, y pairs. */
export function line(...coords: number[]): Point[] {
  const points: Point[] = [];
  for (let i = 0; i + 1 < coords.length; i += 2) points.push({ x: coords[i] ?? 0, y: coords[i + 1] ?? 0 });
  return points;
}

/** Ellipse arc in degrees: 0 = right, 90 = bottom, -90 = top. A decreasing angle turns counterclockwise. */
export function arc(cx: number, cy: number, rx: number, ry: number, from: number, to: number): Point[] {
  return Array.from({ length: CURVE_POINTS + 1 }, (_, i) => {
    const angle = ((from + ((to - from) * i) / CURVE_POINTS) * Math.PI) / 180;
    return { x: cx + rx * Math.cos(angle), y: cy + ry * Math.sin(angle) };
  });
}

/** Chain of cubic Béziers: a start point, then (control, control, end) for each curve. */
export function curve(...coords: number[]): Point[] {
  const knots = line(...coords);
  const points = knots.slice(0, 1);
  for (let k = 0; k + 3 < knots.length; k += 3) {
    const [a, b, c, d] = knots.slice(k, k + 4) as [Point, Point, Point, Point];
    for (let i = 1; i <= CURVE_POINTS; i++) {
      const t = i / CURVE_POINTS;
      const abc = between(between(a, b, t), between(b, c, t), t);
      const bcd = between(between(b, c, t), between(c, d, t), t);
      points.push(between(abc, bcd, t));
    }
  }
  return points;
}

/** Same polyline with points evenly spaced, about `step` apart, both ends kept. */
export function resample(points: readonly Point[], step: number): Point[] {
  const lengths = [0];
  for (let i = 1; i < points.length; i++) {
    lengths.push((lengths[i - 1] ?? 0) + distance(points[i - 1] as Point, points[i] as Point));
  }
  const total = lengths[lengths.length - 1] ?? 0;
  const count = Math.max(1, Math.round(total / step));
  const result: Point[] = [];
  let i = 1;
  for (let n = 0; n <= count; n++) {
    const target = (total * n) / count;
    while (i < points.length - 1 && (lengths[i] ?? 0) < target) i++;
    const start = lengths[i - 1] ?? 0;
    const span = (lengths[i] ?? 0) - start;
    result.push(between(points[i - 1] as Point, points[i] as Point, span === 0 ? 0 : (target - start) / span));
  }
  return result;
}

import { arc, curve, line } from './geometry';
import type { Glyph } from './glyphs';

/** Printed capitals: straight letters first, then curves. Strokes in the order children learn them. */
export const UPPERCASE: readonly Glyph[] = [
  { name: 'L', strokes: [line(0, 0, 0, 100, 58, 100)] },
  { name: 'I', strokes: [line(0, 0, 0, 100)] },
  { name: 'T', strokes: [line(36, 0, 36, 100), line(0, 0, 72, 0)] },
  { name: 'F', strokes: [line(0, 0, 0, 100), line(0, 0, 58, 0), line(0, 47, 46, 47)] },
  { name: 'E', strokes: [line(0, 0, 0, 100), line(0, 0, 58, 0), line(0, 48, 48, 48), line(0, 100, 58, 100)] },
  { name: 'H', strokes: [line(0, 0, 0, 100), line(70, 0, 70, 100), line(0, 48, 70, 48)] },
  { name: 'V', strokes: [line(0, 0, 38, 100, 76, 0)] },
  { name: 'A', strokes: [line(39, 0, 0, 100), line(39, 0, 78, 100), line(13.3, 66, 64.7, 66)] },
  { name: 'N', strokes: [line(0, 0, 0, 100), line(0, 0, 70, 100, 70, 0)] },
  { name: 'Z', strokes: [line(0, 0, 66, 0, 0, 100, 68, 100)] },
  { name: 'M', strokes: [line(0, 0, 0, 100), line(0, 0, 41, 66, 82, 0, 82, 100)] },
  { name: 'W', strokes: [line(0, 0, 23, 100, 46, 12, 69, 100, 92, 0)] },
  { name: 'X', strokes: [line(0, 0, 70, 100), line(70, 0, 0, 100)] },
  { name: 'Y', strokes: [line(0, 0, 37, 50), line(74, 0, 37, 50, 37, 100)] },
  { name: 'K', strokes: [line(0, 0, 0, 100), line(62, 0, 0, 56), line(20, 38, 66, 100)] },
  { name: 'O', strokes: [arc(41, 50, 41, 50, -90, -450)] },
  { name: 'C', strokes: [arc(41, 50, 41, 50, -42, -318)] },
  { name: 'U', strokes: [[...line(0, 0, 0, 64), ...arc(35, 64, 35, 36, 180, 0), ...line(70, 64, 70, 0)]] },
  { name: 'J', strokes: [[...line(46, 0, 46, 75), ...arc(23, 75, 23, 25, 0, 170)]] },
  { name: 'D', strokes: [line(0, 0, 0, 100), [...line(0, 0, 22, 0), ...arc(22, 50, 48, 50, -90, 90), ...line(22, 100, 0, 100)]] },
  { name: 'P', strokes: [line(0, 0, 0, 100), [...line(0, 0, 30, 0), ...arc(30, 27, 28, 27, -90, 90), ...line(30, 54, 0, 54)]] },
  {
    name: 'R',
    strokes: [line(0, 0, 0, 100), [...line(0, 0, 30, 0), ...arc(30, 27, 28, 27, -90, 90), ...line(30, 54, 0, 54)], line(26, 54, 62, 100)],
  },
  {
    name: 'B',
    strokes: [
      line(0, 0, 0, 100),
      [
        ...line(0, 0, 28, 0),
        ...arc(28, 24, 26, 24, -90, 90),
        ...line(28, 48, 0, 48, 32, 48),
        ...arc(32, 74, 29, 26, -90, 90),
        ...line(32, 100, 0, 100),
      ],
    ],
  },
  { name: 'G', strokes: [[...arc(41, 50, 41, 50, -42, -355), ...line(82, 54, 48, 54)]] },
  { name: 'Q', strokes: [arc(41, 50, 41, 50, -90, -450), line(52, 70, 82, 104)] },
  {
    name: 'S',
    strokes: [curve(65, 17, 59, 5, 48, 0, 35, 0, 15, 0, 3, 11, 3, 25, 3, 40, 18, 45, 35, 50, 54, 55.5, 69, 60, 69, 76, 69, 91, 55, 100, 35, 100, 18, 100, 6, 94, 0, 82)],
  },
];

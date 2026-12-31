import { expect, it } from 'vitest';
import { line, resample, type Point } from '../src/logic/geometry';
import { advance, isComplete, TOLERANCE, TRACE_START, traceTo } from '../src/logic/trace';
import { draw, pathsOf } from './helpers';

const PEN = TOLERANCE.pen;
const STRAIGHT = resample(line(100, 0, 100, 1000), 5);
const at = (path: Point[], ratio: number): Point => path[Math.round((path.length - 1) * ratio)] as Point;

it('follows the pen along the path', () => {
  expect(advance(STRAIGHT, 0, { x: 100, y: 0 }, { x: 110, y: 250 }, PEN)).toBe(50);
});

it('keeps the progress when she goes back or off the path', () => {
  expect(advance(STRAIGHT, 50, { x: 100, y: 250 }, { x: 100, y: 0 }, PEN)).toBe(50);
  expect(advance(STRAIGHT, 50, { x: 400, y: 250 }, { x: 400, y: 900 }, PEN)).toBe(50);
});

it('waits where she stopped, and goes on from there after a lift', () => {
  const paths = [STRAIGHT];
  const half = draw(paths, TRACE_START, STRAIGHT.slice(0, 101), PEN);
  expect(half).toEqual({ stroke: 0, index: 100 });
  expect(traceTo(paths, half, null, { x: 100, y: 800 }, PEN)).toBe(half);
  expect(isComplete(paths, draw(paths, half, STRAIGHT.slice(95), PEN))).toBe(true);
});

it('does not creep forward while the pen holds still ahead of the dot', () => {
  const still = Array.from({ length: 50 }, () => ({ x: 100, y: 220 }));
  expect(draw([STRAIGHT], TRACE_START, still, PEN).index).toBe(0);
});

it('is a little wider for a finger than for the pen', () => {
  const beside = { x: 100 + PEN + 8, y: 40 };
  expect(advance(STRAIGHT, 0, null, beside, TOLERANCE.pen)).toBe(0);
  expect(advance(STRAIGHT, 0, null, beside, TOLERANCE.finger)).toBeGreaterThan(0);
});

it('lets her round off the sharp tip of a V', () => {
  const paths = pathsOf('V');
  const [path] = paths as [Point[]];
  const tip = path.reduce((a, b) => (b.y > a.y ? b : a));
  const rounded = path.filter((p) => tip.y - p.y > PEN);
  expect(isComplete(paths, draw(paths, TRACE_START, rounded, PEN))).toBe(true);
});

it('does not take the other branch where the 8 crosses itself', () => {
  const paths = pathsOf('8');
  const [path] = paths as [Point[]];
  // Top loop only: down to the crossing on the left side, then straight up the right side.
  const crossing = Math.round(path.length * 0.23);
  const wrongWay = [...path.slice(0, crossing), ...path.slice(Math.round(path.length * 0.77))];
  const trace = draw(paths, TRACE_START, wrongWay, PEN);
  expect(trace.stroke).toBe(0);
  expect(trace.index).toBeLessThan(path.length * 0.35);
});

it('does not finish a closed loop that has just begun', () => {
  for (const name of ['O', 'Q', '0', '8']) {
    const paths = pathsOf(name);
    const [path] = paths as [Point[]];
    const wiggle = [at(path, 0), at(path, 0.03), at(path, 0), at(path, 0.97), at(path, 1), at(path, 0)];
    expect(draw(paths, TRACE_START, wiggle, PEN).stroke).toBe(0);
  }
});

it('does not skip a bowl of the B by going straight down the stem', () => {
  const paths = pathsOf('B');
  const [stem, bowls] = paths as [Point[], Point[]];
  const afterStem = draw(paths, TRACE_START, stem, PEN);
  expect(afterStem.stroke).toBe(1);
  const cheat = draw(paths, afterStem, stem, PEN);
  expect(cheat.stroke).toBe(1);
  expect(cheat.index).toBeLessThan(bowls.length * 0.15);
});

it('ignores everything once the glyph is complete', () => {
  const done = { stroke: 1, index: 0 };
  expect(traceTo([STRAIGHT], done, null, { x: 100, y: 0 }, PEN)).toBe(done);
});

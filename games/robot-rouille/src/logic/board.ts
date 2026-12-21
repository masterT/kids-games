export type Dir = 'up' | 'down' | 'left' | 'right';
export type ObstacleKind = 'rock' | 'bush' | 'puddle';

export interface Cell {
  x: number;
  y: number;
}

export interface Obstacle extends Cell {
  kind: ObstacleKind;
}

export interface Level {
  size: number;
  robot: Cell;
  girl: Cell;
  flowers: Cell[];
  obstacles: Obstacle[];
}

export type StepKind = 'move' | 'bump' | 'pick' | 'deliver';

export interface Step {
  dir: Dir;
  /** Where the robot is after this step (unchanged on a bump). */
  at: Cell;
  kind: StepKind;
}

export type Outcome = 'delivered' | 'bumped' | 'unfinished';

export interface Run {
  steps: Step[];
  outcome: Outcome;
}

export const DIRS: readonly Dir[] = ['left', 'up', 'down', 'right'];

const DELTA: Record<Dir, Cell> = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };

export function move(cell: Cell, dir: Dir): Cell {
  return { x: cell.x + DELTA[dir].x, y: cell.y + DELTA[dir].y };
}

export function same(a: Cell, b: Cell): boolean {
  return a.x === b.x && a.y === b.y;
}

export function isFree(level: Level, cell: Cell): boolean {
  const inside = cell.x >= 0 && cell.y >= 0 && cell.x < level.size && cell.y < level.size;
  return inside && !level.obstacles.some((o) => same(o, cell));
}

/**
 * Plays a program. The robot picks a flower by stepping on it and delivers when it reaches the girl
 * carrying every flower. It stops at the first bump (obstacle or edge) or at the delivery.
 */
export function runProgram(level: Level, program: readonly Dir[]): Run {
  let at = level.robot;
  const left = [...level.flowers];
  const steps: Step[] = [];
  for (const dir of program) {
    const next = move(at, dir);
    if (!isFree(level, next)) {
      steps.push({ dir, at, kind: 'bump' });
      return { steps, outcome: 'bumped' };
    }
    at = next;
    const flower = left.findIndex((f) => same(f, at));
    if (flower >= 0) {
      left.splice(flower, 1);
      steps.push({ dir, at, kind: 'pick' });
    } else if (left.length === 0 && same(at, level.girl)) {
      steps.push({ dir, at, kind: 'deliver' });
      return { steps, outcome: 'delivered' };
    } else {
      steps.push({ dir, at, kind: 'move' });
    }
  }
  return { steps, outcome: 'unfinished' };
}

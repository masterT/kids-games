import { DIRS, isFree, move, same, type Cell, type Dir, type Level, type ObstacleKind } from './board';

export interface Tier {
  size: number;
  flowers: number;
  obstacles: number;
  minPath: number;
  maxPath: number;
  maxTurns: number;
  /** The obstacles must lengthen the shortest path. */
  detour: boolean;
}

/** From easy to hard. She moves up one tier every LEVELS_PER_TIER wins. */
export const TIERS: readonly Tier[] = [
  { size: 4, flowers: 1, obstacles: 0, minPath: 2, maxPath: 2, maxTurns: 0, detour: false },
  { size: 4, flowers: 1, obstacles: 0, minPath: 3, maxPath: 4, maxTurns: 1, detour: false },
  { size: 4, flowers: 1, obstacles: 1, minPath: 4, maxPath: 6, maxTurns: 3, detour: true },
  { size: 5, flowers: 1, obstacles: 3, minPath: 5, maxPath: 7, maxTurns: 3, detour: true },
  { size: 5, flowers: 2, obstacles: 3, minPath: 6, maxPath: 8, maxTurns: 4, detour: false },
  { size: 5, flowers: 2, obstacles: 5, minPath: 8, maxPath: 10, maxTurns: 6, detour: true },
];

export const LEVELS_PER_TIER = 3;
export const MAX_PROGRAM = 10;

const KINDS: readonly ObstacleKind[] = ['rock', 'bush', 'puddle'];
const ATTEMPTS = 500;

export function tierIndex(won: number): number {
  return Math.min(Math.floor(won / LEVELS_PER_TIER), TIERS.length - 1);
}

/** Shortest path between two cells avoiding obstacles (breadth-first), or null. */
function pathBetween(level: Level, from: Cell, to: Cell): Dir[] | null {
  const seen = new Set([`${from.x},${from.y}`]);
  let frontier: { at: Cell; path: Dir[] }[] = [{ at: from, path: [] }];
  while (frontier.length > 0) {
    const next: typeof frontier = [];
    for (const { at, path } of frontier) {
      if (same(at, to)) return path;
      for (const dir of DIRS) {
        const cell = move(at, dir);
        const key = `${cell.x},${cell.y}`;
        if (!isFree(level, cell) || seen.has(key)) continue;
        seen.add(key);
        next.push({ at: cell, path: [...path, dir] });
      }
    }
    frontier = next;
  }
  return null;
}

/** A shortest program: robot → each flower (best order) → girl. Null if impossible. */
export function solve(level: Level): Dir[] | null {
  const orders = level.flowers.length === 2 ? [level.flowers, [...level.flowers].reverse()] : [level.flowers];
  let best: Dir[] | null = null;
  for (const order of orders) {
    const stops = [level.robot, ...order, level.girl];
    const legs = stops.slice(1).map((stop, i) => pathBetween(level, stops[i] ?? stop, stop));
    if (legs.some((leg) => leg === null)) continue;
    const path = legs.flatMap((leg) => leg ?? []);
    if (best === null || path.length < best.length) best = path;
  }
  return best;
}

export function turns(path: readonly Dir[]): number {
  return path.filter((dir, i) => i > 0 && dir !== path[i - 1]).length;
}

function randomCell(size: number, rng: () => number): Cell {
  return { x: Math.floor(rng() * size), y: Math.floor(rng() * size) };
}

function attempt(tier: Tier, rng: () => number): Level | null {
  const taken: Cell[] = [];
  const pick = (): Cell => {
    let cell = randomCell(tier.size, rng);
    while (taken.some((c) => same(c, cell))) cell = randomCell(tier.size, rng);
    taken.push(cell);
    return cell;
  };
  const robot = pick();
  const girl = pick();
  const flowers = Array.from({ length: tier.flowers }, pick);
  const obstacles = Array.from({ length: tier.obstacles }, () => ({
    ...pick(),
    kind: KINDS[Math.floor(rng() * KINDS.length)] ?? 'rock',
  }));
  const level: Level = { size: tier.size, robot, girl, flowers, obstacles };
  const path = solve(level);
  if (path === null || path.length < tier.minPath || path.length > tier.maxPath) return null;
  if (turns(path) > tier.maxTurns) return null;
  if (tier.detour && path.length <= (solve({ ...level, obstacles: [] })?.length ?? 0)) return null;
  return level;
}

/** A random, always solvable board for this tier. */
export function generateLevel(tierIdx: number, rng: () => number): Level {
  const tier = TIERS[Math.min(tierIdx, TIERS.length - 1)] ?? TIERS[0];
  for (let i = 0; tier && i < ATTEMPTS; i++) {
    const level = attempt(tier, rng);
    if (level) return level;
  }
  return { size: 4, robot: { x: 0, y: 1 }, flowers: [{ x: 1, y: 1 }], girl: { x: 2, y: 1 }, obstacles: [] };
}

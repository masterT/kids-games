export const STARS_PER_TROPHY = 5;
/** Other words played before a missed word comes back. */
const RETRY_AFTER = 3;

export interface Score {
  /** Stars in the current row. */
  stars: number;
  trophies: number;
}

export function scoreOf(total: number): Score {
  return { stars: total % STARS_PER_TROPHY, trophies: Math.floor(total / STARS_PER_TROPHY) };
}

export function completesTrophy(total: number): boolean {
  return total > 0 && total % STARS_PER_TROPHY === 0;
}

/** A word missed on the first tap comes back a little later, for another chance at its star. */
export function retryLater<T>(deck: readonly T[], word: T): T[] {
  return [...deck.slice(0, RETRY_AFTER), word, ...deck.slice(RETRY_AFTER)];
}

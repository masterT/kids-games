const KEY = 'robot-rouille.won';

/** Number of boards she has won, kept on this device only. */
export function loadWon(): number {
  const value = Number(window.localStorage.getItem(KEY));
  return Number.isInteger(value) && value > 0 ? value : 0;
}

export function saveWon(won: number): void {
  window.localStorage.setItem(KEY, String(won));
}

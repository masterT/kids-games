const KEY = 'lis-et-trouve.stars';

/** Stars won since the beginning, kept on this device only. */
export function loadStars(): number {
  const value = Number(window.localStorage.getItem(KEY));
  return Number.isInteger(value) && value > 0 ? value : 0;
}

export function saveStars(total: number): void {
  window.localStorage.setItem(KEY, String(total));
}

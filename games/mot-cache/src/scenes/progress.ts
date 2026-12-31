const KEY = 'mot-cache.stars';
const DECK_KEY = 'mot-cache.deck';

/** Stars won since the beginning, kept on this device only. */
export function loadStars(): number {
  const value = Number(window.localStorage.getItem(KEY));
  return Number.isInteger(value) && value > 0 ? value : 0;
}

export function saveStars(total: number): void {
  window.localStorage.setItem(KEY, String(total));
}

/** Words still to play, so the next game goes on instead of starting over. */
export function loadDeck(): string[] {
  return (window.localStorage.getItem(DECK_KEY) ?? '').split(',');
}

export function saveDeck(texts: readonly string[]): void {
  window.localStorage.setItem(DECK_KEY, texts.join(','));
}

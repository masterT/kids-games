/** Uppercase, accents removed: "Câlisse" → "CALISSE". */
export function normalize(word: string): string {
  return word.normalize('NFD').replace(/\p{M}/gu, '').toUpperCase();
}

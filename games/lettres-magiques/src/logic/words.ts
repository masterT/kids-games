/**
 * Liste temporaire. À remplacer par une liste générée (fréquences de mots pour enfants)
 * dans data/, voir GAME.md.
 */
export const WORDS: readonly string[] = [
  'AMI', 'BAL', 'BÉBÉ', 'BOL', 'CHAT', 'CHIEN', 'DODO', 'ÉTÉ', 'FÉE', 'FIL', 'JUS', 'LAIT', 'LAPIN', 'LIT',
  'LOUP', 'LUNE', 'MAMAN', 'MER', 'MOTO', 'NEZ', 'NID', 'OS', 'PAPA', 'PIE', 'POMME', 'RAT', 'RIZ', 'ROI',
  'SEL', 'SOL', 'SOLEIL', 'TOI', 'TOMATE', 'VACHE', 'VÉLO', 'ZOO',
];

export function isWord(letters: readonly string[], words: readonly string[] = WORDS): boolean {
  return letters.length > 1 && words.includes(letters.join(''));
}

/** Lettres qui prolongent un vrai mot commençant par ces lettres. */
export function continuations(letters: readonly string[], words: readonly string[] = WORDS): string[] {
  const prefix = letters.join('');
  const next = words
    .filter((w) => w.length > prefix.length && w.startsWith(prefix))
    .map((w) => w.charAt(prefix.length));
  return [...new Set(next)];
}

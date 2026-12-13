import { isBlocked } from '@kids/lexicon-fr';

/** Placeholder French word list. To be replaced by a generated list in data/ (see GAME.md). */
export const WORDS: readonly string[] = [
  'AMI', 'BAL', 'BÉBÉ', 'BOL', 'CACA', 'CHAT', 'CHIEN', 'DODO', 'ÉTÉ', 'FÉE', 'FIL', 'JUS', 'LAIT', 'LAPIN', 'LIT',
  'LOUP', 'LUNE', 'MAMAN', 'MER', 'MOTO', 'NEZ', 'NID', 'OS', 'PAPA', 'PIE', 'POMME', 'RAT', 'RIZ', 'ROI',
  'SEL', 'SOL', 'SOLEIL', 'TOI', 'TOMATE', 'VACHE', 'VÉLO', 'ZOO',
  // Body and toilet words: allowed, treated like any other word (docs/child-safety.md).
  'FESSES', 'NOMBRIL', 'PÉNIS', 'PET', 'PIPI', 'PROUT', 'SEINS', 'VULVE',
];

export function isWord(letters: readonly string[], words: readonly string[] = WORDS): boolean {
  const word = letters.join('');
  return letters.length > 1 && !isBlocked(word) && words.includes(word);
}

/** Letters that extend a real word starting with these letters. */
export function continuations(letters: readonly string[], words: readonly string[] = WORDS): string[] {
  const prefix = letters.join('');
  const next = words
    .filter((w) => w.length > prefix.length && w.startsWith(prefix) && !isBlocked(w))
    .map((w) => w.charAt(prefix.length));
  return [...new Set(next)];
}

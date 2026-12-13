import { isBlocked } from '@kids/lexicon-fr';

/** Placeholder French word list. To be replaced by a generated list in data/ (see GAME.md). */
export const WORDS: readonly string[] = [
  'ABEILLE', 'AMI', 'ANE', 'ARAIGNÉE', 'ARBRE', 'AUTO', 'AVION', 'BAL', 'BALAI', 'BALEINE', 'BALLON', 'BANANE',
  'BATEAU', 'BÉBÉ', 'BISOU', 'BLEUET', 'BOL', 'BONHOMME', 'BUS', 'CACA', 'CADEAU', 'CAMION', 'CANARD',
  'CAROTTE', 'CASTOR', 'CERISE', 'CHAMPIGNON', 'CHAT', 'CHÂTEAU', 'CHEVAL', 'CHIEN', 'CITRON', 'CLÉ', 'COCHON',
  'COEUR', 'COQ', 'CRABE', 'CRAYON', 'CROCODILE', 'DENT', 'DINOSAURE', 'DODO', 'DRAGON', 'ÉRABLE', 'ESCARGOT',
  'ÉTÉ', 'ÉTOILE', 'FÉE', 'FIL', 'FLEUR', 'FRAISE', 'FROMAGE', 'FUSÉE', 'GÂTEAU', 'GIRAFE', 'GLACE',
  'GRENOUILLE', 'GUITARE', 'HIBOU', 'JUS', 'KOALA', 'LAIT', 'LAPIN', 'LICORNE', 'LION', 'LIT', 'LIVRE', 'LOUP',
  'LUNE', 'MAIN', 'MAISON', 'MAMAN', 'MER', 'MOTO', 'MOUTON', 'NEIGE', 'NEZ', 'NID', 'NUAGE', 'OEIL', 'OEUF',
  'ORIGNAL', 'OS', 'OURS', 'PAIN', 'PANDA', 'PAPA', 'PAPILLON', 'PATATE', 'PIE', 'PIED', 'PINGOUIN', 'PIRATE',
  'PIZZA', 'PLUIE', 'POISSON', 'POMME', 'POMPIER', 'PORTE', 'POULE', 'RADIO', 'RAT', 'RENARD', 'REQUIN', 'RIZ',
  'ROBOT', 'ROI', 'SAPIN', 'SEL', 'SINGE', 'SOL', 'SOLEIL', 'SOUPE', 'SOURIRE', 'SOURIS', 'TAMBOUR', 'TIGRE',
  'TOI', 'TOMATE', 'TORTUE', 'TRAIN', 'VACHE', 'VÉLO', 'ZÈBRE', 'ZOO',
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

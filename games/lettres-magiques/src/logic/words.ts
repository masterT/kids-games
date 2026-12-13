import { isBlocked } from '@kids/lexicon-fr';

/** Placeholder French word list. To be replaced by a generated list in data/ (see GAME.md). */
export const WORDS: readonly string[] = [
  'ABEILLE', 'AMI', 'ÂNE', 'ANGE', 'ARAIGNÉE', 'ARBRE', 'AUTO', 'AVION', 'BAL', 'BALAI', 'BALEINE', 'BALLE',
  'BALLON', 'BANANE', 'BARBIE', 'BAS', 'BATEAU', 'BÉBÉ', 'BISCUIT', 'BISOU', 'BLANC', 'BLEU', 'BLEUET', 'BLOC',
  'BOL', 'BONHOMME', 'BOUGIE', 'BRUN', 'BUS', 'CACA', 'CADEAU', 'CAMION', 'CANARD', 'CAROTTE', 'CASTOR',
  'CERISE', 'CHAMPIGNON', 'CHAT', 'CHÂTEAU', 'CHEVAL', 'CHIEN', 'CISEAUX', 'CITRON', 'CLÉ', 'CLOCHE', 'COCHON',
  'COEUR', 'COQ', 'CRABE', 'CRAYON', 'CROCODILE', 'DENT', 'DINOSAURE', 'DODO', 'DRAGON', 'ÉCOLE', 'ÉRABLE',
  'ESCARGOT', 'ÉTÉ', 'ÉTOILE', 'FÉE', 'FIL', 'FLEUR', 'FOULARD', 'FRAISE', 'FROMAGE', 'FUSÉE', 'GÂTEAU',
  'GIRAFE', 'GLACE', 'GLISSADE', 'GRENOUILLE', 'GRIS', 'GUITARE', 'HIBOU', 'HOCKEY', 'JAUNE', 'JOUET', 'JUS',
  'KOALA', 'LAIT', 'LAPIN', 'LEGO', 'LICORNE', 'LION', 'LIT', 'LIVRE', 'LOUP', 'LUNE', 'LUTIN', 'MAIN',
  'MAISON', 'MAMAN', 'MAUVE', 'MER', 'MITAINE', 'MOTO', 'MOUTON', 'MUSIQUE', 'NEIGE', 'NEZ', 'NID', 'NOËL',
  'NOIR', 'NUAGE', 'OEIL', 'OEUF', 'ORANGE', 'ORIGNAL', 'OS', 'OURS', 'PAIN', 'PANDA', 'PAPA', 'PAPILLON',
  'PATATE', 'PATIN', 'PEINTURE', 'PIE', 'PIED', 'PINGOUIN', 'PIRATE', 'PIZZA', 'PLUIE', 'POISSON', 'POMME',
  'POMPIER', 'PORTE', 'POULE', 'POUPÉE', 'PROF', 'RADIO', 'RAT', 'RENARD', 'RENNE', 'REQUIN', 'RIZ', 'ROBE',
  'ROBOT', 'ROI', 'ROSE', 'ROUGE', 'SAC', 'SAPIN', 'SEL', 'SINGE', 'SOL', 'SOLEIL', 'SOUPE', 'SOURIRE',
  'SOURIS', 'TAMBOUR', 'TIGRE', 'TOI', 'TOMATE', 'TORTUE', 'TOUTOU', 'TRAIN', 'TRAÎNEAU', 'VACHE', 'VÉLO',
  'VERT', 'VIOLET', 'ZÈBRE', 'ZOO',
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

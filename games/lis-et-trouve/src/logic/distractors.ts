import { WORDS, type Picture } from './words';

const UN = [
  'MOUTON', 'MARTEAU', 'MÉTRO', 'VIOLON', 'DRAGON', 'DINOSAURE', 'CITRON', 'CHIEN', 'CADEAU', 'CRAYON', 'CACTUS',
  'COCHON', 'CHEVAL', 'CHÂTEAU', 'TRAIN', 'BALLON', 'BATEAU', 'BALAI', 'SOLEIL', 'SINGE', 'OEUF', 'OURS', 'POISSON',
  'PAPILLON', 'PINGOUIN', 'PIED', 'REQUIN', 'RENARD', 'RAISIN', 'AVION', 'ARBRE', 'ANANAS', 'FROMAGE', 'NUAGE', 'LÉZARD',
] as const;
const UNE = [
  'MAISON', 'MONTRE', 'LICORNE', 'DOUCHE', 'CAROTTE', 'CERISE', 'CHAISE', 'CLOCHE', 'COURONNE', 'TORTUE', 'BALEINE',
  'BOUCHE', 'SOURIS', 'OREILLE', 'POIRE', 'PORTE', 'PIZZA', 'ABEILLE', 'ARAIGNÉE', 'FLEUR', 'FRAISE',
] as const;

/** Every picture that can be shown: the words to read, plus longer words that are only wrong answers. */
export const POOL: readonly Picture[] = [
  ...WORDS,
  ...UN.map((text) => ({ text, article: 'un' as const })),
  ...UNE.map((text) => ({ text, article: 'une' as const })),
  { text: 'NEIGE', article: 'de la' },
];

import { WORDS, type Picture } from './words';

const UN = [
  'MARTEAU', 'VIOLON', 'DRAGON', 'DINOSAURE', 'CITRON', 'CHIEN', 'CADEAU', 'CRAYON', 'COCHON', 'CHEVAL', 'CHÂTEAU',
  'BALAI', 'SOLEIL', 'OEUF', 'POISSON', 'PAPILLON', 'PINGOUIN', 'PIED', 'REQUIN', 'RENARD', 'RAISIN', 'ARBRE',
  'ANANAS', 'FROMAGE', 'NUAGE', 'LÉZARD', 'AIMANT', 'ASTRONAUTE', 'AVOCAT', 'BISCUIT', 'CASTOR', 'CHAMPIGNON',
  'COEUR', 'CROCODILE', 'CROISSANT', 'ESCARGOT', 'FOULARD', 'HÉRISSON', 'HOMARD', 'JOURNAL', 'MANTEAU', 'MOUSTIQUE',
  'PALMIER', 'PANIER', 'PAON', 'PERROQUET', 'PHOQUE', 'PINCEAU', 'POMPIER', 'RENNE', 'RÉVEIL', 'SANDWICH', 'SUÇON',
  'TÉLÉPHONE', 'TOURNESOL', 'TOURNEVIS', 'TRACTEUR', 'ZÈBRE',
] as const;
const UNE = [
  'MAISON', 'MONTRE', 'LICORNE', 'DOUCHE', 'CAROTTE', 'CERISE', 'CHAISE', 'CLOCHE', 'COURONNE', 'TORTUE', 'BALEINE',
  'BOUCHE', 'SOURIS', 'OREILLE', 'PORTE', 'PIZZA', 'ABEILLE', 'ARAIGNÉE', 'FRAISE', 'AMBULANCE', 'ANCRE',
  'BAIGNOIRE', 'CITROUILLE', 'DINDE', 'ÉCOLE', 'ÉPONGE', 'FENÊTRE', 'FEUILLE', 'FLÛTE', 'GIRAFE', 'GRENOUILLE',
  'HARPE', 'JAMBE', 'LANGUE', 'MANGUE', 'MÉDUSE', 'MITAINE', 'MONTAGNE', 'OIE', 'RÈGLE', 'THÉIÈRE', 'TROMPETTE',
  'USINE', 'SOUPE',
] as const;

/** Every picture that can be shown: the words to read, plus longer words that are only wrong answers. */
export const POOL: readonly Picture[] = [
  ...WORDS,
  ...UN.map((text) => ({ text, article: 'un' as const })),
  ...UNE.map((text) => ({ text, article: 'une' as const })),
  { text: 'NEIGE', article: 'de la' },
];

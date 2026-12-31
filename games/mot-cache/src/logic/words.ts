import PICTURES from './pictures.json';

export type Level = 1 | 2 | 3;
export type WordText = keyof typeof PICTURES;

export interface Segment {
  /** One letter, or letters that make one sound together (CH, OU, EAU, LL). */
  letters: string;
  /** Position of the first letter in the word. */
  start: number;
  /** False when the letters are silent or hard to hear. */
  heard: boolean;
}

export interface Word {
  text: WordText;
  level: Level;
  segments: readonly Segment[];
}

/**
 * `spec` cuts the word into sounds, separated by spaces: "CH A t".
 * Lower case = silent or hard to hear. Only a single upper-case letter can be hidden.
 * The first A of CANARD and PATIN is also in lower case: a wrong vowel there would look like a bad word.
 */
function word(level: Level, text: WordText, spec: string): Word {
  let start = 0;
  const segments = spec.split(' ').map((part) => {
    const segment = { letters: part.toUpperCase(), start, heard: part === part.toUpperCase() };
    start += part.length;
    return segment;
  });
  return { text, level, segments };
}

export const WORDS: readonly Word[] = [
  // Level 1: the first letter is hidden, and clearly heard.
  word(1, 'MOTO', 'M O T O'),
  word(1, 'LUNE', 'L U N e'),
  word(1, 'VÉLO', 'V É L O'),
  word(1, 'BUS', 'B U S'),
  word(1, 'SAC', 'S A C'),
  word(1, 'DODO', 'D O D O'),
  word(1, 'DENT', 'D EN t'),
  word(1, 'FÉE', 'F É e'),
  word(1, 'FLEUR', 'F L EU R'),
  word(1, 'LIT', 'L I t'),
  word(1, 'LION', 'L I ON'),
  word(1, 'LOUP', 'L OU p'),
  word(1, 'NID', 'N I d'),
  word(1, 'NEZ', 'N EZ'),
  word(1, 'MAIN', 'M AIN'),
  word(1, 'PAIN', 'P AIN'),
  word(1, 'PIED', 'P IED'),
  word(1, 'POMME', 'P O MM e'),
  word(1, 'POISSON', 'P OI SS ON'),
  word(1, 'PIZZA', 'P I ZZ A'),
  word(1, 'ROBE', 'R O B e'),
  word(1, 'ROUE', 'R OU e'),
  word(1, 'REQUIN', 'R e QU IN'),
  word(1, 'SAPIN', 'S A P IN'),
  word(1, 'SINGE', 'S IN G e'),
  word(1, 'TOMATE', 'T O M A T e'),
  word(1, 'TOUTOU', 'T OU T OU'),
  word(1, 'TIGRE', 'T I G R e'),
  word(1, 'VACHE', 'V A CH e'),
  word(1, 'BALLON', 'B A LL ON'),
  word(1, 'JAMBE', 'J AM B e'),
  word(1, 'ZÈBRE', 'Z È B R e'),
  word(1, 'AVION', 'A V I ON'),
  word(1, 'ÉCOLE', 'É C O L e'),
  word(1, 'OS', 'O S'),
  // Level 2: one letter anywhere, vowels included.
  word(2, 'LAMA', 'L A M A'),
  word(2, 'KOALA', 'K OA L A'),
  word(2, 'KIWI', 'K I w I'),
  word(2, 'CACA', 'C A C A'),
  word(2, 'TACO', 'T A C O'),
  word(2, 'YOYO', 'y O y O'),
  word(2, 'BOL', 'B O L'),
  word(2, 'VER', 'V E R'),
  word(2, 'DÉ', 'D É'),
  word(2, 'CLÉ', 'C L É'),
  word(2, 'ÂNE', 'Â N e'),
  word(2, 'RIZ', 'R I z'),
  word(2, 'MICRO', 'M I C R O'),
  word(2, 'MÉTRO', 'M É T R O'),
  word(2, 'PIANO', 'P IA N O'),
  word(2, 'CACTUS', 'C A C T U S'),
  word(2, 'ROBOT', 'R O B O t'),
  word(2, 'PATATE', 'P A T A T e'),
  word(2, 'BANANE', 'B A N A N e'),
  word(2, 'CRABE', 'C R A B e'),
  word(2, 'LIVRE', 'L I V R e'),
  word(2, 'BALLE', 'B A LL e'),
  word(2, 'TARTE', 'T A R T e'),
  word(2, 'PELLE', 'P E LL e'),
  word(2, 'PORTE', 'P O R T e'),
  word(2, 'OURS', 'OU R S'),
  word(2, 'POULE', 'P OU L e'),
  word(2, 'SOUPE', 'S OU P e'),
  word(2, 'BOUCHE', 'B OU CH e'),
  word(2, 'CHAT', 'CH A t'),
  word(2, 'LAPIN', 'L A P IN'),
  word(2, 'PANDA', 'P AN D A'),
  word(2, 'MOUTON', 'M OU T ON'),
  word(2, 'MAISON', 'M AI S ON'),
  word(2, 'SOURIS', 'S OU R I s'),
  word(2, 'BISOU', 'B I S OU'),
  word(2, 'HIBOU', 'h I B OU'),
  word(2, 'BALAI', 'B A L AI'),
  word(2, 'PATIN', 'P a T IN'),
  word(2, 'RUBAN', 'R U B AN'),
  word(2, 'CANARD', 'C a N A R d'),
  word(2, 'RENARD', 'R e N A R d'),
  word(2, 'BATEAU', 'B A T EAU'),
  word(2, 'GÂTEAU', 'G Â T EAU'),
  word(2, 'CADEAU', 'C A D EAU'),
  word(2, 'FUSÉE', 'F U S É e'),
  word(2, 'NUAGE', 'N U A G e'),
  word(2, 'SOLEIL', 'S O L EIL'),
  word(2, 'ÉTOILE', 'É T OI L e'),
  word(2, 'POIRE', 'P OI R e'),
  word(2, 'TRAIN', 'T R AIN'),
  word(2, 'TENTE', 'T EN T e'),
  word(2, 'CHAISE', 'CH AI S e'),
  word(2, 'CLOCHE', 'C L O CH e'),
  word(2, 'COCHON', 'C O CH ON'),
  word(2, 'FRAISE', 'F R AI S e'),
  word(2, 'OEUF', 'OEU F'),
  word(2, 'COEUR', 'C OEU R'),
  word(2, 'BOUGIE', 'B OU G I e'),
  word(2, 'CHÂTEAU', 'CH Â T EAU'),
  word(2, 'PAPILLON', 'P A P ILL ON'),
  word(2, 'ABEILLE', 'A B EILLE'),
  // Level 3: two letters, never side by side.
  word(3, 'TORTUE', 'T O R T U e'),
  word(3, 'ARBRE', 'A R B R e'),
  word(3, 'MONTRE', 'M ON T R e'),
  word(3, 'CERISE', 'C e R I S e'),
  word(3, 'CITRON', 'C I T R ON'),
  word(3, 'GIRAFE', 'G I R A F e'),
  word(3, 'CASTOR', 'C A S T O R'),
  word(3, 'CHEVAL', 'CH e V A L'),
  word(3, 'DRAGON', 'D R A G ON'),
  word(3, 'VIOLON', 'V IO L ON'),
  word(3, 'GUITARE', 'GU I T A R e'),
  word(3, 'CAROTTE', 'C A R O TT e'),
  word(3, 'FROMAGE', 'F R O M A G e'),
  word(3, 'FENÊTRE', 'F e N Ê T R e'),
  word(3, 'BALEINE', 'B A L EI N e'),
  word(3, 'MÉDUSE', 'M É D U S e'),
  word(3, 'SIRÈNE', 'S I R È N e'),
  word(3, 'LICORNE', 'L I C O R N e'),
  word(3, 'LÉZARD', 'L É Z A R d'),
  word(3, 'ANANAS', 'A N A N A s'),
  word(3, 'BISCUIT', 'B I S C UI t'),
  word(3, 'BIBERON', 'B I B e R ON'),
  word(3, 'MARTEAU', 'M A R T EAU'),
  word(3, 'MANTEAU', 'M AN T EAU'),
  word(3, 'FOULARD', 'F OU L A R d'),
  word(3, 'MITAINE', 'M I T AI N e'),
  word(3, 'FAMILLE', 'F A M ILL e'),
  word(3, 'PALMIER', 'P A L M IER'),
  word(3, 'POPCORN', 'P O P C O R N'),
  word(3, 'COURONNE', 'C OU R O NN e'),
  word(3, 'HÉRISSON', 'h É R I SS ON'),
  word(3, 'ESCARGOT', 'E S C A R G O t'),
  word(3, 'TRACTEUR', 'T R A C T EU R'),
  word(3, 'TROMPETTE', 'T R OM P E TT e'),
  word(3, 'TÉLÉPHONE', 'T É L É PH O N e'),
  word(3, 'DINOSAURE', 'D I N O S AU R e'),
  word(3, 'CROCODILE', 'C R O C O D I L e'),
  word(3, 'AMBULANCE', 'AM B U L AN C e'),
  word(3, 'PERROQUET', 'P E RR O QU ET'),
  word(3, 'ARAIGNÉE', 'A R AI GN É e'),
];

export function pictureOf(word: Word): string {
  return PICTURES[word.text];
}

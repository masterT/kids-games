import PICTURES from './pictures.json';

export type Level = 1 | 2 | 3;

export interface Segment {
  /** One letter or a digraph, as written in the word. */
  letters: string;
  /** What the voice says for this sound, or null when the letters are silent. */
  sound: string | null;
}

export interface Picture {
  text: keyof typeof PICTURES;
  article: 'un' | 'une' | 'du' | 'de la';
}

/** A word she reads. */
export interface Word extends Picture {
  level: Level;
  segments: readonly Segment[];
}

/**
 * `spec` is reviewed by a parent: "letters:sound" pairs, "-" for silent letters.
 * The voice reads a lone consonant as its letter name, hence "me" for M or "beu" for B.
 * "hé", "haie", "hein" and "oie" are real words that sound exactly like É, È, IN and OI.
 */
function word(level: Level, article: Word['article'], text: Word['text'], spec: string): Word {
  const segments = spec.split(' ').map((pair) => {
    const [letters = '', sound = ''] = pair.split(':');
    return { letters, sound: sound === '-' ? null : sound };
  });
  return { text, level, article, segments };
}

export const WORDS: readonly Word[] = [
  // Level 1: every letter is heard.
  word(1, 'une', 'MOTO', 'M:me O:o T:te O:o'),
  word(1, 'un', 'VÉLO', 'V:veu É:hé L:le O:o'),
  word(1, 'un', 'LAMA', 'L:le A:a M:me A:a'),
  word(1, 'un', 'DÉ', 'D:de É:hé'),
  word(1, 'un', 'CACA', 'C:que A:a C:que A:a'),
  word(1, 'un', 'TACO', 'T:te A:a C:que O:o'),
  word(1, 'un', 'BUS', 'B:beu U:u S:se'),
  word(1, 'un', 'SAC', 'S:se A:a C:que'),
  word(1, 'un', 'OS', 'O:o S:se'),
  word(1, 'un', 'BOL', 'B:beu O:o L:le'),
  word(1, 'un', 'VER', 'V:veu E:haie R:reu'),
  word(1, 'un', 'COQ', 'C:que O:o Q:que'),
  word(1, 'un', 'KIWI', 'K:que I:i W:ou I:i'),
  word(1, 'un', 'KOALA', 'K:que O:o A:a L:le A:a'),
  word(1, 'un', 'PIANO', 'P:peu I:i A:a N:ne O:o'),
  word(1, 'une', 'RADIO', 'R:reu A:a D:de I:i O:o'),
  word(1, 'un', 'MICRO', 'M:me I:i C:que R:reu O:o'),
  word(1, 'un', 'KIMONO', 'K:que I:i M:me O:o N:ne O:o'),
  word(1, 'un', 'STYLO', 'S:se T:te Y:i L:le O:o'),
  word(1, 'un', 'FIL', 'F:feu I:i L:le'),
  word(1, 'un', 'MÉTRO', 'M:me É:hé T:te R:reu O:o'),
  word(1, 'un', 'CACTUS', 'C:que A:a C:que T:te U:u S:se'),
  // Level 2: a silent ending, or one easy digraph.
  word(2, 'une', 'LUNE', 'L:le U:u N:ne E:-'),
  word(2, 'une', 'ROBE', 'R:reu O:o B:beu E:-'),
  word(2, 'un', 'ÂNE', 'Â:a N:ne E:-'),
  word(2, 'une', 'CLÉ', 'C:que L:le É:hé'),
  word(2, 'une', 'FÉE', 'F:feu É:hé E:-'),
  word(2, 'un', 'NID', 'N:ne I:i D:-'),
  word(2, 'une', 'AUTO', 'AU:au T:te O:o'),
  word(2, 'un', 'LOUP', 'L:le OU:ou P:-'),
  word(2, 'une', 'ROUE', 'R:reu OU:ou E:-'),
  word(2, 'un', 'ROBOT', 'R:reu O:o B:beu O:o T:-'),
  word(2, 'une', 'TOMATE', 'T:te O:o M:me A:a T:te E:-'),
  word(2, 'une', 'BANANE', 'B:beu A:a N:ne A:a N:ne E:-'),
  word(2, 'un', 'TIGRE', 'T:te I:i G:gue R:reu E:-'),
  word(2, 'un', 'CRABE', 'C:que R:reu A:a B:beu E:-'),
  word(2, 'une', 'TULIPE', 'T:te U:u L:le I:i P:peu E:-'),
  word(2, 'une', 'PATATE', 'P:peu A:a T:te A:a T:te E:-'),
  word(2, 'une', 'LIME', 'L:le I:i M:me E:-'),
  word(2, 'un', 'LIVRE', 'L:le I:i V:veu R:reu E:-'),
  word(2, 'une', 'BALLE', 'B:beu A:a LL:le E:-'),
  word(2, 'une', 'TARTE', 'T:te A:a R:reu T:te E:-'),
  word(2, 'une', 'PELLE', 'P:peu E:haie LL:le E:-'),
  word(2, 'du', 'RIZ', 'R:reu I:i Z:-'),
  word(2, 'un', 'OURS', 'OU:ou R:reu S:se'),
  // Level 3: digraphs and trickier spellings.
  word(3, 'un', 'PANDA', 'P:peu AN:an D:de A:a'),
  word(3, 'un', 'LION', 'L:le I:i ON:on'),
  word(3, 'une', 'MAIN', 'M:me AIN:hein'),
  word(3, 'du', 'PAIN', 'P:peu AIN:hein'),
  word(3, 'un', 'CHAT', 'CH:cheu A:a T:-'),
  word(3, 'une', 'POULE', 'P:peu OU:ou L:le E:-'),
  word(3, 'une', 'POMME', 'P:peu O:o MM:me E:-'),
  word(3, 'une', 'DENT', 'D:de EN:en T:-'),
  word(3, 'une', 'VACHE', 'V:veu A:a CH:cheu E:-'),
  word(3, 'une', 'TENTE', 'T:te EN:en T:te E:-'),
  word(3, 'un', 'SAPIN', 'S:se A:a P:peu IN:hein'),
  word(3, 'un', 'LAPIN', 'L:le A:a P:peu IN:hein'),
  word(3, 'un', 'NEZ', 'N:ne EZ:hé'),
  word(3, 'une', 'FUSÉE', 'F:feu U:u S:zeu É:hé E:-'),
  word(3, 'un', 'HIBOU', 'H:- I:i B:beu OU:ou'),
  word(3, 'un', 'PATIN', 'P:peu A:a T:te IN:hein'),
  word(3, 'un', 'TAMBOUR', 'T:te AM:an B:beu OU:ou R:reu'),
  word(3, 'une', 'BOUGIE', 'B:beu OU:ou G:jeu I:i E:-'),
  word(3, 'une', 'GUITARE', 'GU:gue I:i T:te A:a R:reu E:-'),
  word(3, 'un', 'RUBAN', 'R:reu U:u B:beu AN:an'),
  word(3, 'un', 'CANARD', 'C:que A:a N:ne A:a R:reu D:-'),
  word(3, 'un', 'MELON', 'M:me E:euh L:le ON:on'),
  word(3, 'un', 'MOUTON', 'M:me OU:ou T:te ON:on'),
  word(3, 'un', 'BALLON', 'B:beu A:a LL:le ON:on'),
  word(3, 'un', 'AVION', 'A:a V:veu I:i ON:on'),
  word(3, 'un', 'TRAIN', 'T:te R:reu AIN:hein'),
  word(3, 'un', 'BATEAU', 'B:beu A:a T:te EAU:o'),
  word(3, 'un', 'GÂTEAU', 'G:gue Â:a T:te EAU:o'),
  word(3, 'un', 'SINGE', 'S:se IN:hein G:jeu E:-'),
  word(3, 'une', 'POIRE', 'P:peu OI:oie R:reu E:-'),
];

export function nameOf(word: Picture): string {
  return `${word.article} ${word.text.toLowerCase()}`;
}

export function pictureOf(word: Picture): string {
  return PICTURES[word.text];
}

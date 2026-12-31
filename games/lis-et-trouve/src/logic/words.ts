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
 * "hé", "haie" and "hein" are real words that sound exactly like É, È and IN.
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
];

export function nameOf(word: Picture): string {
  return `${word.article} ${word.text.toLowerCase()}`;
}

export function pictureOf(word: Picture): string {
  return PICTURES[word.text];
}

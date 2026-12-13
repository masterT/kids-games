import { isBlocked } from '@kids/lexicon-fr';

export type Utterance = { kind: 'word'; text: string } | { kind: 'spelled'; text: string };

/** What "Listen" says: the word itself, or its letters one by one when the word is not child-safe. */
export function readAloud(letters: readonly string[]): Utterance {
  const word = letters.join('');
  return isBlocked(word) ? { kind: 'spelled', text: letters.join(' ') } : { kind: 'word', text: word };
}

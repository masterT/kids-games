import { describe, expect, it } from 'vitest';
import { isBlocked } from '@kids/lexicon-fr';
import PICTURES from '../src/logic/pictures.json';
import { allPictureCodes, pictureFor } from '../src/logic/pictures';
import { readAloud } from '../src/logic/speech';
import { continuations, isWord, WORDS } from '../src/logic/words';

describe('child safety', () => {
  it('has no blocked word in the word list or the pictures', () => {
    expect(WORDS.filter(isBlocked)).toEqual([]);
    expect(Object.keys(PICTURES).filter(isBlocked)).toEqual([]);
  });

  it('never recognizes, suggests or pictures a blocked word', () => {
    const words = ['CON', 'CONTE'];
    expect(isWord(['C', 'O', 'N'], words)).toBe(false);
    expect(continuations(['C', 'O'], words)).toEqual(['N']);
    expect(continuations(['C', 'O'], ['CON'])).toEqual([]);
    expect(pictureFor(['C', 'O', 'N'])).toBeUndefined();
  });

  it('treats body and toilet words like any other word', () => {
    for (const word of ['PÉNIS', 'VULVE', 'FESSES', 'PIPI', 'PROUT']) {
      expect(isWord([...word])).toBe(true);
      expect(readAloud([...word])).toEqual({ kind: 'word', text: word });
    }
  });

  it('spells a blocked word instead of reading it', () => {
    expect(readAloud(['C', 'O', 'N'])).toEqual({ kind: 'spelled', text: 'C O N' });
    expect(readAloud(['C', 'A', 'C', 'A'])).toEqual({ kind: 'word', text: 'CACA' });
  });
});

describe('pictures', () => {
  it('every picture belongs to a known word', () => {
    expect(Object.keys(PICTURES).filter((w) => !WORDS.includes(w))).toEqual([]);
  });

  it('finds the picture of a word', () => {
    expect(pictureFor(['L', 'U', 'N', 'E'])).toBe('1F319');
    expect(pictureFor(['M', 'A', 'M', 'A', 'N'])).toBeUndefined();
    expect(allPictureCodes()).toContain('1F4A9');
  });
});

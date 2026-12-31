import { describe, expect, it } from 'vitest';
import { isBlocked, normalize } from '@kids/lexicon-fr';
import { replaceAt, wrongLetters } from '../src/logic/letters';
import { buildDeck, buildRound, gapChoices, restoreDeck } from '../src/logic/rounds';
import { WORDS, type Word } from '../src/logic/words';
import { seededRng } from './seededRng';

const SEEDS = 200;
const EACH_WORD = WORDS.map((w) => [w.text, w] as const);
const roundsOf = (word: Word) => Array.from({ length: SEEDS }, (_, i) => buildRound(word, seededRng(i + 1)));
const isVowel = (letter: string) => 'AEIOU'.includes(normalize(letter));

function find(text: string): Word {
  const word = WORDS.find((w) => w.text === text);
  if (!word) throw new Error(`${text} missing`);
  return word;
}
const wrongAt = (text: string, index: number) => wrongLetters(find(text), index, [index]);

/** Wrong tiles that would sound right, by hidden letter. */
const SAME_SOUND: Record<string, string> = { C: 'KQSÇ', K: 'CQ', S: 'CÇZ', Z: 'SCÇ', G: 'J', J: 'G' };

describe.each(EACH_WORD)('%s', (_text, word) => {
  const rounds = roundsOf(word);

  it('hides the first letter at level 1, one letter at level 2, two separate letters at level 3', () => {
    for (const gaps of gapChoices(word)) {
      expect(gaps).toHaveLength(word.level === 3 ? 2 : 1);
      if (word.level === 1) expect(gaps).toEqual([0]);
      if (word.level === 3) expect((gaps[1] ?? 0) - (gaps[0] ?? 0)).toBeGreaterThan(1);
    }
  });

  it('shows three distinct tiles with exactly one right letter, vowels with vowels', () => {
    for (const { steps } of rounds) {
      for (const { index, letter, tiles } of steps) {
        expect(letter).toBe(word.text[index]);
        expect(new Set(tiles.map(normalize)).size).toBe(3);
        expect(tiles.filter((tile) => tile === letter)).toHaveLength(1);
        expect(tiles.every((tile) => isVowel(tile) === isVowel(letter))).toBe(true);
      }
    }
  });

  it('never offers a wrong letter that sounds right', () => {
    for (const { steps } of rounds) {
      for (const { letter, tiles } of steps) {
        expect(tiles.filter((tile) => (SAME_SOUND[letter] ?? '').includes(tile))).toEqual([]);
      }
    }
  });

  it('never offers the letter of the other gap', () => {
    for (const { steps } of rounds) {
      for (const step of steps) {
        const others = steps.filter((s) => s !== step).map((s) => s.letter);
        expect(step.tiles.filter((tile) => others.includes(tile))).toEqual([]);
      }
    }
  });

  it('never spells a blocked word, whatever tiles are put in the gaps', () => {
    for (const gaps of gapChoices(word)) {
      const spellings = gaps.reduceRight(
        (texts, index) => {
          const tiles = ['', word.text[index] ?? '', ...wrongLetters(word, index, gaps)];
          expect(tiles.length).toBeGreaterThanOrEqual(4);
          // From the last gap to the first, so that an empty gap does not move the other one.
          return texts.flatMap((text) => tiles.map((tile) => replaceAt(text, index, tile)));
        },
        [word.text as string],
      );
      expect(spellings.filter(isBlocked)).toEqual([]);
    }
  });

  it('uses every possible gap over time, and puts the right tile in every position', () => {
    const used = new Set(rounds.map((r) => r.steps.map((s) => s.index).join()));
    expect(used.size).toBe(gapChoices(word).length);
    const positions = new Set(rounds.map((r) => r.steps[0]?.tiles.indexOf(r.steps[0].letter)));
    expect(positions.size).toBe(3);
  });
});

describe('wrong letters', () => {
  it('avoids S against T before I or U, which sound like "ts" in Québec', () => {
    expect(wrongAt('TIGRE', 0)).not.toContain('S');
    expect(wrongAt('SAPIN', 0)).toContain('T');
  });

  it('avoids close sounds at level 1 only', () => {
    expect(wrongAt('PAIN', 0)).not.toContain('B');
    expect(wrongAt('PATIN', 0)).toContain('B');
  });

  it('refuses a letter that would spell a blocked word', () => {
    const word: Word = {
      text: 'BOL',
      level: 2,
      segments: [...'COL'].map((letters, start) => ({ letters, start, heard: true })),
    };
    expect(wrongLetters({ ...word, text: 'COL' as Word['text'] }, 1, [1])).toEqual(['A', 'E', 'I']);
    expect(wrongLetters({ ...word, text: 'BOL' }, 1, [0, 1])).not.toContain('U');
  });
});

describe('deck', () => {
  it('deals every word once, easiest first', () => {
    const deck = buildDeck(WORDS, seededRng(42));
    expect(new Set(deck).size).toBe(WORDS.length);
    expect(deck.map((w) => w.level)).toEqual(deck.map((w) => w.level).sort());
  });

  it('goes on with the words left from last time, skipping unknown ones', () => {
    expect(restoreDeck(['LUNE', 'XYZ', 'MOTO'], WORDS).map((w) => w.text)).toEqual(['LUNE', 'MOTO']);
    expect(restoreDeck([''], WORDS)).toEqual([]);
  });
});

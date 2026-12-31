import { describe, expect, it, vi } from 'vitest';
import { en, fr } from '../src/i18n';
import { POOL } from '../src/logic/distractors';
import { foundLines, helpLines, instructionLines, maySay, otherPictureLines, reveals } from '../src/logic/narration';
import { canShareRound } from '../src/logic/rounds';
import { WORDS } from '../src/logic/words';

// The kit loads Phaser, which needs a browser. Only the catalogs matter here.
vi.hoisted(() => vi.stubGlobal('window', { location: { search: '' } }));
vi.mock('@kids/kit', () => ({ createI18n: () => ({ t: () => '' }), resolveLocale: () => 'fr' }));

const SPOKEN = ['readTheWord', 'starHint', 'helpHint', 'nextWord', 'lookAgain'] as const;

/** Words that sound like one of ours. LIT is not in the list because "Lis" sounds the same. */
const HOMOPHONES = [
  'des', 'vert', 'verts', 'vers', 'verre', 'dans', 'pin', 'peint', 'né', 'née', 'roux', 'os', 'eau', 'coque',
  'clef', 'sacs', 'mains', 'pains', 'tante', 'fées', 'chats', 'nids', 'ni', 'lits', 'lit',
  'bal', 'pèle', 'ri', 'rit', 'rie', 'fils', 'livres', 'limes',
];

describe.each([['fr', fr], ['en', en]] as const)('narration (%s)', (_locale, messages) => {
  it('never says the target before it is found', () => {
    for (const target of WORDS) {
      const lines = [
        ...instructionLines(...SPOKEN.map((key) => messages[key])),
        ...helpLines(target),
        ...POOL.filter((w) => canShareRound(target, w)).flatMap((w) =>
          otherPictureLines(w, messages.thatIs, messages.lookAgain),
        ),
      ];
      expect(lines.filter((line) => reveals(line.text, target)).map((l) => l.text)).toEqual([]);
    }
  });

  it('says the word once found', () => {
    for (const word of WORDS) {
      for (const text of [messages.bravo, messages.foundAfterMiss]) {
        const lines = foundLines(word, text);
        expect(lines.some((l) => reveals(l.text, word))).toBe(true);
        expect(lines.every((l) => maySay(l, word, true))).toBe(true);
      }
    }
  });
});

it('has no homophone of a target in the French instructions', () => {
  const spoken = SPOKEN.flatMap((key) => fr[key].toLowerCase().split(/[^\p{L}]+/u));
  expect(spoken.filter((w) => HOMOPHONES.includes(w))).toEqual([]);
});

it('blocks a line that would give the answer away', () => {
  const [word] = WORDS;
  if (!word) throw new Error('no words');
  const [line] = foundLines(word, fr.bravo);
  if (!line) throw new Error('no line');
  expect(maySay(line, word, false)).toBe(false);
});

it('sounds a word out in order, silent letters with no sound', () => {
  const lune = WORDS.find((w) => w.text === 'LUNE');
  if (!lune) throw new Error('LUNE missing');
  expect(helpLines(lune).map((l) => [l.segment, l.text])).toEqual([[0, 'le'], [1, 'u'], [2, 'ne'], [3, '']]);
});

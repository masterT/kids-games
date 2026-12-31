import { describe, expect, it, vi } from 'vitest';
import { isBlocked } from '@kids/lexicon-fr';
import { en, fr } from '../src/i18n';
import { totalDuration, wrongLetterLines } from '../src/logic/narration';
import { WORDS } from '../src/logic/words';

// The kit loads Phaser, which needs a browser. Only the catalogs matter here.
vi.hoisted(() => vi.stubGlobal('window', { location: { search: '' } }));
vi.mock('@kids/kit', () => ({ createI18n: () => ({ t: () => '' }), resolveLocale: () => 'fr' }));

describe('narration', () => {
  it('names the wrong letter, says the word, then invites to try again', () => {
    const [word] = WORDS;
    if (!word) throw new Error('no words');
    const lines = wrongLetterLines('B', word, fr.tryAgain);
    expect(lines.map((l) => [l.voice, l.text])).toEqual([['letter', 'B'], ['word', word.text], ['ui', fr.tryAgain]]);
    expect(totalDuration(lines)).toBe(lines.reduce((sum, l) => sum + l.duration, 0));
  });

  it('has no blocked word in the texts', () => {
    const words = [fr, en].flatMap((messages) => Object.values(messages)).flatMap((text) => text.split(/[^\p{L}]+/u));
    expect(words.filter(isBlocked)).toEqual([]);
  });
});

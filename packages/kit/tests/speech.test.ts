import { describe, expect, it, vi } from 'vitest';
import { createSpeech } from '../src/speech';

function fakeSynth() {
  const spoken: { text: string; lang: string; rate: number }[] = [];
  const synth = { cancel: vi.fn(), speak: vi.fn((u: SpeechSynthesisUtterance) => spoken.push({ text: u.text, lang: u.lang, rate: u.rate })) };
  const makeUtterance = (text: string) => ({ text, lang: '', rate: 1 }) as unknown as SpeechSynthesisUtterance;
  return { synth, makeUtterance, spoken };
}

describe('createSpeech', () => {
  it('speaks fr-CA, lowercased, cancelling the previous utterance', () => {
    const f = fakeSynth();
    const speech = createSpeech({ synth: f.synth, makeUtterance: f.makeUtterance });
    speech.sayText('LUNE');
    expect(f.synth.cancel).toHaveBeenCalledOnce();
    expect(f.spoken).toEqual([{ text: 'lune', lang: 'fr-CA', rate: 0.85 }]);
  });

  it('ignores empty text', () => {
    const f = fakeSynth();
    createSpeech({ synth: f.synth, makeUtterance: f.makeUtterance }).sayText('  ');
    expect(f.spoken).toHaveLength(0);
  });

  it('does not throw without speech synthesis', () => {
    const speech = createSpeech({ synth: undefined });
    expect(() => speech.sayLetter('A')).not.toThrow();
  });
});

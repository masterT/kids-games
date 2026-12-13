export interface SpeechOptions {
  lang?: string;
  rate?: number;
  /** Injected in tests; defaults to window.speechSynthesis. */
  synth?: Pick<SpeechSynthesis, 'speak' | 'cancel'> | undefined;
  makeUtterance?: (text: string) => SpeechSynthesisUtterance;
}

export interface Speech {
  /** Says a letter's name ("bé" for B in French). */
  sayLetter(letter: string): void;
  /** Reads any text, made-up words included. */
  sayText(text: string): void;
  isAvailable(): boolean;
}

/** The ONLY access point to the browser's speech synthesis. */
export function createSpeech(options: SpeechOptions = {}): Speech {
  const lang = options.lang ?? 'fr-CA';
  const rate = options.rate ?? 0.85;
  const synth = options.synth ?? (typeof window !== 'undefined' ? window.speechSynthesis : undefined);
  const make = options.makeUtterance ?? ((text: string) => new SpeechSynthesisUtterance(text));

  const say = (text: string): void => {
    if (!synth || text.trim() === '') return;
    const u = make(text);
    u.lang = lang;
    u.rate = rate;
    synth.cancel();
    synth.speak(u);
  };

  return {
    sayLetter: (letter) => say(letter.toLowerCase()),
    sayText: (text) => say(text.toLowerCase()),
    isAvailable: () => synth !== undefined,
  };
}

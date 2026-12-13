export interface SpeechOptions {
  lang?: string;
  rate?: number;
  /** Injection pour les tests ; par défaut window.speechSynthesis. */
  synth?: Pick<SpeechSynthesis, 'speak' | 'cancel'> | undefined;
  makeUtterance?: (text: string) => SpeechSynthesisUtterance;
}

export interface Speech {
  /** Nomme une lettre (« bé » pour B). */
  sayLetter(letter: string): void;
  /** Lit un texte, même un mot inventé. */
  sayText(text: string): void;
  isAvailable(): boolean;
}

/** SEUL point d'accès à la synthèse vocale du navigateur. */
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

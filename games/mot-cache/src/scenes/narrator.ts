import type Phaser from 'phaser';
import { createSpeech } from '@kids/kit';
import { i18n } from '../i18n';
import type { Line } from '../logic/narration';

const SLOW_RATE = 0.5;

export interface Narrator {
  /** Plays lines one after the other. Replaces whatever was playing. */
  play(lines: readonly Line[]): void;
}

/** The only place that speaks. Its timers belong to the scene, so they stop with it. */
export function createNarrator(scene: Phaser.Scene): Narrator {
  const french = createSpeech({ lang: 'fr-CA' });
  const slow = createSpeech({ lang: 'fr-CA', rate: SLOW_RATE });
  const ui = createSpeech({ lang: i18n.speechLang });
  const say: Record<Line['voice'], (text: string) => void> = {
    word: french.sayText,
    slowWord: slow.sayText,
    letter: french.sayLetter,
    ui: ui.sayText,
  };
  let timer: Phaser.Time.TimerEvent | undefined;

  const play: Narrator['play'] = ([line, ...rest]) => {
    timer?.remove();
    if (!line) return;
    say[line.voice](line.text);
    timer = scene.time.delayedCall(line.duration, () => play(rest));
  };
  return { play };
}

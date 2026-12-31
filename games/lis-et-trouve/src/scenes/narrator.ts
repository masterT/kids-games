import type Phaser from 'phaser';
import { createSpeech } from '@kids/kit';
import { i18n } from '../i18n';
import { maySay, type Line } from '../logic/narration';
import type { Word } from '../logic/words';

export interface Narrator {
  /** Plays lines one after the other. Replaces whatever was playing. */
  play(lines: readonly Line[], target: Word, found: boolean): void;
}

/** The only place that speaks. Its timers belong to the scene, so they stop with it. */
export function createNarrator(scene: Phaser.Scene, onSegment: (segment: number | undefined) => void): Narrator {
  const voices = { french: createSpeech({ lang: 'fr-CA' }), ui: createSpeech({ lang: i18n.speechLang }) };
  let timer: Phaser.Time.TimerEvent | undefined;

  const play: Narrator['play'] = (lines, target, found) => {
    timer?.remove();
    const [line, ...rest] = lines;
    onSegment(line?.segment);
    if (!line) return;
    if (maySay(line, target, found)) voices[line.voice].sayText(line.text);
    timer = scene.time.delayedCall(line.duration, () => play(rest, target, found));
  };
  return { play };
}

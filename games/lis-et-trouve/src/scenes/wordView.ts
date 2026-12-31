import type Phaser from 'phaser';
import { DESIGN, toColor } from '@kids/kit';
import type { Word } from '../logic/words';
import { STYLE } from '../style';

const MAX_WIDTH = DESIGN.width - 80;
/** Same gap everywhere, so the spacing does not hint at the digraphs. */
const LETTER_SPACING = 24;

export interface WordView {
  container: Phaser.GameObjects.Container;
  /** Lights up one letter group; undefined puts the whole word back to normal. */
  light(segment: number | undefined): void;
}

export function addWordView(scene: Phaser.Scene, y: number, word: Word): WordView {
  const texts = word.segments.map(({ letters }) =>
    scene.add
      .text(0, 0, letters, {
        fontFamily: STYLE.fontFamily,
        fontSize: '210px',
        fontStyle: 'bold',
        color: STYLE.text,
        letterSpacing: LETTER_SPACING,
      })
      .setOrigin(0.5),
  );
  const width = texts.reduce((sum, text) => sum + text.width + LETTER_SPACING, 0);
  let x = -width / 2;
  const boxes = texts.map((text) => {
    const boxWidth = text.width + LETTER_SPACING;
    text.setX(x + boxWidth / 2);
    x += boxWidth;
    return scene.add.rectangle(text.x, 0, boxWidth, text.height, toColor(STYLE.primary)).setVisible(false);
  });
  const container = scene.add.container(DESIGN.width / 2, y, [...boxes, ...texts]);
  container.setScale(Math.min(1, MAX_WIDTH / width));

  return {
    container,
    light: (segment) =>
      word.segments.forEach(({ sound }, i) => {
        const lit = i === segment;
        const silent = sound === null;
        boxes[i]?.setVisible(lit).setFillStyle(toColor(silent ? STYLE.surfaceShadow : STYLE.primary));
        texts[i]?.setColor(lit ? (silent ? STYLE.textMuted : STYLE.primaryText) : STYLE.text);
      }),
  };
}

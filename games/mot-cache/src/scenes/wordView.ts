import type Phaser from 'phaser';
import { DESIGN, toColor } from '@kids/kit';
import { STYLE } from '../style';

const Y = 635;
const MAX_WIDTH = DESIGN.width - 60;
const FONT_SIZE = 170;
const LETTER_SPACING = 14;
/** Same size for every hidden letter, so the gap gives nothing away. */
const GAP = { width: 140, height: 170 } as const;

export interface WordView {
  container: Phaser.GameObjects.Container;
  /** Highlights the gap she is looking for. */
  focus(index: number): void;
  /** Where a letter is on the screen, and how big it is drawn. */
  place(index: number): { x: number; y: number; fontSize: number };
  /** Shows the right letter in its gap. */
  fill(index: number): void;
}

export function addWordView(scene: Phaser.Scene, text: string, gaps: readonly number[]): WordView {
  const letters = [...text].map((letter, i) =>
    scene.add
      .text(0, 0, letter, { fontFamily: STYLE.fontFamily, fontSize: `${FONT_SIZE}px`, fontStyle: 'bold', color: STYLE.text })
      .setOrigin(0.5)
      .setVisible(!gaps.includes(i)),
  );
  const widths = letters.map((letter, i) => (gaps.includes(i) ? GAP.width : letter.width) + LETTER_SPACING);
  const total = widths.reduce((sum, width) => sum + width, 0);
  let x = -total / 2;
  letters.forEach((letter, i) => {
    const width = widths[i] ?? 0;
    letter.setX(x + width / 2);
    x += width;
  });
  const boxes = new Map(
    gaps.map((index) => [
      index,
      scene.add
        .rectangle(letters[index]?.x ?? 0, 0, GAP.width, GAP.height, toColor(STYLE.surface))
        .setStrokeStyle(6, toColor(STYLE.surfaceShadow)),
    ]),
  );
  const scale = Math.min(1, MAX_WIDTH / total);
  const container = scene.add.container(DESIGN.width / 2, Y, [...boxes.values(), ...letters]).setScale(scale);

  return {
    container,
    focus: (index) => boxes.get(index)?.setStrokeStyle(12, toColor(STYLE.primary)),
    place: (index) => ({ x: container.x + (letters[index]?.x ?? 0) * scale, y: Y, fontSize: FONT_SIZE * scale }),
    fill: (index) => {
      boxes.get(index)?.setVisible(false);
      letters[index]?.setVisible(true);
    },
  };
}

import type Phaser from 'phaser';
import { DESIGN, toColor } from '@kids/kit';
import type { Dir } from '../logic/board';
import { BOARD } from '../style';
import { ARROW_ANGLE } from './art';

const SLOT = 60;
const GAP = 6;

/** The row of arrows she has programmed, lit up one by one while the robot runs. */
export class ProgramStrip {
  private readonly slots: Phaser.GameObjects.Rectangle[];
  private arrows: Phaser.GameObjects.Image[] = [];

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly y: number,
    count: number,
  ) {
    const startX = (DESIGN.width - (count * SLOT + (count - 1) * GAP)) / 2 + SLOT / 2;
    this.slots = Array.from({ length: count }, (_, i) =>
      scene.add.rectangle(startX + i * (SLOT + GAP), y, SLOT, SLOT, toColor(BOARD.slot), 0.6),
    );
  }

  show(program: readonly Dir[]): void {
    this.arrows.forEach((a) => a.destroy());
    this.arrows = program.map((dir, i) =>
      this.scene.add
        .image(this.slots[i]?.x ?? 0, this.y, 'arrow')
        .setDisplaySize(SLOT * 0.8, SLOT * 0.8)
        .setAngle(ARROW_ANGLE[dir]),
    );
    this.highlight(-1);
  }

  highlight(index: number): void {
    this.slots.forEach((slot, i) => slot.setFillStyle(toColor(i === index ? BOARD.slotActive : BOARD.slot), i === index ? 1 : 0.6));
  }
}

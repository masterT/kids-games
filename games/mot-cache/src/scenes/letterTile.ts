import type Phaser from 'phaser';
import { addButton, DESIGN } from '@kids/kit';
import { STYLE } from '../style';

const Y = 890;
/** Well above MIN_TOUCH. */
const SIZE = 206;
const GAP = 20;
const FONT_SIZE = 130;

export type Tile = Phaser.GameObjects.Container;

export function addLetterTiles(scene: Phaser.Scene, letters: readonly string[], onTap: (letter: string, tile: Tile) => void): Tile[] {
  return letters.map((letter, i) => {
    const x = DESIGN.width / 2 + (i - (letters.length - 1) / 2) * (SIZE + GAP);
    const tile = addButton(scene, x, Y, letter, () => onTap(letter, tile), {
      width: SIZE,
      height: SIZE,
      fontSize: FONT_SIZE,
      palette: STYLE,
    });
    return tile;
  });
}

export function wiggle(scene: Phaser.Scene, tile: Tile): void {
  scene.tweens.add({
    targets: tile,
    angle: { from: -6, to: 6 },
    duration: 90,
    yoyo: true,
    repeat: 2,
    onComplete: () => tile.setAngle(0),
  });
}

/** The letter leaves its tile and flies to its place in the word. */
export function flyLetter(
  scene: Phaser.Scene,
  letter: string,
  from: Tile,
  to: { x: number; y: number; fontSize: number },
  onArrival: () => void,
): void {
  const flying = scene.add
    .text(from.x, from.y, letter, {
      fontFamily: STYLE.fontFamily,
      fontSize: `${FONT_SIZE}px`,
      fontStyle: 'bold',
      color: STYLE.text,
    })
    .setOrigin(0.5)
    .setDepth(1);
  scene.tweens.add({
    targets: flying,
    x: to.x,
    y: to.y,
    scale: to.fontSize / FONT_SIZE,
    duration: 450,
    ease: 'Cubic.easeInOut',
    onComplete: () => {
      flying.destroy();
      onArrival();
    },
  });
}

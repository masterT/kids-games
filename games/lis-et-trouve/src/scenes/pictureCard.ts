import type Phaser from 'phaser';
import { toColor } from '@kids/kit';
import { POOL } from '../logic/distractors';
import { pictureOf, type Picture } from '../logic/words';
import { STYLE } from '../style';

/** Well above MIN_TOUCH. */
export const CARD = { width: 212, height: 270 } as const;
const PICTURE_SIZE = 190;
/** Rendered larger than shown, so the found picture stays sharp when it grows. */
const TEXTURE_SIZE = 300;

export function preloadPictures(scene: Phaser.Scene): void {
  for (const word of POOL) {
    const code = pictureOf(word);
    scene.load.svg(`picture-${code}`, `pictures/${code}.svg`, { width: TEXTURE_SIZE, height: TEXTURE_SIZE });
  }
}

export function addPictureCard(
  scene: Phaser.Scene,
  x: number,
  y: number,
  word: Picture,
  onTap: (card: Phaser.GameObjects.Container) => void,
): Phaser.GameObjects.Container {
  const { width, height } = CARD;
  const card = scene.add.container(x, y, [
    scene.add.rectangle(0, 8, width, height, toColor(STYLE.surfaceShadow)),
    scene.add.rectangle(0, 0, width, height, toColor(STYLE.surface)),
    scene.add.image(0, 0, `picture-${pictureOf(word)}`).setDisplaySize(PICTURE_SIZE, PICTURE_SIZE),
  ]);
  card.setSize(width, height).setInteractive({ useHandCursor: true });
  card.on('pointerup', () => onTap(card));
  return card;
}

export function wiggle(scene: Phaser.Scene, card: Phaser.GameObjects.Container): void {
  scene.tweens.killTweensOf(card);
  card.setAngle(0);
  scene.tweens.add({
    targets: card,
    angle: { from: -5, to: 5 },
    duration: 90,
    yoyo: true,
    repeat: 2,
    onComplete: () => card.setAngle(0),
  });
}

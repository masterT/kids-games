import type Phaser from 'phaser';
import { DESIGN, toColor } from '@kids/kit';
import { pictureOf, WORDS, type Word } from '../logic/words';
import { STYLE } from '../style';

const Y = 330;
const CARD_SIZE = 350;
const PICTURE_SIZE = 310;

export function preloadPictures(scene: Phaser.Scene): void {
  for (const word of WORDS) {
    const code = pictureOf(word);
    scene.load.svg(`picture-${code}`, `pictures/${code}.svg`, { width: PICTURE_SIZE, height: PICTURE_SIZE });
  }
}

export function addPicture(scene: Phaser.Scene, word: Word): Phaser.GameObjects.Container {
  return scene.add.container(DESIGN.width / 2, Y, [
    scene.add.rectangle(0, 8, CARD_SIZE, CARD_SIZE, toColor(STYLE.surfaceShadow)),
    scene.add.rectangle(0, 0, CARD_SIZE, CARD_SIZE, toColor(STYLE.surface)),
    scene.add.image(0, 0, `picture-${pictureOf(word)}`),
  ]);
}

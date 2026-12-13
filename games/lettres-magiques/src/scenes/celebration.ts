import type Phaser from 'phaser';
import { DESIGN, toColor } from '@kids/kit';
import { t } from '../i18n';
import { STYLE } from '../style';

export const PICTURE_SIZE = 440;

export function pictureKey(code: string): string {
  return `picture-${code}`;
}

/** Full-screen "real word" moment. Any tap closes it. */
export function showCelebration(scene: Phaser.Scene, word: string, pictureCode: string | undefined): void {
  const cx = DESIGN.width / 2;
  const font = { fontFamily: STYLE.fontFamily, color: STYLE.text, fontStyle: 'bold' };
  const backdrop = scene.add
    .rectangle(cx, DESIGN.height / 2, DESIGN.width, DESIGN.height, toColor(STYLE.surface))
    .setInteractive();
  const parts: Phaser.GameObjects.GameObject[] = [
    backdrop,
    scene.add.text(cx, 200, t('realWord'), { ...font, fontSize: '56px' }).setOrigin(0.5),
    scene.add.text(cx, 1020, word, { ...font, fontSize: '140px' }).setOrigin(0.5),
  ];
  if (pictureCode !== undefined) {
    const picture = scene.add.image(cx, 580, pictureKey(pictureCode)).setScale(0.6);
    scene.tweens.add({ targets: picture, scale: 1, duration: 400, ease: 'Back.easeOut' });
    parts.push(picture);
  }
  const layer = scene.add.container(0, 0, parts).setDepth(10);
  backdrop.once('pointerup', () => layer.destroy());
}

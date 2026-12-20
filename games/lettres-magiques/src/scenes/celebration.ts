import Phaser from 'phaser';
import { DESIGN, toColor } from '@kids/kit';
import DECOR from '../decor.json';
import { t } from '../i18n';
import { pictureFile } from '../logic/pictures';
import { STYLE } from '../style';

const PICTURE_SIZE = 440;
const SANTA_SIZE = 200;

function pictureKey(code: string): string {
  return `picture-${code}`;
}

/** Loads one picture on demand (there are too many to preload on a phone). */
function withPicture(scene: Phaser.Scene, code: string, onReady: (key: string) => void): void {
  const key = pictureKey(code);
  if (scene.textures.exists(key)) {
    onReady(key);
    return;
  }
  const file = `pictures/${pictureFile(code)}`;
  if (file.endsWith('.png')) scene.load.image(key, file);
  else scene.load.svg(key, file, { width: PICTURE_SIZE, height: PICTURE_SIZE });
  scene.load.once(Phaser.Loader.Events.COMPLETE, () => {
    if (scene.textures.exists(key)) onReady(key);
  });
  scene.load.start();
}

/** An image scaled to `size` pixels; returns its full scale. */
function addPicture(scene: Phaser.Scene, key: string, x: number, y: number, size: number): [Phaser.GameObjects.Image, number] {
  const image = scene.add.image(x, y, key);
  return [image, size / Math.max(image.width, image.height)];
}

/**
 * Full-screen "real word" moment, Christmas edition: a gift pops in and opens to reveal the word's picture,
 * and Santa slides in. Any tap closes it.
 */
export function showCelebration(scene: Phaser.Scene, word: string, pictureCode: string | undefined): void {
  const cx = DESIGN.width / 2;
  const font = { fontFamily: STYLE.fontFamily, color: STYLE.text, fontStyle: 'bold' };
  const backdrop = scene.add
    .rectangle(cx, DESIGN.height / 2, DESIGN.width, DESIGN.height, toColor(STYLE.surface))
    .setInteractive();
  const layer = scene.add
    .container(0, 0, [
      backdrop,
      scene.add.text(cx, 200, t('realWord'), { ...font, fontSize: '56px' }).setOrigin(0.5),
      scene.add.text(cx, 1020, word, { ...font, fontSize: '140px' }).setOrigin(0.5),
    ])
    .setDepth(10);
  let open = true;
  backdrop.once('pointerup', () => {
    open = false;
    layer.destroy();
  });

  const reveal = (): void =>
    withPicture(scene, pictureCode ?? DECOR.star, (key) => {
      if (!open) return;
      const [picture, scale] = addPicture(scene, key, cx, 580, PICTURE_SIZE);
      picture.setScale(scale * 0.6);
      layer.add(picture);
      scene.tweens.add({ targets: picture, scale, duration: 400, ease: 'Back.easeOut' });
    });

  withPicture(scene, DECOR.gift, (key) => {
    if (!open) return;
    const [gift, scale] = addPicture(scene, key, cx, 580, PICTURE_SIZE * 0.7);
    gift.setScale(0);
    layer.add(gift);
    scene.tweens.add({
      targets: gift,
      scale,
      duration: 300,
      ease: 'Back.easeOut',
      onComplete: () =>
        scene.tweens.add({
          targets: gift,
          scale: scale * 1.5,
          alpha: 0,
          delay: 250,
          duration: 250,
          onComplete: reveal,
        }),
    });
  });

  withPicture(scene, DECOR.santa, (key) => {
    if (!open) return;
    const [santa, scale] = addPicture(scene, key, 130, DESIGN.height + SANTA_SIZE, SANTA_SIZE);
    santa.setScale(scale);
    layer.add(santa);
    scene.tweens.add({ targets: santa, y: DESIGN.height - 110, duration: 500, ease: 'Back.easeOut' });
  });
}

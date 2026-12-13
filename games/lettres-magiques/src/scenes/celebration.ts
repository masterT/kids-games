import Phaser from 'phaser';
import { DESIGN, toColor } from '@kids/kit';
import { t } from '../i18n';
import { STYLE } from '../style';

const PICTURE_SIZE = 440;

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
  scene.load.svg(key, `pictures/${code}.svg`, { width: PICTURE_SIZE, height: PICTURE_SIZE });
  scene.load.once(Phaser.Loader.Events.COMPLETE, () => {
    if (scene.textures.exists(key)) onReady(key);
  });
  scene.load.start();
}

/** Full-screen "real word" moment. Any tap closes it. */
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
  if (pictureCode === undefined) return;
  withPicture(scene, pictureCode, (key) => {
    if (!open) return;
    const picture = scene.add.image(cx, 580, key).setScale(0.6);
    layer.add(picture);
    scene.tweens.add({ targets: picture, scale: 1, duration: 400, ease: 'Back.easeOut' });
  });
}

import Phaser from 'phaser';
import { addButton, DESIGN } from '@kids/kit';
import { t } from '../i18n';
import { STYLE } from '../style';
import { preloadArt } from './art';
import { SCENES } from './keys';

export class TitleScene extends Phaser.Scene {
  constructor() {
    super(SCENES.title);
  }

  preload(): void {
    preloadArt(this);
  }

  create(): void {
    const cx = DESIGN.width / 2;
    this.add
      .text(cx, 200, t('title'), {
        fontFamily: STYLE.fontFamily,
        fontSize: '68px',
        color: STYLE.text,
        fontStyle: 'bold',
        align: 'center',
        wordWrap: { width: DESIGN.width - 120 },
      })
      .setOrigin(0.5);
    const robot = this.add.image(cx - 90, 620, 'robot').setDisplaySize(340, 340);
    this.add.image(cx + 190, 700, 'flower').setDisplaySize(160, 160);
    this.tweens.add({ targets: robot, angle: { from: -4, to: 4 }, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    addButton(this, cx, 1000, t('play'), () => this.scene.start(SCENES.play), {
      width: 480,
      height: 160,
      fontSize: 64,
      variant: 'primary',
      palette: STYLE,
    });
  }
}

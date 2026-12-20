import Phaser from 'phaser';
import { addButton, DESIGN } from '@kids/kit';
import { t } from '../i18n';
import { STYLE } from '../style';
import { SCENES } from './keys';
import { addSnow } from './snow';

export class TitleScene extends Phaser.Scene {
  constructor() {
    super(SCENES.title);
  }

  create(): void {
    addSnow(this);
    const cx = DESIGN.width / 2;
    this.add
      .text(cx, 420, t('title'), {
        fontFamily: STYLE.fontFamily,
        fontSize: '72px',
        color: STYLE.text,
        fontStyle: 'bold',
        align: 'center',
        wordWrap: { width: DESIGN.width - 120 },
      })
      .setOrigin(0.5);
    addButton(this, cx, 960, t('play'), () => this.scene.start(SCENES.play), {
      width: 480,
      height: 160,
      fontSize: 64,
      variant: 'primary',
      palette: STYLE,
    });
    this.add
      .text(cx, DESIGN.height - 60, t('credits'), { fontFamily: STYLE.fontFamily, fontSize: '24px', color: STYLE.textMuted })
      .setOrigin(0.5);
  }
}

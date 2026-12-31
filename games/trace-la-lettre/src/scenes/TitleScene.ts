import Phaser from 'phaser';
import { addButton, DESIGN, type ButtonOptions } from '@kids/kit';
import { t } from '../i18n';
import type { GlyphSetName } from '../logic/sets';
import { STYLE } from '../style';
import { SCENES } from './keys';

export class TitleScene extends Phaser.Scene {
  constructor() {
    super(SCENES.title);
  }

  create(): void {
    const cx = DESIGN.width / 2;
    this.add
      .text(cx, 260, t('title'), {
        fontFamily: STYLE.fontFamily,
        fontSize: '72px',
        color: STYLE.text,
        fontStyle: 'bold',
        align: 'center',
        wordWrap: { width: DESIGN.width - 120 },
      })
      .setOrigin(0.5);
    // The play scene says which set she picked: speech started here would be cut off by its first words.
    const play = (set: GlyphSetName) => () => this.scene.start(SCENES.play, { set });
    const big: ButtonOptions = { width: 520, height: 260, fontSize: 140, variant: 'primary', palette: STYLE };
    addButton(this, cx, 620, t('letters'), play('uppercase'), big);
    addButton(this, cx, 960, t('digits'), play('digits'), big);
  }
}

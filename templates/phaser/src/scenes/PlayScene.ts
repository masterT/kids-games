import Phaser from 'phaser';
import { addButton, createSpeech, DESIGN } from '@kids/kit';
import { STYLE } from '../style';
import { countTaps } from '../logic/taps';
import { SCENES } from './keys';

export class PlayScene extends Phaser.Scene {
  private taps = 0;

  constructor() {
    super(SCENES.play);
  }

  create(): void {
    const speech = createSpeech();
    const cx = DESIGN.width / 2;
    const label = this.add
      .text(cx, 400, '0', { fontFamily: STYLE.fontFamily, fontSize: '160px', color: STYLE.text })
      .setOrigin(0.5);
    addButton(
      this,
      cx,
      800,
      'Touche-moi',
      () => {
        this.taps = countTaps(this.taps);
        label.setText(String(this.taps));
        speech.sayText(String(this.taps));
      },
      { width: 480, palette: STYLE },
    );
  }
}

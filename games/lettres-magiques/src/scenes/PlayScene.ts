import Phaser from 'phaser';
import { addButton, createSpeech, DESIGN, type Speech } from '@kids/kit';
import { i18n, t } from '../i18n';
import { STYLE } from '../style';
import { pictureFor } from '../logic/pictures';
import { readAloud } from '../logic/speech';
import { suggestTiles } from '../logic/suggest';
import { isWord } from '../logic/words';
import { showCelebration } from './celebration';
import { addIconButton, ICONS, preloadIcons } from './iconButton';
import { SCENES } from './keys';
import { addSnow } from './snow';

const TILE = 150;
const TILE_GAP = 20;
const TILE_ROWS_Y = [860, 1030];

export class PlayScene extends Phaser.Scene {
  private letters: string[] = [];
  private tiles: Phaser.GameObjects.Container[] = [];
  private wordText!: Phaser.GameObjects.Text;
  private speech!: Speech;

  constructor() {
    super(SCENES.play);
  }

  preload(): void {
    preloadIcons(this);
  }

  create(): void {
    addSnow(this);
    this.speech = createSpeech({ lang: i18n.speechLang });
    this.letters = [];
    const cx = DESIGN.width / 2;
    const font = { fontFamily: STYLE.fontFamily, color: STYLE.text, fontStyle: 'bold' };

    this.wordText = this.add
      .text(cx, 280, '', { ...font, fontSize: '120px', align: 'center', wordWrap: { width: DESIGN.width - 80 } })
      .setOrigin(0.5);

    const wide = { width: 660, height: 150, fontSize: 52, palette: STYLE };
    const half = { width: 310, height: 150, fontSize: 34, palette: STYLE };
    addIconButton(this, cx, 480, ICONS.listen, t('listen'), () => this.readWord(), { ...wide, variant: 'primary' });
    addIconButton(this, 190, 660, ICONS.erase, t('erase'), () => this.setLetters(this.letters.slice(0, -1)), half);
    addIconButton(this, 530, 660, ICONS.clearAll, t('clearAll'), () => this.setLetters([]), half);
    addIconButton(this, cx, 1190, ICONS.moreLetters, t('moreLetters'), () => this.renderTiles(), {
      ...wide,
      height: 136,
      fontSize: 44,
    });

    this.setLetters([]);
  }

  private readWord(): void {
    this.speech.sayText(this.letters.length > 0 ? readAloud(this.letters).text : t('pickALetter'));
  }

  private pick(letter: string): void {
    const letters = [...this.letters, letter];
    this.setLetters(letters);
    if (isWord(letters)) {
      this.speech.sayText(t('hoHoHo', { word: letters.join('').toLowerCase() }));
      showCelebration(this, letters.join(''), pictureFor(letters));
    } else {
      this.speech.sayLetter(letter);
    }
  }

  private setLetters(letters: string[]): void {
    this.letters = letters;
    this.wordText.setText(letters.length > 0 ? letters.join('') : '…');
    this.renderTiles();
  }

  private renderTiles(): void {
    this.tiles.forEach((t) => t.destroy());
    const letters = suggestTiles(this.letters, { count: 8, rng: Math.random });
    const startX = (DESIGN.width - (4 * TILE + 3 * TILE_GAP)) / 2 + TILE / 2;
    this.tiles = letters.map((letter, i) =>
      addButton(
        this,
        startX + (i % 4) * (TILE + TILE_GAP),
        TILE_ROWS_Y[Math.floor(i / 4)] ?? 0,
        letter,
        () => this.pick(letter),
        { width: TILE, height: TILE, fontSize: 80, palette: STYLE },
      ),
    );
  }
}

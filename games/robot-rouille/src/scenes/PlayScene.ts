import Phaser from 'phaser';
import { addButton, createSpeech, DESIGN, toColor, type Speech } from '@kids/kit';
import { i18n, t } from '../i18n';
import { STYLE, BOARD } from '../style';
import { DIRS, runProgram, type Dir, type Level } from '../logic/board';
import { generateLevel, MAX_PROGRAM, tierIndex, TIERS } from '../logic/levels';
import { ARROW_ANGLE, preloadArt } from './art';
import { BoardView } from './boardView';
import { ProgramStrip } from './programStrip';
import { loadWon, saveWon } from './progress';
import { SCENES } from './keys';

const BOARD_TOP = 165;
const BOARD_WIDTH = 560;
const ICON = 70;

/** Puts a pictogram left of a kit button's label, so she recognizes it without reading. */
function withIcon(scene: Phaser.Scene, button: Phaser.GameObjects.Container, key: string): void {
  const label = button.list.find((o) => o instanceof Phaser.GameObjects.Text);
  if (!(label instanceof Phaser.GameObjects.Text)) return;
  const total = ICON + 12 + label.width;
  label.setX(total / 2 - label.width / 2);
  button.add(scene.add.image(-total / 2 + ICON / 2, 0, key).setDisplaySize(ICON, ICON));
}

export class PlayScene extends Phaser.Scene {
  /** Current board; read by the e2e check through `?debug`. */
  level!: Level;
  private program: Dir[] = [];
  private running = false;
  private won = 0;
  private board?: BoardView;
  private strip!: ProgramStrip;
  private speech!: Speech;
  private wonText!: Phaser.GameObjects.Text;
  private tierDots: Phaser.GameObjects.Arc[] = [];

  constructor() {
    super(SCENES.play);
  }

  preload(): void {
    preloadArt(this);
  }

  create(): void {
    this.speech = createSpeech({ lang: i18n.speechLang });
    this.won = loadWon();
    this.drawHud();
    this.strip = new ProgramStrip(this, 775, MAX_PROGRAM);
    this.drawControls();
    this.newBoard();
  }

  private drawHud(): void {
    this.add.image(70, 80, 'flower').setDisplaySize(90, 90);
    this.wonText = this.add
      .text(120, 80, '', { fontFamily: STYLE.fontFamily, fontSize: '56px', color: STYLE.text, fontStyle: 'bold' })
      .setOrigin(0, 0.5);
    this.tierDots = TIERS.map((_, i) => this.add.circle(300 + i * 40, 80, 13).setStrokeStyle(3, toColor(STYLE.text)));
    const dice = addButton(this, DESIGN.width - 80, 80, '', () => this.newBoard(), { width: 136, height: 136, palette: STYLE });
    dice.add(this.add.image(0, 0, 'dice').setDisplaySize(100, 100));
  }

  private drawControls(): void {
    const cx = DESIGN.width / 2;
    const half = { width: 310, height: 136, fontSize: 34, palette: STYLE };
    const erase = addButton(this, 190, 900, t('erase'), () => this.setProgram(this.program.slice(0, -1)), half);
    const clear = addButton(this, 530, 900, t('clearAll'), () => this.setProgram([]), half);
    withIcon(this, erase, 'undo');
    withIcon(this, clear, 'trash');
    DIRS.forEach((dir, i) => {
      const button = addButton(this, 105 + i * 170, 1050, '', () => this.addArrow(dir), { width: 150, height: 150, palette: STYLE });
      button.add(this.add.image(0, 0, 'arrow').setDisplaySize(110, 110).setAngle(ARROW_ANGLE[dir]));
    });
    addButton(this, cx, 1200, t('go'), () => this.go(), {
      width: 660,
      height: 136,
      fontSize: 60,
      variant: 'primary',
      palette: STYLE,
    });
  }

  private newBoard(): void {
    if (this.running) return;
    this.board?.destroy();
    this.level = generateLevel(tierIndex(this.won), Math.random);
    this.board = new BoardView(this, this.level, { x: (DESIGN.width - BOARD_WIDTH) / 2, y: BOARD_TOP }, BOARD_WIDTH);
    this.setProgram([]);
    this.updateHud();
    this.speech.sayText(t(this.level.flowers.length > 1 ? 'introMany' : 'introOne'));
  }

  private updateHud(): void {
    this.wonText.setText(String(this.won));
    const tier = tierIndex(this.won);
    this.tierDots.forEach((dot, i) => dot.setFillStyle(toColor(i <= tier ? BOARD.tierOn : BOARD.tierOff)));
  }

  private setProgram(program: Dir[]): void {
    if (this.running) return;
    this.program = program;
    this.strip.show(program);
  }

  private addArrow(dir: Dir): void {
    if (this.running || this.program.length >= MAX_PROGRAM) return;
    this.speech.sayText(t(dir));
    this.setProgram([...this.program, dir]);
  }

  private go(): void {
    const board = this.board;
    if (this.running || !board) return;
    if (this.program.length === 0) {
      this.speech.sayText(t('needArrows'));
      return;
    }
    this.running = true;
    const run = runProgram(this.level, this.program);
    board.play(
      run,
      (i) => this.strip.highlight(i),
      () => {
        if (run.outcome === 'delivered') this.win(board);
        else this.retry(board, run.outcome === 'bumped' ? 'bumped' : 'unfinished');
      },
    );
  }

  private win(board: BoardView): void {
    const tierBefore = tierIndex(this.won);
    this.won += 1;
    saveWon(this.won);
    this.updateHud();
    const levelUp = tierIndex(this.won) > tierBefore;
    this.speech.sayText(levelUp ? `${t('thanks')} ${t('levelUp')}` : t('thanks'));
    board.celebrate(() => {
      this.running = false;
      this.newBoard();
    });
  }

  private retry(board: BoardView, reason: 'bumped' | 'unfinished'): void {
    this.speech.sayText(t(reason));
    board.shrug(() =>
      this.time.delayedCall(500, () => {
        board.reset();
        this.strip.highlight(-1);
        this.running = false;
      }),
    );
  }
}

import Phaser from 'phaser';
import { createSpeech, DESIGN, type Speech } from '@kids/kit';
import { i18n, t } from '../i18n';
import type { Point } from '../logic/geometry';
import { layoutGlyph } from '../logic/glyphs';
import { GLYPH_SETS, type GlyphSetName } from '../logic/sets';
import { isComplete, TOLERANCE, TRACE_START, traceTo, type Trace } from '../logic/trace';
import { GlyphView } from './glyphView';
import { addIconButton, type Icon } from './hud';
import { Ink } from './ink';
import { SCENES } from './keys';
import { createPenInput, type PenInput, type PenSample } from './penInput';

/** Buttons live above this line, away from a resting palm; everything below is for drawing. */
const PAPER_TOP = 180;
const GLYPH_BOX = { x: 76, y: 280, width: DESIGN.width - 152, height: 860 };
const NEXT_DELAY = 2800;
/** A palm, a pen and a tap can touch at once; the kit only prepares two pointers. */
const POINTERS = 6;

const WORDS = {
  uppercase: { intro: 'introLetters', name: 'letter' },
  digits: { intro: 'introDigits', name: 'digit' },
} as const satisfies Record<GlyphSetName, object>;

export class PlayScene extends Phaser.Scene {
  /** Current glyph on screen; read by the e2e check through `?debug`. */
  paths: Point[][] = [];
  trace: Trace = TRACE_START;
  index = 0;
  private set: GlyphSetName = 'uppercase';
  private last: Point | null = null;
  private view!: GlyphView;
  private ink!: Ink;
  private pen!: PenInput;
  private speech!: Speech;
  private nextTimer?: Phaser.Time.TimerEvent | undefined;

  constructor() {
    super(SCENES.play);
  }

  init(data: { set: GlyphSetName }): void {
    this.set = data.set;
  }

  create(): void {
    this.speech = createSpeech({ lang: i18n.speechLang });
    const missing = POINTERS - this.input.manager.pointersTotal;
    if (missing > 0) this.input.addPointer(missing);
    this.view = new GlyphView(this, () => {
      this.ink = new Ink(this);
    });
    this.drawHud();
    this.pen = createPenInput(this.game.canvas, {
      isPaper: (p) => p.y > PAPER_TOP,
      onStart: (sample, dropPrevious) => this.startLine(sample, dropPrevious),
      onDraw: (sample) => this.drawLine(sample),
      onEnd: () => {
        this.last = null;
      },
    });
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.pen.destroy());
    this.showGlyph(0);
    this.speech.sayText(`${t(WORDS[this.set].intro)} ${this.nameOfGlyph()} ${t('howTo')}`);
  }

  override update(): void {
    this.ink.flush();
  }

  private drawHud(): void {
    const buttons: [Icon, () => void][] = [
      ['home', () => this.scene.start(SCENES.title)],
      ['previous', () => this.goTo(this.index - 1)],
      ['listen', () => this.speech.sayText(this.nameOfGlyph())],
      ['next', () => this.goTo(this.index + 1)],
    ];
    buttons.forEach(([icon, onTap], i) => {
      addIconButton(this, 96 + i * 176, 90, icon, () => {
        if (this.pen.canTap()) onTap();
      });
    });
  }

  private nameOfGlyph(): string {
    return t(WORDS[this.set].name, { name: GLYPH_SETS[this.set][this.index]?.name ?? '' });
  }

  private goTo(index: number): void {
    this.showGlyph(index);
    this.speech.sayText(this.nameOfGlyph());
  }

  private showGlyph(index: number): void {
    this.nextTimer?.remove();
    this.nextTimer = undefined;
    const glyphs = GLYPH_SETS[this.set];
    this.index = (index + glyphs.length) % glyphs.length;
    const glyph = glyphs[this.index];
    if (!glyph) return;
    this.paths = layoutGlyph(glyph, GLYPH_BOX);
    this.trace = TRACE_START;
    // A pen still down from the previous glyph has to be lifted first.
    this.last = null;
    this.ink.clear();
    this.view.show(this.paths, this.trace);
  }

  private startLine(sample: PenSample, dropPrevious: boolean): void {
    if (dropPrevious) this.ink.dropLast();
    this.ink.start(sample);
    this.follow(null, sample);
  }

  private drawLine(sample: PenSample): void {
    if (!this.last) return;
    this.ink.draw(sample);
    this.follow(this.last, sample);
  }

  private follow(from: Point | null, sample: PenSample): void {
    this.last = sample;
    if (isComplete(this.paths, this.trace)) return;
    const trace = traceTo(this.paths, this.trace, from, sample, sample.kind === 'pen' ? TOLERANCE.pen : TOLERANCE.finger);
    if (trace === this.trace) return;
    this.trace = trace;
    this.view.update(trace);
    if (isComplete(this.paths, trace)) this.finish();
  }

  private finish(): void {
    this.view.celebrate();
    this.speech.sayText(`${t('bravo')} ${this.nameOfGlyph()}`);
    this.nextTimer = this.time.delayedCall(NEXT_DELAY, () => this.goTo(this.index + 1));
  }
}

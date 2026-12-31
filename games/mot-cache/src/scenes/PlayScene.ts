import Phaser from 'phaser';
import { addButton, DESIGN } from '@kids/kit';
import DECOR from '../decor.json';
import { t } from '../i18n';
import { slowWordLine, totalDuration, uiLines, wordLine, wrongLetterLines, type Line } from '../logic/narration';
import { buildDeck, buildRound, restoreDeck, type Round, type Step } from '../logic/rounds';
import { completesTrophy, retryLater } from '../logic/score';
import { WORDS, type Word } from '../logic/words';
import { STYLE } from '../style';
import { SCENES } from './keys';
import { addLetterTiles, flyLetter, wiggle, type Tile } from './letterTile';
import { createNarrator, type Narrator } from './narrator';
import { addPicture, preloadPictures } from './pictures';
import { loadDeck, loadStars, saveDeck, saveStars } from './progress';
import { addScoreView, preloadScore, type ScoreView } from './scoreView';
import { addWordView, type WordView } from './wordView';

const LISTEN_ICON = 'listen-icon';
/** Rest after a wrong letter: time to listen again, so tapping everything is not faster than thinking. */
const REST_MS = 3000;
const REST_ALPHA = 0.35;

export class PlayScene extends Phaser.Scene {
  private deck: Word[] = [];
  private round!: Round;
  private remaining: Step[] = [];
  private missed = false;
  /** Tiles can be tapped: not resting, and no letter flying. */
  private ready = false;
  private stars = 0;
  private scoreView!: ScoreView;
  private narrator!: Narrator;
  private listenButton!: Phaser.GameObjects.Container;
  private picture: Phaser.GameObjects.Container | undefined;
  private wordView: WordView | undefined;
  private tiles: Tile[] = [];

  constructor() {
    super(SCENES.play);
  }

  preload(): void {
    preloadPictures(this);
    preloadScore(this);
    this.load.svg(LISTEN_ICON, `pictures/${DECOR.help}.svg`, { width: 110, height: 110 });
  }

  create(): void {
    this.deck = restoreDeck(loadDeck(), WORDS);
    this.picture = undefined;
    this.wordView = undefined;
    this.tiles = [];
    this.stars = loadStars();
    this.scoreView = addScoreView(this);
    this.scoreView.show(this.stars);
    this.narrator = createNarrator(this);
    this.listenButton = this.addListenButton();
    this.startRound();
    const { word } = this.round;
    this.narrator.play([...this.questionLines(), ...uiLines(t('starHint'), t('listenHint')), wordLine(word)]);
  }

  private addListenButton(): Phaser.GameObjects.Container {
    const onTap = () => this.narrator.play([slowWordLine(this.round.word)]);
    const button = addButton(this, DESIGN.width / 2, 1120, t('listen'), onTap, {
      width: 520,
      height: 170,
      fontSize: 56,
      palette: STYLE,
    });
    const label = button.list.find((o) => o instanceof Phaser.GameObjects.Text);
    if (label instanceof Phaser.GameObjects.Text) label.setX(65);
    button.add(this.add.image(-165, 0, LISTEN_ICON));
    return button;
  }

  private questionLines(): Line[] {
    const { word, steps } = this.round;
    return [wordLine(word), ...uiLines(steps.length > 1 ? t('askTwo') : t('askOne'))];
  }

  private startRound(): void {
    if (this.deck.length === 0) this.deck = buildDeck(WORDS, Math.random);
    saveDeck(this.deck.map((w) => w.text));
    const word = this.deck.shift();
    if (!word) return;
    this.round = buildRound(word, Math.random);
    this.remaining = [...this.round.steps];
    this.missed = false;
    this.picture?.destroy();
    this.picture = addPicture(this, word);
    this.wordView?.container.destroy();
    this.wordView = addWordView(this, word.text, this.round.steps.map((s) => s.index));
    this.scoreView.show(this.stars);
    this.listenButton.setVisible(true);
    this.showStep();
  }

  private showStep(): void {
    const [step] = this.remaining;
    if (!step) return;
    this.tiles.forEach((tile) => tile.destroy());
    this.wordView?.focus(step.index);
    this.tiles = addLetterTiles(this, step.tiles, (letter, tile) => this.pick(letter, tile, step));
    this.ready = true;
  }

  private pick(letter: string, tile: Tile, step: Step): void {
    if (!this.ready) return;
    this.ready = false;
    if (letter === step.letter) this.placeLetter(tile, step);
    else this.refuse(letter, tile);
  }

  private refuse(letter: string, tile: Tile): void {
    this.missed = true;
    wiggle(this, tile);
    this.narrator.play(wrongLetterLines(letter, this.round.word, t('tryAgain')));
    this.tiles.forEach((other) => other.setAlpha(REST_ALPHA));
    this.time.delayedCall(REST_MS, () => {
      this.ready = true;
      this.tiles.forEach((other) => other.setAlpha(1));
    });
  }

  private placeLetter(tile: Tile, step: Step): void {
    this.remaining.shift();
    const { wordView } = this;
    if (!wordView) return;
    this.tiles.forEach((other) => other.setVisible(false));
    const done = this.remaining.length === 0;
    flyLetter(this, step.letter, tile, wordView.place(step.index), () => {
      wordView.fill(step.index);
      if (!done) this.showStep();
    });
    if (done) this.celebrate(tile);
    else this.narrator.play([...uiLines(t('askNext')), wordLine(this.round.word)]);
  }

  private celebrate(tile: Tile): void {
    this.listenButton.setVisible(false);
    const lines = [wordLine(this.round.word), ...uiLines(this.reward(tile))];
    saveDeck(this.deck.map((w) => w.text));
    this.narrator.play(lines);
    const targets = [this.picture, this.wordView?.container];
    this.tweens.add({ targets, y: '-=20', delay: 450, duration: 200, yoyo: true, repeat: 1 });
    this.time.delayedCall(totalDuration(lines), () => {
      this.startRound();
      this.narrator.play(this.questionLines());
    });
  }

  /** A star only without a single miss. Otherwise the word comes back later, for another chance. */
  private reward(tile: Tile): string {
    if (this.missed) {
      this.deck = retryLater(this.deck, this.round.word);
      return t('foundAfterMiss');
    }
    this.stars += 1;
    saveStars(this.stars);
    this.scoreView.win(this.stars, tile.x, tile.y);
    return completesTrophy(this.stars) ? t('trophyWon') : t('starWon');
  }
}

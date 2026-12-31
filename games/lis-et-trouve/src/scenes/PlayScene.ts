import Phaser from 'phaser';
import { addButton, DESIGN } from '@kids/kit';
import DECOR from '../decor.json';
import { t } from '../i18n';
import { POOL } from '../logic/distractors';
import { foundLines, helpLines, instructionLines, otherPictureLines, totalDuration, type Line } from '../logic/narration';
import { buildDeck, buildRound, restoreDeck, type Round } from '../logic/rounds';
import { completesTrophy, retryLater } from '../logic/score';
import { WORDS, type Picture, type Word } from '../logic/words';
import { STYLE } from '../style';
import { SCENES } from './keys';
import { createNarrator, type Narrator } from './narrator';
import { addPictureCard, CARD, preloadPictures, wiggle } from './pictureCard';
import { loadDeck, loadStars, saveDeck, saveStars } from './progress';
import { addScoreView, preloadScore, type ScoreView } from './scoreView';
import { addWordView, type WordView } from './wordView';

const CARD_GAP = 20;
const CARDS_Y = 690;
const HELP_ICON = 'help-icon';
/** Pause after a wrong picture: time to listen and look again, so tapping everything is not faster than reading. */
const LOOK_AGAIN_MS = 3000;
const PAUSED_ALPHA = 0.35;

export class PlayScene extends Phaser.Scene {
  private deck: Word[] = [];
  private round!: Round;
  private found = false;
  private missed = false;
  private paused = false;
  private stars = 0;
  private scoreView!: ScoreView;
  private wordView: WordView | undefined;
  private cards: Phaser.GameObjects.Container[] = [];
  private helpButton!: Phaser.GameObjects.Container;
  private narrator!: Narrator;

  constructor() {
    super(SCENES.play);
  }

  preload(): void {
    preloadPictures(this);
    preloadScore(this);
    this.load.svg(HELP_ICON, `pictures/${DECOR.help}.svg`, { width: 110, height: 110 });
  }

  create(): void {
    this.deck = restoreDeck(loadDeck(), WORDS);
    this.cards = [];
    this.wordView = undefined;
    this.stars = loadStars();
    this.scoreView = addScoreView(this);
    this.narrator = createNarrator(this, (segment) => this.wordView?.light(segment));
    this.helpButton = this.addHelpButton();
    this.startRound(instructionLines(t('readTheWord'), t('starHint'), t('helpHint')));
  }

  private addHelpButton(): Phaser.GameObjects.Container {
    const button = addButton(
      this,
      DESIGN.width / 2,
      1040,
      t('help'),
      () => {
        if (!this.found) this.say(helpLines(this.round.target));
      },
      { width: 520, height: 170, fontSize: 56, palette: STYLE },
    );
    const label = button.list.find((o) => o instanceof Phaser.GameObjects.Text);
    if (label instanceof Phaser.GameObjects.Text) label.setX(65);
    button.add(this.add.image(-165, 0, HELP_ICON));
    return button;
  }

  private startRound(lines: Line[]): void {
    this.wordView?.container.destroy();
    this.cards.forEach((card) => card.destroy());
    if (this.deck.length === 0) this.deck = buildDeck(WORDS, Math.random);
    saveDeck(this.deck.map((w) => w.text));
    const target = this.deck.shift();
    if (!target) return;
    this.round = buildRound(target, POOL, Math.random);
    this.found = false;
    this.missed = false;
    this.paused = false;
    this.scoreView.show(this.stars);
    this.helpButton.setVisible(true);
    this.wordView = addWordView(this, 290, target);
    this.cards = this.round.choices.map((word, i) =>
      addPictureCard(this, DESIGN.width / 2 + (i - 1) * (CARD.width + CARD_GAP), CARDS_Y, word, (card) =>
        this.pick(word, card),
      ),
    );
    this.say(lines);
  }

  private pick(word: Picture, card: Phaser.GameObjects.Container): void {
    if (this.found || this.paused) return;
    if (word === this.round.target) {
      this.celebrate(card);
      return;
    }
    this.missed = true;
    wiggle(this, card);
    this.pauseCards();
    this.say(otherPictureLines(word, t('thatIs'), t('lookAgain')));
  }

  private pauseCards(): void {
    this.paused = true;
    this.cards.forEach((card) => card.setAlpha(PAUSED_ALPHA));
    this.time.delayedCall(LOOK_AGAIN_MS, () => {
      this.paused = false;
      this.cards.forEach((card) => card.setAlpha(1));
    });
  }

  /** A star only for the first tap. After a miss she still finds the word, and it comes back later. */
  private reward(card: Phaser.GameObjects.Container): Line[] {
    const { target } = this.round;
    if (this.missed) {
      this.deck = retryLater(this.deck, target);
      return foundLines(target, t('foundAfterMiss'));
    }
    this.stars += 1;
    saveStars(this.stars);
    this.scoreView.win(this.stars, card.x, card.y);
    const prize = completesTrophy(this.stars) ? t('trophyWon') : t('starWon');
    return [...foundLines(target, t('bravo')), ...instructionLines(prize)];
  }

  private celebrate(card: Phaser.GameObjects.Container): void {
    this.found = true;
    this.helpButton.setVisible(false);
    const lines = this.reward(card);
    saveDeck(this.deck.map((w) => w.text));
    this.say(lines);
    this.tweens.killTweensOf(card);
    card.setAngle(0);
    const others = this.cards.filter((c) => c !== card);
    this.tweens.add({ targets: others, alpha: 0, duration: 200 });
    this.children.bringToTop(card);
    this.tweens.add({ targets: card, x: DESIGN.width / 2, y: 800, scale: 2, duration: 450, ease: 'Back.easeOut' });
    this.tweens.add({ targets: this.wordView?.container, y: '-=30', duration: 220, yoyo: true, repeat: 1 });
    this.time.delayedCall(totalDuration(lines), () => this.startRound(instructionLines(t('nextWord'))));
  }

  private say(lines: readonly Line[]): void {
    this.narrator.play(lines, this.round.target, this.found);
  }
}

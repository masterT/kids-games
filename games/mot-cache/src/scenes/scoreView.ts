import type Phaser from 'phaser';
import DECOR from '../decor.json';
import { completesTrophy, scoreOf, STARS_PER_TROPHY } from '../logic/score';
import { STYLE } from '../style';

const Y = 80;
const SIZE = 84;
const STAR_X = 70;
const STAR_GAP = 88;
const TROPHY_X = 565;
const EMPTY_ALPHA = 0.18;
const STAR = 'score-star';
const TROPHY = 'score-trophy';

export interface ScoreView {
  show(total: number): void;
  /** Flies a star from a point to its place, then the trophy if the row is full. */
  win(total: number, fromX: number, fromY: number): void;
}

export function preloadScore(scene: Phaser.Scene): void {
  scene.load.svg(STAR, `pictures/${DECOR.star}.svg`, { width: 200, height: 200 });
  scene.load.svg(TROPHY, `pictures/${DECOR.trophy}.svg`, { width: 200, height: 200 });
}

export function addScoreView(scene: Phaser.Scene): ScoreView {
  const slots = Array.from({ length: STARS_PER_TROPHY }, (_, i) =>
    scene.add.image(STAR_X + i * STAR_GAP, Y, STAR).setDisplaySize(SIZE, SIZE),
  );
  const trophy = scene.add.image(TROPHY_X, Y, TROPHY).setDisplaySize(SIZE, SIZE);
  const count = scene.add
    .text(TROPHY_X + 55, Y, '', { fontFamily: STYLE.fontFamily, fontSize: '56px', fontStyle: 'bold', color: STYLE.text })
    .setOrigin(0, 0.5);

  const show = (total: number): void => {
    const { stars, trophies } = scoreOf(total);
    slots.forEach((slot, i) => slot.setAlpha(i < stars ? 1 : EMPTY_ALPHA));
    trophy.setAlpha(trophies > 0 ? 1 : EMPTY_ALPHA);
    count.setText(trophies > 0 ? String(trophies) : '');
  };

  const popTrophy = (total: number): void => {
    trophy.setAlpha(1);
    count.setText(String(scoreOf(total).trophies));
    const { scale } = trophy;
    scene.tweens.add({ targets: trophy, scale: scale * 1.5, duration: 300, yoyo: true, repeat: 1 });
  };

  const win = (total: number, fromX: number, fromY: number): void => {
    const slot = slots[(total - 1) % STARS_PER_TROPHY];
    if (!slot) return;
    const flying = scene.add.image(fromX, fromY, STAR).setDisplaySize(SIZE * 2, SIZE * 2).setDepth(1);
    scene.tweens.add({
      targets: flying,
      x: slot.x,
      y: slot.y,
      scale: slot.scale,
      angle: 360,
      delay: 500,
      duration: 800,
      ease: 'Cubic.easeInOut',
      onComplete: () => {
        flying.destroy();
        slot.setAlpha(1);
        if (completesTrophy(total)) popTrophy(total);
      },
    });
  };
  return { show, win };
}

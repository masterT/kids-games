import type Phaser from 'phaser';
import { DESIGN, toColor } from '@kids/kit';
import { SNOW_COLOR } from '../style';

const FLAKES = 40;

/** Snow falling forever behind everything else. Call it first in create(). */
export function addSnow(scene: Phaser.Scene): void {
  for (let i = 0; i < FLAKES; i++) {
    const x = Math.random() * DESIGN.width;
    const flake = scene.add.circle(x, -20, 4 + Math.random() * 6, toColor(SNOW_COLOR)).setAlpha(0.85);
    scene.tweens.add({
      targets: flake,
      y: DESIGN.height + 20,
      duration: 6000 + Math.random() * 6000,
      delay: Math.random() * 8000,
      repeat: -1,
    });
    scene.tweens.add({
      targets: flake,
      x: x + 30,
      duration: 1500 + Math.random() * 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }
}

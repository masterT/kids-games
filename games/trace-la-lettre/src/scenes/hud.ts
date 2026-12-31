import type Phaser from 'phaser';
import { addButton, MIN_TOUCH, toColor } from '@kids/kit';
import { STYLE } from '../style';

export type Icon = 'home' | 'listen' | 'previous' | 'next';

/** Our own simple pictograms, about 70 px, centered on (0, 0). */
const DRAW: Record<Icon, (g: Phaser.GameObjects.Graphics) => void> = {
  home: (g) => g.fillTriangle(-42, 0, 0, -40, 42, 0).fillRect(-28, 0, 22, 36).fillRect(6, 0, 22, 36).fillRect(-10, 0, 20, 12),
  listen: (g) => {
    g.fillRect(-40, -14, 20, 28).fillTriangle(-34, 0, 2, -36, 2, 36);
    for (const radius of [20, 38]) g.beginPath().arc(6, 0, radius, -0.8, 0.8).strokePath();
  },
  previous: (g) => g.fillTriangle(-36, 0, 6, -36, 6, 36).fillRect(4, -13, 32, 26),
  next: (g) => g.fillTriangle(36, 0, -6, -36, -6, 36).fillRect(-36, -13, 32, 26),
};

export function addIconButton(scene: Phaser.Scene, x: number, y: number, icon: Icon, onTap: () => void): void {
  const button = addButton(scene, x, y, '', onTap, { width: 150, height: MIN_TOUCH, palette: STYLE });
  const g = scene.add.graphics().fillStyle(toColor(STYLE.primary)).lineStyle(8, toColor(STYLE.primary));
  DRAW[icon](g);
  button.add(g);
}

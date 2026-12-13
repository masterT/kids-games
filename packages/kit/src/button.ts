import Phaser from 'phaser';
import { MIN_TOUCH } from './game';
import type { Palette } from './neutral';

export interface ButtonOptions {
  width?: number;
  height?: number;
  fontSize?: number;
  variant?: 'primary' | 'surface';
  palette: Palette;
}

/** Bouton tactile de base. Refuse les tailles sous MIN_TOUCH. */
export function addButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  label: string,
  onTap: () => void,
  { width = 320, height = MIN_TOUCH, fontSize = 48, variant = 'surface', palette }: ButtonOptions,
): Phaser.GameObjects.Container {
  if (width < MIN_TOUCH || height < MIN_TOUCH) {
    throw new Error(`Bouton « ${label} » trop petit : minimum ${MIN_TOUCH}px.`);
  }
  const fill = variant === 'primary' ? palette.primary : palette.surface;
  const ink = variant === 'primary' ? palette.primaryText : palette.text;
  const shadow = scene.add.rectangle(0, 8, width, height, toColor(palette.surfaceShadow));
  const bg = scene.add.rectangle(0, 0, width, height, toColor(fill));
  const text = scene.add
    .text(0, 0, label, { fontFamily: palette.fontFamily, fontSize: `${fontSize}px`, color: ink, fontStyle: 'bold' })
    .setOrigin(0.5);
  const container = scene.add.container(x, y, [shadow, bg, text]);
  container.setSize(width, height);
  container.setInteractive({ useHandCursor: true });
  container.on('pointerdown', () => container.setScale(0.96));
  container.on('pointerout', () => container.setScale(1));
  container.on('pointerup', () => {
    container.setScale(1);
    onTap();
  });
  return container;
}

export function toColor(hex: string): number {
  return Phaser.Display.Color.HexStringToColor(hex).color;
}

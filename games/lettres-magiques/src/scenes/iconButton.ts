import Phaser from 'phaser';
import { addButton, type ButtonOptions } from '@kids/kit';

/** OpenMoji pictograms vendored in public/icons/, so she can recognize a button without reading. */
export const ICONS = {
  listen: '1F50A',
  erase: '2B05',
  clearAll: '1F5D1',
  moreLetters: '1F500',
} as const;

const ICON_SIZE = 80;
const ICON_GAP = 16;

export function preloadIcons(scene: Phaser.Scene): void {
  for (const code of Object.values(ICONS)) {
    scene.load.svg(`icon-${code}`, `icons/${code}.svg`, { width: ICON_SIZE, height: ICON_SIZE });
  }
}

/** A kit button with a pictogram to the left of its label. */
export function addIconButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  icon: (typeof ICONS)[keyof typeof ICONS],
  label: string,
  onTap: () => void,
  options: ButtonOptions,
): Phaser.GameObjects.Container {
  const button = addButton(scene, x, y, label, onTap, options);
  const text = button.list.find((o) => o instanceof Phaser.GameObjects.Text);
  if (!(text instanceof Phaser.GameObjects.Text)) return button;
  const total = ICON_SIZE + ICON_GAP + text.width;
  const image = scene.add.image(-total / 2 + ICON_SIZE / 2, 0, `icon-${icon}`).setDisplaySize(ICON_SIZE, ICON_SIZE);
  text.setX(total / 2 - text.width / 2);
  button.add(image);
  return button;
}

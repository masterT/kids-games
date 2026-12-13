import Phaser from 'phaser';

/** Résolution de conception, en portrait. Phaser la met à l'échelle (FIT) sur l'écran. */
export const DESIGN = { width: 720, height: 1280 } as const;

/** Taille tactile minimale pour un enfant, en pixels de conception (≈ 72 px CSS sur un téléphone). */
export const MIN_TOUCH = 136;

export interface KidsGameOptions {
  scenes: Phaser.Types.Scenes.SceneType[];
  background: string;
  parent?: string;
}

export function createKidsGame({ scenes, background, parent = 'game' }: KidsGameOptions): Phaser.Game {
  return new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    backgroundColor: background,
    width: DESIGN.width,
    height: DESIGN.height,
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    input: { activePointers: 2 },
    disableContextMenu: true,
    scene: scenes,
  });
}

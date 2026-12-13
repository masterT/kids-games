import Phaser from 'phaser';

/** Portrait design resolution. Phaser scales it to the screen (FIT). */
export const DESIGN = { width: 720, height: 1280 } as const;

/** Minimum touch target for a child, in design pixels (≈ 72 CSS px on a phone). */
export const MIN_TOUCH = 136;

export interface KidsGameOptions {
  scenes: Phaser.Types.Scenes.SceneType[];
  background: string;
  parent?: string;
}

declare global {
  interface Window {
    /** Set only with `?debug`, so tests and devtools can drive the game. */
    kidsGame?: Phaser.Game;
  }
}

export function createKidsGame({ scenes, background, parent = 'game' }: KidsGameOptions): Phaser.Game {
  const game = new Phaser.Game({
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
  if (new URLSearchParams(window.location.search).has('debug')) window.kidsGame = game;
  return game;
}

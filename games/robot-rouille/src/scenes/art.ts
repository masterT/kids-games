import type Phaser from 'phaser';
import arrow from '../../art/arrow.svg?url';
import bush from '../../art/bush.svg?url';
import dice from '../../art/dice.svg?url';
import flower from '../../art/flower.svg?url';
import girl from '../../art/girl.svg?url';
import heart from '../../art/heart.svg?url';
import puddle from '../../art/puddle.svg?url';
import robot from '../../art/robot.svg?url';
import rock from '../../art/rock.svg?url';
import trash from '../../art/trash.svg?url';
import undo from '../../art/undo.svg?url';

/** Our own drawings (art/*.svg), bundled by Vite so the game stays offline. */
const URLS = { arrow, bush, dice, flower, girl, heart, puddle, robot, rock, trash, undo } as const;
export type ArtName = keyof typeof URLS;

const RASTER = 256;

export function preloadArt(scene: Phaser.Scene): void {
  for (const [name, url] of Object.entries(URLS)) {
    if (!scene.textures.exists(name)) scene.load.svg(name, url, { width: RASTER, height: RASTER });
  }
}

export const ARROW_ANGLE = { up: 0, right: 90, down: 180, left: -90 } as const;

import Phaser from 'phaser';
import { DESIGN, toColor } from '@kids/kit';
import { distance } from '../logic/geometry';
import { lineWidth } from '../logic/lineWidth';
import { TRACE } from '../style';
import type { PenSample } from './penInput';

interface InkPoint {
  readonly x: number;
  readonly y: number;
  readonly width: number;
}

const MIN_GAP = 2;
/** Points kept to redraw the texture (after a palm or a lost WebGL context); the oldest lines go first. */
const MAX_POINTS = 8000;
/** How fast the thickness follows the pressure (1 = at once), so it never looks jagged. */
const WIDTH_EASE = 0.25;

/** Her own line, drawn once into a single texture whatever the number of points. */
export class Ink {
  private readonly surface: Phaser.GameObjects.RenderTexture;
  private readonly brush: Phaser.GameObjects.Graphics;
  private lines: InkPoint[][] = [];
  private count = 0;
  private dirty = false;

  constructor(scene: Phaser.Scene) {
    this.surface = scene.add.renderTexture(0, 0, DESIGN.width, DESIGN.height).setOrigin(0);
    this.brush = scene.make.graphics({}, false);
    const { renderer } = scene;
    const redraw = (): void => this.redraw();
    renderer.on(Phaser.Renderer.Events.RESTORE_WEBGL, redraw);
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      renderer.off(Phaser.Renderer.Events.RESTORE_WEBGL, redraw);
      this.brush.destroy();
    });
  }

  start(sample: PenSample): void {
    this.lines.push([]);
    this.add({ x: sample.x, y: sample.y, width: lineWidth(sample.kind, sample.pressure) });
  }

  draw(sample: PenSample): void {
    const last = this.lines.at(-1)?.at(-1);
    if (!last || distance(last, sample) < MIN_GAP) return;
    const width = last.width + (lineWidth(sample.kind, sample.pressure) - last.width) * WIDTH_EASE;
    this.add({ x: sample.x, y: sample.y, width }, last);
  }

  /** Removes the line in progress (it was a palm). */
  dropLast(): void {
    this.count -= this.lines.pop()?.length ?? 0;
    this.redraw();
  }

  clear(): void {
    this.lines = [];
    this.count = 0;
    this.redraw();
  }

  /** Call once per frame: sends the new points to the texture. */
  flush(): void {
    if (!this.dirty) return;
    this.surface.draw(this.brush).render();
    this.brush.clear();
    this.dirty = false;
  }

  private add(point: InkPoint, previous?: InkPoint): void {
    this.lines.at(-1)?.push(point);
    this.count += 1;
    while (this.count > MAX_POINTS && this.lines.length > 1) this.count -= this.lines.shift()?.length ?? 0;
    this.paint(point, previous);
  }

  private paint(point: InkPoint, previous?: InkPoint): void {
    const color = toColor(TRACE.ink);
    if (previous) this.brush.lineStyle(point.width, color).lineBetween(previous.x, previous.y, point.x, point.y);
    this.brush.fillStyle(color).fillCircle(point.x, point.y, point.width / 2);
    this.dirty = true;
  }

  private redraw(): void {
    this.brush.clear();
    this.surface.clear();
    for (const line of this.lines) line.forEach((point, i) => this.paint(point, line[i - 1]));
    this.dirty = true;
  }
}

import Phaser from 'phaser';
import { DESIGN, toColor } from '@kids/kit';
import type { Point } from '../logic/geometry';
import { PATH_STEP } from '../logic/glyphs';
import type { Trace } from '../logic/trace';
import { TRACE } from '../style';

const ROAD_WIDTH = 96;
const STAR_GAP = 70;
const STAR_SIZE = 46;
const ARROW_AHEAD = 88;
const STAR_KEY = 'star';

function makeStarTexture(scene: Phaser.Scene): void {
  if (scene.textures.exists(STAR_KEY)) return;
  const half = STAR_SIZE;
  const points = Array.from({ length: 10 }, (_, i) => {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const radius = i % 2 === 0 ? half * 0.86 : half * 0.42;
    return new Phaser.Math.Vector2(half + Math.cos(angle) * radius, half + Math.sin(angle) * radius);
  });
  const g = scene.make.graphics({ lineJoin: 'round' }, false);
  g.fillStyle(toColor(TRACE.star)).fillPoints(points, true);
  g.lineStyle(5, toColor(TRACE.starEdge)).strokePoints(points, true, true);
  g.generateTexture(STAR_KEY, half * 2, half * 2);
  g.destroy();
}

/** The pale glyph, the dot and arrow showing where to go, and the stars she earns. */
export class GlyphView {
  private readonly road: Phaser.GameObjects.RenderTexture;
  private readonly guide: Phaser.GameObjects.Graphics;
  private readonly starLayer: Phaser.GameObjects.Container;
  private readonly dot: Phaser.GameObjects.Container;
  private readonly arrow: Phaser.GameObjects.Graphics;
  private readonly burst: Phaser.GameObjects.Particles.ParticleEmitter;
  private paths: Point[][] = [];
  private stars: number[] = [];

  /** `addInk` is called between the pale glyph and the stars, so her line is drawn between them. */
  constructor(
    private readonly scene: Phaser.Scene,
    addInk: () => void,
  ) {
    makeStarTexture(scene);
    // Drawn once per glyph into a texture: hundreds of big overlapping circles are slow to redraw every frame.
    this.road = scene.add.renderTexture(0, 0, DESIGN.width, DESIGN.height).setOrigin(0);
    const { renderer } = scene;
    const drawRoad = (): void => this.drawRoad();
    renderer.on(Phaser.Renderer.Events.RESTORE_WEBGL, drawRoad);
    scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => renderer.off(Phaser.Renderer.Events.RESTORE_WEBGL, drawRoad));
    this.guide = scene.add.graphics();
    addInk();
    this.starLayer = scene.add.container(0, 0);
    this.arrow = scene.add.graphics();
    this.arrow.fillStyle(toColor(TRACE.dot)).fillTriangle(-20, -28, 28, 0, -20, 28);
    const halo = scene.add.circle(0, 0, 40, toColor(TRACE.dot), 0.3);
    this.dot = scene.add.container(0, 0, [halo, scene.add.circle(0, 0, 30, toColor(TRACE.dot)).setStrokeStyle(6, toColor(TRACE.guide))]);
    scene.tweens.add({ targets: halo, scale: { from: 1, to: 1.45 }, duration: 650, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    this.burst = scene.add.particles(0, 0, STAR_KEY, {
      emitting: false,
      speed: { min: 180, max: 620 },
      gravityY: 500,
      lifespan: { min: 900, max: 1500 },
      rotate: { min: 0, max: 360 },
      scale: { start: 0.9, end: 0.2 },
      alpha: { start: 1, end: 0, ease: 'Cubic.easeIn' },
    });
  }

  show(paths: Point[][], trace: Trace): void {
    this.paths = paths;
    this.stars = paths.map(() => 0);
    this.scene.tweens.killTweensOf(this.starLayer.list);
    this.starLayer.removeAll(true);
    this.drawRoad();
    this.update(trace);
  }

  update(trace: Trace): void {
    this.paths.forEach((path, i) => {
      if (i < trace.stroke) this.addStars(i, path.length - 1);
      else if (i === trace.stroke) this.addStars(i, trace.index);
    });
    const path = this.paths[trace.stroke];
    this.dot.setVisible(path !== undefined);
    this.arrow.setVisible(path !== undefined);
    this.guide.clear();
    if (!path) return;
    const here = path[trace.index] as Point;
    this.dot.setPosition(here.x, here.y);
    this.placeArrow(path, trace.index);
    this.guide.fillStyle(toColor(TRACE.guide));
    for (let i = trace.index; i < path.length; i += 6) this.guide.fillCircle((path[i] as Point).x, (path[i] as Point).y, 6);
  }

  celebrate(): void {
    const all = this.paths.flat();
    for (let i = 0; i < 6; i++) {
      const p = all[Math.floor((all.length * (i + 0.5)) / 6)];
      if (p) this.burst.explode(10, p.x, p.y);
    }
    this.scene.tweens.add({ targets: this.starLayer.list, angle: 360, duration: 900, ease: 'Cubic.easeInOut' });
  }

  private drawRoad(): void {
    const g = this.scene.make.graphics({}, false).fillStyle(toColor(TRACE.road));
    for (const path of this.paths) {
      path.forEach((p, i) => {
        if (i % 2 === 0 || i === path.length - 1) g.fillCircle(p.x, p.y, ROAD_WIDTH / 2);
      });
    }
    this.road.clear().draw(g).render();
    g.destroy();
  }

  private placeArrow(path: readonly Point[], index: number): void {
    const at = index + ARROW_AHEAD / PATH_STEP;
    const tip = path[Math.round(at)];
    const back = path[Math.round(at) - 3];
    this.arrow.setVisible(tip !== undefined);
    if (tip && back) this.arrow.setPosition(tip.x, tip.y).setRotation(Math.atan2(tip.y - back.y, tip.x - back.x));
  }

  /** One star every STAR_GAP along the stroke, up to the point she reached. */
  private addStars(stroke: number, index: number): void {
    const path = this.paths[stroke] ?? [];
    const total = Math.max(1, Math.round((path.length * PATH_STEP) / STAR_GAP));
    const gap = (path.length - 1) / total;
    for (let n = this.stars[stroke] ?? 0; n <= total && index > 0 && index >= Math.floor(n * gap); n++) {
      const p = path[Math.round(n * gap)] as Point;
      const star = this.scene.add.image(p.x, p.y, STAR_KEY).setDisplaySize(STAR_SIZE, STAR_SIZE);
      this.starLayer.add(star);
      this.scene.tweens.add({ targets: star, scale: { from: 0, to: star.scale }, duration: 260, ease: 'Back.easeOut' });
      this.stars[stroke] = n + 1;
    }
  }
}

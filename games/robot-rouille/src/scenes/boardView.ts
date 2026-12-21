import type Phaser from 'phaser';
import { toColor } from '@kids/kit';
import { same, type Cell, type Level, type Run, type Step } from '../logic/board';
import { BOARD } from '../style';

const STEP_MS = 420;
const CARRIED = 0.32;

/** Draws a board and plays the robot's runs on it. */
export class BoardView {
  private readonly layer: Phaser.GameObjects.Container;
  private readonly robot: Phaser.GameObjects.Container;
  private readonly girl: Phaser.GameObjects.Image;
  private flowers: Phaser.GameObjects.Image[] = [];
  private carried: Phaser.GameObjects.Image[] = [];
  private readonly cell: number;

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly level: Level,
    private readonly origin: Cell,
    width: number,
  ) {
    this.cell = width / level.size;
    this.layer = scene.add.container(0, 0);
    for (let y = 0; y < level.size; y++) {
      for (let x = 0; x < level.size; x++) {
        const color = (x + y) % 2 === 0 ? BOARD.grassLight : BOARD.grassDark;
        const center = this.center({ x, y });
        this.layer.add(scene.add.rectangle(center.x, center.y, this.cell, this.cell, toColor(color)));
      }
    }
    const frame = scene.add.rectangle(origin.x + width / 2, origin.y + width / 2, width, width);
    this.layer.add(frame.setStrokeStyle(6, toColor(BOARD.border)));
    for (const obstacle of level.obstacles) this.layer.add(this.picture(obstacle.kind, obstacle, 0.9));
    this.girl = this.picture('girl', level.girl, 0.95);
    this.robot = scene.add.container(0, 0, [this.picture('robot', { x: 0, y: 0 }, 0.95, { x: 0, y: 0 })]);
    this.layer.add([this.robot, this.girl]);
    this.reset();
  }

  destroy(): void {
    this.layer.destroy();
  }

  /** Puts the robot back at its start and the flowers back in the grass. */
  reset(): void {
    this.flowers.forEach((f) => f.destroy());
    this.carried.forEach((f) => f.destroy());
    this.carried = [];
    this.flowers = this.level.flowers.map((f) => this.picture('flower', f, 0.8));
    this.flowers.forEach((f) => this.layer.addAt(f, this.layer.getIndex(this.robot)));
    const start = this.center(this.level.robot);
    this.robot.setPosition(start.x, start.y).setAngle(0);
  }

  /** Plays the run step by step; onStep highlights the program, onDone gets the outcome. */
  play(run: Run, onStep: (index: number) => void, onDone: () => void): void {
    const next = (index: number): void => {
      const step = run.steps[index];
      if (!step) {
        onDone();
        return;
      }
      onStep(index);
      this.animate(step, () => next(index + 1));
    };
    next(0);
  }

  shrug(onDone: () => void): void {
    this.scene.tweens.add({ targets: this.robot, angle: { from: -12, to: 12 }, duration: 220, yoyo: true, repeat: 2, onComplete: () => {
      this.robot.setAngle(0);
      onDone();
    } });
  }

  /** The flowers fly to the girl, hearts pop, she jumps for joy. */
  celebrate(onDone: () => void): void {
    const target = this.center(this.level.girl);
    this.carried.forEach((flower) => {
      const from = this.robot.getWorldTransformMatrix().transformPoint(flower.x, flower.y);
      this.robot.remove(flower);
      this.layer.add(flower.setPosition(from.x, from.y));
      this.scene.tweens.add({ targets: flower, x: target.x, y: target.y, alpha: 0, duration: 500 });
    });
    this.carried = [];
    this.scene.tweens.add({ targets: this.girl, y: target.y - this.cell * 0.25, duration: 200, yoyo: true, repeat: 3 });
    for (let i = 0; i < 8; i++) {
      const heart = this.picture('heart', this.level.girl, 0.35);
      this.layer.add(heart);
      const angle = (Math.PI * 2 * i) / 8;
      this.scene.tweens.add({
        targets: heart,
        x: target.x + Math.cos(angle) * this.cell * 1.3,
        y: target.y + Math.sin(angle) * this.cell * 1.3,
        alpha: 0,
        duration: 1100,
        ease: 'Cubic.easeOut',
      });
    }
    this.scene.time.delayedCall(1800, onDone);
  }

  private animate(step: Step, onDone: () => void): void {
    if (step.kind === 'bump') {
      const dx = step.dir === 'left' ? -1 : step.dir === 'right' ? 1 : 0;
      const dy = step.dir === 'up' ? -1 : step.dir === 'down' ? 1 : 0;
      this.scene.tweens.add({
        targets: this.robot,
        x: this.robot.x + dx * this.cell * 0.22,
        y: this.robot.y + dy * this.cell * 0.22,
        duration: 140,
        yoyo: true,
        ease: 'Quad.easeOut',
        onComplete: onDone,
      });
      return;
    }
    const cell = this.center(step.at);
    // At the girl, the robot stops in front of her so she stays visible.
    const stop = step.kind === 'deliver' ? 0.35 : 1;
    const to = { x: this.robot.x + (cell.x - this.robot.x) * stop, y: this.robot.y + (cell.y - this.robot.y) * stop };
    this.robot.setScale(step.dir === 'left' ? -1 : 1, 1);
    this.scene.tweens.add({ targets: this.robot, angle: { from: -6, to: 6 }, duration: STEP_MS / 2, yoyo: true });
    this.scene.tweens.add({
      targets: this.robot,
      x: to.x,
      y: to.y,
      duration: STEP_MS,
      ease: 'Sine.easeInOut',
      onComplete: () => {
        this.robot.setAngle(0);
        if (step.kind === 'pick') this.pick(step.at);
        onDone();
      },
    });
  }

  private pick(at: Cell): void {
    const index = this.level.flowers.findIndex((f) => same(f, at));
    this.flowers[index]?.setVisible(false);
    const size = this.cell * CARRIED;
    const flower = this.scene.add
      .image(this.cell * 0.28 + this.carried.length * size * 0.5, -this.cell * 0.3, 'flower')
      .setDisplaySize(size, size);
    this.carried.push(flower);
    this.robot.add(flower);
    this.scene.tweens.add({ targets: flower, scale: { from: flower.scale * 2, to: flower.scale }, duration: 300, ease: 'Back.easeOut' });
  }

  private center(cell: Cell): Cell {
    return { x: this.origin.x + (cell.x + 0.5) * this.cell, y: this.origin.y + (cell.y + 0.5) * this.cell };
  }

  private picture(key: string, cell: Cell, ratio: number, at = this.center(cell)): Phaser.GameObjects.Image {
    const size = this.cell * ratio;
    return this.scene.add.image(at.x, at.y, key).setDisplaySize(size, size);
  }
}

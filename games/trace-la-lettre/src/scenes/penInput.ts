import { DESIGN } from '@kids/kit';
import { ContactFilter, type PointerKind, type Verdict } from '../logic/contacts';
import type { Point } from '../logic/geometry';

export interface PenSample extends Point {
  readonly kind: PointerKind;
  readonly pressure: number;
}

export interface PenHandlers {
  /** Is this point (design px) on the drawing area? */
  isPaper(point: Point): boolean;
  /** `dropPrevious`: the line in progress was a palm, remove it. */
  onStart(sample: PenSample, dropPrevious: boolean): void;
  onDraw(sample: PenSample): void;
  onEnd(): void;
}

export interface PenInput {
  /** Can the contact that was just lifted press a button? */
  canTap(): boolean;
  destroy(): void;
}

/**
 * Pen and finger input for the drawing area, from native PointerEvents: Phaser listens to touch and mouse
 * events, which hide the pen's type and the points between two frames. Call `destroy` on scene shutdown.
 */
export function createPenInput(canvas: HTMLCanvasElement, handlers: PenHandlers): PenInput {
  const filter = new ContactFilter();
  const abort = new AbortController();
  const kindOf = (e: PointerEvent): PointerKind => (e.pointerType === 'pen' || e.pointerType === 'mouse' ? e.pointerType : 'touch');

  const toSample = (e: PointerEvent, rect: DOMRect): PenSample => ({
    x: ((e.clientX - rect.left) / rect.width) * DESIGN.width,
    y: ((e.clientY - rect.top) / rect.height) * DESIGN.height,
    kind: kindOf(e),
    pressure: e.pressure,
  });

  const apply = (verdict: Verdict, e: PointerEvent): void => {
    if (verdict === 'ignore') return;
    if (verdict === 'end') {
      handlers.onEnd();
      return;
    }
    const rect = canvas.getBoundingClientRect();
    if (verdict !== 'draw') {
      handlers.onStart(toSample(e, rect), verdict === 'takeover');
      return;
    }
    // Missing on http (dev server on the local network), and may be empty.
    const coalesced = e.getCoalescedEvents?.() ?? [];
    for (const event of coalesced.length > 0 ? coalesced : [e]) handlers.onDraw(toSample(event, rect));
  };

  const reset = (): void => {
    filter.reset();
    handlers.onEnd();
  };

  // On window, in the capture phase: lifts outside the canvas count, and `canTap` is up to date before Phaser's buttons.
  const options = { capture: true, signal: abort.signal };
  window.addEventListener(
    'pointerdown',
    (e) => {
      const onPaper = e.target === canvas && handlers.isPaper(toSample(e, canvas.getBoundingClientRect()));
      apply(filter.down(e.pointerId, kindOf(e), onPaper, e.timeStamp), e);
    },
    options,
  );
  window.addEventListener('pointermove', (e) => apply(filter.move(e.pointerId, kindOf(e), e.buttons !== 0, e.timeStamp), e), options);
  window.addEventListener('pointerup', (e) => apply(filter.up(e.pointerId, e.timeStamp), e), options);
  window.addEventListener('pointercancel', (e) => apply(filter.up(e.pointerId, e.timeStamp), e), options);
  window.addEventListener('blur', reset, options);
  document.addEventListener('visibilitychange', reset, options);
  // The S Pen button and long presses ask for a menu or a selection.
  for (const type of ['contextmenu', 'selectstart', 'dragstart']) window.addEventListener(type, (e) => e.preventDefault(), options);

  return { canTap: () => filter.canTap(), destroy: () => abort.abort() };
}

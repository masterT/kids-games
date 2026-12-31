export type PointerKind = 'pen' | 'touch' | 'mouse';

/** After the pen lifts, fingers and palm stay ignored this long (ms). */
export const PEN_GRACE = 500;
/** A pen that says nothing for this long no longer blocks fingers (its "up" may have been lost). */
export const PEN_SILENT = 2000;
/** A resting finger (the hand holding the phone) gives way to a new one after this long without moving. */
export const FINGER_IDLE = 400;

/**
 * - `start`: this contact begins a line, what is drawn stays.
 * - `takeover`: the pen begins a line, and the one in progress was a palm: drop it.
 * - `draw`: continues the line. `end`: the line is over. `ignore`: nothing to do.
 */
export type Verdict = 'start' | 'takeover' | 'draw' | 'end' | 'ignore';

interface Contact {
  readonly kind: PointerKind;
  readonly onPaper: boolean;
  /** Touching while the pen was in use: it is a palm, it can't press a button either. */
  palm: boolean;
}

/** Decides which contact draws. One at a time; the pen always wins over fingers. Times in ms. */
export class ContactFilter {
  private readonly contacts = new Map<number, Contact>();
  private active: number | null = null;
  private activeSeen = 0;
  private penTouched = -Infinity;
  private penNear = -Infinity;
  private releasedCanTap = true;

  down(id: number, kind: PointerKind, onPaper: boolean, time: number): Verdict {
    if (this.active === id) this.active = null;
    const contact: Contact = { kind, onPaper, palm: kind !== 'pen' && this.penInUse(time) };
    this.contacts.set(id, contact);
    if (kind === 'pen') {
      this.penTouched = time;
      for (const other of this.contacts.values()) if (other.kind !== 'pen') other.palm = true;
      return onPaper ? this.activate(id, time) : 'ignore';
    }
    const penHovers = time - this.penNear < PEN_GRACE;
    if (!onPaper || contact.palm || penHovers) return 'ignore';
    const other = this.active === null ? undefined : this.contacts.get(this.active);
    if (other && other.kind !== 'pen' && time - this.activeSeen < FINGER_IDLE) return 'ignore';
    return this.activate(id, time);
  }

  /** `pressed` is false for a hovering pen or mouse. */
  move(id: number, kind: PointerKind, pressed: boolean, time: number): Verdict {
    if (!pressed) {
      if (kind === 'pen') this.penNear = time;
      return this.contacts.has(id) ? this.up(id, time) : 'ignore';
    }
    const contact = this.contacts.get(id);
    if (!contact) return 'ignore';
    if (kind === 'pen') this.penTouched = time;
    if (this.active === id) {
      this.activeSeen = time;
      return 'draw';
    }
    // The pen was only holding still: it takes its line back.
    return kind === 'pen' && contact.onPaper ? this.activate(id, time) : 'ignore';
  }

  /** Lifted or cancelled. */
  up(id: number, time: number): Verdict {
    const contact = this.contacts.get(id);
    this.contacts.delete(id);
    if (contact?.kind === 'pen') this.penTouched = time;
    this.releasedCanTap = !contact || (!contact.onPaper && !contact.palm);
    if (this.active !== id) return 'ignore';
    this.active = null;
    return 'end';
  }

  /** Forgets everything (the page was hidden: ups may never come). */
  reset(): void {
    this.contacts.clear();
    this.active = null;
    this.penTouched = -Infinity;
    this.penNear = -Infinity;
  }

  /** Can the contact that was just lifted press a button? Not a palm, nor a line that ended on one. */
  canTap(): boolean {
    return this.releasedCanTap;
  }

  private penInUse(time: number): boolean {
    const penDown = [...this.contacts.values()].some((c) => c.kind === 'pen');
    return time - this.penTouched < (penDown ? PEN_SILENT : PEN_GRACE);
  }

  private activate(id: number, time: number): Verdict {
    const previous = this.active === null ? undefined : this.contacts.get(this.active);
    const isPen = this.contacts.get(id)?.kind === 'pen';
    const verdict = isPen && previous && previous.kind !== 'pen' ? 'takeover' : 'start';
    this.active = id;
    this.activeSeen = time;
    return verdict;
  }
}

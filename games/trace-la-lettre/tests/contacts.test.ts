import { beforeEach, describe, expect, it } from 'vitest';
import { ContactFilter, FINGER_IDLE, PEN_GRACE, PEN_SILENT } from '../src/logic/contacts';
import { lineWidth, NORMAL_WIDTH } from '../src/logic/lineWidth';

const PEN = 1;
const PALM = 2;
const FINGER = 3;
let filter: ContactFilter;
beforeEach(() => {
  filter = new ContactFilter();
});

describe('drawing', () => {
  it('draws with a finger alone', () => {
    expect(filter.down(FINGER, 'touch', true, 0)).toBe('start');
    expect(filter.move(FINGER, 'touch', true, 10)).toBe('draw');
    expect(filter.up(FINGER, 20)).toBe('end');
    expect(filter.move(FINGER, 'touch', true, 30)).toBe('ignore');
  });

  it('does not draw while the pen or mouse hovers', () => {
    expect(filter.move(PEN, 'pen', false, 0)).toBe('ignore');
    expect(filter.move(PEN, 'mouse', false, 0)).toBe('ignore');
  });

  it('ignores contacts that start off the paper', () => {
    expect(filter.down(FINGER, 'touch', false, 0)).toBe('ignore');
    expect(filter.move(FINGER, 'touch', true, 10)).toBe('ignore');
  });

  it('ignores the palm during the pen line and a short time after', () => {
    filter.down(PEN, 'pen', true, 0);
    expect(filter.down(PALM, 'touch', true, 100)).toBe('ignore');
    expect(filter.move(PALM, 'touch', true, 110)).toBe('ignore');
    expect(filter.move(PEN, 'pen', true, 120)).toBe('draw');
    expect(filter.up(PALM, 130)).toBe('ignore');
    expect(filter.up(PEN, 200)).toBe('end');
    expect(filter.down(PALM, 'touch', true, 200 + PEN_GRACE - 1)).toBe('ignore');
    filter.up(PALM, 200 + PEN_GRACE);
    expect(filter.down(FINGER, 'touch', true, 200 + PEN_GRACE)).toBe('start');
  });

  it('ignores a palm that lands while the pen comes near', () => {
    filter.move(PEN, 'pen', false, 0);
    expect(filter.down(PALM, 'touch', true, 50)).toBe('ignore');
    expect(filter.down(PEN, 'pen', true, 100)).toBe('start');
  });

  it('gives the line to the pen when the palm landed first, and keeps the palm out afterwards', () => {
    expect(filter.down(PALM, 'touch', true, 0)).toBe('start');
    expect(filter.down(PEN, 'pen', true, 50)).toBe('takeover');
    expect(filter.move(PALM, 'touch', true, 60)).toBe('ignore');
    filter.up(PEN, 100);
    expect(filter.move(PALM, 'touch', true, 5000)).toBe('ignore');
  });

  it('keeps the first of two moving fingers, but lets a new one replace a resting one', () => {
    filter.down(PALM, 'touch', true, 0);
    expect(filter.down(FINGER, 'touch', true, FINGER_IDLE - 1)).toBe('ignore');
    filter.up(FINGER, FINGER_IDLE);
    expect(filter.down(FINGER, 'touch', true, FINGER_IDLE)).toBe('start');
  });
});

describe('a pen that disappears', () => {
  it('is over when it is cancelled or seen hovering', () => {
    filter.down(PEN, 'pen', true, 0);
    expect(filter.move(PEN, 'pen', false, 50)).toBe('end');
    filter.down(PEN, 'pen', true, 100);
    expect(filter.up(PEN, 150)).toBe('end');
    expect(filter.down(FINGER, 'touch', true, 150 + PEN_GRACE)).toBe('start');
  });

  it('stops blocking fingers after a silence, and takes its line back if it was only still', () => {
    filter.down(PEN, 'pen', true, 0);
    expect(filter.down(PALM, 'touch', true, PEN_SILENT - 1)).toBe('ignore');
    expect(filter.down(FINGER, 'touch', true, PEN_SILENT)).toBe('start');
    expect(filter.move(PEN, 'pen', true, PEN_SILENT + 10)).toBe('takeover');
    expect(filter.move(FINGER, 'touch', true, PEN_SILENT + 20)).toBe('ignore');
  });

  it('is replaced by a new pen contact, even with the same id', () => {
    filter.down(PEN, 'pen', true, 0);
    expect(filter.down(PEN, 'pen', true, 10)).toBe('start');
    expect(filter.move(PEN, 'pen', true, 20)).toBe('draw');
  });

  it('is forgotten on reset', () => {
    filter.down(PEN, 'pen', true, 0);
    filter.reset();
    expect(filter.down(FINGER, 'touch', true, 1)).toBe('start');
  });
});

describe('buttons', () => {
  it('accept a finger and a pen', () => {
    filter.down(FINGER, 'touch', false, 0);
    filter.up(FINGER, 10);
    expect(filter.canTap()).toBe(true);
    filter.down(PEN, 'pen', false, 20);
    filter.up(PEN, 30);
    expect(filter.canTap()).toBe(true);
  });

  it('refuse a line that ends on them, and a palm', () => {
    filter.down(PEN, 'pen', true, 0);
    filter.up(PEN, 10);
    expect(filter.canTap()).toBe(false);
    filter.down(PALM, 'touch', false, 1000);
    filter.down(PEN, 'pen', true, 1010);
    filter.up(PALM, 1020);
    expect(filter.canTap()).toBe(false);
  });
});

describe('lineWidth', () => {
  it('follows the pen pressure', () => {
    expect(lineWidth('pen', 0.2)).toBeLessThan(lineWidth('pen', 0.8));
    expect(lineWidth('pen', 0.5)).toBe(NORMAL_WIDTH);
  });

  it('is normal for a finger, a mouse, or a pen without pressure', () => {
    expect([lineWidth('touch', 1), lineWidth('mouse', 0.5), lineWidth('pen', 0)]).toEqual([NORMAL_WIDTH, NORMAL_WIDTH, NORMAL_WIDTH]);
  });
});

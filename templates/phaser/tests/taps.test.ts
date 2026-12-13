import { expect, it } from 'vitest';
import { countTaps } from '../src/logic/taps';

it('compte les touches', () => {
  expect(countTaps(0)).toBe(1);
});

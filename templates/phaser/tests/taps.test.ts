import { expect, it } from 'vitest';
import { countTaps } from '../src/logic/taps';

it('counts taps', () => {
  expect(countTaps(0)).toBe(1);
});

import type { PointerKind } from './contacts';

const THIN = 8;
const THICK = 40;
/** Same as a pen at half pressure, so a pen that always reports 0.5 looks normal too. */
export const NORMAL_WIDTH = (THIN + THICK) / 2;

/** Line thickness in design px. Only a pen reports a usable pressure; 0 means "not supported". */
export function lineWidth(kind: PointerKind, pressure: number): number {
  if (kind !== 'pen' || pressure <= 0) return NORMAL_WIDTH;
  return THIN + (THICK - THIN) * Math.min(pressure, 1);
}

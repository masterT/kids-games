import { NEUTRAL, type Palette } from '@kids/kit';

/** The only place this game defines colors and fonts. See STYLE.md. */
export const STYLE: Palette = { ...NEUTRAL };

export const TRACE = {
  road: '#DADADA',
  guide: '#FFFFFF',
  ink: '#5B6B7A',
  dot: '#2F6F4F',
  star: '#E3B341',
  starEdge: '#A87C1E',
} as const;

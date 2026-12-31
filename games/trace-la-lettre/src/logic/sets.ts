import { DIGITS } from './digits';
import type { Glyph } from './glyphs';
import { UPPERCASE } from './uppercase';

/** Every set she can pick. Lowercase or cursive would be one more entry here, and its data file. */
export const GLYPH_SETS = { uppercase: UPPERCASE, digits: DIGITS } as const satisfies Record<string, readonly Glyph[]>;

export type GlyphSetName = keyof typeof GLYPH_SETS;

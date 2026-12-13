import { normalize } from './normalize';

/**
 * Child-safety categories for French words. Policy and sources: docs/child-safety.md (locked).
 * Body and toilet words are part of learning and stay allowed.
 * Everything else here is blocked: never suggested, never celebrated, never pictured,
 * and spelled letter by letter instead of read as a word.
 */
export type SafetyCategory = 'swear' | 'insult' | 'slur' | 'vulgar' | 'sexual' | 'violent';

export const BLOCKED_CATEGORIES: readonly SafetyCategory[] = ['swear', 'insult', 'slur', 'vulgar', 'sexual', 'violent'];

const WORDS_BY_CATEGORY: Record<SafetyCategory, readonly string[]> = {
  // Québec "sacres" and common spellings.
  swear: [
    'TABARNAK', 'TABARNAC', 'TABARNACLE', 'TABERNACLE', 'TABARSLAK', 'OSTIE', 'HOSTIE', 'ESTIE', 'STIE',
    'CALISSE', 'CALICE', 'CALISS', 'CRISSE', 'CRISS', 'CIBOIRE', 'VIARGE', 'SACRAMENT', 'CALVAIRE',
    'BORDEL', 'PUTAIN',
  ],
  insult: [
    'CON', 'CONNE', 'CONNARD', 'CONNASSE', 'SALAUD', 'SALOPE', 'SALOPARD', 'ORDURE', 'PUTE', 'ENCULE',
    'ENFOIRE', 'MERDE', 'MERDEUX', 'MERDIQUE', 'IDIOT', 'IDIOTE', 'IMBECILE', 'CRETIN', 'DEBILE', 'NIAISEUX',
    'TARLA', 'STUPIDE', 'BATARD', 'CHIENNE',
  ],
  slur: ['NEGRE', 'NEGRESSE', 'BOUGNOULE', 'TAPETTE', 'PEDE', 'FIF', 'GOUINE', 'TRAVELO', 'MONGOL', 'MONGOLE'],
  vulgar: ['CUL', 'CHIER', 'BITE', 'COUILLE', 'COUILLES', 'NICHON', 'NICHONS', 'FOUTRE', 'FOUTU'],
  sexual: ['SEXY', 'PORNO', 'BAISE', 'NIQUE', 'NIQUER', 'CHATTE', 'SUCER', 'ORGASME', 'VIOL', 'VIOLER'],
  violent: ['TUER', 'TUE', 'MEURTRE', 'SUICIDE', 'FLINGUE', 'EGORGER', 'TORTURE'],
};

const CATEGORY_BY_WORD = new Map<string, SafetyCategory>(
  Object.entries(WORDS_BY_CATEGORY).flatMap(([category, words]) =>
    words.map((w) => [normalize(w), category as SafetyCategory] as const),
  ),
);

export function categoryOf(word: string): SafetyCategory | undefined {
  return CATEGORY_BY_WORD.get(normalize(word));
}

export function isBlocked(word: string): boolean {
  const category = categoryOf(word);
  return category !== undefined && BLOCKED_CATEGORIES.includes(category);
}

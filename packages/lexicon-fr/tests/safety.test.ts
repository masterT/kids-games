import { describe, expect, it } from 'vitest';
import { categoryOf, isBlocked, normalize } from '../src';

describe('normalize', () => {
  it('uppercases and strips accents', () => {
    expect(normalize('Câlisse')).toBe('CALISSE');
    expect(normalize('épée')).toBe('EPEE');
  });
});

describe('isBlocked', () => {
  it('blocks Québec swears, insults and sexual words, with or without accents', () => {
    for (const w of ['TABARNAK', 'câlisse', 'Ostie', 'CON', 'merde', 'NIQUE']) expect(isBlocked(w)).toBe(true);
  });

  it('keeps everyday, body and toilet words', () => {
    for (const w of ['CHAT', 'LUNE', 'CONTE', 'CACA', 'PIPI', 'PROUT', 'FESSES', 'ZIZI', 'PENIS', 'VULVE']) {
      expect(isBlocked(w)).toBe(false);
    }
  });

  it('knows the category', () => {
    expect(categoryOf('ciboire')).toBe('swear');
    expect(categoryOf('chat')).toBeUndefined();
  });
});

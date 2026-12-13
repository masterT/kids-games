import { describe, expect, it } from 'vitest';
import { createI18n, resolveLocale } from '../src/i18n';

const catalogs = {
  fr: { hello: 'Bonjour {name}!' },
  en: { hello: 'Hello {name}!' },
};

describe('resolveLocale', () => {
  it('defaults to French', () => {
    expect(resolveLocale('')).toBe('fr');
    expect(resolveLocale('?lang=de')).toBe('fr');
  });

  it('reads ?lang=en', () => {
    expect(resolveLocale('?lang=en')).toBe('en');
  });
});

describe('createI18n', () => {
  it('translates with variables and exposes the speech language', () => {
    const i18n = createI18n(catalogs, 'en');
    expect(i18n.t('hello', { name: 'Lili' })).toBe('Hello Lili!');
    expect(i18n.speechLang).toBe('en-CA');
    expect(createI18n(catalogs, 'fr').speechLang).toBe('fr-CA');
  });
});

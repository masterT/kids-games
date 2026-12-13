export type Locale = 'fr' | 'en';

export const DEFAULT_LOCALE: Locale = 'fr';
export const LOCALES: readonly Locale[] = ['fr', 'en'];

const SPEECH_LANGS: Record<Locale, string> = { fr: 'fr-CA', en: 'en-CA' };

export type Messages = Record<string, string>;
export type Catalogs<M extends Messages> = { fr: M } & Record<Exclude<Locale, 'fr'>, Record<keyof M, string>>;

export interface I18n<M extends Messages> {
  locale: Locale;
  speechLang: string;
  t(key: keyof M, vars?: Record<string, string | number>): string;
}

/** Reads `?lang=en` from a query string; anything else falls back to French. */
export function resolveLocale(search: string): Locale {
  const lang = new URLSearchParams(search).get('lang');
  return LOCALES.find((l) => l === lang) ?? DEFAULT_LOCALE;
}

export function createI18n<M extends Messages>(catalogs: Catalogs<M>, locale: Locale): I18n<M> {
  const messages: Record<keyof M, string> = catalogs[locale];
  return {
    locale,
    speechLang: SPEECH_LANGS[locale],
    t: (key, vars = {}) =>
      Object.entries(vars).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, String(value)), messages[key]),
  };
}

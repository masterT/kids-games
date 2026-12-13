import { createI18n, resolveLocale } from '@kids/kit';

const fr = {
  title: '__TITLE__',
  play: 'Jouer',
  tapMe: 'Touche-moi',
};

const en: Record<keyof typeof fr, string> = {
  title: '__TITLE__',
  play: 'Play',
  tapMe: 'Tap me',
};

export const i18n = createI18n({ fr, en }, resolveLocale(window.location.search));
export const { t } = i18n;

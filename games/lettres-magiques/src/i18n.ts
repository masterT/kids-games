import { createI18n, resolveLocale } from '@kids/kit';

const fr = {
  title: 'Mes lettres magiques',
  play: 'Jouer',
  listen: 'Écoute',
  erase: 'Effacer',
  clearAll: 'Tout effacer',
  moreLetters: 'Autres lettres',
  realWord: 'Un vrai mot!',
  hoHoHo: 'Ho ho ho! {word}!',
  pickALetter: 'Choisis une lettre',
  credits: 'Images : OpenMoji (CC BY-SA 4.0)',
};

const en: Record<keyof typeof fr, string> = {
  title: 'My magic letters',
  play: 'Play',
  listen: 'Listen',
  erase: 'Erase',
  clearAll: 'Clear all',
  moreLetters: 'More letters',
  realWord: 'A real word!',
  hoHoHo: 'Ho ho ho! {word}!',
  pickALetter: 'Pick a letter',
  credits: 'Pictures: OpenMoji (CC BY-SA 4.0)',
};

export const i18n = createI18n({ fr, en }, resolveLocale(window.location.search));
export const { t } = i18n;

import { createI18n, resolveLocale } from '@kids/kit';

const fr = {
  title: 'Trace la lettre',
  letters: 'ABC',
  digits: '123',
  introLetters: 'Les lettres!',
  introDigits: 'Les chiffres!',
  howTo: 'Pose ton crayon ou ton doigt sur le point vert, et suis la flèche!',
  letter: 'La lettre {name}!',
  digit: 'Le chiffre {name}!',
  bravo: 'Bravo!',
};

const en: Record<keyof typeof fr, string> = {
  title: 'Trace the letter',
  letters: 'ABC',
  digits: '123',
  introLetters: 'Letters!',
  introDigits: 'Numbers!',
  howTo: 'Put your pen or your finger on the green dot, and follow the arrow!',
  letter: 'The letter {name}!',
  digit: 'The number {name}!',
  bravo: 'Well done!',
};

export const i18n = createI18n({ fr, en }, resolveLocale(window.location.search));
export const { t } = i18n;

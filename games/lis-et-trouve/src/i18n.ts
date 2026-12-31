import { createI18n, resolveLocale } from '@kids/kit';

// Never say a word of the list, or one that sounds like it, in the spoken instructions (tests/narration.test.ts).
export const fr = {
  title: 'Lis et trouve',
  play: 'Jouer',
  help: 'Aide-moi',
  readTheWord: 'Lis le mot, puis touche la bonne image.',
  starHint: 'Trouve du premier coup pour gagner une étoile!',
  helpHint: "Si c'est difficile, touche le haut-parleur.",
  nextWord: 'Un autre mot! Lis-le.',
  thatIs: "Ça, c'est {name}.",
  lookAgain: 'Regarde encore le mot.',
  bravo: 'Bravo! {word}!',
  foundAfterMiss: 'Oui! {word}!',
  starWon: 'Tu gagnes une étoile!',
  trophyWon: 'Cinq étoiles! Tu gagnes un trophée!',
  credits: 'Images : OpenMoji (CC BY-SA 4.0)',
};

// `thatIs`, `bravo` and `foundAfterMiss` are read by the French voice in every locale, because the words are French.
export const en: Record<keyof typeof fr, string> = {
  title: 'Read and find',
  play: 'Play',
  help: 'Help me',
  readTheWord: 'Read the French word, then touch the right picture.',
  starHint: 'Find it on the first try to win a star!',
  helpHint: 'If it is hard, touch the loudspeaker.',
  nextWord: 'Another word! Read it.',
  thatIs: '{name}.',
  lookAgain: 'Look at the word again.',
  bravo: 'Bravo! {word}!',
  foundAfterMiss: 'Oui! {word}!',
  starWon: 'You win a star!',
  trophyWon: 'Five stars! You win a trophy!',
  credits: 'Pictures: OpenMoji (CC BY-SA 4.0)',
};

export const i18n = createI18n({ fr, en }, resolveLocale(window.location.search));
export const { t } = i18n;

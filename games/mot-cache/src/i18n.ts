import { createI18n, resolveLocale } from '@kids/kit';

export const fr = {
  title: 'Le mot caché',
  play: 'Jouer',
  listen: 'Écouter',
  askOne: 'Quelle lettre est cachée?',
  askTwo: 'Deux lettres sont cachées. Trouve la première!',
  askNext: "Oui! Et l'autre lettre?",
  starHint: 'Trouve du premier coup pour gagner une étoile!',
  listenHint: 'Pour entendre le mot encore, touche le haut-parleur.',
  tryAgain: 'Écoute bien, et essaie encore.',
  foundAfterMiss: 'Oui! Tu as trouvé!',
  starWon: 'Bravo! Tu gagnes une étoile!',
  trophyWon: 'Cinq étoiles! Tu gagnes un trophée!',
  credits: 'Images : OpenMoji (CC BY-SA 4.0)',
};

export const en: Record<keyof typeof fr, string> = {
  title: 'The hidden letter',
  play: 'Play',
  listen: 'Listen',
  askOne: 'Which letter is hidden?',
  askTwo: 'Two letters are hidden. Find the first one!',
  askNext: 'Yes! And the other letter?',
  starHint: 'Find it on the first try to win a star!',
  listenHint: 'To hear the word again, touch the loudspeaker.',
  tryAgain: 'Listen well, and try again.',
  foundAfterMiss: 'Yes! You found it!',
  starWon: 'Bravo! You win a star!',
  trophyWon: 'Five stars! You win a trophy!',
  credits: 'Pictures: OpenMoji (CC BY-SA 4.0)',
};

export const i18n = createI18n({ fr, en }, resolveLocale(window.location.search));
export const { t } = i18n;

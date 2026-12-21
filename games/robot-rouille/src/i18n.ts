import { createI18n, resolveLocale } from '@kids/kit';

const fr = {
  title: 'Le petit robot rouillé',
  play: 'Jouer',
  go: 'Vas-y!',
  erase: 'Effacer',
  clearAll: 'Tout effacer',
  up: 'En haut',
  down: 'En bas',
  left: 'À gauche',
  right: 'À droite',
  introOne: 'Aide le petit robot à cueillir la fleur, puis à l’apporter à la petite fille!',
  introMany: 'Aide le petit robot à cueillir toutes les fleurs, puis à les apporter à la petite fille!',
  needArrows: 'Touche les flèches pour dire au robot où aller.',
  thanks: 'Merci, petit robot!',
  levelUp: 'Bravo! Maintenant, c’est un peu plus difficile.',
  bumped: 'Oups! Le robot est bloqué. On essaie encore?',
  unfinished: 'Le robot n’a pas fini son chemin. Ajoute des flèches!',
};

const en: Record<keyof typeof fr, string> = {
  title: 'The little rusty robot',
  play: 'Play',
  go: 'Go!',
  erase: 'Erase',
  clearAll: 'Clear all',
  up: 'Up',
  down: 'Down',
  left: 'Left',
  right: 'Right',
  introOne: 'Help the little robot pick the flower, then bring it to the little girl!',
  introMany: 'Help the little robot pick all the flowers, then bring them to the little girl!',
  needArrows: 'Tap the arrows to tell the robot where to go.',
  thanks: 'Thank you, little robot!',
  levelUp: 'Well done! Now it gets a little harder.',
  bumped: 'Oops! The robot is stuck. Shall we try again?',
  unfinished: 'The robot did not finish its path. Add more arrows!',
};

export const i18n = createI18n({ fr, en }, resolveLocale(window.location.search));
export const { t } = i18n;

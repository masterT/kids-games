# AGENTS.md — kids-games

Petits jeux web pour une enfant de 5 ans (maternelle, Québec), faits en « vibe coding » avec elle.
Un repo, plusieurs jeux. Chaque jeu est indépendant, mais ils suivent tous les mêmes contraintes.

Lis ce fichier en entier avant de coder. Si une demande contredit une règle ici, demande avant d'agir.

## Règles produit (tous les jeux)

- **Elle ne sait pas lire.** Tout ce qu'elle doit comprendre passe aussi par la voix (`createSpeech` du kit).
- **Cibles tactiles ≥ `MIN_TOUCH`** (136 px de conception ≈ 72 px CSS). `addButton` refuse plus petit.
- **Pas d'échec punitif** : pas de « mauvaise réponse » rouge, pas de vies perdues, pas de chrono stressant.
- **Portrait, téléphone d'abord.** Résolution de conception `DESIGN` = 720×1280, mise à l'échelle FIT.
- **Hors ligne** : aucune requête réseau à l'exécution, aucun analytics, aucune pub, aucun compte.
- **Français québécois**, voix `fr-CA`.
- **Pas de style avant d'avoir joué avec elle.** Un nouveau jeu utilise la palette `NEUTRAL`.
  Le style se décide ensuite dans `STYLE.md`, puis se code dans `src/style.ts`.

## Stack (contrainte volontaire)

- **Phaser 4** (`phaser` 4.x) + TypeScript strict + Vite. Pas d'autre moteur, pas de framework UI.
- Tests : Vitest (logique pure) + Playwright (test de fumée sur le build).
- Déploiement : GitHub Pages via `.github/workflows/deploy.yml`.
- **Aucune nouvelle dépendance sans demander.**

### Documentation Phaser 4

Phaser livre ses propres skills, à la bonne version, dans `node_modules/phaser/skills/<sujet>/SKILL.md`.
Avant d'utiliser une API Phaser, lis le skill du sujet (`phaser4-core`, `scenes`, `input-keyboard-mouse-touch`,
`tweens`, `text-and-bitmaptext`, `audio-and-sound`, `loading-assets`, `scale-and-responsive`…).
**N'utilise pas une API de Phaser 3 de mémoire** : vérifie dans `v3-to-v4-migration` en cas de doute.

## Structure

```
packages/kit/            # partagé : createKidsGame, DESIGN, MIN_TOUCH, addButton, createSpeech, NEUTRAL
templates/phaser/        # gabarit copié par `npm run new`
games/<slug>/
  GAME.md                # l'idée, la boucle, ce qu'on a appris en jouant (à jour !)
  STYLE.md               # le style du jeu (vide au départ)
  index.html, vite.config.ts, package.json ("kids": { title, status })
  src/main.ts            # createKidsGame({ scenes, background }) — rien d'autre
  src/style.ts           # SEUL endroit avec des couleurs / polices
  src/scenes/            # une scène Phaser par fichier ; clés dans scenes/keys.ts
  src/logic/             # logique PURE (pas de Phaser, pas de DOM, pas de Math.random)
  tests/                 # tests Vitest de src/logic/
scripts/                 # new-game, dev, check-games, build-site, serve-dist
e2e/smoke.spec.ts        # démarre chaque jeu construit, échoue sur toute erreur console
```

## Règles de code (vérifiées par le lint quand c'est possible)

- `src/logic/` n'importe ni Phaser, ni le kit, ni les scènes ; pas de `window`/`document` ; le hasard
  passe par un paramètre `rng`. → testable et déterministe.
- Pas de couleur hexadécimale dans `src/scenes/` : utilise `STYLE` (lint).
- 250 lignes max par fichier (lint). Une scène qui grossit se découpe en objets ou en logique.
- La voix passe seulement par `createSpeech` (kit). Les boutons, par `addButton` (kit) ou un composant
  du jeu qui respecte `MIN_TOUCH`.
- Ne modifie pas `packages/kit` pour un seul jeu. Si plusieurs jeux en ont besoin, propose-le d'abord.
- Ne touche pas aux autres jeux que celui demandé.
- Pas de refactor non demandé, pas de code mort, pas de commentaires qui répètent le code.

## Principes de travail

Inspirés de pstack (Lauren Tan, licence MIT), adaptés à ce repo.

- **Prouve que ça marche sur le vrai artefact.** « Ça compile » ne compte pas. Lance `npm run verify`,
  regarde la capture `test-results/<slug>.png`, joue la boucle. Si un contrôle échoue, soupçonne d'abord
  la façon de l'observer.
- **Unités vérifiables.** Une petite étape → `npm run verify` vert → l'étape suivante. Jamais deux
  changements non vérifiés empilés.
- **Le plus petit diff qui règle le problème.** Retire avant d'ajouter. Pas d'abstraction pour un seul
  usage, pas de garde « au cas où ».
- **Logique pure, coquille mince.** Les règles du jeu vivent dans `src/logic/` (fonctions pures testées) ;
  les scènes ne font qu'afficher et appeler.
- **L'expérience d'abord.** Moins de choses, mieux faites. Tout ce qui ne sert pas la boucle principale
  du jeu sort.
- **Encode les leçons dans la structure.** Si on corrige l'agent deux fois pour la même chose, ajoute
  une règle de lint, un test ou un script, pas un paragraphe de plus ici.
- **Bug : reproduis d'abord.** Un test qui échoue avant le correctif.

### Prototype ou jeu

Un jeu au statut `idée` ou `prototype` sert à **décider** quelque chose (« est-ce qu'elle aime ça ? »).
Là, la vitesse prime : essaie plusieurs variantes, jette ce qui ne marche pas. Les règles produit et
`npm run verify` restent obligatoires ; la finition, non.
Dès qu'on garde l'idée (statut `joué avec elle`), on revient à la rigueur complète.

## Workflow

- Nouveau jeu : `npm run new -- <slug> "<Titre>"`, puis remplir `GAME.md` **avant** de coder.
- Développer : `npm run dev -- <slug>` (ouvert sur le réseau local pour tester sur un téléphone).
- **Avant de dire qu'une tâche est finie : `npm run verify` doit passer.**
  (structure → lint → typecheck → tests → build → test de fumée Playwright).
- Logique nouvelle = test nouveau dans `tests/`.
- Après une séance de jeu avec elle, ajoute ce qu'on a appris dans `GAME.md`.

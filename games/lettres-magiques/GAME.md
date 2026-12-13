# Mes lettres magiques

Statut : prototype  <!-- idée | prototype | joué avec elle | fini -->

## L'idée en une phrase

Elle écrit les lettres qu'elle veut, le jeu lui lit ce qu'elle a écrit, et fête quand c'est un vrai mot.

## Boucle de jeu

1. 8 tuiles de lettres (jamais l'alphabet au complet).
2. Elle touche une lettre : la voix la nomme et elle s'ajoute au mot.
3. « Écoute » lit tout le mot, même inventé.
4. Si c'est un vrai mot : célébration (plus tard : une image).

## Choix des tuiles (`src/logic/suggest.ts`)

- Jusqu'à 2 lettres qui continuent un vrai mot.
- Environ la moitié de lettres probables (aujourd'hui voyelle/consonne ; plus tard bigrammes/trigrammes du français).
- Le reste au hasard.

## À faire

- Liste de mots plus grande, générée dans `data/` à partir d'une source libre.
- Images libres pour les mots reconnus.
- Sons des lettres (« mmm ») : enregistrer nos voix.

## Ce qu'on a appris en jouant

- (date) …

# Mes lettres magiques

Status: prototype  <!-- idea | prototype | played-together | done -->

## The idea in one sentence

She writes any letters she wants, the game reads them back, and celebrates when they form a real word.

## Game loop

1. 8 letter tiles (never the full alphabet).
2. She taps a letter: the voice names it and it is added to the word.
3. "Listen" reads the whole word, made-up words included.
4. If it is a real word: celebration (later: a picture).

## Tile choice (`src/logic/suggest.ts`)

- Up to 2 letters that continue a real word.
- About half likely letters (today a vowel/consonant heuristic; later French bigrams/trigrams).
- The rest at random.

## What we learned playing

- 2026-12-20: she chose a Christmas theme: red and green, falling snow, a gift that opens and Santa
  when she finds a real word.

# Le mot caché

Status: prototype  <!-- idea | prototype | played-together | done -->

## The idea in one sentence

She sees a picture and its word with a gap (CH_T), and finds the missing letter.

## Game loop

1. A big picture, its word below with one gap. The voice says the word and asks which letter is missing.
2. She taps one of 3 letter tiles.
3. Right letter: it flies into the gap, the voice says the word, small celebration, next word.
   Found on the first tap (both letters at level 3): she wins a star; 5 stars make a trophy.
4. Other letter: it wiggles, the voice names it and says the word again. The tiles rest for 3 seconds.
   Never a failure, no star lost; the word comes back 3 words later for another chance at its star.
5. Listen button: says the word again, slowly, as often as she wants. It costs nothing.

## Levels

1. One missing letter that is clearly heard, at the start of the word.
2. One missing letter anywhere, vowels included.
3. Two missing letters, filled from left to right.

## How it works

- 137 words in `src/logic/words.ts` (35 / 62 / 40 per level), cut into sounds. Easiest level first, new order each time.
  The words left are saved on the device, and so are the stars (`localStorage`, `mot-cache.*`).
- The gap is chosen by a rule: only a single letter that is clearly heard. Silent letters, letters that make one
  sound together (CH, OU, AIN, EAU) and doubled letters are never hidden. At level 3, the two gaps never touch.
- Wrong letters (`src/logic/letters.ts`): vowels against vowels, consonants against consonants.
  Never one that could sound right (K or S against C, J against G, E against É, S against T in TI).
  At level 1, close sounds (P / B, M / N) are left out too; later they are part of the challenge.
- No tile could spell a blocked word in the gap, and a wrong letter is never shown inside the word.
- The words and the letter names are always said by the French voice. Only the instructions follow the locale.

## What this prototype must tell us

- Does she listen for the sound, or try the letters one by one?

## What we learned playing


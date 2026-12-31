# Lis et trouve

Status: prototype  <!-- idea | prototype | played-together | done -->

## The idea in one sentence

She reads a simple written word all by herself, then taps the matching picture among 3.

## Game loop

1. A word is written very big (LUNE). The voice says what to do, but **never the word itself**.
2. She taps one of 3 pictures.
3. Right picture: small celebration, and only now the voice says the whole word. Then a new word.
4. Other picture: it wiggles, the voice says what that picture is and invites her to look again. Never a failure.
5. Help button: sounds the word out ("l… u… n…"), lighting up each letter group, without saying the whole word.

## How it works

- 42 words in `src/logic/words.ts`, with the sounds the voice says (reviewed by a parent). Easiest first:
  every letter heard, then silent endings, then digraphs. New order in each level every time.
- **The first letter is never enough** (a small challenge, asked for by the parent): at level 1 one distractor
  starts with the same letter, afterwards both do, chosen among the words closest to the target (CHAT / CHIEN / CHAISE).
  At level 1, the odd one out is never the answer, and the other two still have to be read.
- 57 more pictures, often longer words, are only ever wrong answers (`src/logic/distractors.ts`).
  Pictures that could be mixed up are never together (`CONFUSABLE`).
- Silent letters light up in pale grey and nothing is said.
- `maySay` blocks any line containing the target until she has found it. The instructions also avoid
  words that sound like a target: "Lis" sounds like LIT, so LIT is not in the list.
- After the celebration, the next word comes by itself.

## What this prototype must tell us

- Does she try to read, or just guess from the pictures?
- Is the synthetic voice good enough for isolated sounds?

## What we learned playing


# Trace la lettre

Status: prototype  <!-- idea | prototype | played-together | done -->

## The idea in one sentence

She follows a big letter's or number's shape with a stylus (or her finger), and stars appear behind it.

## Game loop

1. Title: she picks the letters (`ABC`, 26 capitals) or the numbers (`123`); the voice says which.
2. A big pale letter; the voice names it. A dot shows where to start, an arrow which way to go.
3. She traces it stroke by stroke; stars appear along what she has traced.
4. Off the path or pen lifted: nothing bad, progress stays, the dot waits where she stopped.
5. Letter finished: stars burst, the voice says the letter, then the next letter comes.
6. Previous / next buttons let her choose the letter; a listen button repeats its name; home goes back to the choice.

Letters go from simple straight ones (L, I, T…) to curves; numbers go from 1 to 9, then 0.

## Input

- Main device: a phone with a pressure-sensitive stylus (S Pen). A finger works just as well.
- While the stylus is in use (and half a second after), finger and palm contacts on the drawing area are ignored.
  A palm that landed first is dropped, with its line, when the stylus touches.
- Stylus pressure changes the thickness of her line.
- The buttons are at the top, away from a resting palm.

## Where things are

- Shapes and stroke order: `src/logic/uppercase.ts`, `src/logic/digits.ts`. A new set is a data file, an entry in
  `src/logic/sets.ts`, its spoken words and its button on the title screen; the tests cover it automatically.
- How forgiving it is: `TOLERANCE` in `src/logic/trace.ts`. Who draws, pen or palm: `src/logic/contacts.ts`.

## What this prototype must tell us

- Is tracing with the stylus fun, and is the tolerance right for her?

## What we learned playing


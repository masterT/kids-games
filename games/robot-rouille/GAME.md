# Le petit robot rouillé

Status: prototype  <!-- idea | prototype | played-together | done -->

## The idea in one sentence

She programs a cute rusty robot with arrows so it picks a flower on a small grid and brings it back to a little girl.

## Game loop

1. A grid with the robot, the flower(s), the little girl and maybe obstacles. The voice explains the goal.
2. She taps arrows (← ↑ ↓ →, each one spoken); they line up in a strip (max 10, Effacer / Tout effacer).
3. She taps "Vas-y!": the robot walks one square per arrow; stepping on a flower picks it.
4. Reaching the girl with every flower: hearts, "Merci, petit robot!", a new board.
   Bumping into an obstacle or the edge, or stopping too early: the robot shrugs, the voice encourages,
   it goes back to its start and her arrows stay, so she can fix them. Never a failure.
5. The dice button gives another board of the same difficulty.

## Levels

- Boards are random (`src/logic/levels.ts`) but always solvable, checked by a shortest-path search.
- 6 difficulty tiers (dots at the top), one up every 3 wins: a 2-step straight line, then turns,
  then an obstacle to go around, a 5×5 board, two flowers, many obstacles.
- Obstacles: rock, bush, puddle (a rusty robot avoids water!).
- Progress (boards won, shown next to the flower) is saved on the device (`localStorage`).

## Pictures

All drawn for this game in `art/` (OpenMoji-like style: 72×72, black 2px outline): the rusty robot, the girl,
flower, rock, bush, puddle, arrow, heart, dice, undo, trash. Bundled by Vite, no credit line needed.

## What we learned playing

- (date) …

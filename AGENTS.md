# AGENTS.md — kids-games

Small web games for a 5-year-old (kindergarten, Québec), vibe-coded together with her.
One repo, many games. Each game is independent, but they all follow the same constraints.

Read this whole file before coding. If a request contradicts a rule here, ask before acting.

## Language

- **All code is in English**: identifiers, comments, test names, commit messages, docs, script output.
- **Every player-facing string goes through i18n** (`src/i18n.ts` + `t()`), never inline. French (`fr`) is
  the default locale; English (`en`) is the second one. `?lang=en` switches locale.
  Every key exists in both catalogs (enforced by the type `Record<keyof typeof fr, string>`).
- Speech follows the locale: `createSpeech({ lang: i18n.speechLang })` (`fr-CA` / `en-CA`).
- Content data that is itself French (word lists, letter frequencies) lives in `src/logic/` or `data/`,
  not in i18n.
- The human may talk to you in French or English. Answer in the language they use.

## Product rules (every game)

- **She can't read.** Anything she must understand is also spoken (`createSpeech` from the kit).
- **Touch targets ≥ `MIN_TOUCH`** (136 design px ≈ 72 CSS px). `addButton` throws below that.
- **No punishing failure**: no red "wrong answer", no lost lives, no stressful timer.
- **Portrait, phone first.** Design resolution `DESIGN` = 720×1280, scaled with FIT.
- **Offline**: no network calls at runtime, no analytics, no ads, no accounts.
- **No style before playing it with her.** A new game uses the `NEUTRAL` palette.
  Style is decided in `STYLE.md` afterwards, then coded in `src/style.ts`.

## Child-safe content

The player is 5. Everything a game says, shows, suggests or celebrates must be safe for her.
The policy and its sources are in `docs/child-safety.md`. It is **locked**: don't change categories or
behavior without the human's explicit approval.

- **Allowed and welcome**: everyday words, body parts with their real names (`PÉNIS`, `VULVE`, `FESSES`),
  toilet words (`CACA`, `PIPI`, `PROUT`). Treat them **exactly like any other word**: same celebration,
  no special emphasis, no picture with a double meaning (e.g. no peach for FESSES).
- **Blocked**: swears (Québec "sacres"), insults, slurs, vulgar words, sexual words, violent words.
  The single source of truth is `packages/lexicon-fr` (`isBlocked`, `categoryOf`). Add words there,
  never in a game. Matching ignores case and accents.
- A blocked word is **never** suggested as a tile, recognized, celebrated or pictured. If the child types
  one anyway, it is **spelled letter by letter**, not read as a word. No scolding, no special reaction.
- Free typing stays free: we never stop her from typing letters.
- Every game that uses words has a test asserting its word list and pictures contain no blocked word.
- **Pictures** come only from OpenMoji (CC BY-SA 4.0), ARASAAC (CC BY-NC-SA, rules in `docs/child-safety.md`)
  or our own drawings in `games/<slug>/art/<name>.svg`
  (OpenMoji style: 72×72 viewBox, black 2px outline). Map words to codes or art names in
  `src/logic/pictures.json`, run `npm run pictures` to vendor them into `public/pictures/`, and show the
  credit line (`credits` i18n key) on the title screen. No other image source without asking.
- **Brands and characters** (LEGO, Barbie, Pat'Patrouille…): the word can be recognized, but never draw or
  copy a logo, a character or a product's look. Use a generic picture (a toy brick, a dress).
- **Never** generate, download or invent pictures, sounds or words at runtime. Content drafted by an LLM
  at dev time (e.g. definitions) is reviewed by a parent before it is committed.
- **No real children's names or personal data in the repo or the site.** It is public.
- When unsure whether a word or picture is OK, leave it out and ask the human.

## Stack (deliberate constraint)

- **Phaser 4** (`phaser` 4.x) + strict TypeScript + Vite. No other engine, no UI framework.
- Tests: Vitest (pure logic) + Playwright (smoke test on the build).
- Deploy: GitHub Pages via `.github/workflows/deploy.yml`.
- **No new dependency without asking.**

### Phaser 4 docs

Phaser ships its own version-matched skills in `node_modules/phaser/skills/<topic>/SKILL.md`.
Before using a Phaser API, read the topic's skill (`phaser4-core`, `scenes`, `input-keyboard-mouse-touch`,
`tweens`, `text-and-bitmaptext`, `audio-and-sound`, `loading-assets`, `scale-and-responsive`…).
**Never use a Phaser 3 API from memory**: check `v3-to-v4-migration` when in doubt.

## Structure

```
packages/kit/            # shared: createKidsGame, DESIGN, MIN_TOUCH, addButton, createSpeech, NEUTRAL, createI18n
packages/lexicon-fr/     # shared French word data: normalize, isBlocked (child safety). Pure: importable from src/logic/
templates/phaser/        # template copied by `npm run new`
games/<slug>/
  GAME.md                # the idea, the loop, what we learned playing (keep it current!)
  IDEAS.md               # backlog of ideas for this game (see "Ideas backlog")
  STYLE.md               # the game's style (empty at first)
  index.html, vite.config.ts, package.json ("kids": { title, status })
  src/main.ts            # createKidsGame({ scenes, background }) — nothing else
  src/i18n.ts            # fr + en catalogs; the ONLY place with player-facing text
  src/style.ts           # the ONLY place with colors / fonts
  src/scenes/            # one Phaser scene per file; keys in scenes/keys.ts
  src/logic/             # PURE logic (no Phaser, no DOM, no Math.random)
  tests/                 # Vitest tests for src/logic/
scripts/                 # new-game, dev, check-games, build-site, serve-dist, pictures, picture-candidates, arasaac
e2e/smoke.spec.ts        # boots every built game, fails on any console error
```

## Code rules (lint-enforced where possible)

- `src/logic/` imports neither Phaser, nor the kit, nor scenes; no `window`/`document`; randomness comes
  in through an `rng` parameter → testable and deterministic.
- No hex colors in `src/scenes/` (lint): use `STYLE`.
- No literal UI text in `addButton` labels or `this.add.text` (lint): use `t()`.
- Max 250 lines per file (lint). A growing scene gets split into objects or logic.
- Speech only through `createSpeech` (kit). Buttons through `addButton` (kit) or a game component that
  respects `MIN_TOUCH`.
- Don't change `packages/kit` for a single game. If several games need it, propose it first.
- Don't touch games other than the one requested.
- No unrequested refactors, no dead code, no comments that restate the code.

## Working principles

Inspired by pstack (Lauren Tan, MIT license), adapted to this repo.

- **Prove it works on the real artifact.** "It compiles" doesn't count. Run `npm run verify`, look at
  `test-results/<slug>.png`, play the loop. When a check fails, suspect the observation method first.
- **Verifiable units.** One small step → `npm run verify` green → next step. Never stack two unverified
  changes.
- **Smallest diff that solves the problem.** Subtract before adding. No single-use abstractions, no
  "just in case" guards.
- **Pure logic, thin shell.** Game rules live in `src/logic/` (tested pure functions); scenes only
  render and call.
- **Experience first.** Fewer things, done better. Anything that doesn't serve the core loop goes.
- **Encode lessons in structure.** If we correct the agent twice for the same thing, add a lint rule,
  a test or a script, not another paragraph here.
- **Bugs: reproduce first.** A failing test before the fix.

### Prototype vs game

A game with status `idea` or `prototype` exists to **decide** something ("does she like it?").
Speed wins there: try variants, throw away what doesn't work. Product rules and `npm run verify` still
apply; polish doesn't.
Once we keep the idea (status `played-together`), full rigor applies.

## Ideas backlog

Ideas are tracked in the repo so any agent session can pick them up.

- `IDEAS.md` (root): ideas for **new games**. `games/<slug>/IDEAS.md`: ideas for that game.
- Each idea is a `## Title` with a `Status:` line (`idea` | `next` | `in-progress` | `done YYYY-MM-DD` |
  `dropped`), then why and constraints. `npm run check` validates the status lines.
- When starting work on a game, read its `IDEAS.md`.
- When the human mentions a new idea, add it to the right `IDEAS.md` (don't start building unless asked).
- When finishing a task, suggest **one or two** next ideas from the backlog (prefer `next`), in one line each.
- When an idea ships, set `Status: done <date>`; keep it in the file as history.
- Ideas involving real people (classmates, family): **never commit real names or personal data**; the repo
  and the site are public. Such data stays on the device (see the idea's notes).

## Workflow

- New game: `npm run new -- <slug> "<Title>"`, then fill in `GAME.md` **before** coding.
- Develop: `npm run dev -- <slug>` (exposed on the local network to test on a phone).
- **Before saying a task is done: `npm run verify` must pass**
  (structure → lint → typecheck → tests → build → Playwright smoke test).
- New logic = new test in `tests/`.
- Debug/e2e hook: with `?debug` in the URL, the Phaser game is exposed as `window.kidsGame`.
- After a play session with her, add what we learned to `GAME.md`.

# kids-games

Small web games we make together. Each one plays on a phone, nothing to install.
UI is in French by default; add `?lang=en` for English.

## Getting started

```bash
npm install
npx playwright install chromium      # once, for the smoke test
npm run dev -- lettres-magiques      # then open the "Network" URL on the phone
```

## New idea

```bash
npm run new -- my-great-idea "Ma super idée"
```

## Verify

```bash
npm run verify    # structure, lint, types, tests, build, smoke test
```

## Deploy (GitHub Pages)

Every push to `main` runs `verify` and deploys to `https://mastert.github.io/kids-games/`.
One-time setup: Settings → Pages → Source: **GitHub Actions**.

## Agent skills

- **Phaser 4**: already included in `node_modules/phaser/skills/` (see AGENTS.md).
- **Repo skill**: `.claude/skills/new-game`.
- The working principles in `AGENTS.md` are inspired by pstack (Lauren Tan, MIT).

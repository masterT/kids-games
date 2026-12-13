# kids-games

Nos petits jeux web, faits ensemble. Chaque jeu se joue sur un téléphone, sans installation.

## Démarrer

```bash
npm install
npx playwright install chromium      # une fois, pour le test de fumée
npm run dev -- lettres-magiques      # puis ouvrir l'adresse « Network » sur le téléphone
```

## Nouvelle idée

```bash
npm run new -- ma-super-idee "Ma super idée"
```

## Vérifier

```bash
npm run verify    # structure, lint, types, tests, build, test de fumée
```

## Mettre en ligne (GitHub Pages)

1. Pousser sur `main`.
2. Une seule fois : Settings → Pages → Source : **GitHub Actions**.
3. Le site est à `https://<compte>.github.io/<repo>/`, avec un lien par jeu.

## Skills pour les agents

- **Phaser 4** : déjà là, dans `node_modules/phaser/skills/` (voir AGENTS.md).
- **pstack** (Lauren Tan) :
  - Cursor : `/add-plugin pstack` puis `/setup-pstack`
  - Claude Code : `/plugin marketplace add cursor/plugins` puis `/plugin install pstack@cursor-plugins`
- Skill du repo : `.claude/skills/new-game`.

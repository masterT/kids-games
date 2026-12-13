import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist/**', 'node_modules/**', '**/node_modules/**', 'test-results/**', 'playwright-report/**', '.claude/**'] },
  js.configs.recommended,
  ...tseslint.configs.strict,
  {
    files: ['**/*.ts'],
    rules: {
      'no-console': ['error', { allow: ['warn', 'error'] }],
      '@typescript-eslint/consistent-type-imports': 'error',
      'max-lines': ['error', { max: 250, skipBlankLines: true, skipComments: true }],
    },
  },
  {
    // La logique de jeu est pure : pas de moteur, pas de DOM, pas de hasard caché.
    files: ['games/*/src/logic/**/*.ts', 'templates/*/src/logic/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [
        { group: ['phaser', 'phaser/*'], message: 'src/logic/ est pur : pas de Phaser ici.' },
        { group: ['@kids/kit', '@kids/kit/*'], message: 'src/logic/ est pur : pas de kit ici.' },
        { group: ['../scenes/*', '../*'], message: 'src/logic/ ne dépend que de lui-même.' },
      ] }],
      'no-restricted-globals': ['error', 'window', 'document', 'localStorage', 'speechSynthesis'],
      'no-restricted-properties': ['error', { object: 'Math', property: 'random', message: 'Passe un rng en paramètre (testable).' }],
    },
  },
  {
    // Pas de couleurs en dur dans les scènes : elles viennent de src/style.ts.
    files: ['games/*/src/scenes/**/*.ts', 'templates/*/src/scenes/**/*.ts'],
    rules: {
      'no-restricted-syntax': ['error', {
        selector: 'Literal[value=/^#[0-9a-fA-F]{3,8}$/]',
        message: 'Couleur en dur : ajoute-la à src/style.ts.',
      }],
    },
  },
  {
    files: ['scripts/**/*.mjs', 'e2e/**/*.ts', '*.config.*'],
    languageOptions: { globals: { process: 'readonly', console: 'readonly', URL: 'readonly' } },
    rules: { 'no-console': 'off' },
  },
);

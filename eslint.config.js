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
    // Game logic is pure: no engine, no DOM, no hidden randomness.
    files: ['games/*/src/logic/**/*.ts', 'templates/*/src/logic/**/*.ts'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [
        { group: ['phaser', 'phaser/*'], message: 'src/logic/ is pure: no Phaser here.' },
        { group: ['@kids/kit', '@kids/kit/*'], message: 'src/logic/ is pure: no kit here.' },
        { group: ['../scenes/*', '../*'], message: 'src/logic/ only depends on itself.' },
      ] }],
      'no-restricted-globals': ['error', 'window', 'document', 'localStorage', 'speechSynthesis'],
      'no-restricted-properties': ['error', { object: 'Math', property: 'random', message: 'Pass an rng parameter instead (testable).' }],
    },
  },
  {
    // No hard-coded colors or UI text in scenes: use src/style.ts and src/i18n.ts.
    files: ['games/*/src/scenes/**/*.ts', 'templates/*/src/scenes/**/*.ts'],
    rules: {
      'no-restricted-syntax': ['error',
        {
          selector: 'Literal[value=/^#[0-9a-fA-F]{3,8}$/]',
          message: 'Hard-coded color: add it to src/style.ts.',
        },
        {
          selector: "CallExpression[callee.name='addButton'] > Literal.arguments:nth-child(4)[value=/[A-Za-z\\u00C0-\\u00FF]/]",
          message: 'Hard-coded UI text: add it to src/i18n.ts and use t().',
        },
        {
          selector: "CallExpression[callee.property.name='text'][callee.object.property.name='add'] > Literal.arguments:nth-child(3)[value=/[A-Za-z\\u00C0-\\u00FF]/]",
          message: 'Hard-coded UI text: add it to src/i18n.ts and use t().',
        },
      ],
    },
  },
  {
    files: ['scripts/**/*.mjs', 'e2e/**/*.ts', '*.config.*'],
    languageOptions: { globals: { process: 'readonly', console: 'readonly', URL: 'readonly', fetch: 'readonly', Buffer: 'readonly' } },
    rules: { 'no-console': 'off' },
  },
);

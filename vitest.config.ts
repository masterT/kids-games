import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['packages/*/tests/**/*.test.ts', 'games/*/tests/**/*.test.ts', 'templates/*/tests/**/*.test.ts'],
    environment: 'node',
  },
});

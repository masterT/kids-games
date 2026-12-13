import { defineConfig, devices } from '@playwright/test';

const chromePath = process.env.CHROME_PATH;

export default defineConfig({
  testDir: 'e2e',
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4321',
    ...devices['Pixel 7'],
    ...(chromePath ? { launchOptions: { executablePath: chromePath } } : {}),
  },
  webServer: {
    command: 'node scripts/serve-dist.mjs',
    url: 'http://127.0.0.1:4321',
    reuseExistingServer: !process.env.CI,
  },
});

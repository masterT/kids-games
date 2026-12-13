import { expect, test } from '@playwright/test';
import { readdirSync, existsSync } from 'node:fs';

// One test per built game in dist/ and per locale: it boots, renders, and logs no errors.
const games = existsSync('dist')
  ? readdirSync('dist', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
  : [];
const locales = [
  { query: '', suffix: '' },
  { query: '?lang=en', suffix: '-en' },
];

test('home page lists every game', async ({ page }) => {
  await page.goto('/');
  for (const slug of games) await expect(page.locator(`a[href="./${slug}/"]`)).toBeVisible();
});

for (const slug of games) {
  for (const { query, suffix } of locales) {
    test(`${slug}${query} boots without errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text());
      });
      await page.goto(`/${slug}/${query}`);
      const canvas = page.locator('#game canvas');
      await expect(canvas).toBeVisible();
      await page.waitForTimeout(500);
      const box = await canvas.boundingBox();
      if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height * 0.75);
      await page.waitForTimeout(300);
      await page.screenshot({ path: `test-results/${slug}${suffix}.png` });
      expect(errors).toEqual([]);
    });
  }
}

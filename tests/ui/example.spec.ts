import { test, expect } from '@playwright/test';

test('Playwright is configured @smoke', async ({ page }) => {
  await page.setContent('<h1>Automation ready</h1>');
  await expect(
    page.getByRole('heading', { name: 'Automation ready' }),
  ).toBeVisible();
});

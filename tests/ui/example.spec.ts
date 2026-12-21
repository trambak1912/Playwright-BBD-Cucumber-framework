import { test, expect } from '@playwright/test';

test('Playwright is configured', async ({ page }) => {
  await page.setContent('<h1>Automation ready</h1>');
  await expect(
    page.getByRole('heading', { name: 'Automation ready' }),
  ).toBeVisible();
});

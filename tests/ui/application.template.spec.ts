import { test, expect } from '@playwright/test';
import { environment } from '../../src/config/environment';

test.describe('Application UI template', () => {
  test.skip(
    !environment.baseUrl,
    'Configure BASE_URL before running application UI tests',
  );

  test('application home page loads @regression', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveURL(/https?:\/\//);
    await expect(page.locator('body')).toBeVisible();
  });
});

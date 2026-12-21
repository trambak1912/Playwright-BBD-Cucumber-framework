import { defineConfig, devices } from '@playwright/test';
import { environment } from './src/config/environment';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : environment.retries,
  workers: process.env.CI ? 2 : environment.workers,

  timeout: environment.timeout,

  expect: {
    timeout: environment.actionTimeout,
  },

  reporter: [
    ['list'],
    [
      'junit',
      {
        outputFile: 'reports/playwright/junit.xml',
      },
    ],
    [
      'html',
      {
        outputFolder: 'reports/playwright',
        open: 'never',
      },
    ],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
      },
    ],
  ],

  use: {
    baseURL: environment.baseUrl || undefined,
    headless: environment.headless,
    actionTimeout: environment.actionTimeout,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    environment.browser === 'chromium'
      ? { name: 'chromium', use: { ...devices['Desktop Chrome'] } }
      : environment.browser === 'firefox'
        ? { name: 'firefox', use: { ...devices['Desktop Firefox'] } }
        : { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});

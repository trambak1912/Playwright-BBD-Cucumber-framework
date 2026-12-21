import { Given, Then } from '@cucumber/cucumber';

import { expect } from '@playwright/test';
import { environment } from '../../../src/config/environment';
import { CustomWorld } from '../support/world';

Given(
  'I navigate to the application home page',
  async function (this: CustomWorld) {
    if (!environment.baseUrl) {
      throw new Error('Please configure BASE_URL in .env');
    }

    await this.page.goto(environment.baseUrl);
  },
);

Then(
  'the application page should load successfully',
  async function (this: CustomWorld) {
    await expect(this.page).toHaveURL(/https?:\/\//);
  },
);

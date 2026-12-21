
import {
  When,
  Then
} from '@cucumber/cucumber';

import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When(
  'I send a GET request to {string}',
  async function (this: CustomWorld, path: string) {
    const response = await this.api.get(path);

    this.responseStatus = response.status();
    this.responseBody = await response.json();
  }
);

Then(
  'the API response status should be {int}',
  function (this: CustomWorld, expected: number) {
    expect(this.responseStatus).toBe(expected);
  }
);

Then(
  'the API response should contain {string}',
  function (this: CustomWorld, key: string) {
    expect(this.responseBody).toHaveProperty(key);
  }
);


import {
  BeforeAll,
  AfterAll,
  Before,
  After,
  Status
} from '@cucumber/cucumber';

import {
  chromium,
  firefox,
  webkit,
  Browser,
  request
} from 'playwright';

import { environment } from '../../../src/config/environment';
import { CustomWorld } from './world';
import { Logger } from '../../../src/utils/logger';

let browser: Browser;

BeforeAll(async function () {
  const browsers = { chromium, firefox, webkit };
  browser = await browsers[
    environment.browser as keyof typeof browsers
  ].launch({ headless: environment.headless });

  Logger.info(`Started ${environment.browser}`);
});

Before(async function (this: CustomWorld) {
  this.context = await browser.newContext();
  this.page = await this.context.newPage();

  this.page.setDefaultTimeout(environment.actionTimeout);

  this.api = await request.newContext({
    baseURL: environment.apiBaseUrl,
    extraHTTPHeaders: {
      Accept: 'application/json'
    },
    timeout: environment.timeout
  });
});

After(async function (this: CustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot();
    await this.attach(screenshot, 'image/png');
  }

  await this.api?.dispose();
  await this.context?.close();
});

AfterAll(async function () {
  await browser?.close();
  Logger.info('Browser shutdown complete');
});

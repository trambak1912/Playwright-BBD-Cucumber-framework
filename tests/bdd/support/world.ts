
import {
  World,
  IWorldOptions,
  setWorldConstructor
} from '@cucumber/cucumber';

import {
  BrowserContext,
  Page,
  APIRequestContext
} from 'playwright';

export class CustomWorld extends World {
  page!: Page;
  context!: BrowserContext;
  api!: APIRequestContext;
  responseStatus?: number;
  responseBody?: unknown;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorld);

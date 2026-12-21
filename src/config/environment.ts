import dotenv from 'dotenv';

dotenv.config();
const environmentName = process.env.ENV ?? 'qa';
dotenv.config({ path: `config/environments/${environmentName}.env` });

export const environment = {
  name: process.env.ENV ?? 'qa',
  baseUrl: process.env.BASE_URL ?? '',
  apiBaseUrl: process.env.API_BASE_URL ?? 'https://httpbin.org',
  browser: process.env.BROWSER ?? 'chromium',
  headless: process.env.HEADLESS !== 'false',
  timeout: Number(process.env.TIMEOUT ?? 30000),
  actionTimeout: Number(process.env.ACTION_TIMEOUT ?? 10000),
  retries: Number(process.env.RETRIES ?? 1),
  workers: Number(process.env.WORKERS ?? 4),
};

if (!['chromium', 'firefox', 'webkit'].includes(environment.browser)) {
  throw new Error(`Unsupported browser: ${environment.browser}`);
}

if (!Number.isFinite(environment.timeout) || environment.timeout <= 0) {
  throw new Error('TIMEOUT must be a positive number');
}

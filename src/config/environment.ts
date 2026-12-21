import dotenv from 'dotenv';

const shellEnvironment = { ...process.env };
dotenv.config();
const environmentName = shellEnvironment.ENV ?? process.env.ENV ?? 'qa';
dotenv.config({
  path: `config/environments/${environmentName}.env`,
  override: true,
});

for (const [key, value] of Object.entries(shellEnvironment)) {
  process.env[key] = value;
}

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

import dotenv from 'dotenv';
import path from 'path';
import type { EnvironmentConfig } from '../../config/environment.type';

dotenv.config();
const environmentName = process.env.ENV?.trim() || 'qa';
dotenv.config({
  path: path.resolve(
    process.cwd(),
    'config',
    'environments',
    `${environmentName}.env`,
  ),
});

function positiveInteger(name: string, fallback: number): number {
  const value = Number(process.env[name] ?? fallback);
  if (!Number.isInteger(value) || value < 0) {
    throw new Error(`${name} must be a non-negative integer`);
  }
  return value;
}

const browser = process.env.BROWSER ?? 'chromium';
if (!['chromium', 'firefox', 'webkit'].includes(browser)) {
  throw new Error(`Unsupported browser: ${browser}`);
}

const timeout = positiveInteger('TIMEOUT', 30000);
if (timeout === 0) {
  throw new Error('TIMEOUT must be greater than zero');
}

export const environment: EnvironmentConfig = {
  name: environmentName,
  baseUrl: process.env.BASE_URL?.trim() ?? '',
  apiBaseUrl: process.env.API_BASE_URL?.trim() ?? 'https://httpbin.org',
  browser: browser as EnvironmentConfig['browser'],
  headless: process.env.HEADLESS !== 'false',
  timeout,
  actionTimeout: positiveInteger('ACTION_TIMEOUT', 10000) || 10000,
  retries: positiveInteger('RETRIES', 1),
  workers: positiveInteger('WORKERS', 4) || 1,
};

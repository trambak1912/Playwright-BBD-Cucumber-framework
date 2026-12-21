import dotenv from 'dotenv';
import path from 'path';

type EnvironmentConfig = {
  name: string;
  baseUrl: string;
  apiBaseUrl: string;
  browser: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
  timeout: number;
  actionTimeout: number;
  retries: number;
  workers: number;
};

const environmentName = process.env.ENV ?? 'qa';

const environmentFile = path.resolve(
  process.cwd(),
  'config',
  'environments',
  `${environmentName}.env`,
);

dotenv.config({ path: environmentFile });

const required = ['BASE_URL', 'API_BASE_URL'];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required configuration: ${key}`);
  }
}

export const config: EnvironmentConfig = {
  name: environmentName,
  baseUrl: process.env.BASE_URL!,
  apiBaseUrl: process.env.API_BASE_URL!,
  browser: (process.env.BROWSER ?? 'chromium') as EnvironmentConfig['browser'],
  headless: process.env.HEADLESS !== 'false',
  timeout: Number(process.env.TIMEOUT ?? 30000),
  actionTimeout: Number(process.env.ACTION_TIMEOUT ?? 10000),
  retries: Number(process.env.RETRIES ?? 1),
  workers: Number(process.env.WORKERS ?? 4),
};

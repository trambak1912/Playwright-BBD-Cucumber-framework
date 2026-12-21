export interface EnvironmentConfig {
  name: string;
  baseUrl: string;
  apiBaseUrl: string;
  browser: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
  timeout: number;
  actionTimeout: number;
  retries: number;
  workers: number;
}

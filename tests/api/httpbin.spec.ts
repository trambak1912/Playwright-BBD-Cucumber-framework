
import { test, expect } from '@playwright/test';
import { environment } from '../../src/config/environment';

test.describe('API automation', () => {
  test('GET endpoint returns successful response', async ({ request }) => {
    const response = await request.get(
      `${environment.apiBaseUrl}/get`
    );

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty('url');
  });

  test('POST endpoint accepts JSON payload', async ({ request }) => {
    const payload = {
      name: 'Automation Framework',
      language: 'TypeScript'
    };

    const response = await request.post(
      `${environment.apiBaseUrl}/post`,
      { data: payload }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.json).toEqual(payload);
  });
});

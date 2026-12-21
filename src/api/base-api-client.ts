
import {
  APIRequestContext,
  APIResponse,
  expect
} from '@playwright/test';

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async get(path: string): Promise<APIResponse> {
    return this.request.get(path);
  }

  async post(path: string, data: unknown): Promise<APIResponse> {
    return this.request.post(path, { data });
  }

  async put(path: string, data: unknown): Promise<APIResponse> {
    return this.request.put(path, { data });
  }

  async patch(path: string, data: unknown): Promise<APIResponse> {
    return this.request.patch(path, { data });
  }

  async delete(path: string): Promise<APIResponse> {
    return this.request.delete(path);
  }

  async expectStatus(
    response: APIResponse,
    expectedStatus: number
  ): Promise<void> {
    expect(response.status()).toBe(expectedStatus);
  }
}

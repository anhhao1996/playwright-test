import { APIRequestContext } from '@playwright/test';

export class ApiHelpers {
  constructor(private readonly request: APIRequestContext) {}

  async get<T = unknown>(endpoint: string): Promise<{ status: number; body: T }> {
    const response = await this.request.get(endpoint);
    return {
      status: response.status(),
      body: (await response.json()) as T,
    };
  }

  async post<T = unknown>(
    endpoint: string,
    data?: Record<string, unknown>,
  ): Promise<{ status: number; body: T }> {
    const response = await this.request.post(endpoint, { data });
    return {
      status: response.status(),
      body: (await response.json()) as T,
    };
  }

  async put<T = unknown>(
    endpoint: string,
    data?: Record<string, unknown>,
  ): Promise<{ status: number; body: T }> {
    const response = await this.request.put(endpoint, { data });
    return {
      status: response.status(),
      body: (await response.json()) as T,
    };
  }

  async delete(endpoint: string): Promise<{ status: number }> {
    const response = await this.request.delete(endpoint);
    return { status: response.status() };
  }
}

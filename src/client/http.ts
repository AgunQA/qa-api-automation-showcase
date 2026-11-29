import type { APIResponse } from '@playwright/test';

export async function readJson<T>(response: APIResponse): Promise<T> {
  const text = await response.text();
  if (!text.trim()) {
    return {} as T;
  }
  return JSON.parse(text) as T;
}

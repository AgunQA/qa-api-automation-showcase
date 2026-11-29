import { expect } from '@playwright/test';

export function expectHttpStatus(
  status: number,
  body: unknown,
  expected: number,
  message: string,
): void {
  expect(status, `${message}. body=${JSON.stringify(body)}`).toBe(expected);
}

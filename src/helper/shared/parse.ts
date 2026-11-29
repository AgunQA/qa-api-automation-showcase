import type { ZodTypeAny } from 'zod';

export function parseBody<T>(body: unknown, schema: ZodTypeAny, message: string): T {
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    const detail = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || 'body'} ${issue.message}`)
      .join('; ');
    throw new Error(`${message}. ${detail}`);
  }

  return parsed.data as T;
}

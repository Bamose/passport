import { env } from '@/lib/env';

const TIMEOUT_MS = 30000;

const authHeaders = (): Record<string, string> =>
  env.apiKey ? { 'x-api-key': env.apiKey } : {};

export class ApiError extends Error {
  readonly status: number;

  constructor(path: string, status: number, detail?: string) {
    super(detail ?? `API ${path} failed with ${status}`);
    this.status = status;
  }
}

export function isTransientError(error: unknown) {
  if (error instanceof ApiError) {
    return error.status >= 500 || error.status === 408 || error.status === 429;
  }
  return (
    error instanceof TypeError ||
    (error instanceof Error && error.name === 'AbortError')
  );
}

function errorDetail(response: Response) {
  return response
    .json()
    .then((body) => (body as { error?: unknown }).error)
    .then((error) => (typeof error === 'string' ? error : undefined))
    .catch(() => undefined);
}

export async function postJson(path: string, body: unknown) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${env.apiUrl}${path}`, {
      body: JSON.stringify(body),
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      method: 'POST',
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new ApiError(path, response.status, await errorDetail(response));
    }
    return (await response.json()) as unknown;
  } finally {
    clearTimeout(timer);
  }
}

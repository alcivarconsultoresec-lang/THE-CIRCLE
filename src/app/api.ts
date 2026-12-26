export type ApiError = { error?: string };

export async function request<T>(action: string, method: 'GET' | 'POST' | 'PATCH' = 'GET', body?: unknown, query?: Record<string, string>): Promise<T> {
  const params = new URLSearchParams({ action, ...(query || {}) });
  const response = await fetch(`/api/community?${params.toString()}`, {
    method,
    credentials: 'same-origin',
    cache: 'no-store',
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const payload = await response.json().catch(() => ({})) as T & ApiError;
  if (!response.ok) throw new Error(payload.error || 'No se pudo completar la operación.');
  return payload;
}

export function messageOf(error: unknown, fallback = 'No se pudo completar la operación.') {
  return error instanceof Error ? error.message : fallback;
}

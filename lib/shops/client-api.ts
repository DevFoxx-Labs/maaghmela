/**
 * Typed browser client for the shops API (all calls same-origin, JSON, cookie session).
 * Returns `{ ok, status, data }` and never throws, so screens can show friendly errors.
 */
export type ApiResult<T> = { ok: true; status: number; data: T } | { ok: false; status: number; error: string; message: string; issues?: { path: string; message: string }[] };

export async function api<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<ApiResult<T>> {
  try {
    const res = await fetch(path, {
      method: init.method ?? (init.body === undefined ? "GET" : "POST"),
      headers: init.body === undefined ? undefined : { "Content-Type": "application/json" },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
      credentials: "same-origin",
      cache: "no-store",
    });
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (res.ok) return { ok: true, status: res.status, data: data as T };
    return {
      ok: false,
      status: res.status,
      error: String(data.error ?? "error"),
      message: String(data.message ?? ""),
      issues: Array.isArray(data.issues) ? (data.issues as { path: string; message: string }[]) : undefined,
    };
  } catch {
    return { ok: false, status: 0, error: "network", message: "" };
  }
}

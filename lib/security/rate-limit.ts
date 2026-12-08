/**
 * Fixed-window rate limiter stored in PostgreSQL (`rate_limits`), so it holds across server
 * instances without Redis. One atomic upsert per check (no read-then-write race).
 * Fails CLOSED: if the database is unreachable the request is refused.
 *
 * Every public write endpoint calls `rateLimit()` (guarded by `pnpm check:security`).
 */
import { db } from "../db/client.ts";

export type Limit = { key: string; max: number; windowSec: number };

export type LimitResult = { ok: boolean; retryAfterSec: number };

/** Start of the window containing `now` (pure, tested). */
export function windowStart(now: number, windowSec: number): Date {
  const ms = windowSec * 1000;
  return new Date(Math.floor(now / ms) * ms);
}

export function retryAfter(now: number, windowSec: number): number {
  const ms = windowSec * 1000;
  return Math.max(1, Math.ceil((Math.floor(now / ms) * ms + ms - now) / 1000));
}

/** Checks every limit; all must pass. Counts are increased even when one fails (attempts count). */
export async function rateLimit(limits: Limit[], now = Date.now()): Promise<LimitResult> {
  try {
    const sql = db();
    let worst: LimitResult = { ok: true, retryAfterSec: 0 };
    for (const l of limits) {
      const start = windowStart(now, l.windowSec);
      const [row] = await sql<{ count: number }[]>`
        INSERT INTO rate_limits (key, window_start, count) VALUES (${l.key}, ${start}, 1)
        ON CONFLICT (key, window_start) DO UPDATE SET count = rate_limits.count + 1
        RETURNING count`;
      if (row.count > l.max) worst = { ok: false, retryAfterSec: Math.max(worst.retryAfterSec, retryAfter(now, l.windowSec)) };
    }
    return worst;
  } catch {
    return { ok: false, retryAfterSec: 60 };
  }
}

/** Deletes windows older than a day (called from the cleanup job). */
export async function pruneRateLimits(): Promise<number> {
  const r = await db()`DELETE FROM rate_limits WHERE window_start < now() - interval '1 day'`;
  return r.count;
}

export function tooMany(result: LimitResult): Response {
  return Response.json(
    { error: "too_many_requests", message: "Too many attempts. Please wait and try again." },
    { status: 429, headers: { "Retry-After": String(result.retryAfterSec) } },
  );
}

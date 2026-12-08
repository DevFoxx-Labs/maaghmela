/**
 * Shared helpers for the JSON API route handlers (website + Flutter app). Server only.
 * - `sameOrigin`: cookie-authenticated writes must come from our own pages (CSRF defence on top of
 *   SameSite=Lax). The app sends no cookie and no Origin, so it can't use cookie endpoints by mistake.
 * - `readJson`: size cap (16 KB) and JSON-only.
 * - `handle`: maps known errors to status codes; everything else is a generic 500 without details.
 */
import { ZodError, type ZodType } from "zod";
import { clientIp } from "../auth/identity.ts";
import { AuthNotConfigured } from "../auth/crypto.ts";
import { SmsNotConfigured } from "../auth/sms.ts";
import { DatabaseUnavailable } from "../db/client.ts";

export const MAX_JSON_BYTES = 16 * 1024;

export class HttpError extends Error {
  constructor(public status: number, public code: string, message: string) {
    super(message);
  }
}

export function requestContext(req: Request) {
  return { ip: clientIp(req.headers), userAgent: req.headers.get("user-agent") };
}

export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return req.headers.get("sec-fetch-site") === "same-origin";
  try {
    return new URL(origin).host === new URL(req.url).host;
  } catch {
    return false;
  }
}

export function assertSameOrigin(req: Request): void {
  if (!sameOrigin(req)) throw new HttpError(403, "bad_origin", "Request refused.");
}

export async function readJson<T>(req: Request, schema: ZodType<T>): Promise<T> {
  if (!(req.headers.get("content-type") ?? "").startsWith("application/json")) {
    throw new HttpError(415, "json_only", "Send JSON.");
  }
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > MAX_JSON_BYTES) throw new HttpError(413, "too_large", "Request too large.");
  const text = await req.text();
  if (text.length > MAX_JSON_BYTES) throw new HttpError(413, "too_large", "Request too large.");
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new HttpError(400, "bad_json", "Invalid JSON.");
  }
  return schema.parse(data);
}

export function json(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

/** Runs a handler and turns errors into safe JSON responses. */
export async function handle(fn: () => Promise<Response>): Promise<Response> {
  try {
    return await fn();
  } catch (e) {
    if (e instanceof ZodError) {
      return json({ error: "invalid", issues: e.issues.map((i) => ({ path: i.path.join("."), message: i.message })) }, 422);
    }
    if (e instanceof HttpError) return json({ error: e.code, message: e.message }, e.status);
    const status = (e as { status?: unknown })?.status;
    if (typeof status === "number" && [401, 403, 404, 422].includes(status)) {
      const code = { 401: "unauthorized", 403: "forbidden", 404: "not_found", 422: "invalid" }[status as 401 | 403 | 404 | 422];
      return json({ error: code, message: (e as Error).message }, status);
    }
    if (e instanceof DatabaseUnavailable || e instanceof SmsNotConfigured || e instanceof AuthNotConfigured) {
      return json({ error: "unavailable", message: "This service is not available right now." }, 503);
    }
    console.error("[api] unexpected error", (e as Error)?.name);
    return json({ error: "server_error", message: "Something went wrong. Please try again." }, 500);
  }
}

/** Positive integer id from a route param; anything else is a 404 (no enumeration hints). */
export function idParam(raw: string): number {
  if (!/^\d{1,12}$/.test(raw)) throw new HttpError(404, "not_found", "Not found.");
  return Number(raw);
}

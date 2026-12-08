/**
 * Server-side feature flags for database features. Fail closed, two keys:
 *   1. the env switch must be exactly "true" (FEATURE_SHOPS) — lets the build and CI run with no DB;
 *   2. the `feature_flags` row must exist with enabled = true — the owner's kill switch, no redeploy.
 * Any error (no DB, no row) = off. Endpoints refuse their work when off.
 */
import { db, hasDatabase } from "./db/client.ts";

export type FlagKey = "shops_directory" | "shops_signup" | "shops_reports";

export function shopsEnvOn(env: Record<string, string | undefined> = process.env): boolean {
  return env.FEATURE_SHOPS === "true";
}

export async function flagOn(key: FlagKey): Promise<boolean> {
  if (!shopsEnvOn() || !hasDatabase()) return false;
  try {
    const [row] = await db()<{ enabled: boolean }[]>`SELECT enabled FROM feature_flags WHERE key = ${key}`;
    return row?.enabled === true;
  } catch {
    return false;
  }
}

/** Sign-up and reports also need the directory itself to be on. */
export async function shopsFeature(key: FlagKey): Promise<boolean> {
  if (key === "shops_directory") return flagOn(key);
  const [dir, own] = await Promise.all([flagOn("shops_directory"), flagOn(key)]);
  return dir && own;
}

export function featureOff(): Response {
  return Response.json({ error: "feature_off", message: "This feature is not available right now." }, { status: 503 });
}

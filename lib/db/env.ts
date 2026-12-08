/**
 * Which database environment we are talking to (database-safety rule: environment first).
 * DB_ENV must be set explicitly. Anything unknown, or a non-local host without DB_ENV,
 * is treated as PRODUCTION so destructive commands are refused.
 */
export type DbEnv = "local" | "test" | "staging" | "production";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

export function databaseHost(url: string | undefined): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

export function dbEnv(env: Record<string, string | undefined> = process.env): DbEnv {
  const declared = env.DB_ENV;
  const host = databaseHost(env.DATABASE_URL);
  const isLocalHost = host !== null && LOCAL_HOSTS.has(host);
  if ((declared === "local" || declared === "test") && isLocalHost) return declared;
  if (declared === "staging") return "staging";
  // "local"/"test" on a remote host, unknown values and missing values: production.
  return "production";
}

/** Rollbacks, resets and test fixtures run only on a local or throwaway database. */
export function destructiveAllowed(env: Record<string, string | undefined> = process.env): boolean {
  const e = dbEnv(env);
  return e === "local" || e === "test";
}

/** A short line for logs and CLI output. Never prints the password. */
export function describeDb(env: Record<string, string | undefined> = process.env): string {
  const url = env.DATABASE_URL;
  if (!url) return "no DATABASE_URL";
  try {
    const u = new URL(url);
    return `${dbEnv(env)} · ${u.hostname}:${u.port || "5432"}/${u.pathname.replace(/^\//, "")}`;
  } catch {
    return "invalid DATABASE_URL";
  }
}

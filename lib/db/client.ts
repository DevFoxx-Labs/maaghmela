/**
 * The one PostgreSQL connection pool (server only). Fails closed: without DATABASE_URL every
 * query throws `DatabaseUnavailable`, and callers show the feature as switched off.
 * Never import this from a Client Component.
 */
import postgres from "postgres";

export class DatabaseUnavailable extends Error {
  constructor() {
    super("Database is not configured");
    this.name = "DatabaseUnavailable";
  }
}

type Sql = ReturnType<typeof postgres>;

const globalForDb = globalThis as unknown as { __mmSql?: Sql };

export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function db(): Sql {
  if (typeof window !== "undefined") throw new Error("lib/db is server-only");
  const url = process.env.DATABASE_URL;
  if (!url) throw new DatabaseUnavailable();
  if (!globalForDb.__mmSql) {
    globalForDb.__mmSql = postgres(url, {
      max: Number(process.env.DB_POOL_MAX ?? 5),
      idle_timeout: 20,
      connect_timeout: 5,
      // Every query has a hard ceiling, so a slow query can't pile up requests.
      connection: { statement_timeout: 5000, application_name: "maaghmela-web" },
      // TLS required for any non-local host.
      ssl: /@(localhost|127\.0\.0\.1|\[::1\])[:/]/.test(url) ? false : "require",
      onnotice: () => {},
    });
  }
  return globalForDb.__mmSql;
}

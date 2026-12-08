/**
 * Migration runner: `pnpm db:migrate` (up) · `pnpm db:migrate status` · `pnpm db:migrate down`.
 * - Prints the environment it talks to first (database-safety rule).
 * - Each migration runs in its own transaction with its version row (all or nothing).
 * - `down` (rollback of the last migration) only on DB_ENV=local|test with a local host.
 * Staging/production run `up` only, from the deploy pipeline.
 */
import postgres from "postgres";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describeDb, destructiveAllowed } from "../../lib/db/env.ts";

const DIR = join(import.meta.dirname, "..", "..", "db", "migrations");
const command = process.argv[2] ?? "up";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set. Nothing done.");
  process.exit(1);
}
console.log(`Database: ${describeDb()}`);

const versions = readdirSync(DIR)
  .filter((f) => f.endsWith(".up.sql"))
  .map((f) => f.replace(/\.up\.sql$/, ""))
  .sort();

const local = /@(localhost|127\.0\.0\.1|\[::1\])[:/]/.test(url);
const sql = postgres(url, { max: 1, ssl: local ? false : "require", onnotice: () => {} });

try {
  await sql`CREATE TABLE IF NOT EXISTS schema_migrations (version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`;
  const applied = new Set((await sql<{ version: string }[]>`SELECT version FROM schema_migrations`).map((r) => r.version));

  if (command === "status") {
    for (const v of versions) console.log(`${applied.has(v) ? "applied " : "pending "} ${v}`);
  } else if (command === "up") {
    const pending = versions.filter((v) => !applied.has(v));
    if (pending.length === 0) console.log("Up to date.");
    for (const v of pending) {
      const text = readFileSync(join(DIR, `${v}.up.sql`), "utf8");
      await sql.begin(async (tx) => {
        await tx.unsafe(text);
        await tx`INSERT INTO schema_migrations (version) VALUES (${v})`;
      });
      console.log(`applied  ${v}`);
    }
  } else if (command === "down") {
    if (!destructiveAllowed()) {
      console.error("Refused: rollback only on DB_ENV=local or test with a local host.");
      process.exitCode = 1;
    } else {
      const last = versions.filter((v) => applied.has(v)).at(-1);
      if (!last) console.log("Nothing to roll back.");
      else {
        const text = readFileSync(join(DIR, `${last}.down.sql`), "utf8");
        await sql.begin(async (tx) => {
          await tx.unsafe(text);
          await tx`DELETE FROM schema_migrations WHERE version = ${last}`;
        });
        console.log(`rolled back ${last}`);
      }
    }
  } else {
    console.error(`Unknown command "${command}". Use up | status | down.`);
    process.exitCode = 1;
  }
} finally {
  await sql.end({ timeout: 5 });
}

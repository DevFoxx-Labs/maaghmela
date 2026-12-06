/**
 * Env-only SEO switches, with no imports so `next.config.ts` can load them.
 * Read at build time, like SITE_URL. Doc: docs/features/seo-and-search-console.md.
 */
export type Env = Record<string, string | undefined>;

/**
 * Search engines may index the site only on the real public origin. Fails closed:
 * needs an https `SITE_URL`, and is off when `SITE_NOINDEX=true` (staging) or on a
 * Vercel preview build.
 */
export function isIndexable(env: Env = process.env): boolean {
  const url = env.SITE_URL ?? "";
  if (!url.startsWith("https://")) return false;
  if (env.SITE_NOINDEX === "true") return false;
  if (env.VERCEL_ENV && env.VERCEL_ENV !== "production") return false;
  return true;
}

/**
 * Host the site must be served from, when `SITE_CANONICAL_REDIRECT=true` (fails closed).
 * Other hosts (www/apex twin, platform default domain) get a 308 to it, so Search Console
 * sees one canonical host. Null when off or when `SITE_URL` isn't https.
 */
export function canonicalRedirectHost(env: Env = process.env): string | null {
  if (env.SITE_CANONICAL_REDIRECT !== "true") return null;
  const url = env.SITE_URL ?? "";
  if (!url.startsWith("https://")) return null;
  try {
    return new URL(url).host;
  } catch {
    return null;
  }
}

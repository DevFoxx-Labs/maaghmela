/**
 * Security headers for every response (next.config.ts), kept here so `pnpm check:security`
 * can test them without loading Next.
 *
 * CSP choice (2026-12-07, implementation plan F2 / gap G-07): a **static** policy, not a
 * per-request nonce. Next 16 can only add nonces to dynamically rendered pages, and a nonce
 * is incompatible with the static shell (`cacheComponents`). That would make every page
 * server-rendered per request: slower first paint, no CDN caching and no offline copy
 * (WP-01). So scripts still allow `'unsafe-inline'` (Next's inline RSC payload needs it
 * without a nonce); everything else is locked to our own origin. Removing `'unsafe-inline'`
 * (hash-based CSP / SRI once stable) is gap G-32.
 *
 * Adding a third party (analytics, embed, font, tile server) means adding its host here
 * **and** to the cookie registry and notices — see docs/features/legal-and-consent.md.
 */

export type Header = { key: string; value: string };

export type CspOptions = { dev: boolean };

export function cspDirectives({ dev }: CspOptions): Record<string, string[]> {
  return {
    "default-src": ["'self'"],
    // 'unsafe-eval' only in development (React's dev tooling); never in production.
    "script-src": ["'self'", "'unsafe-inline'", ...(dev ? ["'unsafe-eval'"] : [])],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:"],
    "font-src": ["'self'"],
    // Map tiles, the JSON API and (later) the service worker's fetches are all same-origin.
    "connect-src": ["'self'"],
    // maplibre's worker (self-hosted, /map-assets) and the offline service worker.
    "worker-src": ["'self'", "blob:"],
    "manifest-src": ["'self'"],
    "media-src": ["'self'"],
    "frame-src": ["'none'"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
    // Not in development: it would try to load http://localhost assets over https.
    ...(dev ? {} : { "upgrade-insecure-requests": [] }),
  };
}

export function contentSecurityPolicy(options: CspOptions): string {
  return Object.entries(cspDirectives(options))
    .map(([name, values]) => [name, ...values].join(" "))
    .join("; ");
}

export function securityHeaders(options: CspOptions): Header[] {
  return [
    { key: "Content-Security-Policy", value: contentSecurityPolicy(options) },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "X-Frame-Options", value: "DENY" },
    // geolocation=(self): only our own pages may ask, and only after a tap (Help, Places near me, Mela map).
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self), payment=()" },
    { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ];
}

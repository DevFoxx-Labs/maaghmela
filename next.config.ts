import type { NextConfig } from "next";
import { canonicalRedirectHost } from "./lib/seo-env";

/** Baseline security headers. A nonce-based CSP is still open (docs/known-gaps.md G-07). */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  // geolocation=(self): only our own pages may ask, and only after a tap (Help, Places near me, Mela map).
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // 75 = default; 60 only for photos under a dark scrim (closing banner), where it is invisible.
    qualities: [60, 75],
    // Top size = the widest source photo (assets/photos/*, 1672 px). No widths above it:
    // they would only repeat the same bytes in every srcset (web-performance rule).
    deviceSizes: [640, 828, 1080, 1280, 1672],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Mela map: versioned tile folders and worker never change, so cache them for a year.
      {
        source: "/map-tiles/:build/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
          { key: "Content-Type", value: "application/x-protobuf" },
        ],
      },
      { source: "/map-assets/:file", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // JSON API is for the apps, not search results.
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  async redirects() {
    // One canonical host for Search Console (www ↔ apex, platform domains). Opt-in via
    // SITE_CANONICAL_REDIRECT=true; the destination is fixed, so this is no open redirect.
    const host = canonicalRedirectHost();
    if (!host) return [];
    return [
      {
        source: "/:path*",
        missing: [{ type: "host", value: host.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") }],
        destination: `https://${host}/:path*`,
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

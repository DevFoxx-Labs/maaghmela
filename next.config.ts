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
    qualities: [75],
    // No 2048/3840: no source image is that wide (web-performance rule).
    deviceSizes: [640, 828, 1080, 1280, 1920],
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

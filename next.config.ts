import type { NextConfig } from "next";
import { canonicalRedirectHost } from "./lib/seo-env";
import { securityHeaders as buildSecurityHeaders } from "./lib/security/headers";

/** Security headers incl. CSP (lib/security/headers.ts; tested by `pnpm check:security`). */
const securityHeaders = buildSecurityHeaders({ dev: process.env.NODE_ENV === "development" });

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
      // Offline service worker (WP-01): never cached, so a fix reaches every phone on its next visit.
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
        ],
      },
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

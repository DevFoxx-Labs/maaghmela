import type { MetadataRoute } from "next";
import { absoluteUrl, isIndexable } from "@/lib/seo";

/**
 * /robots.txt. On the real https origin everything public is crawlable except the JSON API.
 * Local, staging (SITE_NOINDEX=true) and preview builds block all crawling, so a test copy
 * never competes with the live site in Google.
 */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable()) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}

import type { MetadataRoute } from "next";
import { sitemapEntries } from "@/lib/sitemap";

/** /sitemap.xml — see lib/sitemap.ts. Submit it in Google Search Console and Bing Webmaster Tools. */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries();
}

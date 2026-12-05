import type { MetadataRoute } from "next";
import { publicPaths } from "@/lib/content/guides";
import { notices } from "@/lib/legal";
import { absoluteUrl } from "@/lib/seo";

/** /sitemap.xml — built pages only (no "coming soon" routes), English and Hindi legal pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = publicPaths().map((path) => ({ url: absoluteUrl(path) }));
  const legal = ["/legal", "/hi/legal", ...notices.flatMap((n) => [`/legal/${n.slug}`, `/hi/legal/${n.slug}`])].map(
    (path) => ({ url: absoluteUrl(path) }),
  );
  return [...pages, ...legal];
}

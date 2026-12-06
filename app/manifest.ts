import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { sitePalette } from "@/lib/theme/palette";

/**
 * Web app manifest (served at /manifest.webmanifest). Icons come from the
 * brand-identity-kit (public/brand/brand.json → manifestIcons). Maskable icons
 * keep the sun-over-waves mark inside the 80 % safe circle.
 */
export default function manifest(): MetadataRoute.Manifest {
  const palette = sitePalette();
  return {
    name: `${siteConfig.name} ${siteConfig.place}`,
    short_name: siteConfig.name,
    description: siteConfig.description,
    lang: "en",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: palette.paperLight,
    // Classic keeps the logo green; the saffron palettes use their brand band.
    theme_color: palette.id === "classic" ? siteConfig.brandColors.forest : palette.band,
    icons: [
      { src: "/brand/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/brand/icons/icon-maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/brand/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/brand/icons/icon-monochrome-512.png", sizes: "512x512", type: "image/png", purpose: "monochrome" },
    ],
  };
}

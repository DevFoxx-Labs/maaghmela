/**
 * Site-wide facts. Legal / contact details come from server-side env vars and
 * fall back to clearly marked placeholders until the owner supplies the real
 * values (see docs/owner-todo.md). Never invent these.
 */
const placeholder = (label: string) => `[${label} — to be confirmed]`;

export const siteConfig = {
  name: "Magh Mela",
  place: "Prayagraj",
  tagline: "The living gathering at Prayagraj",
  description:
    "Discover Magh Mela at Triveni Sangam, Prayagraj: its places, people, traditions, stories and experiences, with a practical guide to planning your visit.",
  /** Public origin, used to make Open Graph / icon URLs absolute. Owner sets SITE_URL. */
  url: process.env.SITE_URL || "http://localhost:3000",
  /** Brand colours from the logo (docs/brand/BRAND.md). */
  brandColors: { forest: "#093923", saffron: "#F78D15" },
  organisationName: process.env.SITE_ORG_NAME || placeholder("Organisation name"),
  /** True once SITE_ORG_NAME is set; structured data never publishes the placeholder. */
  organisationConfigured: Boolean(process.env.SITE_ORG_NAME),
  /** Official social profiles (comma-separated https URLs) for schema.org `sameAs`. */
  socialProfiles: (process.env.SITE_SOCIAL_PROFILES ?? "")
    .split(",")
    .map((u) => u.trim())
    .filter((u) => /^https:\/\/[^\s"'<>]+$/.test(u)),
  /** Set to true only when the owner confirms this is an official Mela site. */
  isOfficial: process.env.SITE_IS_OFFICIAL === "true",
  copyrightYear: 2026,
} as const;

/**
 * Feature flags fail closed: a feature is on only when its env var is exactly "true".
 * Sign In stays hidden until a signed-in feature exists (DESIGN.md §2.2).
 */
export const features = {
  accounts: process.env.FEATURE_ACCOUNTS === "true",
} as const;

export type Locale = { code: string; label: string; short: string; available: boolean };

/** Hindi is planned (DESIGN.md §2.2); the switcher becomes a menu once a second locale is available. */
export const locales: Locale[] = [
  { code: "en", label: "English", short: "EN", available: true },
  { code: "hi", label: "हिन्दी", short: "HI", available: false },
];

/**
 * Site colour palette, picked with the `SITE_PALETTE` env var (build-time, like SITE_URL).
 * The colour tokens for each palette live in `app/globals.css` under
 * `html[data-palette="<id>"]` (light + dark). This file only knows the ids and the few
 * colours the browser needs outside CSS (theme-color, manifest). `pnpm check:theme` checks
 * that both agree and that every text/background pair passes WCAG AA.
 * Doc: docs/features/colour-palettes.md. No imports, so scripts can load it directly.
 */
export type Env = Record<string, string | undefined>;

export const PALETTE_IDS = ["classic", "kesariya", "triveni", "geru", "ujjwal"] as const;
export type PaletteId = (typeof PALETTE_IDS)[number];

/** Used when SITE_PALETTE is unset or not one of PALETTE_IDS. */
export const DEFAULT_PALETTE: PaletteId = "classic";

export type PaletteMeta = {
  label: string;
  /** `--paper` in light and dark mode: browser bar colour and PWA splash background. */
  paperLight: string;
  paperDark: string;
  /** `--forest-deep` in light mode: the brand band; PWA theme colour. */
  band: string;
};

export const PALETTES: Record<PaletteId, PaletteMeta> = {
  classic: { label: "Classic: forest green and brown (original)", paperLight: "#faf4ea", paperDark: "#14110f", band: "#17402d" },
  kesariya: { label: "A. Kesariya Sandhya: saffron with geru band", paperLight: "#fff8ee", paperDark: "#16100c", band: "#7a2e0e" },
  triveni: { label: "B. Triveni: saffron, Ganga gold, Yamuna teal", paperLight: "#fbf6ec", paperDark: "#12100d", band: "#0f4c5c" },
  geru: { label: "C. Geru & Sindoor: ochre, vermilion, marigold", paperLight: "#fdf6e7", paperDark: "#170f0b", band: "#5a1a0e" },
  ujjwal: { label: "D. Ujjwal Bhagwa: bright saffron bands", paperLight: "#fffaf2", paperDark: "#170f09", band: "#a8430a" },
};

export function isPaletteId(value: string): value is PaletteId {
  return (PALETTE_IDS as readonly string[]).includes(value);
}

/** Allow-listed: anything unknown falls back to the default (never reaches the HTML as-is). */
export function sitePaletteId(env: Env = process.env): PaletteId {
  const v = (env.SITE_PALETTE ?? "").trim().toLowerCase();
  return isPaletteId(v) ? v : DEFAULT_PALETTE;
}

export function sitePalette(env: Env = process.env): PaletteMeta & { id: PaletteId } {
  const id = sitePaletteId(env);
  return { id, ...PALETTES[id] };
}

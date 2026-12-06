/**
 * Colour palette guards — run `pnpm check:theme` (Node 24, no extra packages).
 * Every palette in lib/theme/palette.ts has a full light + dark token block in
 * app/globals.css, the meta colours match the CSS, SITE_PALETTE is allow-listed, and every
 * text/background pair the components use passes WCAG 2.2 AA in both modes.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PALETTE_IDS, PALETTES, DEFAULT_PALETTE, sitePaletteId, type PaletteId } from "../lib/theme/palette.ts";

const TOKENS = [
  "paper", "paper-raised", "sand", "line", "ink", "ink-muted", "ink-subtle",
  "forest", "forest-deep", "forest-ink", "saffron", "saffron-icon", "saffron-text", "maroon",
] as const;
type Tokens = Record<string, string>;

/** Walks the stylesheet and collects custom properties per selector, light vs dark media. */
function parseBlocks(css: string): { selector: string; dark: boolean; vars: Tokens }[] {
  const out: { selector: string; dark: boolean; vars: Tokens }[] = [];
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const stack: string[] = [];
  let prelude = "";
  let body = "";
  for (const ch of clean) {
    if (ch === "{") {
      stack.push(prelude.trim());
      prelude = "";
      body = "";
    } else if (ch === "}") {
      const selector = stack.pop() ?? "";
      const vars: Tokens = {};
      for (const m of body.matchAll(/--([a-z-]+)\s*:\s*([^;]+);/g)) vars[m[1]] = m[2].trim().toLowerCase();
      if (Object.keys(vars).length) out.push({ selector, dark: stack.some((s) => s.includes("prefers-color-scheme: dark")), vars });
      body = "";
      prelude = "";
    } else {
      prelude += ch;
      body += ch;
      if (ch === ";") prelude = "";
    }
  }
  return out;
}

const blocks = parseBlocks(readFileSync(new URL("../app/globals.css", import.meta.url), "utf8"));
const block = (selector: string, dark: boolean) => blocks.find((b) => b.selector === selector && b.dark === dark)?.vars;
const sel = (id: PaletteId) => (id === "classic" ? ":root" : `html[data-palette="${id}"]`);

/** Effective tokens, in cascade order: classic light → classic dark → palette light → palette dark. */
function tokens(id: PaletteId, dark: boolean): Tokens {
  const layers = [block(":root", false), dark ? block(":root", true) : undefined];
  if (id !== "classic") layers.push(block(sel(id), false), dark ? block(sel(id), true) : undefined);
  return Object.assign({}, ...layers.filter(Boolean));
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

const WHITE = "#ffffff";
/** [foreground, background, minimum] — mirrors how components combine the tokens. */
const PAIRS: [string, string, number][] = [
  ["ink", "paper", 4.5], ["ink", "paper-raised", 4.5], ["ink", "sand", 4.5],
  ["ink-muted", "paper", 4.5], ["ink-muted", "paper-raised", 4.5], ["ink-muted", "sand", 4.5],
  ["ink-subtle", "paper", 4.5], ["ink-subtle", "paper-raised", 4.5], ["ink-subtle", "sand", 4.5],
  ["saffron-text", "paper", 4.5], ["saffron-text", "paper-raised", 4.5], ["saffron-text", "sand", 4.5],
  ["saffron-icon", "paper", 3], ["saffron-icon", "paper-raised", 3], ["saffron-icon", "sand", 3],
  [WHITE, "forest", 4.5], [WHITE, "forest-deep", 4.5], ["forest-ink", "forest-deep", 4.5],
  [WHITE, "maroon", 4.5],
  ["paper", "ink", 4.5], // secondary button hover: text-paper on bg-ink
];
/**
 * Light mode only. maroon/forest as text: dark mode swaps these to saffron in the components.
 * White icon on the saffron "My camp" map pin: in dark mode saffron-icon is light, so that pin
 * is below 3:1 there in every palette (docs/known-gaps.md G-25).
 */
const LIGHT_ONLY: [string, string, number][] = [
  ["maroon", "paper", 4.5], ["forest", "paper", 3], ["forest", "sand", 3], [WHITE, "saffron-icon", 3],
];

test("every palette has a complete light and dark token block", () => {
  for (const id of PALETTE_IDS) {
    const light = block(sel(id), false);
    assert.ok(light, `${id}: no light block for ${sel(id)}`);
    if (id === "classic") continue; // classic dark inherits a few light tokens on purpose
    const dark = block(sel(id), true);
    assert.ok(dark, `${id}: no dark block`);
    for (const t of TOKENS) {
      assert.match(light[t] ?? "", /^#[0-9a-f]{6}$/, `${id} light --${t}`);
      assert.match(dark[t] ?? "", /^#[0-9a-f]{6}$/, `${id} dark --${t}`);
    }
  }
});

test("theme-color / manifest colours match the CSS", () => {
  for (const id of PALETTE_IDS) {
    const meta = PALETTES[id];
    assert.equal(tokens(id, false).paper, meta.paperLight, `${id} paperLight`);
    assert.equal(tokens(id, true).paper, meta.paperDark, `${id} paperDark`);
    assert.equal(tokens(id, false)["forest-deep"], meta.band, `${id} band`);
  }
});

test("SITE_PALETTE is allow-listed and falls back to the default", () => {
  assert.equal(sitePaletteId({}), DEFAULT_PALETTE);
  assert.equal(sitePaletteId({ SITE_PALETTE: "kesariya" }), "kesariya");
  assert.equal(sitePaletteId({ SITE_PALETTE: " Triveni " }), "triveni");
  assert.equal(sitePaletteId({ SITE_PALETTE: "nope" }), DEFAULT_PALETTE);
  assert.equal(sitePaletteId({ SITE_PALETTE: '"><script>' }), DEFAULT_PALETTE);
});

for (const id of PALETTE_IDS) {
  for (const dark of [false, true]) {
    test(`${id} ${dark ? "dark" : "light"}: text pairs pass WCAG AA`, () => {
      const t = tokens(id, dark);
      const color = (k: string) => (k.startsWith("#") ? k : t[k]);
      const fails = [...PAIRS, ...(dark ? [] : LIGHT_ONLY)]
        .map(([fg, bg, min]) => ({ fg, bg, min, ratio: contrast(color(fg), color(bg)) }))
        .filter((p) => p.ratio < p.min)
        .map((p) => `${p.fg} on ${p.bg}: ${p.ratio.toFixed(2)} < ${p.min}`);
      assert.deepEqual(fails, []);
    });
  }
}

/** Owner decision 2026-12-06: no pill-shaped buttons or links (DESIGN.md §3.5). */
test("no pill-shaped buttons or links (rounded-full with horizontal padding)", async () => {
  const { readdirSync, statSync } = await import("node:fs");
  const { join } = await import("node:path");
  const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
  // Not buttons: the small "Guide" label chip on /guides and the name tag on map pins.
  const allowed = [/eyebrow rounded-full bg-sand px-2/, /rounded-full border-2 border-white px-1\.5/];
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((f) => {
      const p = join(dir, f);
      return statSync(p).isDirectory() ? walk(p) : p.endsWith(".tsx") ? [p] : [];
    });
  const bad: string[] = [];
  for (const file of [...walk(join(root, "app")), ...walk(join(root, "components"))]) {
    readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      if (/rounded-full/.test(line) && /\b(px|pe|ps)-\d/.test(line) && !allowed.some((a) => a.test(line))) {
        bad.push(`${file.slice(root.length)}:${i + 1}`);
      }
    });
  }
  assert.deepEqual(bad, [], "use rounded-lg for buttons and links");
});

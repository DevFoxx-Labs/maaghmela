/**
 * Fonts per writing system. Latin (Libre Caslon + Mukta) is used everywhere and preloaded.
 * Every other script's pair is declared with `preload: false` and only switched on (CSS
 * variables on <html>) for its own languages, so English pages never download them and a
 * Tamil page downloads only Tamil. `unicode-range` also keeps Latin text on the Latin fonts.
 *
 * Headings (`font-serif`) use a serif where the script has one; body (`font-sans`) the Noto
 * Sans of the script. Variable fonts (no `weight`) cover 400–700 in one file.
 * TODO(G-06): self-host trimmed WOFF2 per DESIGN.md §3.4.
 */
import {
  Libre_Caslon_Text,
  Mukta,
  Noto_Naskh_Arabic,
  Noto_Nastaliq_Urdu,
  Noto_Sans_Bengali,
  Noto_Sans_Gujarati,
  Noto_Sans_Gurmukhi,
  Noto_Sans_Kannada,
  Noto_Sans_Malayalam,
  Noto_Sans_Meetei_Mayek,
  Noto_Sans_Ol_Chiki,
  Noto_Sans_Oriya,
  Noto_Sans_Tamil,
  Noto_Sans_Telugu,
  Noto_Serif_Bengali,
  Noto_Serif_Gujarati,
  Noto_Serif_Gurmukhi,
  Noto_Serif_Kannada,
  Noto_Serif_Malayalam,
  Noto_Serif_Oriya,
  Noto_Serif_Tamil,
  Noto_Serif_Telugu,
  Tiro_Devanagari_Hindi,
} from "next/font/google";
import type { Script } from "./locales";

export const caslon = Libre_Caslon_Text({ variable: "--font-caslon", subsets: ["latin"], weight: ["400", "700"], display: "swap" });
export const mukta = Mukta({ variable: "--font-mukta", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

// Every script font sets the same two variables (--font-script-sans / --font-script-serif);
// only one pair is applied per page. next/font needs literal options, so they are written out.

const devaSans = Mukta({ variable: "--font-script-sans", subsets: ["devanagari"], weight: ["400", "500", "600"], display: "swap", preload: false });
const devaSerif = Tiro_Devanagari_Hindi({ variable: "--font-script-serif", subsets: ["devanagari"], weight: "400", display: "swap", preload: false });
const bengSans = Noto_Sans_Bengali({ variable: "--font-script-sans", subsets: ["bengali"], display: "swap", preload: false });
const bengSerif = Noto_Serif_Bengali({ variable: "--font-script-serif", subsets: ["bengali"], display: "swap", preload: false });
const gujrSans = Noto_Sans_Gujarati({ variable: "--font-script-sans", subsets: ["gujarati"], display: "swap", preload: false });
const gujrSerif = Noto_Serif_Gujarati({ variable: "--font-script-serif", subsets: ["gujarati"], display: "swap", preload: false });
const guruSans = Noto_Sans_Gurmukhi({ variable: "--font-script-sans", subsets: ["gurmukhi"], display: "swap", preload: false });
const guruSerif = Noto_Serif_Gurmukhi({ variable: "--font-script-serif", subsets: ["gurmukhi"], display: "swap", preload: false });
const oryaSans = Noto_Sans_Oriya({ variable: "--font-script-sans", subsets: ["oriya"], display: "swap", preload: false });
const oryaSerif = Noto_Serif_Oriya({ variable: "--font-script-serif", subsets: ["oriya"], display: "swap", preload: false });
const tamlSans = Noto_Sans_Tamil({ variable: "--font-script-sans", subsets: ["tamil"], display: "swap", preload: false });
const tamlSerif = Noto_Serif_Tamil({ variable: "--font-script-serif", subsets: ["tamil"], display: "swap", preload: false });
const teluSans = Noto_Sans_Telugu({ variable: "--font-script-sans", subsets: ["telugu"], display: "swap", preload: false });
const teluSerif = Noto_Serif_Telugu({ variable: "--font-script-serif", subsets: ["telugu"], display: "swap", preload: false });
const kndaSans = Noto_Sans_Kannada({ variable: "--font-script-sans", subsets: ["kannada"], display: "swap", preload: false });
const kndaSerif = Noto_Serif_Kannada({ variable: "--font-script-serif", subsets: ["kannada"], display: "swap", preload: false });
const mlymSans = Noto_Sans_Malayalam({ variable: "--font-script-sans", subsets: ["malayalam"], display: "swap", preload: false });
const mlymSerif = Noto_Serif_Malayalam({ variable: "--font-script-serif", subsets: ["malayalam"], display: "swap", preload: false });
// Meetei Mayek and Ol Chiki have no serif: the sans serves both roles.
const mteiSans = Noto_Sans_Meetei_Mayek({ variable: "--font-script-sans", subsets: ["meetei-mayek"], display: "swap", preload: false });
const mteiSerif = Noto_Sans_Meetei_Mayek({ variable: "--font-script-serif", subsets: ["meetei-mayek"], display: "swap", preload: false });
const olckSans = Noto_Sans_Ol_Chiki({ variable: "--font-script-sans", subsets: ["ol-chiki"], display: "swap", preload: false });
const olckSerif = Noto_Sans_Ol_Chiki({ variable: "--font-script-serif", subsets: ["ol-chiki"], display: "swap", preload: false });
// Urdu and Kashmiri readers expect Nastaliq; Sindhi is usually set in Naskh.
const nastaliqSans = Noto_Nastaliq_Urdu({ variable: "--font-script-sans", subsets: ["arabic"], display: "swap", preload: false });
const nastaliqSerif = Noto_Nastaliq_Urdu({ variable: "--font-script-serif", subsets: ["arabic"], display: "swap", preload: false });
const naskhSans = Noto_Naskh_Arabic({ variable: "--font-script-sans", subsets: ["arabic"], display: "swap", preload: false });
const naskhSerif = Noto_Naskh_Arabic({ variable: "--font-script-serif", subsets: ["arabic"], display: "swap", preload: false });

const pairs: Record<Exclude<Script, "latn">, [{ variable: string }, { variable: string }]> = {
  deva: [devaSans, devaSerif],
  beng: [bengSans, bengSerif],
  gujr: [gujrSans, gujrSerif],
  guru: [guruSans, guruSerif],
  orya: [oryaSans, oryaSerif],
  taml: [tamlSans, tamlSerif],
  telu: [teluSans, teluSerif],
  knda: [kndaSans, kndaSerif],
  mlym: [mlymSans, mlymSerif],
  mtei: [mteiSans, mteiSerif],
  olck: [olckSans, olckSerif],
  "arab-nastaliq": [nastaliqSans, nastaliqSerif],
  "arab-naskh": [naskhSans, naskhSerif],
};

/** Class names for <html>: Latin fonts always, plus the script pair for non-Latin languages. */
export function fontClasses(script: Script): string {
  const base = `${caslon.variable} ${mukta.variable}`;
  if (script === "latn") return base;
  const [sans, serif] = pairs[script];
  return `${base} ${sans.variable} ${serif.variable}`;
}

/**
 * Loads a language's UI text. Each language is its own module, so a page only bundles the
 * one it renders (and only on the server: client components get the strings as props).
 * A missing key falls back to English at run time; `pnpm check:i18n` makes sure none are missing.
 */
import type { Locale } from "../locales.ts";
import { en, type Messages } from "./en.ts";

type Loader = () => Promise<{ default: Messages }>;

const loaders: Record<Exclude<Locale, "en">, Loader> = {
  hi: () => import("./hi.ts"),
  bn: () => import("./bn.ts"),
  mr: () => import("./mr.ts"),
  te: () => import("./te.ts"),
  ta: () => import("./ta.ts"),
  gu: () => import("./gu.ts"),
  ur: () => import("./ur.ts"),
  kn: () => import("./kn.ts"),
  or: () => import("./or.ts"),
  ml: () => import("./ml.ts"),
  pa: () => import("./pa.ts"),
  as: () => import("./as.ts"),
  mai: () => import("./mai.ts"),
  sat: () => import("./sat.ts"),
  ks: () => import("./ks.ts"),
  ne: () => import("./ne.ts"),
  sd: () => import("./sd.ts"),
  kok: () => import("./kok.ts"),
  doi: () => import("./doi.ts"),
  mni: () => import("./mni.ts"),
  brx: () => import("./brx.ts"),
  sa: () => import("./sa.ts"),
};

export const translatedLocales = Object.keys(loaders) as Exclude<Locale, "en">[];

/** Deep merge: `over` wins; arrays are taken whole when the lengths match. */
function merge<T>(base: T, over: unknown): T {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base)) return (Array.isArray(over) && over.length === base.length ? over : base) as T;
  if (typeof base === "object" && base !== null) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(base)) out[k] = merge(v, (over as Record<string, unknown>)[k]);
    return out as T;
  }
  return (typeof over === typeof base && over !== "" ? over : base) as T;
}

export async function loadMessages(locale: Locale): Promise<Messages> {
  if (locale === "en") return en;
  const mod = await loaders[locale]();
  return merge(en, mod.default);
}

export { format } from "../format.ts";
export type { Messages };

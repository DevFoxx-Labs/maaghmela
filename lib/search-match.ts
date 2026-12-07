/**
 * Site-search matching (docs/features/site-search.md): normalising, query words and scoring.
 * No content imports, so the browser bundle of /search stays small; the index itself is
 * built on the server by lib/search.ts. Pure, so `pnpm check:content` tests it in Node.
 */
export type SearchKind = "Guide" | "Snan day" | "Sacred site" | "Akhara" | "People" | "Interest" | "Story" | "Section";

export type SearchEntry = {
  title: string;
  description: string;
  href: string;
  kind: SearchKind;
  /** Extra words that should find this page: section headings, names in other scripts. */
  terms: string;
};

/** Longest query we look at (the hero box allows 120 characters). */
export const MAX_QUERY = 120;
const MAX_TOKENS = 8;
export const MAX_RESULTS = 30;

/** Common other spellings → the word our pages use. */
const ALIASES: Record<string, string> = {
  kalpavas: "kalpvas",
  kalpwas: "kalpvas",
  kalpvaas: "kalpvas",
  kalpavasi: "kalpvasi",
  allahabad: "prayagraj",
  hiuen: "xuanzang",
  tsang: "xuanzang",
  shahi: "amrit",
  akhada: "akhara",
  akhade: "akharas",
  ghats: "ghat",
  temples: "temple",
  hotels: "hotel",
  tents: "tent",
  toilets: "toilet",
};

/** Lower-case, drop Latin accents, keep letters (any script, with their vowel signs) and digits. */
export function normalise(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim();
}

/** The words of a query: capped in length and number, aliases resolved, duplicates dropped. */
export function queryTokens(query: string): string[] {
  const words = normalise(String(query ?? "").slice(0, MAX_QUERY)).split(" ").filter(Boolean);
  return [...new Set(words.map((w) => ALIASES[w] ?? w))].slice(0, MAX_TOKENS);
}

/**
 * Every query word must appear somewhere (title, terms or description). Title hits count
 * most, a word that starts a title word more still. Ties keep the index order (guides first).
 */
export function searchEntries(entries: SearchEntry[], query: string, limit = MAX_RESULTS): SearchEntry[] {
  const tokens = queryTokens(query);
  if (tokens.length === 0) return [];
  const scored: { score: number; i: number }[] = [];
  entries.forEach((e, i) => {
    const title = normalise(e.title);
    const terms = normalise(e.terms);
    const desc = normalise(e.description);
    let score = 0;
    for (const t of tokens) {
      let s = 0;
      if (title.includes(t)) s += 5 + (` ${title}`.includes(` ${t}`) ? 3 : 0);
      if (terms.includes(t)) s += 2;
      if (desc.includes(t)) s += 1;
      if (s === 0) return; // every word must match
      score += s;
    }
    scored.push({ score, i });
  });
  return scored
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, limit)
    .map(({ i }) => entries[i]);
}

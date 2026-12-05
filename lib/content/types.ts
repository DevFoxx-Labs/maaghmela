/**
 * Shared content model for the visitor-guide pages (snan dates, Kalpvas, how to reach, help…).
 * Text fields accept the safe inline syntax from `lib/legal/inline.ts`: `**bold**` and
 * `[label](/path | #anchor | https://… | mailto:…)`. Never HTML. Phone numbers use the helpline data.
 */

/** An official or primary source a reader can check a fact against. */
export type Source = { label: string; href: string };

/**
 * Whether the facts on a page have been checked against official sources.
 * `checkedOn` stays null until the owner (or an editor) has checked them; the page then
 * shows a "still being checked" note instead of a "checked on" stamp. Never fake a date here.
 */
export type FactCheck = {
  checkedOn: string | null; // ISO yyyy-mm-dd
  sources: Source[];
};

export type Faq = { q: string; a: string };

export type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "checklist"; items: string[] }
  | { type: "callout"; tone: "info" | "warning"; title?: string; text: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  /** A page-specific component (countdown, helpline list…) placed by the page. */
  | { type: "slot"; name: string };

export type Section = { id: string; heading: string; blocks: Block[] };

export type RelatedLink = { label: string; href: string; description?: string };

export type Guide = {
  /** Public path, e.g. "/guides/getting-there". */
  path: string;
  /** Breadcrumb trail above this page (Home is added automatically). */
  trail: RelatedLink[];
  eyebrow: string;
  /** The visible H1. */
  title: string;
  /** <title> text (the layout appends the site name). Keyword-first, under ~60 characters. */
  metaTitle: string;
  /** Meta description, under ~160 characters. */
  description: string;
  /** The first paragraph: a direct answer to the page's main question. */
  lead: string;
  /** Date the text was last edited (ISO). */
  updated: string;
  factCheck: FactCheck;
  sections: Section[];
  faqs: Faq[];
  related: RelatedLink[];
};

import { notFound } from "next/navigation";

/**
 * Any path under a language that no page matches: renders app/[lang]/not-found.tsx inside the
 * root layout, so the 404 keeps the visitor's language, menus and fonts.
 */
export default function MissingPage() {
  notFound();
}

import { Breadcrumbs } from "@/components/guide/guide-article";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { PrintControls } from "./print-controls";
import { PRINT_TEXT } from "@/lib/print/content";

/**
 * Shared frame for the printable help sheets (WP-10): screen-only title, intro, print buttons and
 * tips, then a true-size preview of the sheet. When printing, only the sheet is shown (globals.css).
 */
export function PrintPage({
  lang,
  title,
  lead,
  papers,
  path,
  children,
}: {
  lang: "en" | "hi";
  title: string;
  lead: string;
  papers: ("a4" | "a3")[];
  path: string;
  children: React.ReactNode;
}) {
  const t = PRINT_TEXT.screen[lang];
  const crumbs = [
    { label: lang === "hi" ? "होम" : "Home", href: "/" },
    { label: lang === "hi" ? "मदद" : "Help", href: "/help" },
    { label: title, href: path },
  ];
  return (
    <ContentInLanguages available={["en", "hi"]}>
      <div className="container-mela py-8 md:py-12 print:m-0 print:max-w-none print:p-0">
        <div className="mm-screen-only max-w-3xl">
          <Breadcrumbs crumbs={crumbs} />
          <h1 className="mt-4 font-serif text-[clamp(2rem,4vw,2.75rem)] leading-tight font-bold text-ink">{title}</h1>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-muted">{lead}</p>
          <div className="mt-5">
            <PrintControls papers={papers} labels={papers.length > 1 ? { a4: t.printA4, a3: t.printA3 } : { a4: t.print, a3: t.printA3 }} />
          </div>
          <p className="mt-3 text-sm text-ink-subtle">{t.tips}</p>
          <h2 className="mt-8 mb-3 eyebrow text-ink-subtle">{t.preview}</h2>
        </div>
        <div className="mm-sheet-frame">{children}</div>
      </div>
    </ContentInLanguages>
  );
}

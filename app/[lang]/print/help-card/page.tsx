import type { Metadata } from "next";
import { PrintPage } from "@/components/print/print-page";
import { getLocale } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { CARDS_PER_SHEET, PRINT_CARD_PATH, PRINT_TEXT, cardNumbers, melaNumbers, printedAddress } from "@/lib/print/content";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const t = PRINT_TEXT.screen[lang === "hi" ? "hi" : "en"];
  return {
    ...pageMetadata({ title: t.cardTitle, description: t.cardLead, path: PRINT_CARD_PATH, lang, translated: ["en", "hi"], absoluteTitle: false }),
    // A print tool, not a search result.
    robots: { index: false, follow: true },
  };
}

/** One pocket card: 112 first, then the other numbers, the Mela numbers (or blanks) and the address. EN + HI. */
function PocketCard() {
  const c = PRINT_TEXT.card;
  const [first, ...rest] = cardNumbers();
  return (
    <div className="mm-card">
      <div className="mm-card-top">
        <span className="font-bold">
          {c.title.en} · {c.title.hi}
        </span>
        <span>
          <b>{first.number}</b> {first.label.en} · {first.label.hi}
        </span>
      </div>
      <div className="mm-card-nums">
        {rest.map((n) => (
          <div key={n.number} className="mm-num">
            <b>{n.number}</b>
            {n.label.en} · {n.label.hi}
          </div>
        ))}
      </div>
      {melaNumbers().map((m) => (
        <div key={m.label.en}>
          {m.label.en} · {m.label.hi}:{" "}
          {m.number ? <b>{m.number}</b> : <span className="mm-blank" aria-label={`${c.blank.en} · ${c.blank.hi}`} />}
        </div>
      ))}
      <div className="mm-small">
        {c.lost.en} {c.lost.hi}
      </div>
      <div className="mm-small">
        {c.free.en} {c.free.hi}
      </div>
      <div className="mt-auto font-bold">{printedAddress("/help")}</div>
    </div>
  );
}

/** Pocket help card (WP-10): 8 identical bilingual cards on one A4 sheet, with cut lines. */
export default async function HelpCardPrintPage() {
  const lang = (await getLocale()) === "hi" ? "hi" : "en";
  const t = PRINT_TEXT.screen[lang];
  return (
    <PrintPage lang={lang} title={t.cardTitle} lead={t.cardLead} papers={["a4"]} path={PRINT_CARD_PATH}>
      <div className="mm-sheet" lang="en">
        <div className="mm-cards">
          {Array.from({ length: CARDS_PER_SHEET }, (_, i) => (
            <PocketCard key={i} />
          ))}
        </div>
      </div>
    </PrintPage>
  );
}

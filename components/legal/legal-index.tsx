import Link from "next/link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { notices } from "@/lib/legal";
import { noticePath } from "@/lib/legal/paths";
import type { Lang } from "@/lib/legal/types";
import { formatNoticeDate } from "./legal-document";

const ui: Record<Lang, { eyebrow: string; title: string; intro: string; version: string; other: string; otherHref: string }> = {
  en: {
    eyebrow: "Legal",
    title: "Privacy & legal",
    intro: "How we handle personal data, the rules for using this guide, and how to reach our Grievance Officer.",
    version: "Version",
    other: "हिन्दी में",
    otherHref: "/hi/legal",
  },
  hi: {
    eyebrow: "कानूनी",
    title: "गोपनीयता और कानूनी जानकारी",
    intro: "हम व्यक्तिगत डेटा कैसे संभालते हैं, इस गाइड के उपयोग के नियम, और हमारे शिकायत अधिकारी तक कैसे पहुँचें।",
    version: "संस्करण",
    other: "In English",
    otherHref: "/legal",
  },
};

export function LegalIndex({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <div className="container-mela py-10 md:py-14">
      <Eyebrow rule>{t.eyebrow}</Eyebrow>
      <h1 className="mt-2 font-serif text-[clamp(2.25rem,4vw,3rem)] leading-[1.1] font-bold text-ink">{t.title}</h1>
      <p className="mt-3 max-w-2xl text-ink-muted">{t.intro}</p>
      <Link
        href={t.otherHref}
        hrefLang={lang === "en" ? "hi" : "en"}
        className="mt-3 inline-flex min-h-9 items-center text-sm font-medium text-ink underline underline-offset-4"
      >
        {t.other}
      </Link>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {notices.map((n) => (
          <li key={n.slug}>
            <Link
              href={noticePath(n.slug, lang)}
              className="block h-full rounded-xl border border-line bg-paper-raised p-5 transition-colors hover:border-saffron-icon"
            >
              <span className="block font-serif text-xl font-bold text-ink">{n[lang].title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-ink-muted">{n[lang].summary}</span>
              <span className="mt-3 block text-xs text-ink-subtle">
                {t.version} {n.version} · {formatNoticeDate(n.lastUpdated, lang)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

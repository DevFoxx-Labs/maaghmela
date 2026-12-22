import type { Metadata } from "next";
import { GuideArticle } from "@/components/guide/guide-article";
import { guideLocales, localizedGuide } from "@/lib/content/guide-i18n";
import type { Guide } from "@/lib/content/types";
import { getLocale } from "@/lib/i18n/server";
import { guideMetadata } from "@/lib/seo";

/**
 * A guide page in the visitor's language when a translation exists (WP-04), else English with
 * a note. One place for the pattern so every guide page does it the same way.
 */
export async function localizedGuideMetadata(guide: Guide): Promise<Metadata> {
  const lang = await getLocale();
  return guideMetadata(localizedGuide(guide, lang).guide, lang, guideLocales(guide.path));
}

export async function LocalizedGuidePage({
  guide,
  photo,
  slots,
  structuredData,
  notice,
}: {
  guide: Guide;
  photo?: Parameters<typeof GuideArticle>[0]["photo"];
  /** Slot contents per content language ("en" | "hi"), so slot components can show their own text. */
  slots?: (lang: "en" | "hi") => Record<string, React.ReactNode>;
  structuredData?: unknown[];
  /** Above the title, per content language (e.g. the urgent official-update banner). */
  notice?: (lang: "en" | "hi") => React.ReactNode;
}) {
  const lang = await getLocale();
  const { guide: shown, contentLocale } = localizedGuide(guide, lang);
  const ui = contentLocale === "hi" ? "hi" : "en";
  return (
    <GuideArticle
      guide={shown}
      photo={photo}
      contentLocale={contentLocale}
      available={guideLocales(guide.path)}
      slots={slots?.(ui)}
      structuredData={structuredData}
      notice={notice?.(ui)}
    />
  );
}

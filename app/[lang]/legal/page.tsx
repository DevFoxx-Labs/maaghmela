import type { Metadata } from "next";
import { LegalIndex } from "@/components/legal/legal-index";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { pageMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/server";
import { LEGAL_LOCALES } from "@/lib/legal/paths";
import type { Lang } from "@/lib/legal/types";

const meta: Record<Lang, { title: string; description: string }> = {
  en: {
    title: "Privacy & legal",
    description: "Privacy Notice, Terms of Service, Cookie Policy and how to contact our Grievance Officer.",
  },
  hi: {
    title: "गोपनीयता और कानूनी जानकारी",
    description: "गोपनीयता सूचना, सेवा की शर्तें, कुकी नीति और हमारे शिकायत अधिकारी से संपर्क।",
  },
};

/** Notices exist in English and Hindi; other languages show the English text with a note. */
const noticeLang = (locale: string): Lang => (locale === "hi" ? "hi" : "en");

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({ ...meta[noticeLang(locale)], path: "/legal", lang: locale, translated: LEGAL_LOCALES });
}

export default async function LegalIndexPage() {
  const locale = await getLocale();
  return (
    <ContentInLanguages available={LEGAL_LOCALES} note="legal">
      <LegalIndex lang={noticeLang(locale)} />
    </ContentInLanguages>
  );
}

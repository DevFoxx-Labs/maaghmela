import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalDocument } from "@/components/legal/legal-document";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { getNotice, notices, resolveNotice } from "@/lib/legal";
import { legalVars } from "@/lib/legal/config";
import { pageMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/server";
import { LEGAL_LOCALES } from "@/lib/legal/paths";
import type { Lang } from "@/lib/legal/types";

/** Notices exist in English and Hindi; other languages show the English text with a note. */
const noticeLang = (locale: string): Lang => (locale === "hi" ? "hi" : "en");

export function generateStaticParams() {
  return notices.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/legal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const notice = getNotice(slug);
  if (!notice) return {};
  const locale = await getLocale();
  const body = notice[noticeLang(locale)];
  return pageMetadata({
    title: body.title,
    description: body.summary,
    path: `/legal/${slug}`,
    lang: locale,
    translated: LEGAL_LOCALES,
  });
}

export default async function LegalNoticePage({ params }: PageProps<"/[lang]/legal/[slug]">) {
  const { slug } = await params;
  const notice = getNotice(slug);
  if (!notice) notFound();
  const locale = await getLocale();
  return (
    <ContentInLanguages available={LEGAL_LOCALES} note="legal">
      <LegalDocument notice={resolveNotice(notice, noticeLang(locale), legalVars())} />
    </ContentInLanguages>
  );
}

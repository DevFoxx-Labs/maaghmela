import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalDocument } from "@/components/legal/legal-document";
import { getNotice, notices, resolveNotice } from "@/lib/legal";
import { legalVars } from "@/lib/legal/config";

export function generateStaticParams() {
  return notices.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hi/legal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const notice = getNotice(slug);
  if (!notice) return {};
  return {
    title: notice.hi.title,
    description: notice.hi.summary,
    alternates: { languages: { en: `/legal/${slug}`, hi: `/hi/legal/${slug}` } },
  };
}

export default async function HindiLegalNoticePage({ params }: PageProps<"/hi/legal/[slug]">) {
  const { slug } = await params;
  const notice = getNotice(slug);
  if (!notice) notFound();
  return <LegalDocument notice={resolveNotice(notice, "hi", legalVars())} />;
}

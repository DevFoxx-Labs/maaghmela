import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalDocument } from "@/components/legal/legal-document";
import { getNotice, notices, resolveNotice } from "@/lib/legal";
import { legalVars } from "@/lib/legal/config";
import { noticePath } from "@/lib/legal/paths";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return notices.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hi/legal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const notice = getNotice(slug);
  if (!notice) return {};
  const languages = { en: noticePath(slug, "en"), hi: noticePath(slug, "hi") };
  return pageMetadata({ title: notice.hi.title, description: notice.hi.summary, path: languages.hi, lang: "hi", languages });
}

export default async function HindiLegalNoticePage({ params }: PageProps<"/hi/legal/[slug]">) {
  const { slug } = await params;
  const notice = getNotice(slug);
  if (!notice) notFound();
  return <LegalDocument notice={resolveNotice(notice, "hi", legalVars())} />;
}

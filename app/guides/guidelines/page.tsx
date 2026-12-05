import type { Metadata } from "next";
import { GuideArticle } from "@/components/guide/guide-article";
import { guidelinesGuide } from "@/lib/content/guidelines";

const guide = guidelinesGuide;

export const metadata: Metadata = {
  title: guide.metaTitle,
  description: guide.description,
  alternates: { canonical: guide.path },
  openGraph: { title: guide.metaTitle, description: guide.description, url: guide.path },
};

export default function GuidelinesPage() {
  return <GuideArticle guide={guide} />;
}

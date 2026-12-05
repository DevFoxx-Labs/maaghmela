import type { Metadata } from "next";
import { GuideArticle } from "@/components/guide/guide-article";
import { kalpvasGuide } from "@/lib/content/kalpvas";

const guide = kalpvasGuide;

export const metadata: Metadata = {
  title: guide.metaTitle,
  description: guide.description,
  alternates: { canonical: guide.path },
  openGraph: { title: guide.metaTitle, description: guide.description, url: guide.path },
};

export default function KalpvasPage() {
  return <GuideArticle guide={guide} />;
}

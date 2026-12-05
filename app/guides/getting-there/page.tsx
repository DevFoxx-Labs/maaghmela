import type { Metadata } from "next";
import { GuideArticle } from "@/components/guide/guide-article";
import { gettingThereGuide } from "@/lib/content/getting-there";

const guide = gettingThereGuide;

export const metadata: Metadata = {
  title: guide.metaTitle,
  description: guide.description,
  alternates: { canonical: guide.path },
  openGraph: { title: guide.metaTitle, description: guide.description, url: guide.path },
};

export default function GettingTherePage() {
  return <GuideArticle guide={guide} />;
}

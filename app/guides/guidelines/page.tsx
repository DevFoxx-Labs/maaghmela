import type { Metadata } from "next";
import { guideMetadata } from "@/lib/seo";
import { GuideArticle } from "@/components/guide/guide-article";
import { guidelinesGuide } from "@/lib/content/guidelines";

const guide = guidelinesGuide;

export const metadata: Metadata = guideMetadata(guide);

export default function GuidelinesPage() {
  return <GuideArticle guide={guide} />;
}

import type { Metadata } from "next";
import { guideMetadata } from "@/lib/seo";
import { GuideArticle } from "@/components/guide/guide-article";
import { kalpvasGuide } from "@/lib/content/kalpvas";

const guide = kalpvasGuide;

export const metadata: Metadata = guideMetadata(guide);

export default function KalpvasPage() {
  return <GuideArticle guide={guide} />;
}

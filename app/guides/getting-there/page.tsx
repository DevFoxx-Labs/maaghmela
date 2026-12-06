import type { Metadata } from "next";
import { guideMetadata } from "@/lib/seo";
import { GuideArticle } from "@/components/guide/guide-article";
import { gettingThereGuide } from "@/lib/content/getting-there";

const guide = gettingThereGuide;

export const metadata: Metadata = guideMetadata(guide);

export default function GettingTherePage() {
  return <GuideArticle guide={guide} />;
}

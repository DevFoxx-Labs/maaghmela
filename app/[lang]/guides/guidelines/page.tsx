import type { Metadata } from "next";
import { LocalizedGuidePage, localizedGuideMetadata } from "@/components/guide/localized-guide-page";
import { guidePhotos } from "@/lib/content/photos";
import { guidelinesGuide } from "@/lib/content/guidelines";

export async function generateMetadata(): Promise<Metadata> {
  return localizedGuideMetadata(guidelinesGuide);
}

/** English and Hindi (WP-04); other languages show English with a note. */
export default function GuidelinesPage() {
  return <LocalizedGuidePage guide={guidelinesGuide} photo={guidePhotos[guidelinesGuide.path]} />;
}

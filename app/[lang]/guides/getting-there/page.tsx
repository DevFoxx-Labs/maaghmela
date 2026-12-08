import type { Metadata } from "next";
import { LocalizedGuidePage, localizedGuideMetadata } from "@/components/guide/localized-guide-page";
import { guidePhotos } from "@/lib/content/photos";
import { gettingThereGuide } from "@/lib/content/getting-there";

export async function generateMetadata(): Promise<Metadata> {
  return localizedGuideMetadata(gettingThereGuide);
}

/** English and Hindi (WP-04); other languages show English with a note. */
export default function GettingTherePage() {
  return <LocalizedGuidePage guide={gettingThereGuide} photo={guidePhotos[gettingThereGuide.path]} />;
}

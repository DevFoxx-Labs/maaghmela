import type { Metadata } from "next";
import { LocalizedGuidePage, localizedGuideMetadata } from "@/components/guide/localized-guide-page";
import { guidePhotos } from "@/lib/content/photos";
import { kalpvasGuide } from "@/lib/content/kalpvas";

export async function generateMetadata(): Promise<Metadata> {
  return localizedGuideMetadata(kalpvasGuide);
}

/** English and Hindi (WP-04); other languages show English with a note. */
export default function KalpvasPage() {
  return <LocalizedGuidePage guide={kalpvasGuide} photo={guidePhotos[kalpvasGuide.path]} />;
}

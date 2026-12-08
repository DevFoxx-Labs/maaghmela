import type { Metadata } from "next";
import { LocalizedGuidePage, localizedGuideMetadata } from "@/components/guide/localized-guide-page";
import { guidePhotos } from "@/lib/content/photos";
import { facilitiesGuide } from "@/lib/content/facilities";
import { FacilityFinder } from "@/components/facilities/facility-finder";
import { facilities } from "@/lib/facilities/data";
import { finderText } from "@/lib/facilities/text";

export async function generateMetadata(): Promise<Metadata> {
  return localizedGuideMetadata(facilitiesGuide);
}

/** English and Hindi (WP-04), with the facility finder (WP-05). */
export default function FacilitiesPage() {
  return (
    <LocalizedGuidePage
      guide={facilitiesGuide}
      photo={guidePhotos[facilitiesGuide.path]}
      slots={(lang) => ({ "facility-finder": <FacilityFinder facilities={facilities} lang={lang} strings={finderText[lang]} /> })}
    />
  );
}

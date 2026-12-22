import type { Metadata } from "next";
import { LocalizedGuidePage, localizedGuideMetadata } from "@/components/guide/localized-guide-page";
import { guidePhotos } from "@/lib/content/photos";
import { SnanTable } from "@/components/snan/snan-table";
import { UrgentBanner } from "@/components/updates/urgent-banner";
import { getSnanDays, snanDatesGuide, snanDatesProvisional } from "@/lib/content/snan";
import { melaEventJsonLd, snanEventJsonLd } from "@/lib/snan-calendar";

const guide = snanDatesGuide;

export async function generateMetadata(): Promise<Metadata> {
  return localizedGuideMetadata(guide);
}

/** English and Hindi (WP-04). */
export default function SnanDatesPage() {
  const days = getSnanDays();
  const mela = melaEventJsonLd();
  const events = [
    ...(mela ? [mela] : []),
    // Snan-day Events only from the official notice: provisional dates are not sent to search engines.
    ...(snanDatesProvisional() ? [] : days.flatMap((d) => (d.date ? [snanEventJsonLd({ ...d, date: d.date })] : []))),
  ];
  return (
    <LocalizedGuidePage
      guide={guide}
      photo={guidePhotos[guide.path]}
      slots={(lang) => ({ "snan-table": <SnanTable days={days} lang={lang} /> })}
      structuredData={events}
      notice={(lang) => <UrgentBanner lang={lang} className="mt-4" />}
    />
  );
}

import type { Metadata } from "next";
import { guideMetadata } from "@/lib/seo";
import { getLocale } from "@/lib/i18n/server";
import { GuideArticle } from "@/components/guide/guide-article";
import { guidePhotos } from "@/lib/content/photos";
import { SnanTable } from "@/components/snan/snan-table";
import { getSnanDays, snanDatesGuide, snanDatesProvisional } from "@/lib/content/snan";
import { melaEventJsonLd, snanEventJsonLd } from "@/lib/snan-calendar";

const guide = snanDatesGuide;

export async function generateMetadata(): Promise<Metadata> {
  return guideMetadata(guide, await getLocale());
}

export default function SnanDatesPage() {
  const days = getSnanDays();
  const mela = melaEventJsonLd();
  const events = [
    ...(mela ? [mela] : []),
    // Snan-day Events only from the official notice: provisional dates are not sent to search engines.
    ...(snanDatesProvisional() ? [] : days.flatMap((d) => (d.date ? [snanEventJsonLd({ ...d, date: d.date })] : []))),
  ];
  return <GuideArticle guide={guide} photo={guidePhotos[guide.path]} slots={{ "snan-table": <SnanTable days={days} /> }} structuredData={events} />;
}

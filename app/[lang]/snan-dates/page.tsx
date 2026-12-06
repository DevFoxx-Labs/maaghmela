import type { Metadata } from "next";
import { guideMetadata } from "@/lib/seo";
import { GuideArticle } from "@/components/guide/guide-article";
import { SnanTable } from "@/components/snan/snan-table";
import { getSnanDays, snanDatesGuide, snanDatesProvisional } from "@/lib/content/snan";
import { melaEventJsonLd, snanEventJsonLd } from "@/lib/snan-calendar";

const guide = snanDatesGuide;

export const metadata: Metadata = guideMetadata(guide);

export default function SnanDatesPage() {
  const days = getSnanDays();
  const mela = melaEventJsonLd();
  const events = [
    ...(mela ? [mela] : []),
    // Snan-day Events only from the official notice: provisional dates are not sent to search engines.
    ...(snanDatesProvisional() ? [] : days.flatMap((d) => (d.date ? [snanEventJsonLd({ ...d, date: d.date })] : []))),
  ];
  return <GuideArticle guide={guide} slots={{ "snan-table": <SnanTable days={days} /> }} structuredData={events} />;
}

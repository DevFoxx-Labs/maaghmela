import type { Metadata } from "next";
import { GuideArticle } from "@/components/guide/guide-article";
import { SnanTable } from "@/components/snan/snan-table";
import { getSnanDays, snanDatesGuide } from "@/lib/content/snan";
import { snanEventJsonLd } from "@/lib/snan-calendar";

const guide = snanDatesGuide;

export const metadata: Metadata = {
  title: guide.metaTitle,
  description: guide.description,
  alternates: { canonical: guide.path },
  openGraph: { title: guide.metaTitle, description: guide.description, url: guide.path },
};

export default function SnanDatesPage() {
  const days = getSnanDays();
  const events = days.flatMap((d) => (d.date ? [snanEventJsonLd({ ...d, date: d.date })] : []));
  return <GuideArticle guide={guide} slots={{ "snan-table": <SnanTable days={days} /> }} structuredData={events} />;
}

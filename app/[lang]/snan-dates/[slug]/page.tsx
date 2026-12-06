import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n/server";
import { notFound } from "next/navigation";
import { GuideArticle } from "@/components/guide/guide-article";
import { snanPhotos } from "@/lib/content/photos";
import { snanDayGuide } from "@/lib/content/snan-day-guide";
import { getSnanDay, getSnanDays, snanDatesProvisional } from "@/lib/content/snan";
import { snanEventJsonLd } from "@/lib/snan-calendar";
import { guideMetadata } from "@/lib/seo";
import { SnanDateCard } from "@/components/snan/snan-date-card";

export function generateStaticParams() {
  return getSnanDays().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/snan-dates/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const day = getSnanDay(slug);
  if (!day) return {};
  return guideMetadata(snanDayGuide(day), await getLocale());
}

export default async function SnanDayPage({ params }: PageProps<"/[lang]/snan-dates/[slug]">) {
  const { slug } = await params;
  const day = getSnanDay(slug);
  if (!day) notFound();
  const guide = snanDayGuide(day);
  return (
    <GuideArticle
      guide={guide}
      photo={snanPhotos[day.slug]}
      slots={{ "snan-date": <SnanDateCard day={day} /> }}
      structuredData={day.date && !snanDatesProvisional() ? [snanEventJsonLd({ ...day, date: day.date })] : []}
    />
  );
}

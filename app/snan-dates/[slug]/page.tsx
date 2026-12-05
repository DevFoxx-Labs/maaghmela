import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticle } from "@/components/guide/guide-article";
import { snanDayGuide } from "@/lib/content/snan-day-guide";
import { getSnanDay, getSnanDays } from "@/lib/content/snan";
import { snanEventJsonLd } from "@/lib/snan-calendar";
import { SnanDateCard } from "@/components/snan/snan-date-card";

export function generateStaticParams() {
  return getSnanDays().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/snan-dates/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const day = getSnanDay(slug);
  if (!day) return {};
  const guide = snanDayGuide(day);
  return {
    title: guide.metaTitle,
    description: guide.description,
    alternates: { canonical: guide.path },
    openGraph: { title: guide.metaTitle, description: guide.description, url: guide.path },
  };
}

export default async function SnanDayPage({ params }: PageProps<"/snan-dates/[slug]">) {
  const { slug } = await params;
  const day = getSnanDay(slug);
  if (!day) notFound();
  const guide = snanDayGuide(day);
  return (
    <GuideArticle
      guide={guide}
      slots={{ "snan-date": <SnanDateCard day={day} /> }}
      structuredData={day.date ? [snanEventJsonLd({ ...day, date: day.date })] : []}
    />
  );
}

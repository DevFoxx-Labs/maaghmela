import type { Metadata } from "next";
import { Alert02Icon, CallIcon, IdentityCardIcon, UserSearch01Icon } from "@hugeicons/core-free-icons";
import { Breadcrumbs } from "@/components/guide/guide-article";
import { JsonLd } from "@/components/guide/json-ld";
import { ShareLocationButton, SHARE_LOCATION_EN, SHARE_LOCATION_HI } from "@/components/help/share-location-button";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import Link from "@/components/i18n/link";
import { FactStamp } from "@/components/ui/fact-stamp";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { UrgentBanner } from "@/components/updates/urgent-banner";
import { telHref } from "@/lib/content/help";
import { FAMILY_CARD_PATH, LOST_LOCALES, LOST_PATH, khoyaPaya, lostText, type LostStep } from "@/lib/content/lost";
import { getLocale } from "@/lib/i18n/server";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const t = lostText(lang);
  return pageMetadata({ title: t.metaTitle, description: t.description, path: LOST_PATH, lang, translated: LOST_LOCALES, absoluteTitle: false });
}

function CallButtons({ numbers, label }: { numbers: string[]; label: string }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {numbers.map((num) => (
        <a
          key={num}
          href={telHref(num)}
          className={`inline-flex min-h-12 items-center gap-2 rounded-lg px-4 font-semibold ${
            num === "112" ? "bg-maroon text-white" : "border border-line bg-paper text-ink hover:border-saffron-icon"
          }`}
        >
          <Icon icon={CallIcon} size={18} />
          {label} {num}
        </a>
      ))}
    </div>
  );
}

function Steps({ steps, callLabel, big = false }: { steps: LostStep[]; callLabel: string; big?: boolean }) {
  return (
    <ol className="space-y-3">
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-4 rounded-xl border border-line bg-paper-raised p-4">
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-forest font-serif text-lg font-bold text-white dark:bg-saffron-icon dark:text-ink"
          >
            {i + 1}
          </span>
          <div className="min-w-0">
            <h3 className={`font-serif font-bold text-ink ${big ? "text-2xl" : "text-lg"}`}>{s.title}</h3>
            <p className={`mt-1 text-ink-muted ${big ? "text-lg" : ""}`}>
              <InlineText text={s.text} />
            </p>
            {s.calls && <CallButtons numbers={s.calls} label={callLabel} />}
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * "Someone is lost" (WP-02): what to do, in order, for the family and for the lost person.
 * Static, works offline (essential pack). Routes to the official lost-and-found system only.
 */
export default async function LostPage() {
  const lang = await getLocale();
  const t = lostText(lang);
  const crumbs = [
    { label: lang === "hi" ? "होम" : "Home", href: "/" },
    { label: t.eyebrow, href: "/help" },
    { label: t.jumpSomeone, href: LOST_PATH },
  ];
  return (
    <ContentInLanguages available={LOST_LOCALES}>
      <div className="container-mela max-w-3xl py-8 md:py-12">
        <JsonLd data={breadcrumbJsonLd(crumbs)} />
        <Breadcrumbs crumbs={crumbs} />
        <UrgentBanner lang={lang === "hi" ? "hi" : "en"} className="mt-4" />
        <p className="mt-6 text-sm font-semibold tracking-wide text-saffron-text uppercase">{t.eyebrow}</p>
        <h1 className="mt-2 font-serif text-[clamp(2rem,4vw,2.75rem)] leading-tight font-bold text-ink">{t.title}</h1>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">
          <InlineText text={t.lead} />
        </p>

        <a href="tel:112" className="mt-6 flex min-h-16 items-center gap-4 rounded-xl bg-maroon px-5 py-3 text-white hover:brightness-110">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-maroon">
            <Icon icon={CallIcon} size={20} />
          </span>
          <span className="font-serif text-2xl font-bold">{t.callLabel} 112</span>
        </a>

        <nav className="mt-4 grid gap-2 sm:grid-cols-2" aria-label={t.title}>
          <a href="#someone" className="flex min-h-12 items-center gap-2 rounded-lg border border-line bg-paper-raised px-4 font-semibold text-ink hover:border-saffron-icon">
            <Icon icon={UserSearch01Icon} size={20} className="text-saffron-icon" />
            {t.jumpSomeone}
          </a>
          <a href="#me" className="flex min-h-12 items-center gap-2 rounded-lg border border-line bg-paper-raised px-4 font-semibold text-ink hover:border-saffron-icon">
            <Icon icon={Alert02Icon} size={20} className="text-saffron-icon" />
            {t.jumpMe}
          </a>
        </nav>

        <section id="someone" aria-labelledby="someone-h" className="mt-10 scroll-mt-20">
          <h2 id="someone-h" className="mb-4 font-serif text-2xl font-bold text-ink">{t.someone.heading}</h2>
          <Steps steps={t.someone.steps} callLabel={t.callLabel} />

          <div className="mt-4 rounded-xl border border-line bg-sand p-4">
            <p className="font-semibold text-ink">{t.khoyaPaya}</p>
            {khoyaPaya.number ? (
              <CallButtons numbers={[khoyaPaya.number]} label={t.callLabel} />
            ) : (
              <p className="mt-1 text-sm text-ink-muted">{t.khoyaPayaPending}</p>
            )}
            <FactStamp fact={khoyaPaya} className="mt-2" lang={lang === "hi" ? "hi" : "en"} />
          </div>

          <div className="mt-4 rounded-xl border border-line bg-paper-raised p-4">
            <h3 className="font-serif text-lg font-bold text-ink">{t.tellThem.heading}</h3>
            <ul className="mt-2 list-disc space-y-1 ps-5 text-ink-muted">
              {t.tellThem.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>

          <div role="note" className="mt-4 flex gap-3 rounded-xl border border-maroon/40 bg-maroon/5 p-4">
            <Icon icon={Alert02Icon} size={20} className="mt-0.5 shrink-0 text-maroon dark:text-saffron-icon" />
            <p className="text-ink">
              <strong className="font-semibold">{t.fraud.title}.</strong> <InlineText text={t.fraud.text} />
            </p>
          </div>
        </section>

        <section id="me" aria-labelledby="me-h" className="mt-12 scroll-mt-20">
          <h2 id="me-h" className="font-serif text-3xl font-bold text-ink">{t.me.heading}</h2>
          <p className="mt-2 mb-4 text-lg text-ink-muted">{t.me.intro}</p>
          <Steps steps={t.me.steps} callLabel={t.callLabel} big />
          <h3 className="mt-6 mb-3 font-serif text-lg font-bold text-ink">{t.me.shareHeading}</h3>
          <ShareLocationButton strings={lang === "hi" ? SHARE_LOCATION_HI : SHARE_LOCATION_EN} />
        </section>

        <section aria-labelledby="before-h" className="mt-12 rounded-xl border border-line bg-paper-raised p-5">
          <h2 id="before-h" className="flex items-center gap-2 font-serif text-xl font-bold text-ink">
            <Icon icon={IdentityCardIcon} size={22} className="text-saffron-icon" />
            {t.before.heading}
          </h2>
          <ul className="mt-3 list-disc space-y-2 ps-5 text-ink-muted">
            {t.before.items.map((it) => (
              <li key={it}>
                <InlineText text={it} />
              </li>
            ))}
          </ul>
          <Link
            href={FAMILY_CARD_PATH}
            className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-lg bg-forest px-5 font-semibold text-white hover:bg-forest-deep"
          >
            <Icon icon={IdentityCardIcon} size={18} />
            {lang === "hi" ? "परिवार कार्ड बनाएँ" : "Make family cards"}
          </Link>
        </section>
      </div>
    </ContentInLanguages>
  );
}

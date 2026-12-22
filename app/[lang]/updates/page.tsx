import type { Metadata } from "next";
import { CheckmarkCircle02Icon, InformationCircleIcon, RssIcon } from "@hugeicons/core-free-icons";
import { Breadcrumbs } from "@/components/guide/guide-article";
import { JsonLd } from "@/components/guide/json-ld";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import { Icon } from "@/components/ui/icon";
import { InlineText } from "@/components/ui/inline-text";
import { UntilGuard } from "@/components/updates/until-guard";
import { UpdateCard } from "@/components/updates/update-card";
import { UPDATES_LOCALES, UPDATES_PATH } from "@/lib/content/updates";
import { getLocale } from "@/lib/i18n/server";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { updatesView } from "@/lib/updates/cached";
import { endOf } from "@/lib/updates/model";
import { updatesText } from "@/lib/updates/text";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const t = updatesText(lang);
  return pageMetadata({ title: t.metaTitle, description: t.description, path: UPDATES_PATH, lang, translated: UPDATES_LOCALES, absoluteTitle: false });
}

/**
 * Official updates (WP-07): closures, diversions, alerts and helpline changes re-published from
 * official sources, in English and Hindi (N-6). The list is cached for about a minute
 * (lib/updates/cached.ts), so items move to "Ended" without a deploy.
 */
export default async function UpdatesPage() {
  const lang = (await getLocale()) === "hi" ? "hi" : "en";
  const t = updatesText(lang);
  const view = await updatesView();
  const crumbs = [
    { label: lang === "hi" ? "होम" : "Home", href: "/" },
    { label: t.eyebrow, href: "/help" },
    { label: t.title, href: UPDATES_PATH },
  ];
  const feedHref = lang === "hi" ? "/api/v1/updates/feed?lang=hi" : "/api/v1/updates/feed";
  return (
    <ContentInLanguages available={UPDATES_LOCALES}>
      <div className="container-mela max-w-3xl py-8 md:py-12">
        <JsonLd data={breadcrumbJsonLd(crumbs)} />
        <Breadcrumbs crumbs={crumbs} />
        <p className="mt-6 text-sm font-semibold tracking-wide text-saffron-text uppercase">{t.eyebrow}</p>
        <h1 className="mt-2 font-serif text-[clamp(2rem,4vw,2.75rem)] leading-tight font-bold text-ink">{t.title}</h1>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-muted">
          <InlineText text={t.lead} />
        </p>
        <div role="note" className="mt-4 flex gap-3 rounded-xl border border-line bg-sand p-4">
          <Icon icon={InformationCircleIcon} size={20} className="mt-0.5 shrink-0 text-saffron-icon" />
          <p className="text-ink">{t.groundFirst}</p>
        </div>

        <section aria-labelledby="now-h" className="mt-10">
          <h2 id="now-h" className="mb-4 font-serif text-2xl font-bold text-ink">
            {t.now}
          </h2>
          {view.live.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line bg-paper-raised p-5">
              <p className="flex items-center gap-2 font-serif text-lg font-bold text-ink">
                <Icon icon={CheckmarkCircle02Icon} size={20} className="text-forest dark:text-saffron-icon" />
                {t.emptyTitle}
              </p>
              <p className="mt-1 text-ink-muted">{t.emptyText}</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {view.live.map((u) => (
                <li key={u.id}>
                  {/* An older saved copy marks the item as ended on the phone once its time is up. */}
                  <UntilGuard until={endOf(u)} fallback={<UpdateCard update={u} lang={lang} state="ended" />}>
                    <UpdateCard update={u} lang={lang} state="live" />
                  </UntilGuard>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-xs text-ink-subtle">{t.checked}</p>
        </section>

        {view.upcoming.length > 0 && (
          <section aria-labelledby="upcoming-h" className="mt-10">
            <h2 id="upcoming-h" className="mb-4 font-serif text-2xl font-bold text-ink">
              {t.upcoming}
            </h2>
            <ul className="space-y-4">
              {view.upcoming.map((u) => (
                <li key={u.id}>
                  <UpdateCard update={u} lang={lang} state="upcoming" />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="where-h" className="mt-10 rounded-xl border border-line bg-paper-raised p-5">
          <h2 id="where-h" className="font-serif text-xl font-bold text-ink">
            {t.whereElse.heading}
          </h2>
          <ul className="mt-3 list-disc space-y-2 ps-5 text-ink-muted">
            {t.whereElse.items.map((it) => (
              <li key={it}>
                <InlineText text={it} />
              </li>
            ))}
          </ul>
        </section>

        {view.ended.length > 0 && (
          <section aria-labelledby="ended-h" className="mt-10">
            <h2 id="ended-h" className="mb-4 font-serif text-2xl font-bold text-ink">
              {t.ended}
            </h2>
            <ul className="space-y-4">
              {view.ended.map((u) => (
                <li key={u.id}>
                  <UpdateCard update={u} lang={lang} state="ended" />
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-10 text-sm">
          <a href={feedHref} className="inline-flex min-h-11 items-center gap-2 text-ink-muted underline underline-offset-2 hover:text-ink">
            <Icon icon={RssIcon} size={18} className="text-saffron-icon" />
            {t.feed}
          </a>
        </p>
      </div>
    </ContentInLanguages>
  );
}

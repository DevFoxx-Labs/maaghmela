import type { Metadata } from "next";
import { IdentityCardIcon } from "@hugeicons/core-free-icons";
import { Breadcrumbs } from "@/components/guide/guide-article";
import { JsonLd } from "@/components/guide/json-ld";
import { FamilyCardMaker } from "@/components/family-card/family-card-maker";
import { ContentInLanguages } from "@/components/i18n/translation-notes";
import Link from "@/components/i18n/link";
import { Icon } from "@/components/ui/icon";
import { FAMILY_CARD_PATH, LOST_LOCALES, LOST_PATH } from "@/lib/content/lost";
import { makerText } from "@/lib/family-card/text";
import { getLocale } from "@/lib/i18n/server";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const t = makerText(lang);
  return pageMetadata({ title: t.metaTitle, description: t.description, path: FAMILY_CARD_PATH, lang, translated: LOST_LOCALES });
}

/** Family card (WP-03). The form and cards live in the browser only; this page sends nothing. */
export default async function FamilyCardPage() {
  const lang = await getLocale();
  const t = makerText(lang);
  // Printed on every card: where to read what to do (a fixed public URL, never personal data).
  const helpUrl = `${new URL(siteConfig.url).host}${lang === "hi" ? `/hi${LOST_PATH}` : LOST_PATH}`;
  const crumbs = [
    { label: lang === "hi" ? "होम" : "Home", href: "/" },
    { label: t.eyebrow, href: "/help" },
    { label: t.title, href: FAMILY_CARD_PATH },
  ];
  return (
    <ContentInLanguages available={LOST_LOCALES}>
      <div className="container-mela max-w-4xl py-8 md:py-12">
        <JsonLd data={breadcrumbJsonLd(crumbs)} />
        <Breadcrumbs crumbs={crumbs} />
        <p className="mt-6 text-sm font-semibold tracking-wide text-saffron-text uppercase">{t.eyebrow}</p>
        <h1 className="mt-2 flex items-center gap-3 font-serif text-[clamp(2rem,4vw,2.75rem)] leading-tight font-bold text-ink">
          <Icon icon={IdentityCardIcon} size={36} className="shrink-0 text-saffron-icon" />
          {t.title}
        </h1>
        <p className="mt-4 max-w-3xl text-[1.0625rem] leading-relaxed text-ink-muted">{t.lead}</p>

        <div className="mt-8">
          <FamilyCardMaker t={t} helpUrl={helpUrl} />
          <noscript>
            <p className="mt-4 rounded-xl border border-line bg-sand p-4 text-ink">{t.noJs}</p>
          </noscript>
        </div>

        <section aria-labelledby="tips-h" className="mt-10 rounded-xl border border-line bg-paper-raised p-5">
          <h2 id="tips-h" className="font-serif text-xl font-bold text-ink">
            {t.tipsHeading}
          </h2>
          <ul className="mt-3 list-disc space-y-2 ps-5 text-ink-muted">
            {t.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
          <p className="mt-4">
            <Link href={LOST_PATH} className="font-semibold text-saffron-text underline underline-offset-2">
              {lang === "hi" ? "कोई खो जाए तो क्या करें" : "What to do if someone is lost"}
            </Link>
          </p>
        </section>
      </div>
    </ContentInLanguages>
  );
}

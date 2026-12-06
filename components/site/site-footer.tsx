import Link from "@/components/i18n/link";
import { Logo } from "./logo";
import { siteConfig } from "@/lib/site-config";
import { CookiePreferencesButton } from "@/components/consent/cookie-preferences-button";
import { SupportContact } from "./support-contact";
import { sections, type SectionKey } from "@/lib/content/sections";
import { getI18n } from "@/lib/i18n/server";

/** Footer (DESIGN.md §4.9) with legal links and "Cookie preferences" on every page (DPDP §4). */
export async function SiteFooter() {
  const { t } = await getI18n();
  const link = (key: SectionKey) => ({ label: t.sections[key].label, href: sections[key].href });
  // The language switcher in the header replaces the old "कानूनी सूचनाएँ (हिन्दी)" link.
  const columns = [
    {
      title: t.footer.colMela,
      links: [link("places"), link("people"), link("stories"), link("experiences"), link("kalpvas")],
    },
    {
      title: t.footer.colPlan,
      links: [link("snan"), link("map"), link("reach"), link("etiquette"), link("handbook"), link("safety")],
    },
    {
      title: t.footer.colTrust,
      links: [
        { label: t.footer.privacy, href: "/legal/privacy" },
        { label: t.footer.terms, href: "/legal/terms" },
        { label: t.footer.cookies, href: "/legal/cookies" },
        { label: t.footer.grievance, href: "/legal/grievance" },
      ],
    },
  ];
  return (
    <footer className="defer-render bg-forest-deep text-forest-ink [contain-intrinsic-size:auto_420px]">
      <div className="container-mela grid gap-10 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo inverse label={t.chrome.homeLink} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{t.footer.mission}</p>
          <div className="mt-4">
            <SupportContact variant="footer" />
          </div>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="eyebrow mb-3 text-white">{col.title}</h2>
            <ul className="space-y-1">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center text-sm hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/15">
        <div className="container-mela flex flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <p>
              © {siteConfig.copyrightYear} {siteConfig.organisationName}
            </p>
            <CookiePreferencesButton label={t.footer.cookiePreferences} className="inline-flex min-h-9 items-center font-medium text-white underline underline-offset-4 hover:no-underline" />
          </div>
          {!siteConfig.isOfficial && <p>{t.footer.disclaimer}</p>}
        </div>
      </div>
    </footer>
  );
}

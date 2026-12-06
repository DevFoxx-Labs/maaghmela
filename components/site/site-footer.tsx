import Link from "next/link";
import { Logo } from "./logo";
import { siteConfig } from "@/lib/site-config";
import { CookiePreferencesButton } from "@/components/consent/cookie-preferences-button";
import { SupportContact } from "./support-contact";
import { sections, type SectionKey } from "@/lib/content/sections";

const link = (key: SectionKey) => ({ label: sections[key].label, href: sections[key].href });

const columns = [
  {
    title: "The Mela",
    links: [link("places"), link("people"), link("stories"), link("experiences"), link("kalpvas")],
  },
  {
    title: "Plan your yatra",
    links: [link("snan"), link("map"), link("reach"), link("etiquette"), link("handbook"), link("safety")],
  },
  {
    title: "Trust & privacy",
    links: [
      { label: "Privacy Notice", href: "/legal/privacy" },
      { label: "Terms of Service", href: "/legal/terms" },
      { label: "Cookie Policy", href: "/legal/cookies" },
      { label: "Your rights & grievances", href: "/legal/grievance" },
      { label: "कानूनी सूचनाएँ (हिन्दी)", href: "/hi/legal", lang: "hi" },
    ],
  },
];

/** Footer (DESIGN.md §4.9) with legal links and "Cookie preferences" on every page (DPDP §4). */
export function SiteFooter() {
  return (
    <footer className="defer-render bg-forest-deep text-forest-ink [contain-intrinsic-size:auto_420px]">
      <div className="container-mela grid gap-10 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo inverse />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            A considered companion to Magh Mela at Triveni Sangam: its sacred sites, living traditions and the
            people who keep them, written for every pilgrim who makes the journey.
          </p>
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
                    lang={"lang" in link ? link.lang : undefined}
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
            <CookiePreferencesButton className="inline-flex min-h-9 items-center font-medium text-white underline underline-offset-4 hover:no-underline" />
          </div>
          {!siteConfig.isOfficial && (
            <p>
              An independent pilgrim’s companion. Official notices come only from the Mela administration.
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}

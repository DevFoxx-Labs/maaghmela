import type { Metadata } from "next";
import { CallIcon, WifiDisconnected01Icon } from "@hugeicons/core-free-icons";
import Link from "@/components/i18n/link";
import { Icon } from "@/components/ui/icon";
import { getI18n } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { sections } from "@/lib/content/sections";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  return {
    ...pageMetadata({ title: t.offline.pageTitle, description: t.offline.pageBody, path: "/offline", lang: locale }),
    // Shown by the service worker only when a page isn't saved and there's no signal.
    robots: { index: false, follow: false },
  };
}

/**
 * Offline fallback (WP-01). The service worker saves this page and shows it in place of any page
 * that isn't saved yet when there is no signal. Links go to the essential pages, which are saved.
 */
export default async function OfflinePage() {
  const { t } = await getI18n();
  const s = t.sections;
  const links = [
    { href: "/help", label: s.safety.label },
    { href: sections.snan.href, label: s.snan.label },
    { href: sections.map.href, label: s.map.label },
    { href: "/guides/facilities", label: s.essentials.label },
    { href: sections.etiquette.href, label: s.etiquette.label },
    { href: sections.reach.href, label: s.reach.label },
    { href: "/guides/stay", label: s.stay.label },
    { href: sections.kalpvas.href, label: s.kalpvas.label },
    { href: "/", label: t.chrome.home },
  ];
  return (
    <div className="container-mela max-w-2xl py-10 md:py-14">
      <Icon icon={WifiDisconnected01Icon} size={40} className="text-saffron-icon" />
      <h1 className="mt-4 font-serif text-[clamp(2rem,4vw,2.75rem)] leading-tight font-bold text-ink">{t.offline.pageTitle}</h1>

      <a
        href="tel:112"
        className="mt-6 flex min-h-16 items-center gap-4 rounded-xl bg-maroon px-5 py-3 text-white hover:brightness-110"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-maroon">
          <Icon icon={CallIcon} size={20} />
        </span>
        <span className="font-serif text-2xl font-bold">112</span>
      </a>

      <p className="mt-6 text-ink-muted">{t.offline.pageBody}</p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="flex min-h-12 items-center rounded-lg border border-line bg-paper-raised px-4 py-2 font-semibold text-ink hover:border-saffron-icon"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

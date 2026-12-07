import Link from "@/components/i18n/link";
import { Calendar03Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { Logo } from "./logo";
import { DiscoverMenu } from "./discover-menu";
import { MobileNav } from "./mobile-nav";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
import { features } from "@/lib/site-config";
import { homeContent, melaEdition } from "@/lib/content/home";
import { sections } from "@/lib/content/sections";
import { LOCALES } from "@/lib/i18n/locales";
import { format } from "@/lib/i18n/format";
import { getI18n } from "@/lib/i18n/server";

export async function SiteHeader() {
  const { locale, t } = await getI18n();
  const home = homeContent(t);
  const worldItems = home.worlds.map((w) => ({ label: w.title, href: w.href, description: w.description }));
  const interestItems = home.interests.map((i) => ({ label: i.label, href: i.href }));
  const languages = LOCALES.map(({ code, native, english, dir }) => ({ code, native, english, dir }));

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="container-mela flex h-16 items-center gap-4 xl:gap-6">
        <Logo label={t.chrome.homeLink} />

        <nav aria-label={t.chrome.mainNav} className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-8">
            <li>
              <DiscoverMenu
                label={t.sections.discover.label}
                worldsTitle={t.chrome.worldsOfMela}
                interestsTitle={t.chrome.exploreByInterest}
                worlds={worldItems}
                interests={interestItems}
              />
            </li>
            {home.mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex h-11 items-center text-sm font-medium whitespace-nowrap text-ink hover:text-saffron-text xl:text-[0.9375rem]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-1 lg:ms-0 lg:gap-3">
          <Link
            href="/search"
            aria-label={t.chrome.search}
            className="grid size-11 place-items-center rounded-full text-ink hover:bg-sand"
          >
            <Icon icon={Search01Icon} size={22} />
          </Link>

          {/* Below 400 px the four buttons don't fit beside the logo: the toggle moves into the menu (mobile-nav.tsx). */}
          <ThemeToggle label={t.chrome.darkTheme} className="hidden min-[400px]:grid" />

          <LanguageSwitcher current={locale} languages={languages} strings={t.language} />

          {/* Signature call to action: the snan calendar is the first thing a pilgrim plans around. */}
          <Link
            href={sections.snan.href}
            className="hidden h-10 items-center gap-2 rounded-lg border border-saffron/60 bg-paper-raised px-4 text-sm font-semibold whitespace-nowrap text-ink shadow-[0_1px_0_rgb(43_26_18/0.04)] hover:border-saffron hover:bg-sand xl:inline-flex"
          >
            <Icon icon={Calendar03Icon} size={18} className="text-saffron-icon" />
            {format(t.chrome.snanPill, { year: melaEdition.year })}
          </Link>

          {features.accounts && (
            <Link
              href="/sign-in"
              className="hidden h-9 items-center rounded-lg bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep lg:inline-flex"
            >
              {t.chrome.signIn}
            </Link>
          )}

          <MobileNav
            strings={{
              open: t.chrome.openMenu,
              close: t.chrome.closeMenu,
              title: t.chrome.menu,
              dialog: t.chrome.mainMenu,
              nav: t.chrome.mobileNav,
              discover: t.sections.discover.label,
              darkTheme: t.chrome.darkTheme,
            }}
            items={home.mainNav}
            discover={[{ label: t.chrome.exploreMela, href: sections.discover.href }, ...worldItems]}
            essentials={(["snan", "safety"] as const).map((k) => ({ label: t.sections[k].label, href: sections[k].href }))}
          />
        </div>
      </div>
    </header>
  );
}

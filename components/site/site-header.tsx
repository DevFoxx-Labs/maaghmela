import Link from "next/link";
import { GlobeIcon, Search01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";
import { Logo } from "./logo";
import { DiscoverMenu } from "./discover-menu";
import { MobileNav } from "./mobile-nav";
import { features, locales } from "@/lib/site-config";
import { interests, mainNav, worlds } from "@/lib/content/home";

const worldItems = worlds.map((w) => ({
  label: w.title,
  href: `/discover/${w.slug}`,
  description: w.description,
}));
const interestItems = interests.map((i) => ({ label: i.label, href: `/interests/${i.slug}` }));

export function SiteHeader() {
  const current = locales.find((l) => l.available) ?? locales[0];
  const hasLocaleChoice = locales.filter((l) => l.available).length > 1;

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="container-mela flex h-16 items-center gap-6">
        <Logo />

        <nav aria-label="Main" className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-8 xl:gap-10">
            <li>
              <DiscoverMenu worlds={worldItems} interests={interestItems} />
            </li>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex h-11 items-center text-[0.9375rem] font-medium text-ink hover:text-saffron-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-0 lg:gap-3">
          <Link
            href="/search"
            aria-label="Search"
            className="grid size-11 place-items-center rounded-full text-ink hover:bg-sand"
          >
            <Icon icon={Search01Icon} size={22} />
          </Link>

          {/* Static language label until a second locale ships (DESIGN.md §2.2, gap G-04). */}
          {!hasLocaleChoice && (
            <span
              className="hidden items-center gap-1.5 text-sm font-medium text-ink sm:flex"
              title={`Language: ${current.label}`}
            >
              <Icon icon={GlobeIcon} size={20} />
              <span aria-label={`Language: ${current.label}`}>{current.short}</span>
            </span>
          )}

          {features.accounts && (
            <Link
              href="/sign-in"
              className="hidden h-9 items-center rounded-full bg-forest px-5 text-sm font-medium text-white hover:bg-forest-deep lg:inline-flex"
            >
              Sign In
            </Link>
          )}

          <MobileNav
            items={mainNav}
            discover={[{ label: "Explore the Mela", href: "/discover" }, ...worldItems]}
          />
        </div>
      </div>
    </header>
  );
}

import type { Metadata, Viewport } from "next";
import "../globals.css";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { BottomTabs } from "@/components/site/bottom-tabs";
import { ConsentProvider } from "@/components/consent/consent-provider";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { siteConfig } from "@/lib/site-config";
import { sitePalette } from "@/lib/theme/palette";
import { THEME_INIT_SCRIPT } from "@/lib/theme/color-scheme";
import { robotsMetadata, verificationMetadata } from "@/lib/seo";
import { LOCALE_CODES } from "@/lib/i18n/locales";
import { fontClasses } from "@/lib/i18n/fonts";
import { getI18n } from "@/lib/i18n/server";
import { consentText } from "@/components/consent/consent-strings";
import { OfflineManager } from "@/components/offline/offline-manager";
import { essentialPaths } from "@/lib/offline/config";
import { localizeHref } from "@/lib/i18n/paths";

/**
 * Root layout for every language. English is served at `/...` (the proxy rewrites it to
 * `/en/...`), other languages at `/<code>/...`. Every locale is prerendered.
 */
export function generateStaticParams() {
  return LOCALE_CODES.map((lang) => ({ lang }));
}

// Pages build their own metadata with pageMetadata()/guideMetadata() (lib/seo.ts), because
// Next merges metadata shallowly. These are defaults for pages that don't (e.g. not-found).
// No canonical here: a root canonical would be inherited and point every page at "/".
export async function generateMetadata(): Promise<Metadata> {
  const { info, t } = await getI18n();
  return {
    metadataBase: new URL(siteConfig.url),
    applicationName: t.meta.siteName,
    openGraph: { siteName: t.meta.siteName, type: "website", locale: info.og },
    twitter: { card: "summary_large_image" },
    title: { default: t.meta.defaultTitle, template: `%s · ${t.meta.siteName}` },
    description: t.meta.description,
    category: "travel",
    robots: robotsMetadata(),
    verification: verificationMetadata(),
  };
}

// Colour palette from SITE_PALETTE (build-time, allow-listed): docs/features/colour-palettes.md.
const palette = sitePalette();

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: palette.paperLight },
    { media: "(prefers-color-scheme: dark)", color: palette.paperDark },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, info, t } = await getI18n();
  return (
    <html
      lang={info.htmlLang}
      dir={info.dir}
      data-script={info.script}
      data-palette={palette.id}
      className={`${fontClasses(info.script)} antialiased`}
      // The theme script below may add data-theme before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/* Saved light/dark choice, applied before first paint (no flash): lib/theme/color-scheme.ts. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      {/* Bottom padding = mobile tab bar height, so it never covers the footer. */}
      <body className="flex min-h-dvh flex-col pb-[calc(4.25rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-forest px-4 py-2 text-white focus:not-sr-only focus:fixed focus:start-3 focus:top-3"
        >
          {t.chrome.skipToContent}
        </a>
        <LocaleProvider locale={locale}>
          <ConsentProvider locale={locale} strings={consentText(t)}>
            <SiteHeader />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
            <BottomTabs />
            <OfflineManager
              locale={locale}
              dateLocale={info.intl}
              essentials={essentialPaths().map((p) => localizeHref(p, locale))}
              strings={{ banner: t.offline.banner, bannerSaved: t.offline.bannerSaved }}
            />
          </ConsentProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}

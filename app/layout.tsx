import type { Metadata, Viewport } from "next";
import { Libre_Caslon_Text, Mukta } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { BottomTabs } from "@/components/site/bottom-tabs";
import { ConsentProvider } from "@/components/consent/consent-provider";
import { siteConfig } from "@/lib/site-config";
import { robotsMetadata, SITE_TITLE, verificationMetadata } from "@/lib/seo";

// Latin subset only; Devanagari (Tiro Devanagari Hindi) is added with the /hi locale.
// TODO(G-06): self-host trimmed WOFF2 via next/font/local per DESIGN.md §3.4.
const caslon = Libre_Caslon_Text({
  variable: "--font-caslon",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const mukta = Mukta({
  variable: "--font-mukta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

// Pages build their own metadata with pageMetadata()/guideMetadata() (lib/seo.ts), because
// Next merges metadata shallowly. These are defaults for pages that don't (e.g. not-found).
// No canonical here: a root canonical would be inherited and point every page at "/".
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: SITE_TITLE,
  openGraph: { siteName: SITE_TITLE, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  title: {
    default: `Discover ${siteConfig.name} — ${siteConfig.place}`,
    template: `%s · ${SITE_TITLE}`,
  },
  description: siteConfig.description,
  category: "travel",
  robots: robotsMetadata(),
  verification: verificationMetadata(),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf4ea" },
    { media: "(prefers-color-scheme: dark)", color: "#14110f" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${caslon.variable} ${mukta.variable} antialiased`}>
      {/* Bottom padding = mobile tab bar height, so it never covers the footer. */}
      <body className="flex min-h-dvh flex-col pb-[calc(4.25rem+env(safe-area-inset-bottom))] lg:pb-0">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-forest px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <ConsentProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <BottomTabs />
        </ConsentProvider>
      </body>
    </html>
  );
}

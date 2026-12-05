import { Mukta, Tiro_Devanagari_Hindi } from "next/font/google";

// Devanagari fonts load only on /hi routes, so English pages never download them.
const muktaHi = Mukta({
  variable: "--font-mukta-hi",
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const tiro = Tiro_Devanagari_Hindi({
  variable: "--font-tiro",
  subsets: ["devanagari"],
  weight: "400",
  display: "swap",
});

/** Hindi section: lang="hi", Devanagari body (Mukta) and headings (Tiro), +0.1 line height (DESIGN.md §3.4). */
export default function HindiLayout({ children }: LayoutProps<"/hi">) {
  return (
    <div
      lang="hi"
      // Letter-spacing breaks Devanagari conjuncts, so eyebrows drop their tracking here.
      className={`${muktaHi.variable} ${tiro.variable} leading-[1.7] [--font-caslon:var(--font-tiro)] [font-family:var(--font-mukta-hi),var(--font-mukta),system-ui,sans-serif] [&_.eyebrow]:tracking-normal`}
    >
      {children}
    </div>
  );
}

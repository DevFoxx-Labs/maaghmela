import type { Metadata } from "next";
import { LegalIndex } from "@/components/legal/legal-index";

export const metadata: Metadata = {
  title: "गोपनीयता और कानूनी जानकारी",
  description: "गोपनीयता सूचना, सेवा की शर्तें, कुकी नीति और हमारे शिकायत अधिकारी से संपर्क।",
  alternates: { languages: { en: "/legal", hi: "/hi/legal" } },
};

export default function HindiLegalIndexPage() {
  return <LegalIndex lang="hi" />;
}

import type { Metadata } from "next";
import { LegalIndex } from "@/components/legal/legal-index";

export const metadata: Metadata = {
  title: "Privacy & legal",
  description: "Privacy Notice, Terms of Service, Cookie Policy and how to contact our Grievance Officer.",
  alternates: { languages: { en: "/legal", hi: "/hi/legal" } },
};

export default function LegalIndexPage() {
  return <LegalIndex lang="en" />;
}

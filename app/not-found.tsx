import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";

// Replaces the layout's "index, follow" so the 404 sends one clear robots signal.
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container-mela flex min-h-[60vh] flex-col items-start justify-center py-16">
      <Eyebrow rule>Page not found</Eyebrow>
      <h1 className="mt-3 font-serif text-[clamp(2rem,4vw,3rem)] leading-tight font-bold text-ink">
        This page isn&apos;t here yet
      </h1>
      <p className="mt-3 max-w-prose text-ink-muted">
        We are still building parts of this guide. Start from the home page to explore the Mela.
      </p>
      <ButtonLink href="/" className="mt-6">
        Back to home
      </ButtonLink>
    </section>
  );
}

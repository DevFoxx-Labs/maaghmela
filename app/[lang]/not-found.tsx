import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { getI18n } from "@/lib/i18n/server";

// Replaces the layout's "index, follow" so the 404 sends one clear robots signal.
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

/** 404 in the visitor's language (unknown pages under any language; see [...missing]). */
export default async function NotFound() {
  const { t } = await getI18n();
  return (
    <section className="container-mela flex min-h-[60vh] flex-col items-start justify-center py-16">
      <Eyebrow rule>{t.notFound.eyebrow}</Eyebrow>
      <h1 className="mt-3 font-serif text-[clamp(2rem,4vw,3rem)] leading-tight font-bold text-ink">
        {t.notFound.title}
      </h1>
      <p className="mt-3 max-w-prose text-ink-muted">{t.notFound.body}</p>
      <ButtonLink href="/" className="mt-6">
        {t.notFound.back}
      </ButtonLink>
    </section>
  );
}

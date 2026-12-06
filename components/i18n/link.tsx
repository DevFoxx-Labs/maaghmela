"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { localizeHref } from "@/lib/i18n/paths";
import type { Locale } from "@/lib/i18n/locales";
import { useLocale } from "./locale-provider";

type Props = Omit<ComponentProps<typeof NextLink>, "href"> & {
  href: string;
  /** Link to a specific language instead of the current one (e.g. "Read in English"). */
  locale?: Locale;
};

/**
 * Drop-in for `next/link` that keeps the visitor in their language: `/places` becomes
 * `/ta/places` on Tamil pages. Use it for every internal link (content links included).
 */
export default function Link({ href, locale, ...rest }: Props) {
  const current = useLocale();
  return <NextLink href={localizeHref(href, locale ?? current)} {...rest} />;
}

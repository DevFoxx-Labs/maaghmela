/**
 * Server-side locale access. Every page lives under `app/[lang]`, so `lang` is a root param:
 * any Server Component, `generateMetadata` or server utility can read it without props.
 * (Not usable in Client Components or Route Handlers: pass the locale or strings as props.)
 */
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { cache } from "react";
import { isLocale, localeInfo, type Locale, type LocaleInfo } from "./locales.ts";
import { loadMessages, type Messages } from "./messages/index.ts";

export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

const messagesFor = cache((locale: Locale) => loadMessages(locale));

/** The current locale, its info and its UI text. */
export async function getI18n(): Promise<{ locale: Locale; info: LocaleInfo; t: Messages }> {
  const locale = await getLocale();
  return { locale, info: localeInfo(locale), t: await messagesFor(locale) };
}

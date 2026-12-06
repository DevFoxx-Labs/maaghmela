"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useSyncExternalStore } from "react";
import {
  getConsentSnapshot,
  getServerConsentSnapshot,
  saveConsent,
  subscribeConsent,
} from "@/lib/consent/client-store";
import { isGranted, needsDecision, type Choices, type ConsentState } from "@/lib/consent/consent";
import type { CookieCategory } from "@/lib/consent/cookie-registry";
import type { Lang } from "@/lib/legal/types";
import type { Locale } from "@/lib/i18n/locales";
import type { ConsentStrings } from "./consent-strings";
import { CookieBanner } from "./cookie-banner";
import { CookiePreferencesDialog, type PreferencesDialogHandle } from "./cookie-preferences-dialog";

type ConsentContextValue = {
  /** undefined while server-rendering / before hydration. */
  state: ConsentState | null | undefined;
  /** Use this before loading any optional script/embed: true only after an explicit "yes". */
  granted: (id: CookieCategory["id"]) => boolean;
  save: (choices: Choices) => void;
  openPreferences: () => void;
  /** Page language. */
  locale: Locale;
  /** Language of the legal notices and cookie-registry texts (English + Hindi only). */
  lang: Lang;
  /** Banner and dialog text in the page language. */
  t: ConsentStrings;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used inside <ConsentProvider>");
  return ctx;
}

export function ConsentProvider({
  children,
  locale,
  strings,
}: {
  children: React.ReactNode;
  locale: Locale;
  strings: ConsentStrings;
}) {
  const state = useSyncExternalStore(subscribeConsent, getConsentSnapshot, getServerConsentSnapshot);
  const lang: Lang = locale === "hi" ? "hi" : "en";
  const dialogRef = useRef<PreferencesDialogHandle>(null);

  const openPreferences = useCallback(() => dialogRef.current?.open(), []);
  const value = useMemo<ConsentContextValue>(
    () => ({
      state,
      granted: (id) => state !== undefined && isGranted(state, id),
      save: saveConsent,
      openPreferences,
      locale,
      lang,
      t: strings,
    }),
    [state, openPreferences, locale, lang, strings],
  );

  const showBanner = state !== undefined && needsDecision(state);

  return (
    <ConsentContext.Provider value={value}>
      {children}
      {showBanner && <CookieBanner />}
      <CookiePreferencesDialog ref={dialogRef} />
    </ConsentContext.Provider>
  );
}

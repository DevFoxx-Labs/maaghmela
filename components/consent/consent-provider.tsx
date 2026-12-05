"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  getConsentSnapshot,
  getServerConsentSnapshot,
  saveConsent,
  subscribeConsent,
} from "@/lib/consent/client-store";
import { isGranted, needsDecision, type Choices, type ConsentState } from "@/lib/consent/consent";
import type { CookieCategory } from "@/lib/consent/cookie-registry";
import type { Lang } from "@/lib/legal/types";
import { CookieBanner } from "./cookie-banner";
import { CookiePreferencesDialog, type PreferencesDialogHandle } from "./cookie-preferences-dialog";

type ConsentContextValue = {
  /** undefined while server-rendering / before hydration. */
  state: ConsentState | null | undefined;
  /** Use this before loading any optional script/embed: true only after an explicit "yes". */
  granted: (id: CookieCategory["id"]) => boolean;
  save: (choices: Choices) => void;
  openPreferences: () => void;
  lang: Lang;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used inside <ConsentProvider>");
  return ctx;
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(subscribeConsent, getConsentSnapshot, getServerConsentSnapshot);
  const pathname = usePathname();
  const lang: Lang = pathname === "/hi" || pathname?.startsWith("/hi/") ? "hi" : "en";
  const dialogRef = useRef<PreferencesDialogHandle>(null);

  const openPreferences = useCallback(() => dialogRef.current?.open(), []);
  const value = useMemo<ConsentContextValue>(
    () => ({
      state,
      granted: (id) => state !== undefined && isGranted(state, id),
      save: saveConsent,
      openPreferences,
      lang,
    }),
    [state, openPreferences, lang],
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

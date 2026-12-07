/**
 * Light / dark theme switch (docs/features/theme-switch.md).
 *
 * The site follows the device setting (prefers-color-scheme). The header button overrides it:
 * `<html data-theme="light|dark">`, remembered in localStorage under THEME_KEY. The key is
 * stored only while the choice differs from the device setting; switching back to match the
 * device removes it, so the site follows the device again (data minimisation). Strictly
 * necessary storage: the visitor asked for it (Cookie Policy, lib/consent/cookie-registry.ts).
 *
 * No imports, so scripts and the inline head script can use it.
 */
export const THEME_KEY = "mm_theme";
export type Theme = "light" | "dark";

/** Fired on window after the theme changes (the map listens to switch its style). */
export const THEME_EVENT = "mm:themechange";

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

/**
 * Runs in <head> before first paint, so a saved choice never flashes the other theme.
 * Static string (no user input), allowed by the current CSP (`'unsafe-inline'`, gap G-32).
 */
export const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

const deviceDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

/** The theme the page shows right now (override or device setting). */
export function currentTheme(): Theme {
  const forced = document.documentElement.dataset.theme;
  if (isTheme(forced)) return forced;
  return deviceDark() ? "dark" : "light";
}

/** Applies a theme; remembers it only when it differs from the device setting. */
export function setTheme(theme: Theme): void {
  const root = document.documentElement;
  const followsDevice = theme === (deviceDark() ? "dark" : "light");
  try {
    if (followsDevice) window.localStorage.removeItem(THEME_KEY);
    else window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Private mode / storage blocked: the switch still works for this page view.
  }
  if (followsDevice) delete root.dataset.theme;
  else root.dataset.theme = theme;
  syncThemeColor();
  window.dispatchEvent(new Event(THEME_EVENT));
}

/** Calls `cb` when the theme changes, by the button or by the device setting. */
export function subscribeTheme(cb: () => void): () => void {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", cb);
  window.addEventListener(THEME_EVENT, cb);
  return () => {
    media.removeEventListener("change", cb);
    window.removeEventListener(THEME_EVENT, cb);
  };
}

/** Browser bar colour follows the page background, not only the device setting. */
export function syncThemeColor(): void {
  const paper = getComputedStyle(document.documentElement).getPropertyValue("--paper").trim();
  if (!paper) return;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
    m.content = paper;
  });
}

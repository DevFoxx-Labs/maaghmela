import { NextResponse, type NextRequest } from "next/server";
import { localeDecision, LOCALE_COOKIE } from "./lib/i18n/routing";

/**
 * Language routing (docs/features/languages.md):
 * - `/ta/...` etc. pass through to `app/[lang]`.
 * - `/...` is English: rewritten (not redirected) to `/en/...`, so English URLs stay as they are.
 * - `/en/...` is redirected to `/...` (one URL per page).
 * - A visitor who picked a language (`mm_lang` cookie) and *arrives* on an English URL from
 *   outside the site is sent to the same page in their language. Clicks inside the site are never
 *   redirected (so "Read in English" works). Crawlers send no cookie: they get the URL asked for.
 * Files, `/api` and `/_next` never reach this function (matcher).
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const decision = localeDecision(pathname, request.cookies.get(LOCALE_COOKIE)?.value, fromOwnSite(request));
  if (decision.type === "next") return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = decision.pathname;
  url.search = search;
  if (decision.type === "rewrite") return NextResponse.rewrite(url);
  return NextResponse.redirect(url, decision.status);
}

/** A click or client navigation on this website (not an arrival from outside). */
function fromOwnSite(request: NextRequest): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site) return site === "same-origin";
  const referer = request.headers.get("referer");
  if (!referer) return false;
  try {
    return new URL(referer).host === request.nextUrl.host;
  } catch {
    return false;
  }
}

export const config = {
  // Pages only: skip Next internals, the JSON API and anything with a file extension.
  matcher: ["/((?!_next/|api/|.*\\.[\\w]+$).*)"],
};

/** Which nav item a path belongs to: exact match for "/", otherwise the longest prefix match. */
export function activeTabHref(tabs: { href: string }[], pathname: string | null): string | null {
  if (!pathname) return null;
  const hit = tabs
    .filter((t) => (t.href === "/" ? pathname === "/" : pathname === t.href || pathname.startsWith(`${t.href}/`)))
    .sort((a, b) => b.href.length - a.href.length)[0];
  return hit?.href ?? null;
}

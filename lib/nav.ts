function under(pathname: string, prefix: string): boolean {
  return prefix === "/" ? pathname === "/" : pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/**
 * Which nav item a path belongs to: exact match for "/", otherwise the longest prefix match.
 * `also` lists extra sections a tab stands for (e.g. the Map tab also covers `/places`).
 */
export function activeTabHref(
  tabs: { href: string; also?: readonly string[] }[],
  pathname: string | null,
): string | null {
  if (!pathname) return null;
  let best: { href: string; len: number } | null = null;
  for (const t of tabs) {
    for (const prefix of [t.href, ...(t.also ?? [])]) {
      if (under(pathname, prefix) && (!best || prefix.length > best.len)) best = { href: t.href, len: prefix.length };
    }
  }
  return best?.href ?? null;
}

/**
 * Compares one language file with the English source: same keys, same array lengths, same
 * `{placeholders}`, no empty strings, no untranslated copies of long English sentences.
 * Usage: node scripts/i18n-compare.ts ta   (also used by `pnpm check:i18n`)
 */
import { en } from "../lib/i18n/messages/en.ts";

export function compareMessages(base: unknown, other: unknown, path = ""): string[] {
  const errors: string[] = [];
  if (typeof base === "string") {
    if (typeof other !== "string") return [`${path}: missing or not a string`];
    if (other.trim() === "") errors.push(`${path}: empty`);
    const ph = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(",");
    if (ph(base) !== ph(other)) errors.push(`${path}: placeholders ${ph(other) || "none"} ≠ ${ph(base) || "none"}`);
    if (base.length > 40 && base === other) errors.push(`${path}: still in English`);
    if (/<[a-z/]/i.test(other)) errors.push(`${path}: contains HTML`);
    return errors;
  }
  if (Array.isArray(base)) {
    if (!Array.isArray(other) || other.length !== base.length) return [`${path}: array length differs`];
    base.forEach((b, i) => errors.push(...compareMessages(b, other[i], `${path}[${i}]`)));
    return errors;
  }
  if (typeof base === "object" && base !== null) {
    if (typeof other !== "object" || other === null) return [`${path}: missing object`];
    for (const k of Object.keys(base)) errors.push(...compareMessages((base as never)[k], (other as never)[k], path ? `${path}.${k}` : k));
    for (const k of Object.keys(other)) if (!(k in base)) errors.push(`${path}.${k}: unknown key`);
  }
  return errors;
}

if (process.argv[1]?.endsWith("i18n-compare.ts") && process.argv[2]) {
  const code = process.argv[2];
  const mod = await import(`../lib/i18n/messages/${code}.ts`);
  const errors = compareMessages(en, mod.default);
  if (errors.length) {
    console.error(`${code}: ${errors.length} problem(s)\n` + errors.join("\n"));
    process.exit(1);
  }
  console.log(`${code}: OK`);
}

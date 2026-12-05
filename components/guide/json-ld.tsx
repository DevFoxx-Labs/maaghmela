import { serializeJsonLd } from "@/lib/seo";

/** Structured data for search engines. The JSON is escaped by `serializeJsonLd` (no raw `<`, `>`, `&`). */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

/** `pnpm ops:fallback`: (re)writes public/fallback.html from the helpline lists (WP-13). */
import { writeFileSync } from "node:fs";
import { FALLBACK_FILE, fallbackHtml } from "../../lib/ops/fallback.ts";

writeFileSync(FALLBACK_FILE, fallbackHtml("Magh Mela Prayagraj"), "utf8");
console.log(`wrote ${FALLBACK_FILE}`);

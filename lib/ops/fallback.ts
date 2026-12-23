/**
 * Static "site is down" page (WP-13): one self-contained HTML file, no JavaScript, no external
 * files, English + Hindi, with 112 and the national helplines from lib/content/help.ts (and Mela
 * numbers once official). `pnpm ops:fallback` writes it to public/fallback.html; the owner also
 * uploads it to a separate static host / CDN error page so it works when this app is down
 * (docs/runbooks/mela-live-ops.md §6). `pnpm check:ops` fails if the file is out of date.
 */
import { melaHelplines, nationalHelplines } from "../content/help.ts";
import { helplineTextHi, melaHelplineTextHi } from "../content/hi/help-ui.ts";

export const FALLBACK_FILE = "public/fallback.html";
const NUMBERS = ["112", "108", "1098", "1090", "181", "14567", "139", "1930"] as const;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function row(number: string, en: string, hi: string): string {
  const tel = number.replace(/[^\d+]/g, "");
  return `<li><a href="tel:${esc(tel)}"><b>${esc(number)}</b> ${esc(en)} <span lang="hi">${esc(hi)}</span></a></li>`;
}

export function fallbackHtml(siteName: string): string {
  const national = NUMBERS.map((n) => {
    const h = nationalHelplines.find((x) => x.number === n);
    if (!h) throw new Error(`${n} is not in nationalHelplines`);
    return row(h.number, h.label, helplineTextHi[n].label);
  });
  const mela = melaHelplines.flatMap((h, i) => (h.status === "official" && h.number ? [row(h.number, h.label, melaHelplineTextHi[i].label)] : []));
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(siteName)}: help numbers</title>
<style>
body{margin:0;font:17px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans Devanagari",sans-serif;background:#fff;color:#111}
main{max-width:34rem;margin:0 auto;padding:1.25rem}
h1{font-size:1.35rem;margin:.25rem 0 1rem}
.sos{display:block;background:#9b1c1c;color:#fff;text-decoration:none;border-radius:.75rem;padding:1rem 1.25rem;font-size:1.5rem;font-weight:800}
ul{list-style:none;padding:0;margin:1rem 0}
li a{display:block;padding:.7rem .25rem;border-bottom:1px solid #ddd;color:#111;text-decoration:none}
b{font-size:1.2rem;margin-right:.35rem}
span[lang=hi]{display:block;color:#333}
.sos span[lang=hi]{color:#fff;font-size:1.15rem}
h1 span[lang=hi]{color:#111}
p{margin:.6rem 0}
small{color:#444}
</style>
</head>
<body>
<main>
<p><small>${esc(siteName)}</small></p>
<h1>The website is having trouble right now. <span lang="hi">वेबसाइट अभी ठीक से नहीं चल रही है।</span></h1>
<a class="sos" href="tel:112">Any emergency: call 112<span lang="hi">कोई भी आपात स्थिति: 112 पर कॉल करें</span></a>
<ul>
${[...mela, ...national.slice(1)].join("\n")}
</ul>
<p><b>Someone lost?</b> Go to your meeting point, then the nearest police post or lost-and-found (Khoya-Paya) centre and ask for an announcement. A lost child: call 1098 or 112.</p>
<p lang="hi"><b>कोई खो गया?</b> मिलने की तय जगह पर जाएँ, फिर नज़दीकी पुलिस चौकी या खोया-पाया केंद्र पर घोषणा करवाएँ। बच्चा खोया हो: 1098 या 112 पर कॉल करें।</p>
<p>Follow the police and Mela announcements. Real help is free: never pay or share an OTP.</p>
<p lang="hi">पुलिस और मेले की घोषणाओं का पालन करें। असली मदद मुफ़्त है: पैसे या OTP कभी न दें।</p>
<p><small>Independent visitor guide, not an official Mela notice. Please try again in a few minutes. <span lang="hi">स्वतंत्र यात्री गाइड, आधिकारिक मेला सूचना नहीं। कुछ मिनट बाद फिर कोशिश करें।</span></small></p>
</main>
</body>
</html>
`;
}

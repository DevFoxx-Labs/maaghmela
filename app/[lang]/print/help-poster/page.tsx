import type { Metadata } from "next";
import { PrintPage } from "@/components/print/print-page";
import { getLocale } from "@/lib/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { PRINT_POSTER_PATH, PRINT_TEXT, melaNumbers, posterNumbers, printedAddress, type Bi } from "@/lib/print/content";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const t = PRINT_TEXT.screen[lang === "hi" ? "hi" : "en"];
  return {
    ...pageMetadata({ title: t.posterTitle, description: t.posterLead, path: PRINT_POSTER_PATH, lang, translated: ["en", "hi"], absoluteTitle: false }),
    robots: { index: false, follow: true },
  };
}

/** English line, then the Hindi line under it. */
function Both({ text }: { text: Bi }) {
  return (
    <>
      {text.en}
      <span className="mm-hi" lang="hi">
        {text.hi}
      </span>
    </>
  );
}

/** Help poster (WP-10): one bilingual sheet for camps, stalls and help desks, A4 or A3. */
export default async function HelpPosterPrintPage() {
  const lang = (await getLocale()) === "hi" ? "hi" : "en";
  const t = PRINT_TEXT.screen[lang];
  const p = PRINT_TEXT.poster;
  const [, ...nums] = posterNumbers();
  return (
    <PrintPage lang={lang} title={t.posterTitle} lead={t.posterLead} papers={["a4", "a3"]} path={PRINT_POSTER_PATH}>
      <div className="mm-sheet mm-poster" lang="en">
        <h1>
          <Both text={p.title} />
        </h1>
        <div className="mm-poster-112">
          <Both text={p.call112} />
        </div>
        <div className="mm-poster-nums">
          {nums.map((n) => (
            <div key={n.number}>
              <b>{n.number}</b>
              {n.label.en}
              <span className="mm-hi" lang="hi">
                {n.label.hi}
              </span>
            </div>
          ))}
        </div>
        <section>
          <h2>
            {p.melaHeading.en} · <span lang="hi">{p.melaHeading.hi}</span>
          </h2>
          <div className="mm-poster-nums">
            {melaNumbers().map((m) => (
              <div key={m.label.en}>
                {m.number ? <b>{m.number}</b> : <span className="mm-blank" aria-label={`${p.blank.en} · ${p.blank.hi}`} />}{" "}
                {m.label.en}
                <span className="mm-hi" lang="hi">
                  {m.label.hi}
                </span>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2>
            {p.lostHeading.en} · <span lang="hi">{p.lostHeading.hi}</span>
          </h2>
          <ol>
            {p.lostSteps.map((s) => (
              <li key={s.en}>
                <Both text={s} />
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2>
            {p.safetyHeading.en} · <span lang="hi">{p.safetyHeading.hi}</span>
          </h2>
          <ul>
            {p.safety.map((s) => (
              <li key={s.en}>
                <Both text={s} />
              </li>
            ))}
          </ul>
        </section>
        <div className="mm-poster-url">
          <span className="mm-poster-note">
            {p.more.en} {p.more.hi}
          </span>
          {printedAddress("/help")}
          <span className="mm-poster-note">
            {p.independent.en} {p.independent.hi}
          </span>
        </div>
      </div>
    </PrintPage>
  );
}

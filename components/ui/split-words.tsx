import type { CSSProperties } from "react";

/**
 * Wraps each word of a heading in `.mm-word` so it can rise in turn as it scrolls into view
 * (app/motion.css). Spaces stay real text, so screen readers and copy-paste read normal words,
 * and the heading wraps as before. Without motion support the words are plain inline text.
 */
export function SplitWords({ text, start = 0 }: { text: string; start?: number }) {
  let n = start;
  return text.split(/(\s+)/).map((part, i) =>
    /^\s+$/.test(part) || part === "" ? (
      part
    ) : (
      <span key={i} className="mm-word" style={{ "--i": n++ } as CSSProperties}>
        {part}
      </span>
    ),
  );
}

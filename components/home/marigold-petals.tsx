import type { CSSProperties } from "react";

/**
 * Marigold petals drifting down over the hero (decorative, `aria-hidden`).
 * Pure CSS (app/motion.css): hidden with reduced motion, half of them hidden on phones,
 * and paused together with the hero slideshow's pause button (WCAG 2.2.2).
 * Fixed values (no Math.random) so the server and client markup match.
 */
const PETALS: { x: string; s: number; d: number; delay: number; deep?: boolean }[] = [
  { x: "6%", s: 14, d: 13, delay: 0.4 },
  { x: "14%", s: 10, d: 16, delay: 5.2, deep: true },
  { x: "23%", s: 16, d: 12, delay: 2.1 },
  { x: "31%", s: 11, d: 17, delay: 8.6, deep: true },
  { x: "42%", s: 13, d: 14, delay: 3.7 },
  { x: "51%", s: 9, d: 18, delay: 10.4, deep: true },
  { x: "60%", s: 15, d: 13, delay: 1.2 },
  { x: "68%", s: 12, d: 15, delay: 6.9 },
  { x: "76%", s: 17, d: 12.5, delay: 4.4, deep: true },
  { x: "84%", s: 10, d: 16.5, delay: 9.1 },
  { x: "91%", s: 14, d: 14.5, delay: 2.9 },
  { x: "97%", s: 11, d: 17.5, delay: 7.5, deep: true },
];

export function MarigoldPetals() {
  return (
    <div aria-hidden="true" className="mm-petals">
      {PETALS.map((p, i) => (
        <span
          key={i}
          className={p.deep ? "mm-petal is-deep" : "mm-petal"}
          style={
            {
              "--x": p.x,
              "--s": `${p.s}px`,
              "--d": `${p.d}s`,
              "--delay": `${p.delay}s`,
            } as CSSProperties
          }
        >
          <i />
        </span>
      ))}
    </div>
  );
}

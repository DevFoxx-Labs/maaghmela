/**
 * Draws one family card on a canvas for "Save as image" (WP-03). Runs only in the browser;
 * the image is made on the phone and saved by the visitor. No package, no network.
 */
import type { FamilyCard } from "./card.ts";
import { CARD_PRINT_LABELS as L } from "./text.ts";

const W = 1050; // ≈ A6 width at 254 dpi
const H = 1480;
const PAD = 64;
const FONT = 'system-ui, "Noto Sans", "Noto Sans Devanagari", sans-serif';

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

export function drawCard(canvas: HTMLCanvasElement, card: FamilyCard, helpUrl: string): void {
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const maxW = W - PAD * 2;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#1f2a24";
  ctx.lineWidth = 6;
  ctx.strokeRect(12, 12, W - 24, H - 24);

  // Header band
  ctx.fillStyle = "#093923";
  ctx.fillRect(12, 12, W - 24, 150);
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 44px ${FONT}`;
  ctx.fillText(L.heading, PAD, 92);
  ctx.font = `600 36px ${FONT}`;
  ctx.fillText(L.headingHi, PAD, 140);

  let y = 240;
  ctx.fillStyle = "#111111";
  ctx.font = `700 72px ${FONT}`;
  for (const line of wrap(ctx, card.name, maxW).slice(0, 2)) {
    ctx.fillText(line, PAD, y);
    y += 84;
  }

  const block = (label: string, value: string, size = 40, maxLines = 3) => {
    if (!value) return;
    y += 28;
    ctx.fillStyle = "#555555";
    ctx.font = `600 30px ${FONT}`;
    ctx.fillText(label, PAD, y);
    y += size + 8;
    ctx.fillStyle = "#111111";
    ctx.font = `600 ${size}px ${FONT}`;
    for (const line of wrap(ctx, value, maxW).slice(0, maxLines)) {
      ctx.fillText(line, PAD, y);
      y += size + 10;
    }
  };

  block(L.ifFound, [card.phone1, card.phone2].filter(Boolean).join("  ·  "), 64, 2);
  block(L.stay, card.stay);
  block(L.meetingPoint, card.meetingPoint);
  block(L.languages, card.languages, 36, 2);
  block(L.medical, card.medical, 34, 3);

  // Footer
  ctx.fillStyle = "#7a1f1f";
  ctx.fillRect(12, H - 170, W - 24, 158);
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 34px ${FONT}`;
  for (const [i, line] of wrap(ctx, L.help, maxW).slice(0, 2).entries()) ctx.fillText(line, PAD, H - 112 + i * 44);
  ctx.font = `500 26px ${FONT}`;
  ctx.fillText(helpUrl, PAD, H - 30);
}

/** A safe download name: "family-card-ravi.png" (Latin letters only; others become "card"). */
export function imageFileName(card: FamilyCard, index: number): string {
  const slug = card.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 30);
  return `family-card-${slug || `card-${index + 1}`}.png`;
}

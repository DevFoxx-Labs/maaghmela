"use client";

import { useEffect } from "react";
import { PrinterIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/icon";

const PAGE_STYLE_ID = "mm-print-page-size";

/**
 * Print buttons for the printable help sheets (WP-10). `paper` picks the CSS page size
 * (html[data-paper]) before opening the browser's print window. No data leaves the device.
 */
export function PrintControls({ papers, labels }: { papers: ("a4" | "a3")[]; labels: Record<"a4" | "a3", string> }) {
  // Back to the A4 preview once the print window closes.
  useEffect(() => {
    const done = () => {
      document.documentElement.removeAttribute("data-paper");
      document.getElementById(PAGE_STYLE_ID)?.remove();
    };
    window.addEventListener("afterprint", done);
    return () => window.removeEventListener("afterprint", done);
  }, []);

  const print = (paper: "a4" | "a3") => {
    document.documentElement.setAttribute("data-paper", paper);
    // The page size for the print window (A4 is the site default in globals.css).
    document.getElementById(PAGE_STYLE_ID)?.remove();
    if (paper === "a3") {
      const style = document.createElement("style");
      style.id = PAGE_STYLE_ID;
      style.textContent = "@page { size: A3; margin: 10mm; }";
      document.head.append(style);
    }
    // Let the page size apply before the print window opens.
    requestAnimationFrame(() => requestAnimationFrame(() => window.print()));
  };
  return (
    <div className="flex flex-wrap gap-2">
      {papers.map((p, i) => (
        <button
          key={p}
          type="button"
          onClick={() => print(p)}
          className={`inline-flex min-h-12 items-center gap-2 rounded-lg px-5 font-semibold ${
            i === 0 ? "bg-forest text-white hover:bg-forest-deep" : "border border-line bg-paper-raised text-ink hover:border-saffron-icon"
          }`}
        >
          <Icon icon={PrinterIcon} size={18} />
          {labels[p]}
        </button>
      ))}
    </div>
  );
}

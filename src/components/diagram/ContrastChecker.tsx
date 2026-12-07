"use client";

import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { DiagramFrame } from "./DiagramFrame";

function hexToRgb(hex: string): [number, number, number] | null {
  const m = /^#?([0-9a-f]{3,6})$/i.exec(hex.trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function linearise(c: number) {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function luminance([r, g, b]: [number, number, number]) {
  return 0.2126 * linearise(r) + 0.7152 * linearise(g) + 0.0722 * linearise(b);
}

function contrastRatio(a: [number, number, number], b: [number, number, number]) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

type Swatch = { label: string; fg: string; bg: string };
const PRESETS: Swatch[] = [
  { label: "Teks gelap / bg putih", fg: "#1a1a2e", bg: "#ffffff" },
  { label: "Teks abu / bg putih", fg: "#9ca3af", bg: "#ffffff" },
  { label: "Teks putih / bg biru", fg: "#ffffff", bg: "#2563eb" },
  { label: "Teks kuning / bg hitam", fg: "#fbbf24", bg: "#111111" },
];

export function ContrastChecker() {
  const m = useMessages().diagram.contrast;
  const [fg, setFg] = useState("#1a1a2e");
  const [bg, setBg] = useState("#ffffff");

  const fgRgb = hexToRgb(fg);
  const bgRgb = hexToRgb(bg);
  const ratio = fgRgb && bgRgb ? contrastRatio(fgRgb, bgRgb) : null;
  const aa = ratio !== null && ratio >= 4.5;
  const aaa = ratio !== null && ratio >= 7;
  const aaLarge = ratio !== null && ratio >= 3;

  return (
    <DiagramFrame label={m.label} hint={m.hint}>
      {/* Preset swatches */}
      <div className="mb-4 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => { setFg(p.fg); setBg(p.bg); }}
            className="cursor-pointer border-2 border-ink px-2 py-1 font-pixel text-small hover:bg-surface-muted"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Controls */}
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="font-pixel text-small">{m.textColor}</span>
            <div className="flex items-center gap-2">
              <input type="color" value={fgRgb ? fg : "#1a1a2e"} onChange={(e) => setFg(e.target.value)} className="h-9 w-12 cursor-pointer border-2 border-ink bg-transparent p-0.5" aria-label={m.textColor} />
              <input type="text" value={fg} onChange={(e) => setFg(e.target.value)} maxLength={7} className="pixel w-28 border-2 border-ink bg-surface px-2 py-1 font-mono text-small uppercase" aria-label={m.textColorHex} />
            </div>
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-pixel text-small">{m.bgColor}</span>
            <div className="flex items-center gap-2">
              <input type="color" value={bgRgb ? bg : "#ffffff"} onChange={(e) => setBg(e.target.value)} className="h-9 w-12 cursor-pointer border-2 border-ink bg-transparent p-0.5" aria-label={m.bgColor} />
              <input type="text" value={bg} onChange={(e) => setBg(e.target.value)} maxLength={7} className="pixel w-28 border-2 border-ink bg-surface px-2 py-1 font-mono text-small uppercase" aria-label={m.bgColorHex} />
            </div>
          </label>

          {/* Ratio badges */}
          {ratio !== null && (
            <div className="flex flex-col gap-2">
              <p className="font-pixel text-h3">{m.ratio}: <span className="text-teal-700">{ratio.toFixed(2)}:1</span></p>
              <div className="flex flex-wrap gap-2">
                {([ ["AA", aa], ["AA Large", aaLarge], ["AAA", aaa] ] as [string, boolean][]).map(([level, pass]) => (
                  <span key={level} className={cn("border-2 border-ink px-2 py-0.5 font-pixel text-small", pass ? "bg-teal-200 text-teal-900" : "bg-coral-100 text-coral-900")}>
                    {level} {pass ? m.pass : m.fail}
                  </span>
                ))}
              </div>
              <p className="text-small text-secondary">{m.aaNote}</p>
            </div>
          )}
        </div>

        {/* Preview */}
        <div className="pixel flex flex-col gap-2 overflow-hidden border-2 border-ink">
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6" style={{ backgroundColor: bgRgb ? bg : "#fff", color: fgRgb ? fg : "#000" }}>
            <p className="font-pixel text-h2">{m.previewHeading}</p>
            <p className="max-w-[28ch] text-center text-body leading-relaxed">{m.previewBody}</p>
            <p className="text-small">{m.previewSmall}</p>
          </div>
          <div className="border-t-2 border-ink bg-surface-muted px-3 py-2 text-center font-mono text-tiny text-secondary">
            {fg} {m.on} {bg}
          </div>
        </div>
      </div>
    </DiagramFrame>
  );
}

"use client";

import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { DiagramFrame } from "./DiagramFrame";

const SCALES = [1.067, 1.125, 1.25, 1.333, 1.414, 1.5, 1.618] as const;
const SCALE_NAMES = ["Minor Second", "Major Second", "Major Third", "Perfect Fourth", "Augmented Fourth", "Perfect Fifth", "Golden Ratio"];

const LEVELS = [
  { name: "xs", step: -1 },
  { name: "sm", step: 0 },
  { name: "base", step: 1 },
  { name: "lg", step: 2 },
  { name: "xl", step: 3 },
  { name: "2xl", step: 4 },
  { name: "3xl", step: 5 },
  { name: "4xl", step: 6 },
] as const;

const SAMPLE_TEXTS = [
  "Judul Halaman Utama",
  "Subjudul Seksi",
  "Heading Konten",
  "Sub-heading Kecil",
  "Teks Besar",
  "Teks Paragraf Normal",
  "Teks Kecil / Label",
  "Keterangan Mikro",
];

export function TypographyScale() {
  const m = useMessages().diagram.typo;
  const [base, setBase] = useState(16);
  const [scaleIdx, setScaleIdx] = useState(3); // Perfect Fourth default
  const ratio = SCALES[scaleIdx]!;

  function size(step: number) {
    return base * Math.pow(ratio, step - 1);
  }

  return (
    <DiagramFrame label={m.label} hint={m.hint}>
      <div className="mb-5 flex flex-wrap gap-6">
        <label className="flex flex-col gap-1">
          <span className="font-pixel text-small">{m.base}: <strong>{base}px</strong></span>
          <input type="range" min={12} max={24} value={base} onChange={(e) => setBase(Number(e.target.value))} className="w-36 cursor-pointer accent-teal-500" aria-label={m.base} />
        </label>
        <div className="flex flex-col gap-1">
          <span className="font-pixel text-small">{m.scale}: <strong>{SCALE_NAMES[scaleIdx]} ({ratio}×)</strong></span>
          <div className="flex flex-wrap gap-1.5">
            {SCALES.map((s, i) => (
              <button
                key={s}
                type="button"
                aria-pressed={scaleIdx === i}
                onClick={() => setScaleIdx(i)}
                className={`cursor-pointer border-2 border-ink px-2 py-0.5 font-mono text-small ${scaleIdx === i ? "bg-sun-400" : "bg-surface hover:bg-surface-muted"}`}
              >
                {s}×
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1 overflow-x-auto">
        {[...LEVELS].reverse().map((lvl, i) => {
          const px = size(lvl.step);
          const lh = px >= 32 ? 1.1 : px >= 20 ? 1.3 : 1.6;
          const sampleIdx = LEVELS.length - 1 - i;
          return (
            <div key={lvl.name} className="flex items-baseline gap-3 border-b border-ink/10 py-1.5">
              <span className="w-8 shrink-0 text-right font-mono text-tiny text-secondary">{lvl.name}</span>
              <span className="w-16 shrink-0 font-mono text-tiny text-secondary">{px.toFixed(1)}px</span>
              <span style={{ fontSize: `${px}px`, lineHeight: lh }} className="min-w-0 truncate font-sans font-semibold text-ink">
                {SAMPLE_TEXTS[sampleIdx]}
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-small text-secondary">{m.formula}: base × ratio^step</p>
    </DiagramFrame>
  );
}

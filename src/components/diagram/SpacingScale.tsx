"use client";

import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { DiagramFrame } from "./DiagramFrame";

const STEPS = [0.5, 1, 1.5, 2, 3, 4, 6, 8];
const TONES = ["bg-teal-300", "bg-sky-400", "bg-sun-400", "bg-coral-400"];

export function SpacingScale() {
  const m = useMessages().diagram.spacing;
  const [unit, setUnit] = useState(8);

  return (
    <DiagramFrame label={m.label} hint={m.hint}>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span className="font-pixel text-small">{m.unit}:</span>
        {[4, 8].map((u) => (
          <button
            key={u}
            type="button"
            aria-pressed={unit === u}
            onClick={() => setUnit(u)}
            className={`cursor-pointer border-2 border-ink px-3 py-0.5 font-mono text-small ${unit === u ? "bg-sun-400" : "bg-surface hover:bg-surface-muted"}`}
          >
            {u}px
          </button>
        ))}
        <span className="text-small text-secondary">{m.unitNote}</span>
      </div>

      {/* Visual scale bars */}
      <div className="mb-6 flex flex-col gap-2">
        {STEPS.map((s, i) => {
          const px = s * unit;
          return (
            <div key={s} className="flex items-center gap-3">
              <span className="w-10 shrink-0 text-right font-mono text-tiny text-secondary">{s}×</span>
              <span className="w-12 shrink-0 font-mono text-tiny text-secondary">{px}px</span>
              <span className={`h-5 border-2 border-ink ${TONES[i % TONES.length]}`} style={{ width: `${px}px` }} aria-hidden="true" />
            </div>
          );
        })}
      </div>

      {/* Live demo: card using the unit for padding + gap */}
      <p className="mb-2 font-pixel text-small">{m.demo}</p>
      <div className="pixel bg-surface-muted" style={{ padding: `${unit * 2}px` }}>
        <div className="flex flex-col bg-surface" style={{ gap: `${unit}px`, padding: `${unit * 2}px` }}>
          <div className="h-3 w-2/3 bg-ink/80" aria-hidden="true" />
          <div className="h-2 w-full bg-ink/20" aria-hidden="true" />
          <div className="h-2 w-5/6 bg-ink/20" aria-hidden="true" />
          <div className="mt-1 h-7 w-24 border-2 border-ink bg-teal-300" style={{ marginTop: `${unit}px` }} aria-hidden="true" />
        </div>
      </div>
      <p className="mt-2 font-mono text-tiny text-secondary">padding: {unit * 2}px · gap: {unit}px</p>
    </DiagramFrame>
  );
}

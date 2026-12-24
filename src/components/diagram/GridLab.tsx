"use client";

import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { DiagramFrame } from "./DiagramFrame";

const TONES = ["bg-teal-300", "bg-sky-300", "bg-sun-300", "bg-coral-300"];

export function GridLab() {
  const m = useMessages().diagram.gridlab;
  const [cols, setCols] = useState(3);
  const [gap, setGap] = useState(12);
  const count = cols * 2;

  return (
    <DiagramFrame label={m.label} hint={m.hint}>
      <div className="mb-5 flex flex-wrap gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-pixel text-small">{m.columns}: <strong>{cols}</strong></span>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4].map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={cols === n}
                onClick={() => setCols(n)}
                className={`size-8 cursor-pointer max-md:size-11 border-2 border-ink font-mono text-small ${cols === n ? "bg-sun-400" : "bg-surface hover:bg-surface-muted"}`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <label className="flex flex-col gap-1">
          <span className="font-pixel text-small">{m.gap}: <strong>{gap}px</strong></span>
          <input type="range" min={0} max={32} step={4} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="w-40 cursor-pointer accent-teal-500" aria-label={m.gap} />
        </label>
      </div>

      <div className="grid transition-all" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: `${gap}px` }}>
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className={`pixel grid place-items-center py-6 font-pixel text-small text-ink ${TONES[i % TONES.length]}`}>
            {m.card(i + 1)}
          </div>
        ))}
      </div>
      <p className="mt-3 font-mono text-tiny text-secondary">grid-template-columns: repeat({cols}, 1fr) · gap: {gap}px</p>
    </DiagramFrame>
  );
}

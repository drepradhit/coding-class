"use client";

import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { DiagramFrame } from "./DiagramFrame";

type Sizing = "content-box" | "border-box";
type Key = "width" | "padding" | "border" | "margin";
const RANGE: Record<Key, [number, number]> = { width: [60, 160], padding: [0, 32], border: [0, 12], margin: [0, 32] };
const SWATCH: Record<Key, string> = { width: "bg-sky-50", padding: "bg-teal-50", border: "bg-coral-400", margin: "bg-sun-50" };

/** MDX: <BoxModel /> or <BoxModel sizing="border-box" padding={24} /> — sliders for every layer of the box, with the width math shown live. */
export function BoxModel(props: { width?: number; padding?: number; border?: number; margin?: number; sizing?: Sizing }) {
  const m = useMessages().diagram.box;
  const [v, setV] = useState<Record<Key, number>>({ width: props.width ?? 120, padding: props.padding ?? 16, border: props.border ?? 4, margin: props.margin ?? 16 });
  const [sizing, setSizing] = useState<Sizing>(props.sizing ?? "content-box");
  const ring = 2 * v.padding + 2 * v.border;
  const inner = sizing === "content-box" ? v.width : Math.max(0, v.width - ring);
  const box = sizing === "content-box" ? v.width + ring : Math.max(v.width, ring);
  const name: Record<Key, string> = { width: m.width, padding: m.padding, border: m.border, margin: m.margin };

  return (
    <DiagramFrame label={m.label}>
      <div className="grid gap-5 md:grid-cols-[1fr_17rem] md:items-center">
        <div className="grid min-h-60 place-items-center overflow-x-auto bg-surface-sunken p-3">
          <div className="border-2 border-dashed border-sun-700 bg-sun-50" style={{ padding: v.margin }}>
            <div className="border-coral-400 bg-teal-50" style={{ borderWidth: v.border, borderStyle: "solid", padding: v.padding }}>
              <div className="grid h-16 place-items-center bg-sky-50 text-center font-mono text-tiny" style={{ width: inner }}>
                {inner > 40 && `${inner}px`}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {(Object.keys(RANGE) as Key[]).map((k) => (
            <label key={k} className="grid grid-cols-[1rem_5.5rem_1fr_3rem] items-center gap-2 text-small">
              <span aria-hidden="true" className={cn("size-4 border-2 border-ink", SWATCH[k])} />
              <span className="font-mono">{name[k]}</span>
              <input
                type="range"
                min={RANGE[k][0]}
                max={RANGE[k][1]}
                value={v[k]}
                onChange={(e) => setV({ ...v, [k]: Number(e.target.value) })}
                className="w-full accent-teal-700"
              />
              <span className="text-right font-mono">{v[k]}px</span>
            </label>
          ))}
          <div role="group" aria-label={m.sizing} className="flex flex-wrap items-center gap-2 text-small">
            <span className="font-mono">{m.sizing}:</span>
            {(["content-box", "border-box"] as const).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={s === sizing}
                onClick={() => setSizing(s)}
                className={cn("cursor-pointer border-[3px] border-ink px-2 py-0.5 font-mono", s === sizing ? "bg-sun-400" : "bg-surface hover:bg-surface-muted")}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div aria-live="polite" className="mt-4 flex flex-col gap-1 bg-surface-muted p-3 font-mono text-small">
        <p className="m-0">
          {m.inner}: <strong>{inner}px</strong>
        </p>
        <p className="m-0">
          {m.total}: {sizing === "content-box" ? `${v.width} + 2×${v.padding} + 2×${v.border} = ` : `width = `}
          <strong>{box}px</strong> <span className="text-secondary">(+ margin 2×{v.margin})</span>
        </p>
        <p className="m-0 font-sans text-secondary">{sizing === "content-box" ? m.contentBoxHint : m.borderBoxHint}</p>
      </div>
    </DiagramFrame>
  );
}

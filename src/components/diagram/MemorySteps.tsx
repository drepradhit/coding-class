"use client";

import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { DiagramFrame } from "./DiagramFrame";

export type MemoryStep = { line: number; vars?: Record<string, string>; out?: string; note?: string };

/** "[1, 2, 3]" → ["1", "2", "3"]. shortcut: top-level commas only, nested arrays show as one cell. */
function cells(value: string): string[] | null {
  if (!/^\[.*\]$/.test(value.trim())) return null;
  const body = value.trim().slice(1, -1);
  if (!body.trim()) return [];
  const out: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of body) {
    if ("[{(".includes(ch)) depth++;
    if ("]})".includes(ch)) depth--;
    if (ch === "," && depth === 0) {
      out.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  return [...out, cur.trim()];
}

/**
 * MDX: <MemorySteps code={`let a = 1\na = a + 1`} steps={[{ line: 1, vars: { a: "1" } }, { line: 2, vars: { a: "2" }, note: "..." }]} />
 * Each step names the line that just ran and only the variables it changed; arrays get drawn as indexed cells.
 */
export function MemorySteps({ code, steps }: { code: string; steps: MemoryStep[] }) {
  const m = useMessages().diagram.mem;
  const [at, setAt] = useState(-1);
  const lines = code.replace(/\n$/, "").split("\n");
  const done = steps.slice(0, at + 1);
  const vars: Record<string, string> = Object.assign({}, ...done.map((s) => s.vars ?? {}));
  const changed = new Set(Object.keys(steps[at]?.vars ?? {}));
  const output = done.flatMap((s) => (s.out === undefined ? [] : [s.out]));
  const step = steps[at];

  return (
    <DiagramFrame label={m.label}>
      <div className="grid gap-4 md:grid-cols-2">
        <ol className="m-0 list-none overflow-x-auto bg-code-bg text-on-dark p-0 py-2 font-mono text-small">
          {lines.map((l, i) => (
            <li key={i} className={cn("flex gap-3 px-3 whitespace-pre", step?.line === i + 1 && "bg-sun-400 text-ink")}>
              <span aria-hidden="true" className="w-5 shrink-0 text-right opacity-60 select-none">
                {step?.line === i + 1 ? "▶" : i + 1}
              </span>
              <span>{l || " "}</span>
            </li>
          ))}
        </ol>
        <div className="flex flex-col gap-3">
          <p className="m-0 font-pixel text-body">{m.memory}</p>
          <div aria-live="polite" className="flex min-h-20 flex-wrap content-start gap-3">
            {Object.keys(vars).length === 0 && <p className="m-0 text-small text-secondary">{m.empty}</p>}
            {Object.entries(vars).map(([name, value]) => {
              const arr = cells(value);
              const fresh = changed.has(name);
              return (
                <div key={`${name}-${fresh ? at : "old"}`} className={cn("flex flex-col", fresh && "motion-safe:animate-[pop-in_.35s_ease-out]")}>
                  <span className="w-fit border-[3px] border-b-0 border-ink bg-ink px-2 font-mono text-tiny text-on-dark">
                    {name}
                    {fresh && <span className="ml-1 text-sun-400">● {m.changed}</span>}
                  </span>
                  {arr ? (
                    <span className="flex">
                      {arr.map((c, i) => (
                        <span key={i} className={cn("flex min-w-10 flex-col items-center border-[3px] border-ink px-1.5 pt-1 font-mono text-small", i > 0 && "-ml-[3px]", fresh ? "bg-sun-50" : "bg-surface")}>
                          {c}
                          <span className="text-tiny text-secondary">[{i}]</span>
                        </span>
                      ))}
                    </span>
                  ) : (
                    <span className={cn("min-w-14 border-[3px] border-ink px-2.5 py-1.5 font-mono text-small break-all", fresh ? "bg-sun-50" : "bg-surface")}>{value}</span>
                  )}
                </div>
              );
            })}
          </div>
          {output.length > 0 && (
            <div className="bg-ink px-3 py-2 font-mono text-small text-on-dark">
              <p className="m-0 text-tiny opacity-70">{m.output}</p>
              {output.map((o, i) => (
                <p key={i} className="m-0 whitespace-pre-wrap">
                  {o}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
      <p className="pixel mt-4 mb-3 min-h-11 bg-sky-50 px-3 py-2 text-body">{step?.note ?? (at < 0 ? m.start : "")}</p>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setAt(-1)} disabled={at < 0} className="pixel-btn h-9 cursor-pointer bg-surface px-3 font-pixel disabled:cursor-not-allowed disabled:opacity-50">
          {m.reset}
        </button>
        <button type="button" onClick={() => setAt(at - 1)} disabled={at < 0} aria-label={m.prev} className="pixel-btn h-9 cursor-pointer bg-surface px-3 font-pixel disabled:cursor-not-allowed disabled:opacity-50">
          ◀
        </button>
        <button type="button" onClick={() => setAt(at + 1)} disabled={at >= steps.length - 1} className="pixel-btn h-9 cursor-pointer bg-teal-400 px-4 font-pixel disabled:cursor-not-allowed disabled:opacity-50">
          {m.next} ▶
        </button>
        <span className="text-small text-secondary">{m.step(at + 1, steps.length)}</span>
      </div>
    </DiagramFrame>
  );
}

"use client";

import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { DiagramFrame } from "./DiagramFrame";

type State = "loading" | "empty" | "error" | "success";
const ORDER: State[] = ["loading", "empty", "error", "success"];

export function StateLab() {
  const m = useMessages().diagram.statelab;
  const [state, setState] = useState<State>("loading");

  return (
    <DiagramFrame label={m.label} hint={m.hint}>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="font-pixel text-small">{m.pick}</span>
        {ORDER.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={state === s}
            onClick={() => setState(s)}
            className={`cursor-pointer border-2 border-ink px-3 py-0.5 font-pixel text-small ${state === s ? "bg-sun-400" : "bg-surface hover:bg-surface-muted"}`}
          >
            {m.states[s]}
          </button>
        ))}
      </div>

      {/* A single card that rerenders per state, the way a real screen would. */}
      <div className="pixel mx-auto grid min-h-[9rem] max-w-xs place-items-center bg-surface p-6 text-center">
        {state === "loading" && (
          <div className="flex flex-col items-center gap-3">
            <span className="size-7 animate-spin rounded-full border-4 border-surface-sunken border-t-teal-500" aria-hidden="true" />
            <p className="text-small text-secondary">{m.loadingMsg}</p>
          </div>
        )}
        {state === "empty" && (
          <div className="flex flex-col items-center gap-3">
            <p className="text-small text-secondary">{m.emptyMsg}</p>
            <span className="pixel-btn bg-teal-400 px-3 py-1.5 font-pixel text-small text-ink">{m.startOrder}</span>
          </div>
        )}
        {state === "error" && (
          <div className="flex flex-col items-center gap-3">
            <p className="text-small text-coral-700">{m.errorMsg}</p>
            <span className="pixel-btn bg-surface px-3 py-1.5 font-pixel text-small text-ink">{m.retry}</span>
          </div>
        )}
        {state === "success" && (
          <div className="flex flex-col items-center gap-3">
            <span className="grid size-8 place-items-center rounded-full bg-teal-400 font-pixel text-ink" aria-hidden="true">✓</span>
            <p className="text-small text-teal-700">{m.successMsg}</p>
          </div>
        )}
      </div>
    </DiagramFrame>
  );
}

"use client";

import { Lightbulb, PaintBrush } from "@phosphor-icons/react";
import { useRef, useState } from "react";
import { z } from "zod";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Canvas, show as value } from "@/components/lab/Canvas";
import { ToolPanel, useToolPanel } from "@/components/lab/ToolPanel";
import { Button } from "@/components/ui/Button";
import { advance, problems, type Layer, type Problem } from "@/lib/canvas/engine";
import { layerSchema, type CanvasExercise } from "@/lib/exercise";
import type { Messages } from "@/lib/i18n/id";
import { ExerciseShell, useExerciseFeedback } from "./ExerciseShell";
import { LabSteps, Missing } from "./LabSteps";
import { Rich } from "./Rich";

const MAX_UNDO = 50;

function describe(p: Problem, m: Messages["canvas"]) {
  switch (p.kind) {
    case "missing":
      return m.missing(p.layer.name, m.add[p.layer.kind]);
    case "extra":
      return m.extra(p.layer.name);
    case "prop":
      return m.differs(p.layer.name, m.props[p.prop], value(p.prop, p.got, m), value(p.prop, p.want, m));
    case "gap":
      return m.gap(p.a.name, p.b.name, p.got, p.want);
    case "align":
      return m.align(p.a.name, p.b.name, m.edges[p.edge], p.off);
    case "contrast":
      return m.contrast(p.layer.name, p.got, p.want);
    case "bigger":
      return m.bigger(p.a.name, p.b.name, p.by);
  }
}

const key = (id: string) => "cc-canvas:" + id;
// A draft only fits the design and language it was made in; anything else starts fresh.
const version = (e: CanvasExercise) => JSON.stringify([e.start, e.target, e.steps.length]);
function readDraft(e: CanvasExercise) {
  try {
    const raw = localStorage.getItem(key(e.id));
    return raw ? z.object({ version: z.literal(version(e)), at: z.number().int().min(0).max(e.steps.length - 1), layers: z.array(layerSchema) }).parse(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}
function saveDraft(e: CanvasExercise, at: number, layers: Layer[]) {
  try {
    if (at === e.steps.length) localStorage.removeItem(key(e.id));
    else localStorage.setItem(key(e.id), JSON.stringify({ version: version(e), at, layers }));
  } catch {
    // Private mode or full storage: the canvas still works, it just restarts after a refresh.
  }
}

const begin = (e: CanvasExercise) => ({ at: 0, layers: e.start as Layer[], past: [] as Layer[][], hints: 0, missing: [] as string[], note: "" });

export function CanvasLab({ exercise: e, linkTitle, onResult }: { exercise: CanvasExercise; linkTitle?: boolean; onResult?: (ok: boolean) => void }) {
  const messages = useMessages();
  const { canvas: m, lab: words } = messages;
  const { scope, report, mood, misses } = useExerciseFeedback(e.id, e.xp, onResult);
  const { open, show, close } = useToolPanel();
  const [lab, setLab] = useState(() => begin(e));
  // A drag sends many moves from one render, so each move reads the latest state here.
  const live = useRef(lab);
  const loaded = useRef(false);
  const total = e.steps.length;
  const current = e.steps[lab.at];

  function update(next: Partial<typeof lab>) {
    const full = { ...live.current, ...next };
    live.current = full;
    setLab(full);
    saveDraft(e, full.at, full.layers);
  }
  function openLab(opener: HTMLElement) {
    if (!loaded.current) {
      loaded.current = true;
      const draft = readDraft(e);
      if (draft) update({ at: draft.at, layers: draft.layers });
    }
    show(opener);
    requestAnimationFrame(() => scope.current?.scrollIntoView({ block: "start" }));
  }
  function check() {
    const at = advance(e.steps, lab.at, lab.layers, e.target, e.frame);
    if (at > lab.at) {
      update({ at, hints: 0, missing: [], note: at === total ? words.done : m.stepPassed(at) });
      if (at === total) report(true);
      return;
    }
    const found = problems(current!.check, lab.layers, e.target, e.frame).map((p) => describe(p, m));
    update({ missing: [...new Set(found)], note: "", hints: Math.min(3, lab.hints + 1) });
    report(false);
  }
  const hint = () => update({ hints: Math.min(3, lab.hints + 1) });

  const steps = <LabSteps steps={e.steps} at={lab.at} hints={lab.hints} missing={lab.missing} />;
  const controls = (
    <div className="flex flex-wrap items-center gap-3">
      {current && (
        <>
          <Button size="sm" onClick={check}>
            {m.check}
          </Button>
          <Button size="sm" variant="secondary" disabled={lab.hints === 3} onClick={hint}>
            {words.hint}
          </Button>
        </>
      )}
      <Button size="sm" variant="ghost" onClick={() => update({ ...begin(e), past: [...lab.past, lab.layers] })}>
        {words.restart}
      </Button>
    </div>
  );

  return (
    <ExerciseShell {...e} scope={scope} mood={lab.at === total ? mood : null} misses={misses} showHint={false} linkTitle={linkTitle}>
      <div className="flex min-w-0 scroll-mt-40 flex-col gap-4">
        {steps}
        {/* One button for both states, so focus has somewhere to return when the panel closes. */}
        <Button className="w-fit" variant={open ? "soft" : "primary"} onClick={(ev) => (open ? close() : openLab(ev.currentTarget))}>
          <PaintBrush weight="bold" size={20} aria-hidden="true" />
          {open ? m.close : m.open}
        </Button>
        {open ? controls : <p className="text-small text-secondary">{m.about}</p>}
      </div>
      {open && (
        <ToolPanel
          title={m.title(e.title)}
          closeLabel={m.close}
          onClose={close}
          status={
            current ? (
              <>
                <b className="block font-pixel text-body-lg leading-tight">{words.step(lab.at + 1, total)}</b>
                <Rich text={current.text} />
              </>
            ) : (
              <b className="font-pixel text-body-lg">{words.done}</b>
            )
          }
          actions={
            current && (
              <button type="button" onClick={hint} disabled={lab.hints === 3} aria-label={words.hint} className="grid size-11 shrink-0 cursor-pointer place-items-center hover:bg-sun-400 disabled:cursor-not-allowed disabled:opacity-40">
                <Lightbulb weight="bold" size={22} aria-hidden="true" />
              </button>
            )
          }
          task={
            <div className="flex flex-col gap-4">
              <p className="font-semibold">
                <Rich text={e.prompt} />
              </p>
              {steps}
              {controls}
            </div>
          }
        >
          <Canvas
            frame={e.frame}
            layers={lab.layers}
            target={e.target}
            canUndo={lab.past.length > 0}
            onChange={(layers, keep) => update({ layers, ...(keep && { past: [...live.current.past, live.current.layers].slice(-MAX_UNDO) }), missing: [], note: "" })}
            onUndo={() => update({ layers: lab.past.at(-1)!, past: lab.past.slice(0, -1), missing: [], note: "" })}
            onCheck={current && check}
            result={
              <>
                {lab.note && <p className="border-l-4 border-success bg-surface px-3 py-2 text-small font-semibold">✓ {lab.note}</p>}
                <Missing items={lab.missing} />
                {current && lab.hints > 0 && (
                  <p className="border-l-4 border-sun-400 bg-surface px-3 py-2 text-small">
                    <Rich text={words.hintLine(lab.hints, current.hints[lab.hints - 1]!)} />
                  </p>
                )}
              </>
            }
          />
        </ToolPanel>
      )}
    </ExerciseShell>
  );
}

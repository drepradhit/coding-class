"use client";

import {
  ArrowDown,
  ArrowUp,
  CheckCircle,
  DotsSixVertical,
  XCircle,
} from "@phosphor-icons/react";
import { Reorder, useDragControls, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import type { Exercise } from "@/lib/exercise";
import { checkOrder, initialOrder } from "@/lib/parsons";
import { cn } from "@/lib/utils";
import { ExerciseShell, useExerciseFeedback } from "./ExerciseShell";

type ParsonsExercise = Extract<Exercise, { type: "parsons" }>;

/** Arrange the code: drag lines by the grip, or move them with the arrow buttons. */
export function Parsons({
  exercise: e,
  linkTitle,
  onResult,
}: {
  exercise: ParsonsExercise;
  linkTitle?: boolean;
  onResult?: (ok: boolean) => void;
}) {
  const m = useMessages();
  const { scope, report, mood, misses } = useExerciseFeedback(
    e.id,
    e.xp,
    onResult,
  );
  const [order, setOrder] = useState(() => initialOrder(e.id, e.lines));
  const [result, setResult] = useState<boolean[] | null>(null);
  const wrong = result?.some((r) => !r) ?? false;
  const move = (pos: number, by: number) => {
    const next = [...order];
    [next[pos], next[pos + by]] = [next[pos + by]!, next[pos]!];
    setOrder(next);
    setResult(null);
  };

  return (
    <ExerciseShell
      {...e}
      exercise={e}
      boss={!!onResult}
      attempt={order.map((i) => e.lines[i]).join("\n")}
      feedback={wrong ? e.hint : ""}
      scope={scope}
      mood={result ? mood : null}
      misses={misses}
      showHint={wrong}
      linkTitle={linkTitle}
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(ev) => {
          ev.preventDefault();
          const r = checkOrder(e.lines, order, e.id);
          setResult(r);
          report(r.every(Boolean));
        }}
      >
        <p className="text-small text-secondary">{m.exercise.arrangeHelp}</p>
        <Reorder.Group
          axis="y"
          values={order}
          onReorder={(o: number[]) => {
            setOrder(o);
            setResult(null);
          }}
          className="flex flex-col gap-1.5 bg-code-bg p-3 pixel"
        >
          {order.map((line, pos) => (
            <Line
              key={line}
              line={line}
              text={e.lines[line]!}
              pos={pos}
              last={pos === order.length - 1}
              state={result ? (result[pos] ? "ok" : "bad") : null}
              onMove={move}
            />
          ))}
        </Reorder.Group>
        {result && (
          <p role="status" className="text-small font-semibold">
            {wrong
              ? m.exercise.linesWrong(result.filter((r) => !r).length)
              : m.exercise.linesRight}
          </p>
        )}
        <Button type="submit" className="self-start">
          {m.exercise.check}
        </Button>
      </form>
    </ExerciseShell>
  );
}

function Line({
  line,
  text,
  pos,
  last,
  state,
  onMove,
}: {
  line: number;
  text: string;
  pos: number;
  last: boolean;
  state: "ok" | "bad" | null;
  onMove: (pos: number, by: number) => void;
}) {
  const m = useMessages();
  const controls = useDragControls();
  const reduce = useReducedMotion();
  const arrow =
    "grid size-8 shrink-0 cursor-pointer place-items-center text-on-dark/80 hover:bg-white/10 disabled:cursor-default disabled:opacity-30";
  return (
    <Reorder.Item
      value={line}
      dragListener={false}
      dragControls={controls}
      layout={reduce ? undefined : true}
      whileDrag={{ scale: 1.03, rotate: -1 }}
      className={cn(
        "flex items-center gap-2 border-2 border-white/15 bg-white/5 py-1 pr-1 pl-1 text-on-dark",
        state === "ok" && "border-teal-400",
        state === "bad" && "border-coral-400 bg-coral-500/20",
      )}
    >
      {/* Only the grip starts a drag, so touch scrolling over the code still works. */}
      <span
        aria-hidden="true"
        onPointerDown={(ev) => controls.start(ev)}
        className="grid size-8 shrink-0 cursor-grab touch-none place-items-center text-on-dark/60 active:cursor-grabbing"
      >
        <DotsSixVertical size={20} weight="bold" />
      </span>
      <span className="min-w-0 flex-1 overflow-x-auto font-mono text-[14px] whitespace-pre">
        {text}
      </span>
      {state === "ok" && (
        <CheckCircle
          weight="fill"
          size={18}
          color="var(--teal-400)"
          aria-label={m.exercise.rightAnswer}
        />
      )}
      {state === "bad" && (
        <XCircle
          weight="fill"
          size={18}
          color="var(--coral-400)"
          aria-label={m.exercise.wrongAnswer}
        />
      )}
      <button
        type="button"
        className={arrow}
        disabled={pos === 0}
        onClick={() => onMove(pos, -1)}
        aria-label={m.exercise.lineUp(text.trim())}
      >
        <ArrowUp size={16} weight="bold" aria-hidden="true" />
      </button>
      <button
        type="button"
        className={arrow}
        disabled={last}
        onClick={() => onMove(pos, 1)}
        aria-label={m.exercise.lineDown(text.trim())}
      >
        <ArrowDown size={16} weight="bold" aria-hidden="true" />
      </button>
    </Reorder.Item>
  );
}

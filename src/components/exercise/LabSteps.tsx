import { CheckCircle } from "@phosphor-icons/react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { Rich } from "./Rich";

/** The steps of a hands-on lab, with the opened hints and what is still wrong in the current one. */
export function LabSteps({ steps, at, hints, missing, solution }: { steps: { text: string; hints: string[] }[]; at: number; hints: number; missing: string[]; solution?: string }) {
  const m = useMessages();
  const current = steps[at];
  return (
    <>
      <ol className="flex flex-col gap-1">
        {steps.map((s, i) => {
          const passed = i < at;
          const now = i === at;
          return (
            <li key={i} aria-current={now ? "step" : undefined} className={cn("flex gap-3 px-3 py-2", now && "bg-sun-50 font-semibold pixel", !now && !passed && "text-secondary")}>
              {passed ? <CheckCircle weight="fill" size={24} color="var(--success)" aria-hidden="true" className="shrink-0" /> : <span className="w-6 shrink-0 text-center font-pixel text-body-lg leading-6">{i + 1}</span>}
              <span className="min-w-0 [overflow-wrap:anywhere]">
                {(passed || now) && <span className="sr-only">{passed ? m.lab.stepDone : m.lab.stepNow}: </span>}
                <Rich text={s.text} />
              </span>
            </li>
          );
        })}
      </ol>
      {current && (
        <>
          {hints > 0 && (
            <ul className="flex flex-col gap-2 border-l-4 border-sun-400 bg-surface px-3 py-2 text-small">
              {current.hints.slice(0, hints).map((h, i) => (
                <li key={i}>
                  <Rich text={m.lab.hintLine(i + 1, h)} />
                </li>
              ))}
              {solution && (
                <li>
                  <Rich text={m.lab.solutionLine(solution)} />
                </li>
              )}
            </ul>
          )}
          <div role="status">
            <Missing items={missing} />
          </div>
        </>
      )}
    </>
  );
}

export function Missing({ items }: { items: string[] }) {
  const m = useMessages();
  if (!items.length) return null;
  return (
    <div className="border-l-4 border-coral-500 bg-surface px-3 py-2 text-small">
      <b>{m.lab.notYet}</b>
      <ul>
        {items.map((x) => (
          <li key={x}>
            <Rich text={x} />
          </li>
        ))}
      </ul>
    </div>
  );
}

import { CheckCircle, XCircle } from "@phosphor-icons/react";
import { useMessages } from "@/components/i18n/I18nProvider";
import type { TestResult } from "@/lib/grade";
import { cn } from "@/lib/utils";

export function TestResults({ results }: { results: TestResult[] }) {
  const m = useMessages();
  const passed = results.filter((r) => r.passed).length;
  return (
    <div
      role="status"
      className="flex flex-col gap-2 rounded-card bg-surface p-4"
    >
      <p className="text-small font-bold">
        {m.exercise.testsPassed(passed, results.length)}
      </p>
      <ul className="flex flex-col gap-1.5">
        {results.map((r) => (
          <li key={r.name} className="flex flex-col gap-0.5">
            <span
              className={cn(
                "inline-flex w-fit items-center gap-1.5 rounded-pill px-3 py-1 text-small font-semibold",
                r.passed
                  ? "bg-success-bg text-success"
                  : "bg-error-bg text-error",
              )}
            >
              {r.passed ? (
                <CheckCircle weight="fill" size={16} aria-hidden="true" />
              ) : (
                <XCircle weight="fill" size={16} aria-hidden="true" />
              )}
              <span className="sr-only">{r.passed ? "Lulus:" : "Gagal:"}</span>
              {r.name}
            </span>
            {!r.passed && r.message && (
              <span className="pl-3 font-mono text-[13px] text-secondary">
                {r.message}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

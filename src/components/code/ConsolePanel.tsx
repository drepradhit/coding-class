import type { LogEntry } from "@/lib/runners/types";
import { cn } from "@/lib/utils";

const LEVEL = { log: "", info: "text-info", warn: "bg-warning-bg text-warning", error: "bg-error-bg text-error" };

export function ConsolePanel({ logs, className }: { logs: LogEntry[]; className?: string }) {
  return (
    <div className={cn("flex min-h-0 flex-col rounded-media bg-surface-muted", className)}>
      <p className="px-4 pt-3 pb-1 text-tiny text-secondary">Console</p>
      <ol role="log" aria-live="polite" className="min-h-0 flex-1 overflow-y-auto px-2 pb-2 font-mono text-[13px] leading-relaxed">
        {logs.length === 0 ? (
          <li className="px-2 py-1 font-sans text-small text-secondary">Belum ada output. Jalankan kodenya dulu.</li>
        ) : (
          logs.map((l, i) => (
            <li key={i} className={cn("rounded-lg px-2 py-0.5 break-words whitespace-pre-wrap", LEVEL[l.level])}>
              {l.level === "error" && <span className="sr-only">Error: </span>}
              {l.level === "warn" && <span className="sr-only">Peringatan: </span>}
              {l.text}
            </li>
          ))
        )}
      </ol>
    </div>
  );
}

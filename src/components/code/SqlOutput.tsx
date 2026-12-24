"use client";

import { Rich } from "@/components/exercise/Rich";
import { useMessages } from "@/components/i18n/I18nProvider";
import { explainSql, type SqlResult } from "@/lib/runners/sql";
import { cn } from "@/lib/utils";

const cell = (v: unknown) => (v === null ? "NULL" : String(v));

export function SqlOutput({ result, loading, className }: { result: SqlResult | null; loading: boolean; className?: string }) {
  const m = useMessages();
  return (
    <div role="log" aria-live="polite" className={cn("pixel flex min-h-0 flex-col gap-3 overflow-auto bg-surface p-3", className)}>
      <p className="text-tiny text-secondary">{m.run.sampleDb}</p>
      {loading ? (
        <p className="text-small text-secondary">{m.run.loadingSql}</p>
      ) : !result ? (
        <p className="text-small text-secondary">{m.code.noOutput}</p>
      ) : result.error ? (
        <>
          <p className="bg-error-bg px-2 py-1 font-mono text-[13px] text-error">
            <span className="sr-only">{m.code.error}</span>
            {result.error}
          </p>
          <p className="text-small">
            <Rich text={explainSql(result.error, m.sqlWhy)} />
          </p>
        </>
      ) : result.tables.length === 0 ? (
        <p className="text-small text-secondary">{result.changes > 0 ? m.run.changed(result.changes) : m.run.noRows}</p>
      ) : (
        result.tables.map((t, i) => (
          <div key={i} className="flex flex-col gap-1">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse font-mono text-[13px]">
                <thead>
                  <tr>
                    {t.columns.map((c) => (
                      <th key={c} scope="col" className="border-2 border-ink bg-sun-400 px-2 py-1 text-left font-bold text-ink">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.values.map((row, r) => (
                    <tr key={r} className="even:bg-surface-muted">
                      {row.map((v, c) => (
                        <td key={c} className={cn("border-2 border-ink px-2 py-1 whitespace-nowrap", v === null && "text-muted italic")}>
                          {cell(v)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-tiny text-secondary">{m.run.rows(t.values.length)}</p>
          </div>
        ))
      )}
    </div>
  );
}

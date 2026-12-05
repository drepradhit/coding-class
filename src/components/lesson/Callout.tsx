import { Info, Lightbulb, PushPin, Warning } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";

const TYPES = {
  info: { label: "Info", Icon: Info, bg: "bg-info-bg", color: "var(--info)" },
  tip: { label: "Tips", Icon: Lightbulb, bg: "bg-success-bg", color: "var(--success)" },
  warning: { label: "Awas", Icon: Warning, bg: "bg-warning-bg", color: "var(--warning)" },
  important: { label: "Penting", Icon: PushPin, bg: "bg-error-bg", color: "var(--error)" },
};

export function Callout({ type = "info", children }: { type?: keyof typeof TYPES; children: ReactNode }) {
  const t = TYPES[type] ?? TYPES.info;
  return (
    <aside className={`my-6 flex gap-3 rounded-media p-5 ${t.bg}`}>
      <t.Icon weight="fill" size={22} color={t.color} aria-hidden="true" className="mt-0.5 shrink-0" />
      <div className="min-w-0 text-body [&>p]:m-0 [&>p+p]:mt-2">
        <p className="mb-1! text-small font-bold">{t.label}</p>
        {children}
      </div>
    </aside>
  );
}

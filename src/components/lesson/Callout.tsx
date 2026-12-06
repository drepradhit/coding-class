import { Info, Lightbulb, PushPin, Warning } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";
import { getMessages } from "@/lib/i18n/server";

const TYPES = {
  info: { Icon: Info, bg: "bg-info-bg", color: "var(--info)" },
  tip: { Icon: Lightbulb, bg: "bg-success-bg", color: "var(--success)" },
  warning: { Icon: Warning, bg: "bg-warning-bg", color: "var(--warning)" },
  important: { Icon: PushPin, bg: "bg-error-bg", color: "var(--error)" },
};

export async function Callout({ type = "info", children }: { type?: keyof typeof TYPES; children: ReactNode }) {
  const key = type in TYPES ? type : "info";
  const t = TYPES[key];
  const m = await getMessages();
  return (
    <aside className={`pixel my-6 flex gap-3 p-5 ${t.bg}`}>
      <t.Icon weight="fill" size={22} color={t.color} aria-hidden="true" className="mt-0.5 shrink-0" />
      <div className="min-w-0 text-body [&>p]:m-0 [&>p+p]:mt-2">
        <p className="mb-1! font-pixel text-body-lg">{m.callout[key]}</p>
        {children}
      </div>
    </aside>
  );
}

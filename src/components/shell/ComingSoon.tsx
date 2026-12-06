import { LockSimple } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";

export function ComingSoon({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-h1">{title}</h1>
      <Panel title="Area terkunci" tone="sun" bodyClassName="flex flex-col items-start gap-4 p-8 sm:flex-row sm:items-center sm:gap-8">
        <span className="pixel grid size-28 shrink-0 place-items-center bg-surface-sunken">
          <LockSimple weight="fill" size={48} className="text-ink" aria-hidden="true" />
        </span>
        <div className="flex flex-col items-start gap-3">
          <p className="text-h3">Segera dibuka</p>
          <p className="max-w-[46ch] text-secondary">{description}</p>
          <Link href="/dashboard" className={buttonClasses("primary")}>
            Kembali ke beranda
          </Link>
        </div>
      </Panel>
    </div>
  );
}

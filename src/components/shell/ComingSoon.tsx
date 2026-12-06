import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";

export function ComingSoon({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-h1">{title}</h1>
      <Panel file="build.log" tone="sun" bodyClassName="flex flex-col items-start gap-4 p-8 font-mono">
        <p className="text-small text-muted">
          <span className="text-teal-700">$</span> npm run build
        </p>
        <p className="text-h3 text-sun-700">
          <span aria-hidden="true">⧗ </span>Segera hadir
        </p>
        <p className="max-w-[46ch] font-sans text-secondary">{description}</p>
        <Link href="/dashboard" className={buttonClasses("primary")}>
          Kembali ke beranda
        </Link>
      </Panel>
    </div>
  );
}

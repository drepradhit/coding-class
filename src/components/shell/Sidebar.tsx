import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";

export function Sidebar({ exerciseIds }: { exerciseIds: string[] }) {
  return (
    // The column carries the background so it runs the full page height; the content sticks.
    <div className="hidden border-r border-border bg-page md:block">
      <aside className="sticky top-0 flex h-dvh flex-col gap-6 overflow-y-auto px-3 pt-5 pb-12 lg:px-4">
        <Link
          href="/dashboard"
          aria-label="Coding Class, ke beranda"
          className="rounded-control px-2 rail:mx-auto rail:px-0"
        >
          <Logo withText={false} className="lg:hidden rail:inline-flex" />
          <Logo className="hidden lg:inline-flex rail:hidden" />
        </Link>

        <nav aria-label="Navigasi utama" className="flex flex-col gap-2">
          <p aria-hidden="true" className="px-3 font-mono text-tiny text-muted rail:hidden">
            ~/coding-class
          </p>
          <NavLinks exerciseIds={exerciseIds} />
        </nav>

        <div className="mt-auto flex flex-col gap-3 rounded-panel border border-border bg-surface p-4 font-mono rail:hidden">
          <p className="text-tiny text-muted">
            <span className="text-teal-700">$</span> latihan --hari-ini
          </p>
          <p className="font-sans text-small text-secondary">Satu soal pendek cukup untuk menjaga streak.</p>
          <Link href="/latihan?status=belum" className={buttonClasses("accent", "sm")}>
            Kerjakan latihan
          </Link>
        </div>
      </aside>
    </div>
  );
}

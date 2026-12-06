import Link from "next/link";
import { ReaderScene } from "@/components/illustrations/ReaderScene";
import { buttonClasses } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";

export function Sidebar({ exerciseIds }: { exerciseIds: string[] }) {
  return (
    // The column carries the background so it runs the full page height; the content sticks.
    <div className="hidden bg-page md:block">
      <aside className="sticky top-0 flex h-dvh flex-col gap-8 overflow-y-auto px-4 py-6 lg:px-5">
        <Link
          href="/dashboard"
          aria-label="Coding Class, ke beranda"
          className="rounded-control px-2 rail:mx-auto rail:px-0"
        >
          <Logo withText={false} className="lg:hidden rail:inline-flex" />
          <Logo className="hidden lg:inline-flex rail:hidden" />
        </Link>

        <nav aria-label="Navigasi utama">
          <NavLinks exerciseIds={exerciseIds} />
        </nav>

        <div className="mt-auto overflow-hidden rounded-panel bg-coral-50 rail:hidden">
          <ReaderScene className="mx-auto mt-4 h-28 w-auto" />
          <div className="flex flex-col gap-2 bg-surface/70 p-4">
            <p className="text-title">Latihan hari ini</p>
            <p className="text-small text-secondary">
              Satu soal pendek cukup untuk menjaga streak.
            </p>
            <Link
              href="/latihan?status=belum"
              className={buttonClasses("accent", "sm")}
            >
              Kerjakan latihan
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}

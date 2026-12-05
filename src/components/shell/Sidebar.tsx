import { Lightning } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { MyAvatar, ProfileSummary } from "@/components/progress/ProfileSummary";
import { buttonClasses } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { SearchButton } from "@/components/search/SearchButton";

type SidebarProps = { exerciseIds: string[] };

export function Sidebar({ exerciseIds }: SidebarProps) {
  return (
    <aside className="sticky top-10 hidden h-fit flex-col gap-8 self-start md:flex">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="relative flex items-end rail:flex-col rail:items-center">
          <Logo className="rail:hidden" />
          <MyAvatar
            size={64}
            className="-ml-3 shadow-[var(--ring-avatar)] rail:ml-0 rail:size-12!"
          />
        </div>
        <ProfileSummary />
      </div>

      <SearchButton />

      <nav aria-label="Navigasi utama" className="-mt-4">
        <NavLinks exerciseIds={exerciseIds} />
      </nav>

      <div className="relative mt-6 flex flex-col items-center gap-3 rounded-card border-[1.5px] border-dashed border-border-dashed p-6 text-center rail:hidden">
        <span className="grid size-16 place-items-center rounded-card bg-pastel-cream">
          <Lightning weight="fill" size={30} aria-hidden="true" color="var(--track-javascript)" />
        </span>
        <p className="text-title">Tantangan Harian</p>
        <p className="text-small text-secondary">Satu soal singkat untuk menjaga streak kamu.</p>
        <Link href="/latihan" className={buttonClasses("primary", "sm")}>
          Kerjakan
        </Link>
      </div>
    </aside>
  );
}

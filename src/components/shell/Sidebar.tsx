import { Lightning } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { buttonClasses } from "@/components/ui/Button";
import { XPBar } from "@/components/ui/XPBar";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";

export type SidebarProfile = {
  name: string;
  level: number;
  xp: number;
  /** 0..1 progress towards the next level */
  levelProgress: number;
};

type SidebarProps = { profile: SidebarProfile; pendingExercises: number };

export function Sidebar({ profile, pendingExercises }: SidebarProps) {
  return (
    <aside className="sticky top-10 hidden h-fit flex-col gap-8 self-start md:flex">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="relative flex items-end max-lg:flex-col max-lg:items-center">
          <Logo className="max-lg:hidden" />
          <Avatar
            name={profile.name}
            size={64}
            className="-ml-3 shadow-[var(--ring-avatar)] max-lg:ml-0 max-lg:size-12!"
          />
        </div>
        <div className="flex w-full flex-col gap-1.5 max-lg:hidden">
          <p className="text-title">{profile.name}</p>
          <p className="text-small text-muted">
            Level {profile.level} · {profile.xp.toLocaleString("id-ID")} XP
          </p>
          <XPBar
            value={profile.levelProgress * 100}
            max={100}
            label={`Progres menuju level ${profile.level + 1}`}
            className="mx-auto mt-1 w-40"
          />
        </div>
      </div>

      <nav aria-label="Navigasi utama">
        <NavLinks badges={{ exercises: pendingExercises }} />
      </nav>

      <div className="relative mt-6 flex flex-col items-center gap-3 rounded-card border-[1.5px] border-dashed border-border-dashed p-6 text-center max-lg:hidden">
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

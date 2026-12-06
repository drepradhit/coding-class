import Link from "next/link";
import { MyAvatar } from "@/components/progress/ProfileSummary";
import { SearchButton } from "@/components/search/SearchButton";
import { Hud } from "./Hud";
import { Logo } from "./Logo";

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b-[3px] border-ink bg-surface px-5 lg:px-8">
      <Link href="/dashboard" aria-label="Coding Class, ke beranda" className="md:hidden">
        <Logo withText={false} />
      </Link>
      <Hud />
      <div className="ml-auto flex items-center gap-4">
        <SearchButton className="hidden w-56 md:flex xl:w-72" />
        <SearchButton variant="icon" className="md:hidden" />
        <Link href="/pengaturan" aria-label="Profil dan pengaturan" className="block">
          <MyAvatar size={36} />
        </Link>
      </div>
    </header>
  );
}

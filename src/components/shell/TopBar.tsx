import Link from "next/link";
import { MyAvatar, ProfileLine } from "@/components/progress/ProfileSummary";
import { SearchButton } from "@/components/search/SearchButton";
import { Logo } from "./Logo";
import { PathCrumbs } from "./PathCrumbs";

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-surface/95 px-5 backdrop-blur lg:px-8">
      <Link href="/dashboard" aria-label="Coding Class, ke beranda" className="rounded-control md:hidden">
        <Logo withText={false} />
      </Link>
      <PathCrumbs />
      <div className="ml-auto flex items-center gap-3">
        <SearchButton className="hidden w-64 md:flex xl:w-80" />
        <SearchButton variant="icon" className="md:hidden" />
        <Link href="/pengaturan" aria-label="Profil dan pengaturan" className="flex items-center gap-2.5 rounded-control p-1 hover:bg-surface-muted md:pr-2.5">
          <MyAvatar size={32} />
          <ProfileLine className="hidden xl:flex" />
        </Link>
      </div>
    </header>
  );
}

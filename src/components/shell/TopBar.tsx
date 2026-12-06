import Link from "next/link";
import { MyAvatar, ProfileLine } from "@/components/progress/ProfileSummary";
import { SearchButton } from "@/components/search/SearchButton";
import { Logo } from "./Logo";

export function TopBar() {
  return (
    <header className="flex h-[72px] items-center gap-3 px-5 lg:px-8">
      <Link href="/dashboard" aria-label="Coding Class, ke beranda" className="rounded-control md:hidden">
        <Logo withText={false} />
      </Link>
      <SearchButton className="hidden w-full max-w-md md:flex" />
      <div className="ml-auto flex items-center gap-3">
        <SearchButton variant="icon" className="md:hidden" />
        <Link href="/pengaturan" aria-label="Profil dan pengaturan" className="flex items-center gap-3 rounded-control py-1 pr-1 pl-1 hover:bg-surface-muted md:pr-3">
          <MyAvatar size={40} />
          <ProfileLine className="hidden md:flex" />
        </Link>
      </div>
    </header>
  );
}

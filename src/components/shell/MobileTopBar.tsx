import Link from "next/link";
import { MyAvatar } from "@/components/progress/ProfileSummary";
import { SearchButton } from "@/components/search/SearchButton";
import { Logo } from "./Logo";

export function MobileTopBar() {
  return (
    <header className="flex items-center justify-between px-5 pt-5 md:hidden">
      <Link href="/dashboard" className="flex items-center gap-2 rounded-pill font-bold">
        <Logo size={36} />
        Coding Class
      </Link>
      <div className="flex items-center gap-2">
        <SearchButton variant="icon" />
        <Link href="/pengaturan" aria-label="Profil dan pengaturan" className="rounded-pill">
          <MyAvatar size={40} />
        </Link>
      </div>
    </header>
  );
}

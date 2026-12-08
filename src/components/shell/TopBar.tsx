import Link from "next/link";
import { AccountMenu } from "@/components/auth/AccountMenu";
import { MyAvatar } from "@/components/progress/ProfileSummary";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { SearchButton } from "@/components/search/SearchButton";
import { authConfigured } from "@/lib/auth/auth";
import { getMessages } from "@/lib/i18n/server";
import { Hud } from "./Hud";
import { Logo } from "./Logo";

export async function TopBar() {
  const m = await getMessages();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b-[3px] border-ink bg-surface px-5 lg:px-8">
      <Link href="/dashboard" aria-label={m.nav.homeLink} className="md:hidden">
        <Logo withText={false} />
      </Link>
      <Hud />
      <div className="ml-auto flex items-center gap-4">
        <SearchButton className="hidden w-56 lg:flex xl:w-72" />
        <SearchButton variant="icon" className="lg:hidden" />
        <LanguageToggle />
        <AccountMenu configured={authConfigured()} />
        <Link href="/pengaturan" aria-label={m.nav.profileLink} className="block">
          <MyAvatar size={36} />
        </Link>
      </div>
    </header>
  );
}

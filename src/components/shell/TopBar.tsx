import Link from "next/link";
import { AccountMenu } from "@/components/auth/AccountMenu";
import { MyAvatar } from "@/components/progress/ProfileSummary";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { SearchButton } from "@/components/search/SearchButton";
import { authConfigured } from "@/lib/auth/auth";
import { getMessages } from "@/lib/i18n/server";
import { Hud } from "./Hud";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export async function TopBar() {
  const m = await getMessages();
  return (
    <header data-topbar="" className="@container/header sticky top-0 z-30 flex h-16 items-center gap-2 border-b-[3px] border-ink bg-surface px-2 sm:gap-4 sm:px-5 lg:px-8">
      <Link href="/dashboard" aria-label={m.nav.homeLink} className="grid size-11 shrink-0 place-items-center md:hidden">
        <Logo withText={false} className="max-sm:[&>svg]:size-9" />
      </Link>
      <Hud className="md:@max-[42rem]/header:hidden max-sm:flex-col max-sm:items-start max-sm:gap-0 max-sm:text-small sm:max-lg:gap-3" />
      <div className="@container/actions flex flex-1 items-center justify-end gap-2.5 sm:gap-4 max-md:[&>a.pixel-btn]:px-3">
        <SearchButton className="hidden w-56 @min-[52rem]/header:flex @min-[58rem]/header:w-72" />
        <SearchButton variant="icon" className="max-md:size-11 max-md:shadow-none @min-[52rem]/header:hidden" />
        <LanguageToggle className="max-md:h-11 max-md:@max-[17.5rem]/actions:hidden max-md:[&>button]:min-w-11" />
        <AccountMenu configured={authConfigured()} />
        <MobileMenu className="md:hidden" />
        <Link href="/pengaturan" aria-label={m.nav.profileLink} className="hidden md:block">
          <MyAvatar size={36} />
        </Link>
      </div>
    </header>
  );
}

import Link from "next/link";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { Logo } from "@/components/shell/Logo";
import { MobileMenu } from "@/components/shell/MobileMenu";
import { SearchButton } from "@/components/search/SearchButton";
import { buttonClasses } from "@/components/ui/Button";
import { getMessages } from "@/lib/i18n/server";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/belajar", label: "learn" },
  { href: "/referensi", label: "reference" },
  { href: "/playground", label: "playground" },
] as const;

export async function MarketingNav() {
  const m = await getMessages();
  return (
    <header className="flex h-17 items-center justify-between gap-1 sm:h-20 sm:gap-4">
      <Link href="/" aria-label={m.nav.homeLink} className="flex min-h-11 items-center">
        <Logo className="max-sm:gap-2 max-sm:[&>svg]:size-8 max-[360px]:[&>span]:w-14 max-[360px]:[&>span]:leading-none max-[360px]:[&>span]:whitespace-normal" />
      </Link>
      <nav aria-label={m.nav.main} className="hidden lg:block">
        <ul className="flex gap-1">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="flex h-10 items-center px-3.5 font-pixel text-body-lg text-secondary transition-colors hover:text-ink">
                {m.nav[l.label]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex items-center gap-2 sm:gap-3">
        <SearchButton variant="icon" className="size-11 max-sm:shadow-none" />
        <LanguageToggle className="max-sm:hidden" />
        <Link href="/dashboard" className="hidden px-3 py-2 font-pixel text-body-lg text-secondary hover:text-ink sm:block">
          {m.site.dashboard}
        </Link>
        <Link href="/masuk" className={cn(buttonClasses("primary"), "max-sm:px-3")}>
          {m.auth.login}
        </Link>
        <MobileMenu className="lg:hidden" />
      </div>
    </header>
  );
}

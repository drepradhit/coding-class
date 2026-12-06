import Link from "next/link";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { Logo } from "@/components/shell/Logo";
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
    <header className="flex h-20 items-center justify-between gap-4">
      <Link href="/" aria-label={m.nav.homeLink} className="rounded-control">
        <Logo />
      </Link>
      <nav aria-label={m.nav.main} className="hidden md:block">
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
      <div className="flex items-center gap-3">
        <SearchButton variant="icon" />
        <LanguageToggle />
        <Link href="/dashboard" className="hidden px-3 py-2 font-pixel text-body-lg text-secondary hover:text-ink sm:block">
          {m.site.dashboard}
        </Link>
        <Link href="/belajar" className={cn(buttonClasses("primary"), "hidden sm:inline-flex")}>
          {m.site.start}
        </Link>
      </div>
    </header>
  );
}

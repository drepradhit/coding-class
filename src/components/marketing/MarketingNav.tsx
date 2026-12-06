import Link from "next/link";
import { Logo } from "@/components/shell/Logo";
import { SearchButton } from "@/components/search/SearchButton";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/belajar", label: "Jalur Belajar" },
  { href: "/referensi", label: "Referensi" },
  { href: "/playground", label: "Playground" },
];

export function MarketingNav() {
  return (
    <header className="flex h-20 items-center justify-between gap-4">
      <Link href="/" className="rounded-control">
        <Logo />
      </Link>
      <nav aria-label="Navigasi utama" className="hidden md:block">
        <ul className="flex gap-1">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="flex h-10 items-center px-3.5 font-pixel text-body-lg text-secondary transition-colors hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex items-center gap-2">
        <SearchButton variant="icon" />
        <Link href="/dashboard" className="hidden px-3 py-2 font-pixel text-body-lg text-secondary hover:text-ink sm:block">
          Dashboard
        </Link>
        <Link href="/belajar" className={cn(buttonClasses("primary"), "hidden sm:inline-flex")}>
          Mulai belajar
        </Link>
      </div>
    </header>
  );
}

import Link from "next/link";
import { Logo } from "@/components/shell/Logo";
import { SearchButton } from "@/components/search/SearchButton";
import { buttonClasses } from "@/components/ui/Button";

const LINKS = [
  { href: "/belajar", label: "Jalur Belajar" },
  { href: "/referensi", label: "Referensi" },
  { href: "/playground", label: "Playground" },
];

export function MarketingNav() {
  return (
    <header className="flex h-[72px] items-center justify-between gap-4">
      <Link href="/" className="rounded-control">
        <Logo />
      </Link>
      <nav aria-label="Navigasi utama" className="hidden md:block">
        <ul className="flex gap-1">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="flex h-10 items-center rounded-control px-3.5 text-body text-secondary transition-colors hover:bg-surface-muted hover:text-primary">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex items-center gap-2">
        <SearchButton variant="icon" />
        <Link href="/dashboard" className="hidden rounded-control px-3 py-2 text-body text-secondary hover:text-primary sm:block">
          Dashboard
        </Link>
        <Link href="/belajar" className={buttonClasses("primary")}>
          Mulai belajar
        </Link>
      </div>
    </header>
  );
}

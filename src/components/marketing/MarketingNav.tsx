import Link from "next/link";
import { Logo } from "@/components/shell/Logo";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { SearchButton } from "@/components/search/SearchButton";

const LINKS = [
  { href: "/belajar", label: "Jalur Belajar" },
  { href: "/referensi", label: "Referensi" },
  { href: "/playground", label: "Playground" },
];

export function MarketingNav() {
  return (
    <header className="flex items-center justify-between gap-4">
      <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-pill text-title whitespace-nowrap">
        <Logo size={40} />
        Coding Class
      </Link>
      <nav aria-label="Navigasi utama" className="hidden md:block">
        <ul className="flex gap-1">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="flex h-10 items-center rounded-pill px-4 text-body font-medium hover:bg-surface-muted">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex gap-2">
        <SearchButton variant="icon" className="size-11" />
        <Link href="/dashboard" className={cn(buttonClasses("secondary"), "hidden sm:inline-flex")}>
          Dashboard
        </Link>
        <Link href="/belajar" className={buttonClasses("primary")}>
          Mulai Gratis
        </Link>
      </div>
    </header>
  );
}

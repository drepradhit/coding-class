import Link from "next/link";
import { Logo } from "@/components/shell/Logo";

const LINKS = [
  { href: "/belajar", label: "Jalur Belajar" },
  { href: "/latihan", label: "Latihan" },
  { href: "/playground", label: "Playground" },
  { href: "/referensi", label: "Referensi" },
];

export function Footer() {
  return (
    <footer className="flex flex-col gap-6 border-t-[3px] border-ink py-10 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-2">
        <Logo />
        <p className="text-small text-muted">Belajar ngoding gratis dalam bahasa Indonesia.</p>
      </div>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-pixel text-body">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="rounded-control text-secondary hover:text-primary">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}

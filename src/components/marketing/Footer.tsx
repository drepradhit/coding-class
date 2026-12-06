import Link from "next/link";
import { Logo } from "@/components/shell/Logo";
import { getMessages } from "@/lib/i18n/server";

const LINKS = [
  { href: "/belajar", label: "learn" },
  { href: "/latihan", label: "exercises" },
  { href: "/playground", label: "playground" },
  { href: "/referensi", label: "reference" },
] as const;

export async function Footer() {
  const m = await getMessages();
  return (
    <footer className="flex flex-col gap-6 border-t-[3px] border-ink py-10 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-2">
        <Logo />
        <p className="text-small text-muted">{m.site.tagline}</p>
      </div>
      <nav aria-label={m.site.footer}>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-pixel text-body">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="rounded-control text-secondary hover:text-primary">
                {m.nav[l.label]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}

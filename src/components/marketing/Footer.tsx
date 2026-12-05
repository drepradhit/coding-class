import Link from "next/link";

const LINKS = [
  { href: "/belajar", label: "Jalur Belajar" },
  { href: "/latihan", label: "Latihan" },
  { href: "/playground", label: "Playground" },
  { href: "/referensi", label: "Referensi" },
];

export function Footer() {
  return (
    <footer className="flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-small text-secondary sm:flex-row sm:items-center">
      <p>Coding Class · Belajar ngoding gratis dalam bahasa Indonesia.</p>
      <nav aria-label="Footer">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="rounded-pill hover:text-primary">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}

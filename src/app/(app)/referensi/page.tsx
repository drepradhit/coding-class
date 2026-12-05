import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { TechIcon } from "@/components/shell/TechIcon";
import { REF_LANGS, refEntries, type RefLang } from "@/lib/reference";
import { trackMeta } from "@/lib/tracks";

export const metadata: Metadata = {
  title: "Referensi",
  description: "Referensi singkat HTML, CSS, dan JavaScript dalam bahasa Indonesia, lengkap dengan contoh yang bisa dicoba.",
};

export default function ReferensiIndex() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex max-w-[60ch] flex-col gap-2">
        <h1 className="text-h1">Referensi</h1>
        <p className="text-secondary">Lupa sintaks? Cari di sini. Setiap entri punya contoh yang bisa langsung kamu jalankan.</p>
      </header>
      <ul className="grid gap-4 md:grid-cols-3">
        {(Object.keys(REF_LANGS) as RefLang[]).map((lang) => {
          const l = REF_LANGS[lang];
          const meta = trackMeta(l.track);
          return (
            <li key={lang} className="grid">
              <Card as="article" tone={meta.pastel} hover className="flex flex-col gap-3">
                <TechIcon icon={meta.icon} size={36} color={meta.accent} />
                <h2 className="text-h3">
                  <Link href={`/referensi/${lang}`} className="after:absolute after:inset-0 after:rounded-card focus-visible:shadow-none focus-visible:after:shadow-[var(--ring-focus)]">
                    Referensi {l.title}
                  </Link>
                </h2>
                <p className="text-small text-secondary">{l.blurb}</p>
                <p className="mt-auto text-small font-semibold">{refEntries(lang).length} entri</p>
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

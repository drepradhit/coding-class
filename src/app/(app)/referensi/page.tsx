import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { TechIcon } from "@/components/shell/TechIcon";
import { REF_LANGS, refEntries, type RefLang } from "@/lib/reference";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { trackMeta } from "@/lib/tracks";

export async function generateMetadata(): Promise<Metadata> {
  const t = (await getMessages()).ref;
  return { title: t.title, description: t.description };
}

export default async function ReferensiIndex() {
  const locale = await getLocale();
  const t = (await getMessages()).ref;
  return (
    <div className="flex flex-col gap-8">
      <header className="flex max-w-[60ch] flex-col gap-2">
        <h1 className="text-h1">{t.title}</h1>
        <p className="text-secondary">{t.intro}</p>
      </header>
      <ul className="grid gap-4 md:grid-cols-3">
        {(Object.keys(REF_LANGS) as RefLang[]).map((lang) => {
          const l = REF_LANGS[lang];
          const meta = trackMeta(l.track);
          return (
            <li key={lang} className="grid">
              <Card as="article" tone={meta.tone} hover className="flex flex-col gap-3">
                <TechIcon icon={meta.icon} size={36} color={meta.accent} />
                <h2 className="text-h3">
                  <Link href={`/referensi/${lang}`} className="after:absolute after:inset-0 after:rounded-card focus-visible:shadow-none focus-visible:after:shadow-[var(--ring-focus)]">
                    {t.of(l.title)}
                  </Link>
                </h2>
                <p className="text-small text-secondary">{t.blurb[lang]}</p>
                <p className="mt-auto text-small font-semibold">{t.entries(refEntries(lang, locale).length)}</p>
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

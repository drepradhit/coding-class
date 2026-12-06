import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { isRefLang, REF_LANGS, refByCategory } from "@/lib/reference";

export function generateStaticParams() {
  return Object.keys(REF_LANGS).map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps<"/referensi/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isRefLang(lang)) return {};
  const t = (await getMessages()).ref;
  return { title: t.of(REF_LANGS[lang].title), description: t.blurb[lang] };
}

export default async function RefLangPage({ params }: PageProps<"/referensi/[lang]">) {
  const { lang } = await params;
  if (!isRefLang(lang)) notFound();
  const locale = await getLocale();
  const t = (await getMessages()).ref;
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <Link href="/referensi" className="w-fit rounded-control text-small text-muted hover:text-primary">
          {t.title}
        </Link>
        <h1 className="text-h1">{t.of(REF_LANGS[lang].title)}</h1>
        <p className="max-w-[60ch] text-secondary">{t.blurb[lang]}</p>
      </header>
      {refByCategory(lang, locale).map(([category, entries]) => (
        <section key={category} aria-labelledby={`cat-${category}`} className="flex flex-col gap-3">
          <h2 id={`cat-${category}`} className="text-h3">
            {category}
          </h2>
          <table className="w-full border-separate border-spacing-y-1 text-body">
            <thead className="sr-only">
              <tr>
                <th>{t.name}</th>
                <th>{t.use}</th>
                <th>{t.example}</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.slug} className="group">
                  <td className="w-1 rounded-l-xl py-2.5 pr-4 pl-3 align-top group-hover:bg-surface-muted">
                    <code className="inline-block rounded-control bg-surface-sunken px-3 py-1 font-mono text-small break-all sm:rounded-control sm:break-normal sm:whitespace-nowrap">{e.name}</code>
                  </td>
                  <td className="py-2.5 pr-4 align-top text-secondary group-hover:bg-surface-muted">{e.summary}</td>
                  <td className="w-1 rounded-r-xl py-2.5 pr-3 text-right align-top group-hover:bg-surface-muted">
                    <Link
                      href={`/referensi/${lang}/${e.slug}`}
                      aria-label={t.exampleOf(e.name)}
                      className="rounded-control text-small font-semibold whitespace-nowrap underline underline-offset-4"
                    >
                      {t.example}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}

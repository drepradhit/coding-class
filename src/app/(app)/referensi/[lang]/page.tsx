import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isRefLang, REF_LANGS, refByCategory } from "@/lib/reference";

export function generateStaticParams() {
  return Object.keys(REF_LANGS).map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps<"/referensi/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isRefLang(lang)) return {};
  return { title: `Referensi ${REF_LANGS[lang].title}`, description: REF_LANGS[lang].blurb };
}

export default async function RefLangPage({ params }: PageProps<"/referensi/[lang]">) {
  const { lang } = await params;
  if (!isRefLang(lang)) notFound();
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <Link href="/referensi" className="w-fit rounded-control text-small text-muted hover:text-primary">
          Referensi
        </Link>
        <h1 className="text-h1">Referensi {REF_LANGS[lang].title}</h1>
        <p className="max-w-[60ch] text-secondary">{REF_LANGS[lang].blurb}</p>
      </header>
      {refByCategory(lang).map(([category, entries]) => (
        <section key={category} aria-labelledby={`cat-${category}`} className="flex flex-col gap-3">
          <h2 id={`cat-${category}`} className="text-h3">
            {category}
          </h2>
          <table className="w-full border-separate border-spacing-y-1 text-body">
            <thead className="sr-only">
              <tr>
                <th>Nama</th>
                <th>Kegunaan</th>
                <th>Contoh</th>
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
                      aria-label={`Contoh ${e.name}`}
                      className="rounded-control text-small font-semibold whitespace-nowrap underline underline-offset-4"
                    >
                      Contoh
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

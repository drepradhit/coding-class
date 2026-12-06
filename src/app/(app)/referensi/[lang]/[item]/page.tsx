import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TryItClient } from "@/components/code/TryItClient";
import { getLocale, getMessages } from "@/lib/i18n/server";
import { isRefLang, REF_LANGS, refEntries, refEntry } from "@/lib/reference";

export function generateStaticParams() {
  return (Object.keys(REF_LANGS) as (keyof typeof REF_LANGS)[]).flatMap((lang) => refEntries(lang).map((e) => ({ lang, item: e.slug })));
}

async function load(params: PageProps<"/referensi/[lang]/[item]">["params"]) {
  const { lang, item } = await params;
  return isRefLang(lang) ? { lang, entry: refEntry(lang, item, await getLocale()) } : { lang, entry: undefined };
}

export async function generateMetadata({ params }: PageProps<"/referensi/[lang]/[item]">): Promise<Metadata> {
  const { entry } = await load(params);
  return entry ? { title: `${entry.name}`, description: entry.summary } : {};
}

export default async function RefItemPage({ params }: PageProps<"/referensi/[lang]/[item]">) {
  const { lang, entry } = await load(params);
  if (!entry || !isRefLang(lang)) notFound();
  const t = (await getMessages()).ref;
  const initial = entry.runner === "js" ? { js: entry.example } : { html: entry.example };
  return (
    <article className="flex max-w-[820px] flex-col gap-6" data-pagefind-body data-pagefind-filter="tipe:Referensi">
      <nav aria-label="Breadcrumb" className="text-small text-muted">
        <Link href="/referensi" className="rounded-control hover:text-primary">{t.title}</Link>
        {" / "}
        <Link href={`/referensi/${lang}`} className="rounded-control hover:text-primary">{REF_LANGS[lang].title}</Link>
        {" / "}
        <span>{entry.category}</span>
      </nav>
      <h1 className="font-mono text-h1">{entry.name}</h1>
      <p className="text-body-lg">{entry.summary}</p>
      <section aria-labelledby="sintaks" className="flex flex-col gap-2">
        <h2 id="sintaks" className="text-h3">{t.syntax}</h2>
        <pre className="overflow-x-auto rounded-card bg-surface-muted p-5 font-mono text-code">
          <code>{entry.syntax}</code>
        </pre>
      </section>
      <section aria-labelledby="contoh" className="flex flex-col gap-2">
        <h2 id="contoh" className="text-h3">{t.example}</h2>
        <TryItClient initial={initial} lang={entry.runner === "js" ? "js" : "html"} runner={entry.runner} preview={entry.example} />
      </section>
    </article>
  );
}

import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXContent } from "@/components/lesson/MDXContent";
import { ComingSoon } from "@/components/shell/ComingSoon";
import { TechIcon } from "@/components/shell/TechIcon";
import { JsonLd } from "@/components/seo/JsonLd";
import { buttonClasses } from "@/components/ui/Button";
import { SITE_URL } from "@/lib/site";
import { getTrack, lessonUrl, trackLessons, trackModules } from "@/lib/content";
import { TRACKS, trackMeta } from "@/lib/tracks";

export function generateStaticParams() {
  return Object.keys(TRACKS).map((track) => ({ track }));
}

export async function generateMetadata({ params }: PageProps<"/belajar/[track]">): Promise<Metadata> {
  const { track } = await params;
  const t = getTrack(track);
  return { title: `Belajar ${t?.title ?? trackMeta(track).title}`, description: t?.description };
}

export default async function TrackPage({ params }: PageProps<"/belajar/[track]">) {
  const { track } = await params;
  if (!(track in TRACKS)) notFound();
  const t = getTrack(track);
  const meta = trackMeta(track);
  const modules = trackModules(track);
  if (!t || modules.length === 0)
    return <ComingSoon title={meta.title} description={`Materi ${meta.title} sedang ditulis. Sambil menunggu, kamu bisa mulai dari jalur Fase 1.`} />;
  const first = trackLessons(track)[0]!;

  return (
    <div className="flex flex-col gap-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: `Belajar ${t.title}`,
          description: t.description,
          inLanguage: "id",
          isAccessibleForFree: true,
          url: `${SITE_URL}/belajar/${track}`,
          provider: { "@type": "Organization", name: "Coding Class", url: SITE_URL },
        }}
      />
      <header className="flex flex-col gap-5 rounded-panel border border-border p-8 md:flex-row md:items-center" style={{ backgroundColor: `var(--${meta.tone}-50)` }}>
        <span className="grid size-20 shrink-0 place-items-center rounded-card border border-border bg-page">
          <TechIcon icon={meta.icon} size={44} color={meta.accent} />
        </span>
        <div className="flex flex-1 flex-col gap-2">
          <h1 className="text-h1">{t.title}</h1>
          <div className="max-w-[60ch] text-secondary">
            <MDXContent code={t.body} />
          </div>
        </div>
        <Link href={lessonUrl(first)} className={buttonClasses("primary", "lg")}>
          Mulai belajar
        </Link>
      </header>

      <ol className="flex flex-col gap-3">
        {modules.map((m, i) => (
          <li key={m.slug}>
            <details open={i === 0 || undefined} className="group overflow-hidden rounded-panel border border-border bg-surface">
              <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 transition-colors hover:bg-surface-muted [&::-webkit-details-marker]:hidden">
                <CaretRight weight="bold" size={14} aria-hidden="true" className="text-muted transition-transform group-open:rotate-90" />
                <span className="font-mono text-small text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-mono text-title font-bold">{m.title}</span>
                <span className="font-mono text-tiny text-muted">{m.lessons.length} materi</span>
              </summary>
              <ul className="divide-y divide-border border-t border-border">
                {m.lessons.map((l, j) => (
                  <li key={l.slug}>
                    <Link href={lessonUrl(l)} className="group/l flex items-center gap-4 py-3.5 pr-5 pl-12 transition-colors hover:bg-surface-muted">
                      <span aria-hidden="true" className="font-mono text-tiny text-muted tabular-nums">
                        {i + 1}.{j + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold group-hover/l:text-teal-700">{l.title}</span>
                        <span className="text-small text-secondary">{l.description}</span>
                      </span>
                      <span className="shrink-0 font-mono text-tiny text-muted">{l.duration} menit</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}

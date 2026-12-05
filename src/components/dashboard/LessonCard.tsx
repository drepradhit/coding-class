import { ChartPieSlice, Clock, PencilSimpleLine } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { TechIcon } from "@/components/shell/TechIcon";
import type { FeedLesson, Preview } from "@/lib/mock";
import { trackMeta } from "@/lib/tracks";
import { ActionPill } from "./ActionPill";
import { CardMenu } from "./CardMenu";

function PreviewTile({ preview, track }: { preview: Preview; track: string }) {
  const meta = trackMeta(track);
  if (preview.kind === "code")
    return (
      <pre className="h-full overflow-hidden rounded-media bg-code p-4 font-mono text-[12px] leading-relaxed text-on-dark">
        <code>{preview.code}</code>
      </pre>
    );
  if (preview.kind === "logo")
    return (
      <div className="relative grid h-full place-items-center overflow-hidden rounded-media bg-surface">
        <span className="absolute -top-8 -right-8 size-32 rounded-pill opacity-25" style={{ backgroundColor: meta.accent }} />
        <span className="absolute -bottom-10 -left-6 size-28 rounded-pill bg-surface-muted" />
        <TechIcon icon={meta.icon} size={64} color={meta.accent} className="relative" />
      </div>
    );
  return (
    <div className="flex h-full flex-col justify-center gap-2 rounded-media bg-surface p-4">
      {preview.html === "heading" && (
        <>
          <span className="text-h3">Halo!</span>
          <span className="text-small text-secondary">Aku Budi.</span>
        </>
      )}
      {preview.html === "button" && (
        <span className="flex flex-wrap gap-2">
          {["Beranda", "Menu", "Kontak"].map((t) => (
            <span key={t} className="rounded-pill bg-pastel-blue px-2.5 py-1 text-tiny">
              {t}
            </span>
          ))}
        </span>
      )}
      {preview.html === "list" && (
        <span className="font-mono text-small">[10000, 24000]</span>
      )}
    </div>
  );
}

export function LessonCard({ lesson }: { lesson: FeedLesson }) {
  const meta = trackMeta(lesson.track);
  return (
    <Card as="article" tone={meta.pastel} hover className="flex flex-col gap-4">
      <header className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-pill bg-surface">
          <TechIcon icon={meta.icon} size={20} color={meta.accent} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-title">
            <Link
              href={lesson.href}
              className="after:absolute after:inset-0 after:rounded-card focus-visible:shadow-none focus-visible:after:shadow-[var(--ring-focus)]"
            >
              {lesson.title}
            </Link>
          </h3>
          <p className="truncate text-tiny text-secondary">
            {meta.title} · {lesson.module} · {lesson.lastOpened}
          </p>
        </div>
        <CardMenu href={lesson.href} title={lesson.title} />
      </header>

      <p className="text-body">
        {lesson.intro}{" "}
        {lesson.mentions.map((m, i) => (
          <span key={m.text}>
            {i > 0 && (i === lesson.mentions.length - 1 ? " dan " : ", ")}
            <Link
              href={m.href}
              className="relative z-10 inline-flex items-center gap-1 rounded-pill font-semibold underline decoration-2 underline-offset-4"
              style={{ textDecorationColor: meta.accent }}
            >
              <TechIcon icon={meta.icon} size={13} color={meta.accent} />
              {m.text}
            </Link>
          </span>
        ))}
        .
      </p>

      <div className="grid h-[180px] grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-2.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,2fr)]">
        {lesson.previews.map((p, i) => (
          <div key={i} className={i === 2 ? "hidden sm:block" : undefined}>
            <PreviewTile preview={p} track={lesson.track} />
          </div>
        ))}
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3">
        <ul className="flex flex-wrap items-center gap-4 text-small text-secondary [&_svg]:shrink-0">
          <li className="flex items-center gap-1.5">
            <Clock weight="bold" size={16} aria-hidden="true" />
            {lesson.duration} menit
          </li>
          <li className="flex items-center gap-1.5">
            <PencilSimpleLine weight="bold" size={16} aria-hidden="true" />
            {lesson.exercises} latihan
          </li>
          <li className="flex items-center gap-1.5">
            <ChartPieSlice weight="bold" size={16} aria-hidden="true" />
            {lesson.progress}% selesai
          </li>
        </ul>
        <ActionPill label="Lanjut +20 XP" lessonHref={lesson.href} exercisesHref="/latihan" />
      </footer>
    </Card>
  );
}

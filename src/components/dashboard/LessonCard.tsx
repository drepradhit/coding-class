import { ChartPieSlice, Clock, PencilSimpleLine } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { TechIcon } from "@/components/shell/TechIcon";
import type { LessonSummary } from "@/lib/content";
import { trackMeta } from "@/lib/tracks";
import { ActionPill } from "./ActionPill";
import { CardMenu } from "./CardMenu";

type LessonCardProps = { lesson: LessonSummary; meta: string; trackPercent: number };

export function LessonCard({ lesson, meta: metaText, trackPercent }: LessonCardProps) {
  const meta = trackMeta(lesson.track);
  const mentions = lesson.tags.slice(0, 2);
  return (
    <Card as="article" tone={meta.pastel} hover className="flex flex-col gap-4">
      <header className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-pill bg-surface">
          <TechIcon icon={meta.icon} size={20} color={meta.accent} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-title">
            <Link
              href={lesson.href}
              className="after:absolute after:inset-0 after:rounded-card focus-visible:shadow-none focus-visible:after:shadow-[var(--ring-focus)]"
            >
              {lesson.title}
            </Link>
          </h2>
          <p className="truncate text-tiny text-secondary">
            {meta.title} · {lesson.module} · {metaText}
          </p>
        </div>
        <CardMenu href={lesson.href} title={lesson.title} />
      </header>

      <p className="text-body">
        {lesson.description} Kamu akan bertemu{" "}
        {mentions.map((m, i) => (
          <span key={m}>
            {i > 0 && " dan "}
            <Link
              href={lesson.href}
              className="relative z-10 inline-flex items-center gap-1 rounded-pill font-semibold underline decoration-2 underline-offset-4"
              style={{ textDecorationColor: meta.accent }}
            >
              <TechIcon icon={meta.icon} size={13} color={meta.accent} />
              {m}
            </Link>
          </span>
        ))}
        .
      </p>

      <div className="grid h-[180px] grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-2.5">
        <pre className="h-full overflow-hidden rounded-media bg-code p-4 font-mono text-[12px] leading-relaxed text-on-dark" aria-hidden="true">
          <code>{lesson.codeSample}</code>
        </pre>
        <div className="relative grid h-full place-items-center overflow-hidden rounded-media bg-surface" aria-hidden="true">
          <span className="absolute -top-8 -right-8 size-32 rounded-pill opacity-25" style={{ backgroundColor: meta.accent }} />
          <span className="absolute -bottom-10 -left-6 size-28 rounded-pill bg-surface-muted" />
          <TechIcon icon={meta.icon} size={56} color={meta.accent} className="relative" />
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3">
        <ul className="flex flex-wrap items-center gap-4 text-small text-secondary [&_svg]:shrink-0">
          <li className="flex items-center gap-1.5">
            <Clock weight="bold" size={16} aria-hidden="true" />
            {lesson.duration} menit
          </li>
          <li className="flex items-center gap-1.5">
            <PencilSimpleLine weight="bold" size={16} aria-hidden="true" />
            {lesson.exerciseCount} latihan
          </li>
          <li className="flex items-center gap-1.5">
            <ChartPieSlice weight="bold" size={16} aria-hidden="true" />
            {trackPercent}% jalur selesai
          </li>
        </ul>
        <ActionPill label="Lanjut +10 XP" lessonHref={lesson.href} exercisesHref={`/latihan?track=${lesson.track}`} />
      </footer>
    </Card>
  );
}

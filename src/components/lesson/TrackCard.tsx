import { LockSimple } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { TrackBar } from "@/components/progress/LessonProgress";
import { buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TechIcon } from "@/components/shell/TechIcon";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

type TrackCardProps = { world: number; slug: string; title: string; description: string; lessonIds: string[]; firstHref?: string };

/** World select card: number, emblem, progress, and one way in. */
export function TrackCard({ world, slug, title, description, lessonIds, firstHref }: TrackCardProps) {
  const meta = trackMeta(slug);
  const open = lessonIds.length > 0;
  return (
    <Card as="article" tone={open ? meta.tone : "surface"} hover={open} className={cn("flex flex-col gap-4", !open && "bg-surface-muted")}>
      <div className="flex items-start justify-between gap-3">
        <span className="pixel grid size-16 place-items-center bg-surface">
          <TechIcon icon={meta.icon} size={34} color={meta.accent} />
        </span>
        <span className="bg-ink px-2 font-pixel text-body-lg text-on-dark">Dunia {world}</span>
      </div>
      <div className="flex flex-col gap-1">
        <h2 className="text-h2">
          <Link href={`/belajar/${slug}`} className="after:absolute after:inset-0">
            {title}
          </Link>
        </h2>
        <p className="text-small text-secondary">{description}</p>
      </div>
      <div className="mt-auto flex flex-col gap-3">
        {open ? (
          <>
            <TrackBar lessonIds={lessonIds} title={title} />
            <div className="flex items-center justify-between gap-3">
              <span className="font-pixel text-body-lg">{lessonIds.length} level</span>
              {firstHref && (
                <Link href={firstHref} className={cn(buttonClasses("primary", "sm"), "relative z-10")}>
                  <span aria-hidden="true">▶</span> Mulai
                </Link>
              )}
            </div>
          </>
        ) : (
          <span className="flex items-center gap-1.5 font-pixel text-body-lg text-secondary">
            <LockSimple weight="fill" size={16} aria-hidden="true" /> Masih dibangun
          </span>
        )}
      </div>
    </Card>
  );
}

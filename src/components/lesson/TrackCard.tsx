import { PencilSimple } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { TrackBar } from "@/components/progress/LessonProgress";
import { buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TechIcon } from "@/components/shell/TechIcon";
import { getMessages } from "@/lib/i18n/server";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

type TrackCardProps = { world: number; slug: string; title: string; description: string; lessonIds: string[]; firstHref?: string };

/** World select card: number, emblem, progress, and one way in. */
export async function TrackCard({ world, slug, title, description, lessonIds, firstHref }: TrackCardProps) {
  const m = await getMessages();
  const meta = trackMeta(slug);
  const open = lessonIds.length > 0;
  return (
    <Card as="article" tone={open ? meta.tone : "surface"} hover={open} className={cn("flex flex-col gap-4", !open && "bg-surface-muted")}>
      <div className="flex items-start justify-between gap-3">
        <span className="pixel grid size-16 place-items-center bg-surface">
          <TechIcon icon={meta.icon} size={34} color={meta.accent} />
        </span>
        <span className="bg-ink px-2 font-pixel text-body-lg text-on-dark">{m.learn.world(world)}</span>
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-h2">
          <Link href={`/belajar/${slug}`} className="after:absolute after:inset-0">
            {title}
          </Link>
        </h3>
        <p className="text-small text-secondary">{description}</p>
      </div>
      <div className="mt-auto flex flex-col gap-3">
        {open ? (
          <>
            <TrackBar lessonIds={lessonIds} title={title} />
            <div className="flex items-center justify-between gap-3">
              <span className="font-pixel text-body-lg">{m.learn.levels(lessonIds.length)}</span>
              {firstHref && (
                <Link href={firstHref} className={cn(buttonClasses("primary", "sm"), "relative z-10")}>
                  <span aria-hidden="true">▶</span> {m.learn.start}
                </Link>
              )}
            </div>
          </>
        ) : (
          <span className="flex items-center gap-1.5 font-pixel text-body-lg text-secondary">
            <PencilSimple weight="fill" size={16} aria-hidden="true" /> {m.learn.building}
          </span>
        )}
      </div>
    </Card>
  );
}

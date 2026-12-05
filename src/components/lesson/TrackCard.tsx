import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { TechIcon } from "@/components/shell/TechIcon";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

type TrackCardProps = { slug: string; title: string; description: string; lessonCount: number; firstHref?: string };

export function TrackCard({ slug, title, description, lessonCount, firstHref }: TrackCardProps) {
  const meta = trackMeta(slug);
  return (
    <Card as="article" tone={meta.pastel} hover className="flex flex-col gap-4">
      <span className="grid size-16 place-items-center rounded-card bg-surface">
        <TechIcon icon={meta.icon} size={34} color={meta.accent} />
      </span>
      <div className="flex flex-col gap-1">
        <h2 className="text-h3">
          <Link href={`/belajar/${slug}`} className="after:absolute after:inset-0 after:rounded-card focus-visible:shadow-none focus-visible:after:shadow-[var(--ring-focus)]">
            {title}
          </Link>
        </h2>
        <p className="text-small text-secondary">{description}</p>
      </div>
      <div className="mt-auto flex items-center justify-between gap-3">
        {lessonCount > 0 ? (
          <span className="text-small font-semibold">{lessonCount} materi</span>
        ) : (
          <Pill tone="white">Segera hadir</Pill>
        )}
        {firstHref && (
          <Link href={firstHref} className={cn(buttonClasses("primary", "sm"), "relative z-10")}>
            Mulai
          </Link>
        )}
      </div>
    </Card>
  );
}

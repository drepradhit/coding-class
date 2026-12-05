import { Code, ListChecks } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { siCss, siHtml5, siReact } from "simple-icons";
import { buttonClasses } from "@/components/ui/Button";
import { ShapeTile } from "@/components/ui/ShapeTile";
import { TechIcon } from "@/components/shell/TechIcon";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

const CHALLENGES = [
  { label: "Tantangan Kode", href: "/latihan?tipe=code-challenge", Icon: Code, bg: "bg-pastel-purple", accent: "var(--track-dsa)" },
  { label: "Kuis Cepat", href: "/latihan?tipe=quiz", Icon: ListChecks, bg: "bg-pastel-mint", accent: "var(--track-sql)" },
];

export function ChallengeCards() {
  return (
    <section aria-labelledby="tantangan" className="flex flex-col gap-4">
      <h2 id="tantangan" className="text-h3">
        Tantangan
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {CHALLENGES.map(({ label, href, Icon, bg, accent }) => (
          <Link
            key={label}
            href={href}
            className={cn(
              "group relative flex h-[190px] flex-col items-center justify-end overflow-hidden rounded-[20px] p-3 transition-transform duration-200 hover:-translate-y-1",
              bg,
            )}
          >
            <span aria-hidden="true" className="absolute -top-6 -left-6 size-28 rounded-pill bg-surface/50" />
            <span aria-hidden="true" className="absolute top-8 right-4 size-12 rounded-card bg-surface/70 rotate-12" />
            <Icon
              weight="fill"
              size={56}
              color={accent}
              aria-hidden="true"
              className="absolute top-12 left-1/2 -translate-x-1/2 transition-transform duration-200 group-hover:scale-110"
            />
            <span className="relative rounded-pill bg-surface px-3 py-1.5 text-tiny">{label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function RecommendList({ items }: { items: { track: string; title: string; href: string }[] }) {
  return (
    <section aria-labelledby="rekomendasi" className="flex flex-col gap-4">
      <h2 id="rekomendasi" className="text-h3">
        Rekomendasi Materi
      </h2>
      {items.length === 0 && <p className="text-small text-secondary">Semua materi yang tersedia sudah kamu kerjakan.</p>}
      <ul className="flex flex-col gap-4">
        {items.map((it) => {
          const meta = trackMeta(it.track);
          return (
            <li key={it.title} className="flex items-center gap-3">
              <span
                className="grid size-11 shrink-0 place-items-center rounded-pill"
                style={{ backgroundColor: `var(--${meta.pastel})` }}
              >
                <TechIcon icon={meta.icon} size={20} color={meta.accent} />
              </span>
              <span className="line-clamp-2 min-w-0 flex-1 text-small font-semibold">{it.title}</span>
              <Link href={it.href} aria-label={`Mulai ${it.title}`} className={cn(buttonClasses("primary", "sm"), "h-[30px] px-3.5 text-tiny")}>
                Mulai
              </Link>
            </li>
          );
        })}
      </ul>
      <Link href="/belajar" className="w-fit rounded-pill text-small text-muted hover:text-primary">
        Lihat semua
      </Link>
    </section>
  );
}

export function ExploreTopics() {
  const tile = "rounded-pill transition-transform duration-200 hover:-translate-y-1";
  return (
    <section aria-labelledby="jelajahi" className="flex flex-col gap-4">
      <h2 id="jelajahi" className="text-h3">
        Jelajahi Topik
      </h2>
      <div className="grid grid-cols-2 justify-items-center gap-3">
        <Link href="/belajar/html" className={tile}>
          <ShapeTile shape="scallop" tone="pastel-blue" label="HTML" icon={<TechIcon icon={siHtml5} color="var(--track-html)" />} />
        </Link>
        <Link href="/belajar/css" className={tile}>
          <ShapeTile shape="circle" tone="accent-pink" label="CSS" icon={<TechIcon icon={siCss} color="var(--ink)" />} />
        </Link>
        <Link href="/belajar/javascript" className={tile}>
          <ShapeTile shape="image" imageSrc="/illustrations/tile-javascript.svg" label="JavaScript" />
        </Link>
        <Link href="/belajar/react" className={cn(tile, "rounded-card")}>
          <ShapeTile shape="squircle" tone="accent-purple" label="React" icon={<TechIcon icon={siReact} color="var(--ink)" />} />
        </Link>
      </div>
    </section>
  );
}

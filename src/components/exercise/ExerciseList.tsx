"use client";

import { CheckCircle } from "@phosphor-icons/react";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { useProgress } from "@/lib/progress/store";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

export type ExerciseSummary = {
  id: string;
  track: string;
  type: "quiz" | "fill-blank" | "code-challenge";
  title: string;
  prompt: string;
  xp: number;
};

const TYPES = {
  quiz: "Kuis",
  "fill-blank": "Isi bagian kosong",
  "code-challenge": "Tantangan kode",
} as const;
const STATUS = { belum: "Belum lulus", lulus: "Sudah lulus" } as const;

function Chips<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: [T, string][];
  value: T | null;
  onChange: (v: T | null) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap items-center gap-1.5"
    >
      <span className="mr-1 text-small font-semibold text-secondary">
        {label}
      </span>
      {[[null, "Semua"] as const, ...options].map(([v, text]) => (
        <button
          key={text}
          type="button"
          aria-pressed={value === v}
          onClick={() => onChange(v)}
          className={cn(
            "h-9 cursor-pointer rounded-control px-4 text-small font-semibold transition-transform active:scale-[0.97]",
            value === v
              ? "bg-teal-700 text-on-accent"
              : "bg-surface-muted text-primary hover:bg-surface-sunken",
          )}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

const noop = () => () => {};

export function ExerciseList({ items }: { items: ExerciseSummary[] }) {
  // Query string read without useSearchParams, so the list stays in the static HTML (no Suspense bailout).
  const search = useSyncExternalStore(noop, () => location.search, () => "");
  const params = new URLSearchParams(search);
  const pick = <T extends string>(key: string, allowed: readonly T[]) => {
    const v = params.get(key);
    return allowed.includes(v as T) ? (v as T) : null;
  };
  const tracks = [...new Set(items.map((e) => e.track))];
  // `undefined` = not touched yet, so the URL decides.
  const [trackPick, setTrack] = useState<string | null | undefined>(undefined);
  const [typePick, setType] = useState<keyof typeof TYPES | null | undefined>(undefined);
  const track = trackPick === undefined ? pick("track", tracks) : trackPick;
  const type = typePick === undefined ? pick("tipe", Object.keys(TYPES) as (keyof typeof TYPES)[]) : typePick;
  const [status, setStatus] = useState<keyof typeof STATUS | null>(null);
  const results = useProgress((s) => s.exercises);

  const shown = items.filter((e) => {
    const passed = results[e.id]?.status === "passed";
    return (
      (!track || e.track === track) &&
      (!type || e.type === type) &&
      (!status || (status === "lulus") === passed)
    );
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Chips
          label="Jalur"
          options={tracks.map((t) => [t, trackMeta(t).title])}
          value={track}
          onChange={setTrack}
        />
        <Chips
          label="Tipe"
          options={Object.entries(TYPES) as [keyof typeof TYPES, string][]}
          value={type}
          onChange={setType}
        />
        <Chips
          label="Status"
          options={Object.entries(STATUS) as [keyof typeof STATUS, string][]}
          value={status}
          onChange={setStatus}
        />
      </div>
      <p role="status" className="text-small text-secondary">
        {shown.length} latihan
      </p>
      {shown.length === 0 ? (
        <div className="rounded-card bg-surface-muted p-10 text-center">
          <p className="text-title">Tidak ada latihan yang cocok</p>
          <p className="text-small text-secondary">Coba ubah filternya.</p>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {shown.map((e) => {
            const meta = trackMeta(e.track);
            const passed = results[e.id]?.status === "passed";
            return (
              <li key={e.id} className="grid">
                <Card
                  as="article"
                  tone={meta.tone}
                  hover
                  className="flex flex-col gap-3"
                >
                  <div className="flex flex-wrap gap-1.5">
                    <Pill tone="white">{TYPES[e.type]}</Pill>
                    <Pill tone="white">{meta.title}</Pill>
                    {passed && (
                      <Pill
                        tone="white"
                        icon={
                          <CheckCircle
                            weight="fill"
                            color="var(--success)"
                            aria-hidden="true"
                          />
                        }
                      >
                        Lulus
                      </Pill>
                    )}
                  </div>
                  <h2 className="text-title">
                    <Link
                      href={`/latihan/${e.id}`}
                      className="after:absolute after:inset-0 after:rounded-card focus-visible:shadow-none focus-visible:after:shadow-[var(--ring-focus)]"
                    >
                      {e.title}
                    </Link>
                  </h2>
                  <p className="line-clamp-2 text-small text-secondary">
                    {e.prompt}
                  </p>
                  <p className="mt-auto flex items-center gap-1.5 font-pixel text-body-lg">
                    <PixelIcon name="coin" size={16} />
                    Hadiah {e.xp} XP
                  </p>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

"use client";

import { CheckCircle } from "@phosphor-icons/react";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { PixelIcon } from "@/components/ui/PixelIcon";
import type { Exercise } from "@/lib/exercise";
import { useProgress } from "@/lib/progress/store";
import { trackMeta } from "@/lib/tracks";
import { cn } from "@/lib/utils";

export type ExerciseSummary = {
  id: string;
  track: string;
  type: Exercise["type"];
  title: string;
  prompt: string;
  xp: number;
};

const TYPES = ["quiz", "fill-blank", "parsons", "code-challenge", "cyber"] as const;
type Status = "belum" | "lulus";

function Chips<T extends string>({
  all,
  label,
  options,
  value,
  onChange,
}: {
  all: string;
  label: string;
  options: [T, string][];
  value: T | null;
  onChange: (v: T | null) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap items-center gap-3"
    >
      <span className="mr-1 font-pixel text-body-lg text-secondary">
        {label}
      </span>
      {[[null, all] as const, ...options].map(([v, text]) => (
        <button
          key={text}
          type="button"
          aria-pressed={value === v}
          onClick={() => onChange(v)}
          className={cn(
            "pixel-btn h-9 cursor-pointer px-3 font-pixel text-body-lg text-ink",
            value === v ? "bg-sun-400" : "bg-surface hover:bg-surface-muted",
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
  const m = useMessages();
  const locale = useLocale();
  const t = m.exercise;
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
  const [typePick, setType] = useState<(typeof TYPES)[number] | null | undefined>(undefined);
  const track = trackPick === undefined ? pick("track", tracks) : trackPick;
  const type = typePick === undefined ? pick("tipe", TYPES) : typePick;
  const [status, setStatus] = useState<Status | null>(null);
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
          all={t.all}
          label={t.track}
          options={tracks.map((t) => [t, trackMeta(t, locale).title])}
          value={track}
          onChange={setTrack}
        />
        <Chips
          all={t.all}
          label={t.type}
          options={TYPES.map((k) => [k, t.types[k]])}
          value={type}
          onChange={setType}
        />
        <Chips
          all={t.all}
          label={t.status}
          options={[["belum", t.notPassed], ["lulus", t.passed]]}
          value={status}
          onChange={setStatus}
        />
      </div>
      <p role="status" className="text-small text-secondary">
        {t.count(shown.length)}
      </p>
      {shown.length === 0 ? (
        <div className="rounded-card bg-surface-muted p-10 text-center">
          <p className="text-title">{t.noneTitle}</p>
          <p className="text-small text-secondary">{t.noneBody}</p>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {shown.map((e) => {
            const meta = trackMeta(e.track, locale);
            const passed = results[e.id]?.status === "passed";
            return (
              <li key={e.id} className="grid">
                <Card
                  as="article"
                  tone={passed ? "teal" : "surface"}
                  hover
                  className="flex flex-col gap-3"
                >
                  <div className="flex flex-wrap gap-1.5">
                    <Pill tone="white">{t.types[e.type]}</Pill>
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
                        {t.passedShort}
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
                    {e.prompt.replaceAll("`", "")}
                  </p>
                  <p className="mt-auto flex items-center gap-1.5 font-pixel text-body-lg">
                    <PixelIcon name="coin" size={16} />
                    {t.reward(e.xp)}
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

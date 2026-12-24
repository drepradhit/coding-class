"use client";

import { CheckCircle } from "@phosphor-icons/react";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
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

const TYPES = [
  "quiz",
  "fill-blank",
  "parsons",
  "code-challenge",
  "terminal",
  "canvas",
] as const;
/** Cards per batch. All of them at once is a page hundreds of screens long. */
const PAGE = 24;
type Status = "belum" | "lulus";

function ExerciseFilter<T extends string>({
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
    <>
      <label className="grid min-w-0 gap-2 font-pixel text-body text-secondary md:hidden">
        {label}
        <select
          value={value ?? ""}
          onChange={(event) =>
            onChange(
              options.find(([key]) => key === event.target.value)?.[0] ?? null,
            )
          }
          className="h-11 w-full min-w-0 bg-surface px-2 text-base text-ink pixel"
        >
          <option value="">{all}</option>
          {options.map(([key, text]) => (
            <option key={key} value={key}>
              {text}
            </option>
          ))}
        </select>
      </label>
      <div
        role="group"
        aria-label={label}
        className="hidden flex-wrap items-center gap-3 md:flex"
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
              "h-9 pixel-btn cursor-pointer px-3 font-pixel text-body-lg text-ink",
              value === v ? "bg-sun-400" : "bg-surface hover:bg-surface-muted",
            )}
          >
            {text}
          </button>
        ))}
      </div>
    </>
  );
}

const noop = () => () => {};

export function ExerciseList({ items }: { items: ExerciseSummary[] }) {
  const m = useMessages();
  const locale = useLocale();
  const t = m.exercise;
  const search = useSyncExternalStore(
    noop,
    () => location.search,
    () => "",
  );
  const params = new URLSearchParams(search);
  const pick = <T extends string>(key: string, allowed: readonly T[]) => {
    const v = params.get(key);
    return allowed.includes(v as T) ? (v as T) : null;
  };
  const tracks = [...new Set(items.map((e) => e.track))];
  const [trackPick, setTrack] = useState<string | null | undefined>(undefined);
  const [typePick, setType] = useState<
    (typeof TYPES)[number] | null | undefined
  >(undefined);
  const track = trackPick === undefined ? pick("track", tracks) : trackPick;
  const type = typePick === undefined ? pick("tipe", TYPES) : typePick;
  const [status, setStatus] = useState<Status | null>(null);
  const results = useProgress((s) => s.exercises);
  const [limit, setLimit] = useState(PAGE);
  const filter = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setLimit(PAGE);
  };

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
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:flex md:flex-col md:gap-3 max-sm:[&>label:first-child]:col-span-full">
        <ExerciseFilter
          all={t.all}
          label={t.track}
          options={tracks.map((t) => [t, trackMeta(t, locale).title])}
          value={track}
          onChange={filter(setTrack)}
        />
        <ExerciseFilter
          all={t.all}
          label={t.type}
          options={TYPES.map((k) => [k, t.types[k]])}
          value={type}
          onChange={filter(setType)}
        />
        <ExerciseFilter
          all={t.all}
          label={t.status}
          options={[
            ["belum", t.notPassed],
            ["lulus", t.passed],
          ]}
          value={status}
          onChange={filter(setStatus)}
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
          {shown.slice(0, limit).map((e) => {
            const meta = trackMeta(e.track, locale);
            const passed = results[e.id]?.status === "passed";
            return (
              <li key={e.id} className="grid min-w-0 [overflow-wrap:anywhere]">
                <Card
                  as="article"
                  tone={passed ? "teal" : "surface"}
                  hover
                  className="flex min-w-0 flex-col gap-3 p-4 sm:p-5"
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
                    {e.prompt}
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
      {shown.length > limit && (
        <Button variant="secondary" className="self-center max-sm:w-full" onClick={() => setLimit(limit + PAGE)}>
          {t.more(Math.min(PAGE, shown.length - limit))}
        </Button>
      )}
    </div>
  );
}

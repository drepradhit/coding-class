"use client";

import { Check } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Workspace } from "@/components/code/Workspace";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { Rich } from "@/components/exercise/Rich";
import { arenaMissions, arenaStart } from "@/lib/arena";
import { cn } from "@/lib/utils";

const isColor = (value: string) => CSS.supports("color", value);

export default function LiveDemoApp() {
  const t = useMessages().landing.arena;
  const [start] = useState(() => arenaStart(t.shop));
  const [files, setFiles] = useState(start);
  const [done, setDone] = useState<boolean[]>([false, false, false]);
  // Judge the code once the typing pauses, together with the preview.
  useEffect(() => {
    const id = setTimeout(() => setDone(arenaMissions(files, start, isColor)), 700);
    return () => clearTimeout(id);
  }, [files, start]);

  const count = done.filter(Boolean).length;
  const next = done.indexOf(false);
  const mission = t.missions[next];

  return (
    <div>
      <div className="flex items-end gap-4 px-3 sm:gap-6 sm:px-6">
        <Buddy key={count} action={count === 0 ? "wave" : mission ? "happy" : "victory"} className="h-20 shrink-0 sm:h-28" />
        <div role="status" className="pixel relative mb-6 min-w-0 flex-1 bg-surface px-4 py-3 before:absolute before:bottom-4 before:-left-3 before:size-3 before:bg-ink sm:mb-8 sm:px-5 sm:py-4 lg:max-w-[44rem]">
          <p className="font-pixel text-body-lg leading-tight font-bold">{mission ? t.mission(next + 1, mission.title) : t.doneTitle}</p>
          <p className="pt-1 text-secondary">
            <Rich text={mission ? mission.hint : t.doneBody} />
          </p>
        </div>
      </div>
      <div className="pixel bg-ink">
        <ol className="grid grid-cols-3 gap-[3px] border-b-[3px] border-ink">
          {t.missions.map((item, i) => (
            <li
              key={item.title}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 font-pixel text-body leading-tight transition-colors max-sm:flex-col max-sm:gap-1.5 max-sm:text-center max-sm:text-small sm:px-4",
                done[i] ? "bg-teal-400 text-ink" : i === next ? "bg-sun-400 text-ink" : "bg-surface-muted text-secondary",
              )}
            >
              <span className={cn("grid size-7 shrink-0 place-items-center border-[3px] border-ink bg-surface text-ink", done[i] && "animate-pop-in")}>
                {done[i] ? <Check weight="bold" size={16} aria-label={t.done} /> : i + 1}
              </span>
              {item.title}
            </li>
          ))}
        </ol>
        <div className="bg-page p-3 sm:p-4">
          <Workspace files={files} onFilesChange={setFiles} initial={start} runner="html" autoRun stacked />
        </div>
      </div>
    </div>
  );
}

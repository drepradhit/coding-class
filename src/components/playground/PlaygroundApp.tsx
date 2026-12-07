"use client";

import { Basketball, Clock, DiceFive, DownloadSimple, Lightning, ListChecks, MagicWand, MapTrifold, ShareNetwork, UserCircle } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Workspace } from "@/components/code/Workspace";
import { Rich } from "@/components/exercise/Rich";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { Buddy, type BuddyAction } from "@/components/illustrations/Buddy";
import { Button } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/PixelIcon";
import { useTypewriter } from "@/components/ui/useTypewriter";
import { useToast } from "@/components/ui/Toast";
import { buildSrcdoc } from "@/lib/runners/html";
import type { Files } from "@/lib/runners/types";
import { decodeShare, encodeShare } from "@/lib/share";
import { cn } from "@/lib/utils";
import { STARTER } from "./starter";
import { TEMPLATES, type Template } from "./templates";

const STORAGE_KEY = "cc-playground-v1";
const PROJECT_KEY = "cc-playground-project";
const AUTO_KEY = "cc-playground-auto";

const ICON = { magic: MagicWand, user: UserCircle, list: ListChecks, dice: DiceFive, clock: Clock, ball: Basketball } as const;
const TONES = ["bg-sky-50", "bg-coral-50", "bg-teal-50", "bg-sun-50"];

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Best-effort, like autosave.
  }
};
const same = (a: Files, b: Files) => ["html", "css", "js"].every((k) => (a[k as keyof Files] ?? "") === (b[k as keyof Files] ?? ""));

type Initial = { files: Files; shared: boolean; brokenShare: boolean };

// Client-only (loaded with ssr: false), so reading location/localStorage during init is safe.
function readInitial(): Initial {
  const hash = location.hash.startsWith("#code=") ? location.hash.slice(6) : "";
  if (hash) {
    const shared = decodeShare(hash);
    if (shared) return { files: { html: "", css: "", js: "", ...shared }, shared: true, brokenShare: false };
  }
  const q = new URLSearchParams(location.search);
  const lang = q.get("lang");
  const code = q.get("code");
  if (code && (lang === "html" || lang === "css" || lang === "js"))
    return { files: { html: "", css: "", js: "", [lang]: code }, shared: false, brokenShare: !!hash };
  try {
    const saved = decodeShare(localStorage.getItem(STORAGE_KEY) ?? "");
    if (saved) return { files: { html: "", css: "", js: "", ...saved }, shared: false, brokenShare: !!hash };
  } catch {
    // Storage blocked (private mode): fall through to the starter.
  }
  return { files: STARTER, shared: false, brokenShare: !!hash };
}

export default function PlaygroundApp() {
  const [init] = useState(readInitial);
  const [files, setFiles] = useState(init.files);
  const { show } = useToast();
  const m = useMessages();
  const t = m.playground;
  const locale = useLocale();
  const [project, setProject] = useState<Template | undefined>(() => (init.shared ? undefined : TEMPLATES.find((p) => p.id === (read(PROJECT_KEY) ?? "sapa"))));
  const [auto, setAuto] = useState(() => read(AUTO_KEY) === "1");
  // Replacing changed code takes a second click on the same project.
  const [armed, setArmed] = useState<string | null>(null);
  const [gen, setGen] = useState(0);
  const base = project?.files ?? (init.shared ? init.files : STARTER);

  function load(p: Template) {
    if (!same(files, base) && armed !== p.id) return setArmed(p.id);
    setArmed(null);
    setProject(p);
    setFiles(p.files);
    setGen((g) => g + 1); // remount so the new project runs right away
    write(PROJECT_KEY, p.id);
    show(t.loaded(p.title[locale]));
  }

  function download() {
    const url = URL.createObjectURL(new Blob([buildSrcdoc(files, { bridge: false })], { type: "text/html" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = m.code.previewUrl;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  useEffect(() => {
    if (init.brokenShare) show(t.badLink);
  }, [init.brokenShare, show, t]);

  useEffect(() => {
    const id = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, encodeShare(files));
      } catch {
        // Autosave is best-effort.
      }
    }, 500);
    return () => clearTimeout(id);
  }, [files]);

  async function share() {
    const url = `${location.origin}/playground#code=${encodeShare(files)}`;
    history.replaceState(null, "", url);
    try {
      await navigator.clipboard.writeText(url);
      show(t.copied);
    } catch {
      show(t.copyManually);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <section aria-labelledby="projects" className="pixel relative shrink-0 bg-sky-50 p-2.5 sm:p-3">
        <div className="mb-2 flex items-center gap-2">
          <span className="pixel grid size-7 shrink-0 place-items-center bg-sun-400">
            <MapTrifold weight="fill" size={16} aria-hidden="true" />
          </span>
          <h2 id="projects" className="font-pixel text-body-lg">{t.projects}</h2>
          <span className="ml-auto bg-ink px-2 py-0.5 font-pixel text-tiny text-on-dark">{TEMPLATES.length} misi</span>
        </div>
        <ul className="-mx-1 flex gap-2 overflow-x-auto px-3 pt-2.5 pb-1">
          {TEMPLATES.map((p, i) => {
            const Icon = ICON[p.icon];
            const on = project?.id === p.id;
            return (
              <li key={p.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => load(p)}
                  aria-pressed={on}
                  className={cn(
                    "pixel-btn group relative flex w-[8rem] cursor-pointer items-center gap-2 p-2 text-left transition-transform hover:-translate-y-0.5",
                    on ? "bg-sun-400" : "bg-surface hover:bg-surface-muted",
                  )}
                >
                  {/* Level number, like a stage select. */}
                  <span className="absolute -top-2 -left-2 grid size-5 place-items-center border-2 border-ink bg-ink font-pixel text-tiny text-on-dark">{i + 1}</span>
                  <span className={cn("pixel grid size-8 shrink-0 place-items-center transition-transform group-hover:-rotate-6", TONES[i % TONES.length])}>
                    <Icon weight="duotone" size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 font-pixel text-small leading-tight">{p.title[locale]}</span>
                  {on && <span aria-hidden="true" className="absolute -top-2 -right-2"><PixelIcon name="star" size={16} /></span>}
                </button>
                {armed === p.id && <span className="mt-0.5 block text-tiny leading-tight font-semibold text-coral-700">{t.replace}</span>}
              </li>
            );
          })}
        </ul>
      </section>

      <Workspace
        fill
        key={gen}
        files={files}
        onFilesChange={setFiles}
        initial={base}
        runner="html"
        layout="page"
        runOnMount={!init.shared || gen > 0}
        autoRun={auto}
        devices
        className="h-[66vh] min-h-[440px]"
        extra={
          <>
            <Button
              variant={auto ? "primary" : "soft"}
              size="sm"
              aria-pressed={auto}
              title={t.autoHint}
              onClick={() => {
                setAuto(!auto);
                write(AUTO_KEY, auto ? "0" : "1");
              }}
            >
              <Lightning weight="fill" size={14} aria-hidden="true" />
              <span className="hidden sm:inline">{t.auto}</span>
            </Button>
            <Button variant="secondary" size="sm" onClick={download} aria-label={t.download} title={t.download}>
              <DownloadSimple weight="bold" size={14} aria-hidden="true" />
              <span className="hidden sm:inline">{t.download}</span>
            </Button>
            <Button variant="secondary" size="sm" onClick={share} aria-label={t.share} title={t.share}>
              <ShareNetwork weight="bold" size={14} aria-hidden="true" />
              <span className="hidden sm:inline">{t.share}</span>
            </Button>
          </>
        }
      />

      {/* NPC dialogue, docked at the bottom like a game quest box. */}
      <Mission
        key={project?.id ?? "welcome"}
        label={project ? t.mission : "Playground"}
        text={project ? project.mission[locale] : t.welcome}
        startAction={project ? "happy" : "wave"}
      />
    </div>
  );
}

/** Buddy "speaks" the mission: it types out like a game NPC, and Buddy animates while talking. Remount (key) to restart. */
function Mission({ label, text, startAction }: { label: string; text: string; startAction: BuddyAction }) {
  const { typed, done } = useTypewriter(text);
  return (
    <div className="pixel flex shrink-0 items-center gap-3 bg-sun-50 p-2.5 sm:gap-4 sm:p-3">
      <div className="grid shrink-0 place-items-end">
        <Buddy action={done ? "idle" : startAction} interactive className="h-16 sm:h-20" />
      </div>
      <div className="relative min-w-0 flex-1 border-[3px] border-ink bg-surface px-3 py-2.5">
        {/* speech-bubble tail pointing at Buddy */}
        <span aria-hidden="true" className="absolute top-1/2 -left-[11px] size-3.5 -translate-y-1/2 rotate-45 border-b-[3px] border-l-[3px] border-ink bg-surface" />
        <p className="text-small leading-snug sm:text-body">
          <strong className="mr-2 inline-block bg-ink px-1.5 py-0.5 align-middle font-pixel text-tiny text-on-dark">{label}</strong>
          <Rich text={typed} />
          {!done && <span aria-hidden="true" className="ml-0.5 inline-block h-[1em] w-[0.5ch] translate-y-[0.15em] animate-pulse bg-ink" />}
        </p>
      </div>
    </div>
  );
}

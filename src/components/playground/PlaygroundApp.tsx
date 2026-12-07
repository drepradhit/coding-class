"use client";

import { Basketball, Clock, DiceFive, DownloadSimple, GameController, Lightning, ListChecks, MagicWand, ShareNetwork, UserCircle } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Workspace } from "@/components/code/Workspace";
import { useLocale, useMessages } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { Button } from "@/components/ui/Button";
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
  const reduce = useReducedMotion();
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
    <div className="flex flex-col gap-4">
      <header className="pixel flex items-center gap-3 bg-sky-50 px-3 py-3 sm:gap-4 sm:px-5">
        <span className="pixel grid size-11 shrink-0 place-items-center bg-sun-400 sm:size-12" aria-hidden="true">
          <GameController weight="fill" size={26} />
        </span>
        <div className="min-w-0">
          <h1 className="font-pixel text-h3 leading-none sm:text-h2">Playground</h1>
          <p className="mt-1 text-small text-secondary">{t.intro}</p>
        </div>
      </header>

      <section aria-labelledby="projects" className="flex flex-col gap-2">
        <h2 id="projects" className="flex flex-wrap items-baseline gap-x-2 font-pixel text-h3">
          {t.projects} <span className="font-sans text-small font-normal text-secondary">{t.projectsLead}</span>
        </h2>
        <ul className="-mx-1 flex gap-3 overflow-x-auto px-1 pt-1 pb-2">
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
                    "pixel-btn group flex w-36 cursor-pointer flex-col items-start gap-2 p-3 text-left transition-transform hover:-translate-y-1",
                    on ? "bg-sun-400" : "bg-surface hover:bg-surface-muted",
                  )}
                >
                  <span className={cn("pixel grid size-10 place-items-center transition-transform group-hover:-rotate-6", TONES[i % TONES.length])}>
                    <Icon weight="duotone" size={22} aria-hidden="true" />
                  </span>
                  <span className="font-pixel text-body-lg leading-tight">{p.title[locale]}</span>
                  {armed === p.id && <span className="text-tiny leading-tight font-semibold text-coral-700">{t.replace}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <AnimatePresence mode="wait">
        {project && (
          <motion.div
            key={project.id}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="pixel flex items-center gap-3 bg-sun-50 px-4 py-2"
          >
            <Buddy action="carry" className="h-10 shrink-0" />
            <p className="min-w-0 text-small">
              <strong className="mr-2 bg-ink px-1.5 font-pixel text-on-dark">{t.mission}</strong>
              {project.mission[locale]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <Workspace
        key={gen}
        files={files}
        onFilesChange={setFiles}
        initial={base}
        runner="html"
        layout="page"
        runOnMount={!init.shared || gen > 0}
        autoRun={auto}
        devices
        className="h-[calc(100dvh-15rem)] min-h-[520px] md:h-[calc(100dvh-14rem)]"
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
    </div>
  );
}

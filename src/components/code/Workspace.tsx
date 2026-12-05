"use client";

import { ArrowCounterClockwise, Play } from "@phosphor-icons/react";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { buildSrcdoc } from "@/lib/runners/html";
import { runJs } from "@/lib/runners/js";
import type { FileKind, Files, LogEntry } from "@/lib/runners/types";
import { cn } from "@/lib/utils";
import { ConsolePanel } from "./ConsolePanel";
import { Preview } from "./Preview";

const Editor = dynamic(() => import("./Editor"), {
  ssr: false,
  loading: () => <Skeleton className="size-full rounded-none bg-code" />,
});

const WIDE = "(min-width: 768px)";
function subscribeWide(cb: () => void) {
  const mq = matchMedia(WIDE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

const LABEL: Record<FileKind, string> = { html: "HTML", css: "CSS", js: "JS" };

export type WorkspaceProps = {
  files: Files;
  onFilesChange: (f: Files) => void;
  initial: Files;
  /** "js" runs in a Web Worker with console only; "html" renders HTML+CSS+JS in a sandboxed iframe. */
  runner: "html" | "js";
  layout?: "inline" | "page";
  runOnMount?: boolean;
  extra?: ReactNode;
  className?: string;
};

export function Workspace({ files, onFilesChange, initial, runner, layout = "inline", runOnMount = true, extra, className }: WorkspaceProps) {
  const kinds = (["html", "css", "js"] as const).filter((k) => files[k] !== undefined);
  const [active, setActive] = useState<FileKind>(kinds[0] ?? "html");
  const [srcdoc, setSrcdoc] = useState("");
  const [runKey, setRunKey] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [running, setRunning] = useState(false);
  const [mobileView, setMobileView] = useState<"editor" | "hasil">("editor");
  const [split, setSplit] = useState(0.5);
  const wide = useSyncExternalStore(subscribeWide, () => matchMedia(WIDE).matches, () => true);
  const filesRef = useRef(files);
  useEffect(() => {
    filesRef.current = files;
  }, [files]);

  const run = useCallback(async (next?: Files) => {
    const f = next ?? filesRef.current;
    setLogs([]);
    if (runner === "js") {
      setRunning(true);
      const r = await runJs(f.js ?? "");
      setLogs(r.logs);
      setRunning(false);
    } else {
      setSrcdoc(buildSrcdoc(f));
      setRunKey((k) => k + 1);
    }
  }, [runner]);

  // Run once on open (not for shared links: those wait for an explicit click).
  useEffect(() => {
    if (!runOnMount) return;
    const id = setTimeout(() => void run(), 0);
    return () => clearTimeout(id);
  }, [run, runOnMount]);

  // User-initiated runs jump to the result tab on mobile; the automatic first run does not.
  const runCurrent = useCallback(() => {
    setMobileView("hasil");
    void run();
  }, [run]);
  const addLog = useCallback((l: LogEntry) => setLogs((prev) => (prev.length > 500 ? prev : [...prev, l])), []);

  const editor = (
    <div className="flex min-h-0 flex-col overflow-hidden rounded-media bg-code">
      {kinds.length > 1 && (
        <div role="tablist" aria-label="File" className="flex gap-1 px-3 pt-3">
          {kinds.map((k) => (
            <button
              key={k}
              role="tab"
              type="button"
              aria-selected={active === k}
              onClick={() => setActive(k)}
              className={cn(
                "h-7 cursor-pointer rounded-pill px-3 text-tiny",
                active === k ? "bg-surface text-ink" : "text-on-dark/80 hover:bg-white/10",
              )}
            >
              {LABEL[k]}
            </button>
          ))}
        </div>
      )}
      <div className="min-h-0 flex-1">
        <Editor
          key={active}
          lang={active}
          label={`Editor ${LABEL[active]}`}
          value={files[active] ?? ""}
          onChange={(v) => onFilesChange({ ...filesRef.current, [active]: v })}
          onRun={runCurrent}
        />
      </div>
    </div>
  );

  const output =
    runner === "js" ? (
      <ConsolePanel logs={logs} className="h-full" />
    ) : (
      <div className="flex h-full min-h-0 flex-col gap-2">
        <div className="min-h-0 flex-1 rounded-media border border-border">
          {srcdoc ? (
            <Preview srcdoc={srcdoc} runKey={runKey} onLog={addLog} />
          ) : (
            <div className="grid size-full place-items-center p-6 text-center text-small text-secondary">
              Tekan Jalankan untuk melihat hasilnya.
            </div>
          )}
        </div>
        {logs.length > 0 && <ConsolePanel logs={logs} className="max-h-40" />}
      </div>
    );

  function onSplitKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") setSplit((s) => Math.max(0.2, s - 0.05));
    if (e.key === "ArrowRight") setSplit((s) => Math.min(0.8, s + 0.05));
  }
  function onSplitDrag(e: React.PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.parentElement!.getBoundingClientRect();
    e.currentTarget.setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => setSplit(Math.min(0.8, Math.max(0.2, (ev.clientX - box.left) / box.width)));
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  }

  return (
    <div className={cn("flex min-h-0 flex-col gap-3", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <div role="tablist" aria-label="Tampilan" className={cn("flex gap-1 rounded-pill bg-surface-muted p-1", wide && "hidden")}>
          {(["editor", "hasil"] as const).map((v) => (
            <button
              key={v}
              role="tab"
              type="button"
              aria-selected={mobileView === v}
              onClick={() => setMobileView(v)}
              className={cn("h-8 cursor-pointer rounded-pill px-4 text-small font-semibold", mobileView === v ? "bg-ink text-on-dark" : "text-secondary")}
            >
              {v === "editor" ? "Editor" : "Hasil"}
            </button>
          ))}
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {extra}
          <Button
            variant="soft"
            size="sm"
            onClick={() => {
              onFilesChange(initial);
              void run(initial);
            }}
          >
            <ArrowCounterClockwise weight="bold" size={14} aria-hidden="true" />
            Reset
          </Button>
          <Button size="sm" onClick={runCurrent} disabled={running} aria-keyshortcuts="Control+Enter Meta+Enter">
            <Play weight="fill" size={14} aria-hidden="true" />
            {running ? "Menjalankan…" : "Jalankan"}
            <kbd className="hidden rounded-md bg-white/15 px-1.5 font-sans text-tiny lg:inline">⌘↵</kbd>
          </Button>
        </div>
      </div>

      <div className={cn("min-h-0", layout === "inline" ? "md:h-[380px]" : "flex-1")}>
        {wide ? (
          <div className="flex h-full min-h-0">
            <div className="flex min-h-0 [&>div]:flex-1" style={{ flexBasis: `${split * 100}%` }}>
              {editor}
            </div>
            <div
              role="separator"
              aria-orientation="vertical"
              aria-label="Ubah lebar panel"
              aria-valuenow={Math.round(split * 100)}
              aria-valuemin={20}
              aria-valuemax={80}
              tabIndex={0}
              onKeyDown={onSplitKey}
              onPointerDown={onSplitDrag}
              className="group mx-1 flex w-3 shrink-0 cursor-col-resize touch-none items-center justify-center rounded-pill"
            >
              <span className="h-10 w-1 rounded-pill bg-border transition-colors group-hover:bg-muted" />
            </div>
            <div className="min-h-0 flex-1">{output}</div>
          </div>
        ) : (
          // Only one layout is mounted so user code never runs in two iframes at once.
          <div className="flex h-[420px] min-h-0 [&>div]:flex-1">{mobileView === "editor" ? editor : output}</div>
        )}
      </div>
    </div>
  );
}

"use client";

import { ArrowCounterClockwise, DeviceMobile, DeviceTablet, Laptop, Play } from "@phosphor-icons/react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { buildSrcdoc } from "@/lib/runners/html";
import { runJs } from "@/lib/runners/js";
import { runPython } from "@/lib/runners/python";
import { runSql, type SqlResult } from "@/lib/runners/sql";
import type { FileKind, Files, LogEntry, RunnerId } from "@/lib/runners/types";
import { cn } from "@/lib/utils";
import { CodeEditor } from "./CodeEditor";
import { ConsolePanel } from "./ConsolePanel";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Buddy } from "@/components/illustrations/Buddy";
import { Preview } from "./Preview";
import { SqlOutput } from "./SqlOutput";


const WIDE = "(min-width: 768px)";
function subscribeWide(cb: () => void) {
  const mq = matchMedia(WIDE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

const LABEL: Record<FileKind, string> = { html: "HTML", css: "CSS", js: "JS", py: "Python", sql: "SQL" };

export type WorkspaceProps = {
  files: Files;
  onFilesChange: (f: Files) => void;
  initial: Files;
  /** "html" renders HTML+CSS+JS in a sandboxed iframe; js, python and sql run in Web Workers. */
  runner: RunnerId;
  layout?: "inline" | "page";
  runOnMount?: boolean;
  extra?: ReactNode;
  /** Re-run the HTML preview shortly after every edit. */
  autoRun?: boolean;
  /** Phone / tablet / laptop width switch on the HTML preview. */
  devices?: boolean;
  /** Let the editor/preview area grow to fill its parent on mobile instead of a fixed height (for a no-scroll page). */
  fill?: boolean;
  className?: string;
};

const DEVICES = [
  { id: "hp", width: "375px", Icon: DeviceMobile },
  { id: "tablet", width: "768px", Icon: DeviceTablet },
  { id: "laptop", width: "100%", Icon: Laptop },
] as const;

export function Workspace({ files, onFilesChange, initial, runner, layout = "inline", runOnMount = true, extra, autoRun, devices, fill, className }: WorkspaceProps) {
  const m = useMessages();
  const kinds = (["html", "css", "js", "py", "sql"] as const).filter((k) => files[k] !== undefined);
  const [active, setActive] = useState<FileKind>(kinds[0] ?? "html");
  const [srcdoc, setSrcdoc] = useState("");
  const [runKey, setRunKey] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [running, setRunning] = useState(false);
  const [sqlResult, setSqlResult] = useState<SqlResult | null>(null);
  const [mobileView, setMobileView] = useState<"editor" | "hasil">("editor");
  const [split, setSplit] = useState(0.5);
  const [device, setDevice] = useState<(typeof DEVICES)[number]["id"]>("laptop");
  const wide = useSyncExternalStore(subscribeWide, () => matchMedia(WIDE).matches, () => true);
  const filesRef = useRef(files);
  useEffect(() => {
    filesRef.current = files;
  }, [files]);

  const run = useCallback(async (next?: Files) => {
    const f = next ?? filesRef.current;
    setLogs([]);
    if (runner === "js" || runner === "python") {
      setRunning(true);
      if (runner === "python") setLogs([{ level: "info", text: m.run.loadingPython }]);
      const r = runner === "js" ? await runJs(f.js ?? "", { text: m.run }) : await runPython(f.py ?? "", { text: m.run });
      setLogs(r.logs);
      setRunning(false);
    } else if (runner === "sql") {
      setRunning(true);
      setSqlResult(await runSql(f.sql ?? "", { text: m.run }));
      setRunning(false);
    } else {
      setSrcdoc(buildSrcdoc(f));
      setRunKey((k) => k + 1);
    }
  }, [runner, m.run]);

  // Run once on open (not for shared links: those wait for an explicit click).
  useEffect(() => {
    if (!runOnMount) return;
    const id = setTimeout(() => void run(), 0);
    return () => clearTimeout(id);
  }, [run, runOnMount]);

  useEffect(() => {
    if (!autoRun || runner !== "html") return;
    const id = setTimeout(() => void run(), 700);
    return () => clearTimeout(id);
  }, [files, autoRun, runner, run]);

  // User-initiated runs jump to the result tab on mobile; the automatic first run does not.
  const runCurrent = useCallback(() => {
    setMobileView("hasil");
    void run();
  }, [run]);
  const addLog = useCallback((l: LogEntry) => setLogs((prev) => (prev.length > 500 ? prev : [...prev, l])), []);

  const editor = (
    <div className="flex min-h-0 flex-col overflow-hidden rounded-card pixel bg-code-bg">
      {kinds.length > 1 && (
        <div role="tablist" aria-label={m.code.file} className="flex gap-2 px-3 pt-3">
          {kinds.map((k) => (
            <button
              key={k}
              role="tab"
              type="button"
              aria-selected={active === k}
              onClick={() => setActive(k)}
              className={cn(
                "h-8 cursor-pointer px-3 font-pixel text-body-lg",
                active === k ? "pixel-btn bg-sun-400 text-ink" : "text-on-dark/80 hover:bg-white/10",
              )}
            >
              {LABEL[k]}
            </button>
          ))}
        </div>
      )}
      <div className="min-h-0 flex-1">
        <CodeEditor
          key={active}
          lang={active}
          label={m.code.editorOf(LABEL[active])}
          value={files[active] ?? ""}
          onChange={(v) => onFilesChange({ ...filesRef.current, [active]: v })}
          onRun={runCurrent}
        />
      </div>
    </div>
  );

  const output =
    runner === "js" || runner === "python" ? (
      <ConsolePanel logs={logs} className="h-full" />
    ) : runner === "sql" ? (
      <SqlOutput result={sqlResult} loading={running} className="h-full" />
    ) : (
      <div className="flex h-full min-h-0 flex-col gap-2">
        {/* A pixel browser window, so the result reads as "your web page" and not a blank box. */}
        <div className="pixel flex min-h-0 flex-1 flex-col overflow-hidden bg-surface">
          <div className="flex shrink-0 items-center gap-1.5 border-b-[3px] border-ink bg-sky-50 px-3 py-2">
            {["bg-coral-500", "bg-sun-400", "bg-teal-500"].map((c) => (
              <span key={c} aria-hidden="true" className={cn("size-3 border-2 border-ink", c)} />
            ))}
            <span aria-hidden="true" className="ml-2 flex min-w-0 flex-1 items-center gap-2 border-2 border-ink bg-surface px-2 py-0.5 font-pixel text-small text-secondary">
              <span className="truncate">{m.code.previewUrl}</span>
              {srcdoc && <span className="ml-auto shrink-0 bg-teal-500 px-1.5 text-tiny text-ink">LIVE</span>}
            </span>
            {devices && (
              <span role="group" aria-label={m.code.device} className="ml-1 flex gap-1">
                {DEVICES.map(({ id, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={device === id}
                    aria-label={m.code.devices[id]}
                    title={m.code.devices[id]}
                    onClick={() => setDevice(id)}
                    className={cn("grid size-7 cursor-pointer place-items-center border-2 border-ink", device === id ? "bg-sun-400" : "bg-surface hover:bg-surface-muted")}
                  >
                    <Icon weight="bold" size={14} aria-hidden="true" />
                  </button>
                ))}
              </span>
            )}
          </div>
          <div className={cn("min-h-0 flex-1", device !== "laptop" && "bg-surface-sunken")}>
            {srcdoc ? (
              <div className={cn("mx-auto h-full transition-[max-width] duration-300", device !== "laptop" && "border-x-[3px] border-ink")} style={{ maxWidth: DEVICES.find((d) => d.id === device)!.width }}>
                <Preview srcdoc={srcdoc} runKey={runKey} onLog={addLog} />
              </div>
            ) : (
              <div className="flex size-full flex-col items-center justify-center gap-3 bg-page p-6 text-center text-small text-secondary">
                <Buddy action="ready" className="h-16" />
                <p className="pixel max-w-[32ch] bg-surface px-3 py-2">{m.code.runHint}</p>
              </div>
            )}
          </div>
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
        <div role="tablist" aria-label={m.code.view} className={cn("flex gap-2", wide && "hidden")}>
          {(["editor", "hasil"] as const).map((v) => (
            <button
              key={v}
              role="tab"
              type="button"
              aria-selected={mobileView === v}
              onClick={() => setMobileView(v)}
              className={cn("pixel-btn h-9 cursor-pointer px-4 font-pixel text-body-lg text-ink", mobileView === v ? "bg-sun-400" : "bg-surface hover:bg-surface-muted")}
            >
              {v === "editor" ? m.code.editor : m.code.result}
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
            {m.code.reset}
          </Button>
          <Button size="sm" onClick={runCurrent} disabled={running} aria-keyshortcuts="Control+Enter Meta+Enter">
            <Play weight="fill" size={14} aria-hidden="true" />
            {running ? m.code.running : m.code.run}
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
              aria-label={m.code.resize}
              aria-valuenow={Math.round(split * 100)}
              aria-valuemin={20}
              aria-valuemax={80}
              tabIndex={0}
              onKeyDown={onSplitKey}
              onPointerDown={onSplitDrag}
              className="group mx-1 flex w-3 shrink-0 cursor-col-resize touch-none items-center justify-center rounded-pill"
            >
              <span className="h-10 w-1 bg-ink/30 transition-colors group-hover:bg-ink" />
            </div>
            <div className="min-h-0 flex-1">{output}</div>
          </div>
        ) : (
          // Only one layout is mounted so user code never runs in two iframes at once.
          <div className={cn("flex min-h-0 [&>div]:flex-1", fill ? "h-full" : "h-[420px]")}>{mobileView === "editor" ? editor : output}</div>
        )}
      </div>
    </div>
  );
}

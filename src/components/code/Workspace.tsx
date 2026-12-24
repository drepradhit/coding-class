"use client";

import { ArrowCounterClockwise, DeviceMobile, DeviceTablet, Laptop, Play } from "@phosphor-icons/react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { buildSrcdoc } from "@/lib/runners/html";
import { runJs } from "@/lib/runners/js";
import { runPython } from "@/lib/runners/python";
import { compileReact, REACT_CSS, REACT_PAGE } from "@/lib/runners/react";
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

const LABEL: Record<FileKind, string> = { html: "HTML", jsx: "App.jsx", css: "CSS", js: "JS", py: "Python", sql: "SQL" };

export type WorkspaceProps = {
  files: Files;
  onFilesChange: (f: Files) => void;
  initial: Files;
  runner: RunnerId;
  layout?: "inline" | "page";
  runOnMount?: boolean;
  extra?: ReactNode;
  autoRun?: boolean;
  devices?: boolean;
  fill?: boolean;
  className?: string;
  /** On phones, show the result above the editor instead of behind a tab. */
  stacked?: boolean;
  /** First answers for Python's `input()`, one per line. */
  answers?: string;
};

const DEVICES = [
  { id: "hp", width: "375px", Icon: DeviceMobile },
  { id: "tablet", width: "768px", Icon: DeviceTablet },
  { id: "laptop", width: "100%", Icon: Laptop },
] as const;

export function Workspace({ files, onFilesChange, initial, runner, layout = "inline", runOnMount = true, extra, autoRun, devices, fill, className, stacked, answers: given = "" }: WorkspaceProps) {
  const m = useMessages();
  const kinds = (["html", "jsx", "css", "js", "py", "sql"] as const).filter((k) => files[k] !== undefined);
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
  const asks = runner === "python" && /\binput\(/.test(files.py ?? "");
  const [answers, setAnswers] = useState(given);
  const answersRef = useRef(given);
  useEffect(() => {
    filesRef.current = files;
  }, [files]);

  const run = useCallback(async (next?: Files) => {
    const f = next ?? filesRef.current;
    setLogs([]);
    if (runner === "js" || runner === "python") {
      setRunning(true);
      if (runner === "python") setLogs([{ level: "info", text: m.run.loadingPython }]);
      const r = runner === "js" ? await runJs(f.js ?? "", { text: m.run }) : await runPython(f.py ?? "", { text: m.run, input: answersRef.current ? answersRef.current.split("\n") : [] });
      setLogs(r.logs);
      setRunning(false);
    } else if (runner === "sql") {
      setRunning(true);
      setSqlResult(await runSql(f.sql ?? "", { text: m.run }));
      setRunning(false);
    } else if (runner === "react") {
      try {
        const js = await compileReact(f.jsx ?? "", m.react);
        setSrcdoc(buildSrcdoc({ html: REACT_PAGE, css: REACT_CSS + (f.css ?? ""), js }));
        setRunKey((k) => k + 1);
      } catch (e) {
        setSrcdoc("");
        setLogs([{ level: "error", text: (e as Error).message }]);
      }
    } else {
      setSrcdoc(buildSrcdoc(f));
      setRunKey((k) => k + 1);
    }
  }, [runner, m.run, m.react]);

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
                "h-11 min-w-11 cursor-pointer px-3 font-pixel text-body-lg md:h-8",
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
                    className={cn("grid size-11 cursor-pointer place-items-center border-2 border-ink md:size-7", device === id ? "bg-sun-400" : "bg-surface hover:bg-surface-muted")}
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
      <div className="flex flex-wrap items-center gap-3 md:gap-2">
        <div role="tablist" aria-label={m.code.view} className={cn("flex flex-1 gap-3 max-md:basis-full md:flex-none", (wide || stacked) && "hidden")}>
          {(["editor", "hasil"] as const).map((v) => (
            <button
              key={v}
              role="tab"
              type="button"
              aria-selected={mobileView === v}
              onClick={() => setMobileView(v)}
              className={cn("pixel-btn h-11 flex-1 cursor-pointer px-4 font-pixel text-body-lg text-ink md:h-9", mobileView === v ? "bg-sun-400" : "bg-surface hover:bg-surface-muted")}
            >
              {v === "editor" ? m.code.editor : m.code.result}
            </button>
          ))}
        </div>
        <div className={cn("ml-auto flex flex-wrap items-center gap-2 max-md:w-full", extra ? "max-sm:[&>button]:min-w-11 max-sm:[&>button]:px-1 max-md:[&>button:last-child]:flex-1" : "max-md:[&>button]:flex-1")}>
          {extra}
          <Button
            variant="soft"
            size="sm"
            title={m.code.reset}
            onClick={() => {
              onFilesChange(initial);
              void run(initial);
            }}
          >
            <ArrowCounterClockwise weight="bold" size={14} aria-hidden="true" />
            <span className={extra ? "max-sm:sr-only" : undefined}>{m.code.reset}</span>
          </Button>
          <Button size="sm" onClick={runCurrent} disabled={running} aria-keyshortcuts="Control+Enter Meta+Enter">
            <Play weight="fill" size={14} aria-hidden="true" />
            {running ? m.code.running : m.code.run}
            <kbd className="hidden rounded-md bg-white/15 px-1.5 font-sans text-tiny lg:inline">⌘↵</kbd>
          </Button>
        </div>
      </div>

      {asks && (
        <label className="flex flex-col gap-1 text-small font-bold">
          {m.code.answers}
          <textarea
            rows={2}
            value={answers}
            spellCheck={false}
            onChange={(e) => {
              setAnswers(e.target.value);
              answersRef.current = e.target.value;
            }}
            className="pixel min-h-16 resize-y bg-surface px-3 py-2 font-mono text-body font-normal"
          />
        </label>
      )}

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
        ) : stacked ? (
          <div className="flex flex-col gap-3">
            <div className="h-56">{output}</div>
            <div className="flex h-72 [&>div]:flex-1">{editor}</div>
          </div>
        ) : (
          <div className={cn("flex min-h-0 [&>div]:flex-1", fill ? "h-full" : "h-[420px]")}>{mobileView === "editor" ? editor : output}</div>
        )}
      </div>
    </div>
  );
}

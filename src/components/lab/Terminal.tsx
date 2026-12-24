"use client";

import { useEffect, useRef, useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Rich } from "@/components/exercise/Rich";
import { complete, pretty, type Line, type Shell } from "@/lib/terminal/shell";
import { cn } from "@/lib/utils";

export type Entry = { cwd: string; input: string; lines: Line[]; note?: { tone: "done" | "hint"; text: string }; hidden?: boolean };

const Prompt = ({ cwd }: { cwd: string }) => (
  <span className="shrink-0 text-teal-300">
    {cwd} <span className="text-sun-400">$</span>
  </span>
);

const NOTE = "my-1 border-l-4 bg-surface px-3 py-2 font-sans text-small text-ink [overflow-wrap:anywhere]";

export function Terminal({ shell, entries, keys, onRun }: { shell: Shell; entries: Entry[]; keys: string[]; onRun: (input: string) => void }) {
  const m = useMessages();
  const [value, setValue] = useState("");
  const [back, setBack] = useState(0);
  const [choices, setChoices] = useState<string[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const history = entries.map((e) => e.input).filter(Boolean);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [entries, choices]);
  useEffect(() => input.current?.focus({ preventScroll: true }), []);

  function edit(next: string) {
    setValue(next);
    setChoices([]);
  }
  function submit(command: string) {
    onRun(command);
    edit("");
    setBack(0);
  }
  function recall(step: number) {
    const next = Math.min(history.length, Math.max(0, back + step));
    setBack(next);
    edit(next ? history[history.length - next]! : "");
  }
  function tab() {
    const { value: next, options } = complete(shell, value);
    setValue(next);
    setChoices(options);
  }
  function insert(text: string) {
    const el = input.current!;
    const start = el.selectionStart ?? value.length;
    edit(value.slice(0, start) + text + value.slice(el.selectionEnd ?? start));
    requestAnimationFrame(() => el.setSelectionRange(start + text.length, start + text.length));
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-code-bg font-mono text-[15px] leading-relaxed text-on-dark">
      <div
        ref={log}
        role="log"
        aria-label={m.lab.output}
        tabIndex={0}
        onClick={() => {
          if (!getSelection()?.toString()) input.current?.focus();
        }}
        className="min-h-0 flex-1 overflow-y-auto px-3 py-3 -outline-offset-4! sm:px-4"
      >
        {entries.map(
          (e, i) =>
            !e.hidden && (
              <div key={i}>
                {e.cwd && (
                  <p className="flex gap-2">
                    <Prompt cwd={e.cwd} />
                    <span className="min-w-0 [overflow-wrap:anywhere] whitespace-pre-wrap">{e.input}</span>
                  </p>
                )}
                {e.lines.map((l, k) =>
                  l.kind === "help" ? (
                    <p key={k} className={cn(NOTE, "border-coral-500")}>
                      <b>{m.lab.why}</b> <Rich text={l.text} />
                    </p>
                  ) : (
                    <p key={k} className={cn("[overflow-wrap:anywhere] whitespace-pre-wrap", l.kind === "error" && "text-code-tag")}>
                      {l.text}
                    </p>
                  ),
                )}
                {e.note && (
                  <p className={cn(NOTE, e.note.tone === "done" ? "border-teal-500" : "border-sun-400")}>
                    <Rich text={e.note.text} />
                  </p>
                )}
              </div>
            ),
        )}
        {choices.length > 0 && <p className="text-on-dark/80">{choices.join(" ")}</p>}
      </div>
      <form
        className="flex shrink-0 items-center gap-2 border-t border-on-dark/30 px-3 focus-within:bg-white/10 sm:px-4"
        onSubmit={(e) => {
          e.preventDefault();
          submit(value);
        }}
      >
        <Prompt cwd={pretty(shell.cwd).split("/").slice(-2).join("/")} />
        <input
          ref={input}
          value={value}
          aria-label={m.lab.input}
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="go"
          className="h-12 min-w-0 flex-1 bg-transparent text-[16px] text-on-dark caret-sun-400 outline-none!"
          onChange={(e) => edit(e.target.value)}
          onPaste={(e) => {
            const lines = e.clipboardData.getData("text").split(/\r?\n/);
            if (lines.length < 2) return;
            e.preventDefault();
            lines[0] = value + lines[0]!;
            lines.filter((l) => l.trim()).forEach(submit);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp" || e.key === "ArrowDown") {
              e.preventDefault();
              recall(e.key === "ArrowUp" ? 1 : -1);
            }
            // An empty line lets Tab move on, so keyboard users are never trapped here.
            if (e.key === "Tab" && !e.shiftKey && value.trim()) {
              e.preventDefault();
              tab();
            }
          }}
        />
      </form>
      <div className="flex shrink-0 gap-2 overflow-x-auto bg-ink px-2 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] lg:hidden">
        {[
          { text: "Tab", label: m.lab.tab, act: tab },
          { text: "↑", label: m.lab.up, act: () => recall(1) },
          ...keys.map((k) => ({ text: k, label: k, act: () => insert(k) })),
        ].map((k) => (
          <button
            key={k.text}
            type="button"
            aria-label={k.label}
            // Keeps the phone keyboard open.
            onPointerDown={(e) => e.preventDefault()}
            onClick={k.act}
            className="h-11 min-w-12 flex-1 cursor-pointer bg-surface font-mono text-[16px] text-ink active:bg-sun-400"
          >
            {k.text}
          </button>
        ))}
      </div>
    </div>
  );
}

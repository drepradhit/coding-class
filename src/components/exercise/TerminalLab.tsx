"use client";

import { Lightbulb, TerminalWindow } from "@phosphor-icons/react";
import { useRef, useState } from "react";
import { useMessages } from "@/components/i18n/I18nProvider";
import { Terminal, type Entry } from "@/components/lab/Terminal";
import { ToolPanel, useToolPanel } from "@/components/lab/ToolPanel";
import { Button } from "@/components/ui/Button";
import type { TerminalExercise } from "@/lib/exercise";
import type { Messages } from "@/lib/i18n/id";
import { clearDraft, readDraft, saveDraft, type Draft } from "@/lib/terminal/draft";
import { prepare, HOME, pretty, run, type Shell } from "@/lib/terminal/shell";
import { advance, failing, type Check } from "@/lib/terminal/steps";
import { ExerciseShell, useExerciseFeedback } from "./ExerciseShell";
import { LabSteps } from "./LabSteps";
import { Rich } from "./Rich";

const KEYS = ["/", "-", ".", "~"];
const MAX_ENTRIES = 200;

type Lab = Draft & { ran: string[]; seen: string; misses: number; hints: number; solved: boolean; missing: string[]; entries: Entry[] };

const step = (draft: Draft): Omit<Lab, "entries"> => ({ ...draft, ran: [], seen: "", misses: 0, hints: 0, solved: false, missing: [] });
function begin(e: TerminalExercise): Lab {
  const shell = prepare(e);
  return { ...step({ at: 0, shell, start: shell }), entries: [] };
}

function describe(check: Check, m: Messages["lab"]) {
  const path = (p: string) => pretty(`${HOME}/${p}`);
  if ("git" in check) {
    const repo = path(check.git);
    if (check.staged) return m.needStaged(check.staged);
    if (check.gone) return m.needNoBranch(check.gone);
    if (check.branch) return m.needBranch(check.branch);
    if (check.ignored) return m.needIgnored(check.ignored);
    if (check.on) return m.needOn(check.on);
    if (check.commits) return m.needCommits(check.commits, repo);
    if (check.last) return m.needLast(check.last);
    if (check.pushed) return m.needPushed;
    return check.clean ? m.needClean : m.needRepo(repo);
  }
  if ("ran" in check) return m.needRun(check.ran);
  if ("saw" in check) return m.needSee(check.saw);
  if ("cwd" in check) return m.needCwd(path(check.cwd));
  if ("dir" in check) return m.needDir(path(check.dir));
  if ("missing" in check) return m.needGone(path(check.missing));
  return check.has ? m.needText(path(check.file), check.has) : m.needFile(path(check.file));
}

export function TerminalLab({ exercise: e, linkTitle, onResult }: { exercise: TerminalExercise; linkTitle?: boolean; onResult?: (ok: boolean) => void }) {
  const m = useMessages();
  const { scope, report, mood, misses } = useExerciseFeedback(e.id, e.xp, onResult);
  const { open, show, close } = useToolPanel();
  const [lab, setLab] = useState(() => begin(e));
  // Pasted lines run back to back, before React renders the previous one.
  const live = useRef(lab);
  const loaded = useRef(false);
  const total = e.steps.length;
  const done = lab.at === total;
  const current = e.steps[lab.at];

  function update(next: Lab) {
    next.entries = next.entries.slice(-MAX_ENTRIES);
    live.current = next;
    setLab(next);
    if (next.at === total) clearDraft(e.id);
    else saveDraft(e.id, e.steps, next);
  }
  const say = (tone: "done" | "hint", text: string): Entry => ({ cwd: "", input: "", lines: [], note: { tone, text } });

  function openLab(opener: HTMLElement) {
    if (!loaded.current) {
      loaded.current = true;
      const draft = readDraft(e.id, e.steps);
      if (draft) update({ ...step(draft), entries: [] });
    }
    show(opener);
    requestAnimationFrame(() => scope.current?.scrollIntoView({ block: "start" }));
  }

  /** Counts a failure and opens the next hint with it. */
  function miss(l: Lab): Lab {
    const count = l.misses + 1;
    const hints = Math.max(l.hints, Math.min(count, 3));
    const text = hints > l.hints && e.steps[l.at]!.hints[hints - 1];
    return { ...l, misses: count, hints, entries: text ? [...l.entries, say("hint", m.lab.hintLine(hints, text))] : l.entries };
  }

  function command(input: string) {
    const l = live.current;
    const r = run(l.shell, input, m.terminal);
    const ran = [...l.ran, ...r.ran];
    const seen = l.seen + r.lines.map((x) => (x.kind === "out" ? x.text + "\n" : "")).join("");
    const old = r.clear ? l.entries.map((x) => ({ ...x, hidden: true })) : l.entries;
    const entries = [...old, { cwd: pretty(l.shell.cwd), input, lines: r.lines, hidden: r.clear }];
    const at = l.at === total ? total : advance(e.steps, l.at, r.shell, ran, seen);
    if (at > l.at) {
      const next = e.steps[at];
      update({ ...step({ at, shell: r.shell, start: r.shell }), entries: [...entries, say("done", next ? m.lab.stepPassed(at, next.text) : m.lab.done)] });
      if (!next) report(true);
      return;
    }
    const after = { ...l, shell: r.shell, ran, seen, missing: [], entries };
    update(r.ok || l.at === total ? after : miss(after));
  }

  function check() {
    const l = live.current;
    const missing = failing(e.steps[l.at]!.check, l.shell, l.ran, l.seen).map((c) => describe(c, m.lab));
    update({ ...miss(l), missing: [...missing, m.lab.here(pretty(l.shell.cwd))] });
    report(false);
  }

  function hint() {
    const l = live.current;
    const hints = l.hints + 1;
    update({ ...l, hints, entries: [...l.entries, say("hint", m.lab.hintLine(hints, e.steps[l.at]!.hints[hints - 1]!))] });
  }

  function solution() {
    const l = live.current;
    update({ ...l, solved: true, entries: [...l.entries, say("hint", m.lab.solutionLine(e.steps[l.at]!.solution))] });
  }

  const reset = (shell: Shell) => {
    const l = live.current;
    update({ ...l, shell, ran: [], seen: "", missing: [], entries: l.entries.map((x) => ({ ...x, hidden: true })) });
  };

  const task = (
    <div className="flex min-w-0 flex-col gap-4 text-body">
      {e.goal && (
        <figure className="flex flex-col gap-2">
          <figcaption className="font-bold">{m.lab.goal}</figcaption>
          <pre className="overflow-x-auto bg-code-bg p-4 font-mono text-[14px] leading-relaxed text-on-dark pixel">{e.goal}</pre>
        </figure>
      )}
      <LabSteps steps={e.steps} at={lab.at} hints={lab.hints} missing={lab.missing} solution={lab.solved ? current?.solution : undefined} />
    </div>
  );
  const controls = (
    <div className="flex flex-wrap items-center gap-3">
      {current && (
        <>
          <Button size="sm" onClick={check}>
            {m.lab.check}
          </Button>
          <Button size="sm" variant="secondary" disabled={lab.hints === 3} onClick={hint}>
            {m.lab.hint}
          </Button>
          {lab.misses >= 3 && !lab.solved && (
            <Button size="sm" variant="accent" onClick={solution}>
              {m.lab.solution}
            </Button>
          )}
          <Button size="sm" variant="soft" onClick={() => reset(live.current.start)}>
            {m.lab.redoStep}
          </Button>
        </>
      )}
      <Button size="sm" variant="ghost" onClick={() => update(begin(e))}>
        {m.lab.restart}
      </Button>
    </div>
  );

  return (
    <ExerciseShell {...e} scope={scope} mood={done ? mood : null} misses={misses} showHint={false} linkTitle={linkTitle}>
      <div className="flex min-w-0 scroll-mt-40 flex-col gap-4">
        {task}
        {/* One button for both states, so focus has somewhere to return when the panel closes. */}
        <Button className="w-fit" variant={open ? "soft" : "primary"} onClick={(ev) => (open ? close() : openLab(ev.currentTarget))}>
          <TerminalWindow weight="bold" size={20} aria-hidden="true" />
          {open ? m.lab.close : m.lab.open}
        </Button>
        {open ? controls : <p className="text-small text-secondary">{m.lab.about}</p>}
      </div>
      {open && (
        <ToolPanel
          title={m.lab.title(e.title)}
          closeLabel={m.lab.close}
          onClose={close}
          status={
            current ? (
              <>
                <b className="block font-pixel text-body-lg leading-tight">{m.lab.step(lab.at + 1, total)}</b>
                <Rich text={current.text} />
              </>
            ) : (
              <b className="font-pixel text-body-lg">{m.lab.done}</b>
            )
          }
          actions={
            current && (
              <button type="button" onClick={hint} disabled={lab.hints === 3} aria-label={m.lab.hint} className="grid size-11 shrink-0 cursor-pointer place-items-center hover:bg-sun-400 disabled:cursor-not-allowed disabled:opacity-40">
                <Lightbulb weight="bold" size={22} aria-hidden="true" />
              </button>
            )
          }
          task={
            <div className="flex flex-col gap-4">
              <p className="font-semibold">
                <Rich text={e.prompt} />
              </p>
              {task}
              {controls}
            </div>
          }
        >
          <Terminal shell={lab.shell} entries={lab.entries} keys={KEYS} onRun={command} />
        </ToolPanel>
      )}
    </ExerciseShell>
  );
}

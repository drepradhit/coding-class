"use client";
import { traceDiagram } from "./traceDiagram";
import { usePlayback } from "./usePlayback";
import { trace } from "./trace";
import { Preview, TraceStage } from "./TraceStage";
import { Buddy } from "@/components/illustrations/Buddy";
import { useRef, useState } from "react";
import { useLocale } from "@/components/i18n/I18nProvider";
import { Panel } from "@/components/ui/Panel";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { runJs } from "@/lib/runners/js";
import { promptFor, type Walk } from "@/lib/learning";

export function AskTutor({
  title,
  task,
  attempt = "",
  feedback = "",
}: {
  title: string;
  task: string;
  attempt?: string;
  feedback?: string;
}) {
  const en = useLocale() === "en";
  const { show } = useToast();
  return (
    <Button
      size="sm"
      variant="secondary"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(
            promptFor(title, task, attempt, feedback, en),
          );
          show("Prompt copied!");
        } catch {
          show(
            en
              ? "Allow clipboard access and press Ask GPT again."
              : "Izinkan akses papan klip lalu tekan Ask GPT lagi.",
          );
        }
      }}
    >
      Ask GPT
    </Button>
  );
}

function Tokens({ code }: { code: string }) {
  return (
    <code className="font-mono text-small whitespace-pre-wrap">
      {code
        .split(
          /("(?:[^"\\]|\\.)*"|'[^']*'|\b\d+(?:\.\d+)?\b|[\w$]+|[+*/%=<>!&|-]+)/g,
        )
        .map((t, i) => (
          <span
            key={i}
            className={
              /^["'\d]/.test(t)
                ? "text-teal-700"
                : /^[+*/%=<>!&|-]/.test(t)
                  ? "text-coral-700"
                  : /^\w/.test(t)
                    ? "font-bold"
                    : ""
            }
          >
            {t}
          </span>
        ))}
    </code>
  );
}
function Cells({ value }: { value: string }) {
  const items = value.replace(/^\[|\]$/g, "").split(/,\s*/);
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((v, i) => (
        <div className="min-w-8 bg-surface p-2 text-center pixel" key={i}>
          <small className="block text-secondary">[{i}]</small>
          <Tokens code={v} />
        </div>
      ))}
    </div>
  );
}
function Board({
  w,
  rows,
  step,
  variant,
}: {
  w: Walk;
  rows: string[];
  step: number;
  variant: boolean;
}) {
  const en = useLocale() === "en",
    t = w.track;
  const labels: Record<string, string[]> = {
    git: ["HEAD · index · worktree", "Git", "HEAD · index · worktree"],
    react: ["Props / state", "React", "Render"],
    typescript: ["TypeScript", "Type check", "Type / runtime"],
    sql: [en ? "Rows" : "Baris", "SQL", en ? "Result" : "Hasil"],
    css: ["DOM", "CSS", en ? "Computed" : "Tampilan"],
    html: ["DOM", "HTML", en ? "Browser" : "Peramban"],
    node: ["Node.js", "API", en ? "Result" : "Hasil"],
    laravel: ["Request / data", "Laravel", "Response / data"],
    dsa: ["Data", en ? "Operation" : "Operasi", en ? "Result" : "Hasil"],
  };
  const captions =
    labels[t] ??
    (en ? ["Before", "Operation", "After"] : ["Awal", "Operasi", "Hasil"]);
  return (
    <div className="grid min-w-0 gap-2">
      {rows.map((v, i) => (
        <div
          key={i}
          data-current={step === i ? "step" : undefined}
          className="grid min-w-0 items-center gap-1 bg-surface p-3 pixel data-[current=step]:bg-sun-400 sm:grid-cols-[8rem_minmax(0,1fr)]"
        >
          <span className="font-pixel text-body-lg">
            {i === step ? "▶ " : i < step ? "✓ " : ""}
            {captions[i]}
          </span>
          {i > step ? (
            <span className="text-small">
              {i === 1
                ? en
                  ? "Next shows the operation"
                  : "Lanjut untuk melihat operasi"
                : en
                  ? "Reveal the result"
                  : "Buka hasil untuk membandingkan"}
            </span>
          ) : w.track === "c" && w.action === "a / b" && i === 0 ? (
            <div className="flex flex-wrap gap-4">
              {v
                .replace(/^(int|double) /, "")
                .split(", ")
                .map((cell) => (
                  <div key={cell} className="bg-surface p-3 text-center pixel">
                    <small>
                      {v.split(" ")[0]} · {cell.split("=")[0]}
                    </small>
                    <strong className="block font-mono text-title">
                      {cell.split("=")[1]}
                    </strong>
                  </div>
                ))}
            </div>
          ) : w.track === "c" && w.action === "a / b" && i === 2 ? (
            <div>
              <div className="mb-2 flex flex-wrap gap-2" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((n) => (
                  <div key={n} className="flex gap-1 bg-surface p-1 pixel">
                    <span className="size-4 bg-teal-400" />
                    <span
                      className={
                        n === 4
                          ? "size-4 border border-dashed"
                          : "size-4 bg-teal-400"
                      }
                    />
                  </div>
                ))}
              </div>
              <Tokens code={v} /> ·{" "}
              {variant
                ? en
                  ? "four pairs and a half"
                  : "empat pasang dan setengah"
                : en
                  ? "four pairs, one left"
                  : "empat pasang, sisa satu"}
            </div>
          ) : i !== 1 && /^\[.*\]$/.test(v) ? (
            <Cells value={v} />
          ) : t === "sql" && i !== 1 ? (
            <table className="w-full bg-surface text-small">
              <tbody>
                {v.split("/").map((row, r) => (
                  <tr className="border-b border-ink" key={r}>
                    {row.split(",").map((x, j) => (
                      <td className="px-1" key={j}>
                        {x}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          ) : t === "git" && i !== 1 && v.includes("·") ? (
            <div className="flex flex-wrap gap-3">
              {v.split("·").map((x, j) => (
                <span className="bg-sky-50 p-1 pixel" key={j}>
                  {["HEAD", "index", "worktree"][j]}
                  <b className="block">{x}</b>
                </span>
              ))}
            </div>
          ) : (
            <Tokens code={v} />
          )}
        </div>
      ))}
    </div>
  );
}
export function Practice({ w }: { w: Walk }) {
  const en = useLocale() === "en";
  const [choice, set] = useState("");
  const answers = [w.end, w.other].sort();
  return (
    <div className="grid gap-3" data-practice="">
      <div className="font-semibold">
        {en ? "Change the input to" : "Ubah masukan menjadi"} <b>{w.variant}</b>
        . {en ? "Choose the result of" : "Pilih hasil dari"}{" "}
        <Tokens code={w.action} />.
      </div>
      <div className="flex flex-wrap gap-3">
        {answers.map((x) => (
          <Button
            key={x}
            className="h-auto min-h-9 max-w-full py-2 font-semibold whitespace-normal"
            size="sm"
            variant={choice === x ? "accent" : "secondary"}
            aria-pressed={choice === x}
            onClick={() => set(x)}
          >
            {x}
          </Button>
        ))}
      </div>
      <div role="status">
        {choice &&
          (choice === w.other ? (
            <>
              <b>{en ? "Correct" : "Tepat"}</b> · {w.variant} → {w.action} →{" "}
              {w.other}. {w.recap[0]}
            </>
          ) : (
            <>
              {en ? "That result belongs to" : "Itu hasil untuk"} {w.start}.{" "}
              {en ? "Try again with" : "Coba lagi dengan"} {w.variant}.
            </>
          ))}
      </div>
    </div>
  );
}
export function Walkthrough({ w }: { w: Walk }) {
  const en = useLocale() === "en";
  const { show } = useToast();
  const { frame, stage, running, still, seek, toggle } = usePlayback(180);
  const summary = frame === 180;
  const variant = frame >= 90;
  const offset = summary ? 89 : frame % 90;
  const step = Math.floor(offset / 30);
  const [output, log] = useState("");
  const generation = useRef(0);
  const rows = [
    variant ? w.variant : w.start,
    w.action,
    variant ? w.other : w.end,
  ];
  function jump(i: number, second = variant, play = false) {
    generation.current++;
    seek((second ? 90 : 0) + [0, 38, 63, 90][i], play);
    if (summary) stage.current?.scrollIntoView?.({ block: "start" });
    log("");
  }
  async function run() {
    const id = ++generation.current;
    try {
      const result = await runJs(rows[0] + "\nconsole.log(" + w.action + ");");
      if (id === generation.current)
        log(result.logs.map((x) => x.text).join("\n"));
    } catch {
      if (id === generation.current)
        log(en ? "Worker unavailable" : "Worker tidak tersedia");
    }
  }
  function print() {
    const win = window.open("", "_blank");
    if (!win) {
      show(
        en ? "Allow pop-ups to print." : "Izinkan jendela baru untuk mencetak.",
      );
      return;
    }
    const d = win.document;
    d.title = w.title;
    d.documentElement.lang = en ? "en" : "id";
    const add = (tag: string, text: string) => {
      const el = d.createElement(tag);
      el.textContent = text;
      d.body.append(el);
      return el;
    };
    add(
      "style",
      "body{font:16px/1.55 system-ui;max-width:42rem;margin:auto;padding:1rem;overflow-wrap:anywhere}section{break-inside:avoid;margin-block:14px}svg{width:100%;display:block;print-color-adjust:exact}p{border:2px solid #1f2040;padding:12px;margin:0}b{display:block;text-align:center}code{white-space:pre-wrap}",
    );
    add("h1", w.title);
    add("div", w.goal);
    for (const [a, b] of [
      [w.start, w.end],
      [w.variant, w.other],
    ]) {
      const section = add("section", "");
      section.append(traceDiagram(d, [a!, w.action, b!], en));
    }
    w.recap.forEach((x) => add("li", x));
    win.focus();
    win.print();
  }
  const live = w.track === "javascript" && w.action.startsWith("(");
  function restart() {
    jump(0, false);
  }
  const view = trace(w, variant, en);
  const position = Math.min(1, Math.max(0, (offset - 9) / 53));
  const changing = step === 1;
  return (
    <Panel
      title={en ? "Offline simulation" : "Simulasi offline"}
      tone="sun"
      meta={
        summary
          ? en
            ? "Comparison"
            : "Perbandingan"
          : (en ? "Example " : "Contoh ") + (variant ? "B" : "A")
      }
      bodyClassName="min-w-0 p-3 sm:p-5"
    >
      <div
        data-walk={w.track}
        className="grid min-w-0 gap-3 text-body [overflow-wrap:anywhere] [&_button]:scroll-mt-44 [&_button]:scroll-mb-56"
      >
        <strong className="text-small">{w.goal}</strong>
        <div ref={stage} className="grid min-w-0 scroll-mt-44 gap-3">
          {summary ? (
            <Comparison w={w} en={en} onPlay={(v) => jump(0, v, true)} />
          ) : (
            <>
              <TraceStage
                s={view}
                track={w.track}
                second={variant}
                progress={position}
                en={en}
              />
              <div aria-hidden="true" className="flex gap-1">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-1.5 flex-1 bg-surface-sunken">
                    <div
                      className="h-full bg-teal-500"
                      style={{
                        width:
                          Math.min(
                            100,
                            Math.max(0, ((frame - i * 30 + 1) * 100) / 30),
                          ) + "%",
                      }}
                    />
                  </div>
                ))}
              </div>
              <div
                className="grid min-h-16 min-w-0 grid-cols-[auto_1fr] items-center gap-3"
                aria-live="polite"
                aria-atomic="true"
              >
                <Buddy action="idle" interactive className="h-14 w-11" />
                <div className="min-w-0">
                  <strong className="block font-pixel text-body-lg">
                    {
                      (en
                        ? ["Input", "Operation", "Result"]
                        : ["Masukan", "Operasi", "Hasil"])[step]
                    }
                  </strong>
                  <div aria-current="step">
                    <Tokens code={rows[step]} />
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={!step && !variant}
                  onClick={() => (step ? jump(step - 1) : jump(2, false))}
                >
                  {en ? "Back" : "Kembali"}
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  data-play=""
                  onClick={() => {
                    generation.current++;
                    log("");
                    toggle();
                  }}
                >
                  {running ? (en ? "Pause" : "Jeda") : en ? "Play" : "Putar"}
                </Button>
                {step === 2 && (
                  <Button
                    size="sm"
                    className="h-auto min-h-9 max-w-full grow whitespace-normal"
                    data-advance=""
                    onClick={() =>
                      variant ? jump(3, true) : jump(0, true, !still && running)
                    }
                  >
                    {variant
                      ? en
                        ? "Compare"
                        : "Bandingkan"
                      : en
                        ? "Trace second input"
                        : "Telusuri masukan kedua"}
                  </Button>
                )}
                <Button
                  data-next=""
                  size="sm"
                  className={step === 2 ? "hidden" : "grow"}
                  disabled={step === 2}
                  onClick={() => jump(step + 1)}
                >
                  {changing
                    ? en
                      ? "Reveal result"
                      : "Buka hasil"
                    : en
                      ? "Next"
                      : "Lanjut"}
                </Button>
              </div>
            </>
          )}
        </div>
        {!summary && step === 2 && !running && (
          <>
            <p className="text-small">{w.recap[0]}</p>
            {live && (
              <>
                <Button onClick={run}>
                  JavaScript · {en ? "Run in worker" : "Jalankan di worker"}
                </Button>
                <output className="font-mono">{output}</output>
              </>
            )}
            {!variant && <Practice w={w} />}
          </>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-ink pt-2">
          <Button size="sm" variant="ghost" data-reset="" onClick={restart}>
            ↺ {en ? "Reset" : "Ulangi"}
          </Button>
          {summary ? (
            <Button size="sm" onClick={() => jump(0, false, true)}>
              {en ? "Replay" : "Putar ulang"}
            </Button>
          ) : (
            <Button
              size="sm"
              variant="soft"
              data-compare=""
              onClick={() => jump(3, true)}
            >
              {en ? "Compare A / B" : "Bandingkan A / B"}
            </Button>
          )}
        </div>
        <details
          onToggle={(event) => {
            if (event.currentTarget.open && running) toggle();
          }}
        >
          <summary className="cursor-pointer font-semibold">
            {en ? "Explore step by step" : "Telusuri tiap langkah"}
          </summary>
          <div className="grid min-w-0 gap-3 pt-3">
            <Board w={w} rows={rows} step={step} variant={variant} />
            <p className="text-small">
              {en
                ? "Use Back and Next to examine the highlighted line. Reveal result shows the output."
                : "Tekan Kembali dan Lanjut untuk menelusuri baris yang disorot. Tekan Buka hasil untuk melihat keluarannya."}
            </p>
            <div className="flex flex-wrap gap-2">
              {[false, true].map((v) => (
                <Button
                  key={String(v)}
                  size="sm"
                  variant="secondary"
                  onClick={() => jump(0, v)}
                >
                  {en ? "Input" : "Masukan"} {v ? "B" : "A"}
                </Button>
              ))}
            </div>
          </div>
        </details>
        <div className="flex flex-wrap gap-2">
          <AskTutor
            title={w.title}
            task={
              summary
                ? [w.start, w.action, w.end, w.variant, w.other].join(" → ")
                : rows.slice(0, step + 1).join(" → ")
            }
          />
          <Button size="sm" variant="secondary" data-notes="" onClick={print}>
            {en ? "Illustrated notes / PDF" : "Catatan bergambar / PDF"}
          </Button>
        </div>
      </div>
    </Panel>
  );
}

function Comparison({
  w,
  en,
  onPlay,
}: {
  w: Walk;
  en: boolean;
  onPlay: (v: boolean) => void;
}) {
  return (
    <div className="grid min-w-0 gap-3" data-comparison="">
      <div className="grid gap-1">
        <b className="font-pixel text-body-lg">
          {en ? "Same operation" : "Operasi yang sama"}
        </b>
        <Tokens code={w.action} />
      </div>
      <div className="grid min-w-0 grid-cols-2 gap-2 sm:gap-4">
        {[false, true].map((second, i) => (
          <div
            key={i}
            className={
              "flex min-w-0 flex-col gap-2 p-2 pixel sm:p-3 " +
              (i ? "bg-sun-50" : "bg-page")
            }
          >
            <strong className="font-pixel text-body-lg">
              {en ? "Input" : "Masukan"} {i ? "B" : "A"}
            </strong>
            <div className="min-w-0 grow">
              <Tokens code={second ? w.variant : w.start} />
            </div>
            {w.preview && (
              <Preview
                markup={w.preview[i + 1]!}
                label={(en ? "Preview " : "Pratinjau ") + (i ? "B" : "A")}
              />
            )}
            <div className="border-t-2 border-ink pt-2 text-small">
              <strong className="block">{en ? "Result" : "Hasil"}</strong>
              <Tokens code={second ? w.other : w.end} />
            </div>
            <Button
              size="sm"
              variant="secondary"
              className="w-full px-1"
              onClick={() => onPlay(second)}
            >
              ▶ {i ? "B" : "A"}
            </Button>
          </div>
        ))}
      </div>
      <p className="text-small">{w.recap[0]}</p>
    </div>
  );
}

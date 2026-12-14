"use client";
import { traceDiagram } from "./traceDiagram";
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
          aria-current={step === i ? "step" : undefined}
          className="grid min-w-0 items-center gap-1 bg-surface p-3 pixel aria-[current=step]:bg-sun-400 sm:grid-cols-[8rem_minmax(0,1fr)]"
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
      {w.preview && (
        <iframe
          title={en ? "Visual comparison" : "Perbandingan visual"}
          sandbox=""
          className="h-36 w-full bg-white pixel"
          srcDoc={
            '<meta http-equiv="Content-Security-Policy" content="default-src &apos;none&apos;; style-src &apos;unsafe-inline&apos;"><style>body{font:16px system-ui;color:#1f2040;margin:12px;overflow-wrap:anywhere}</style>' +
            w.preview[step < 2 && t === "css" ? 0 : variant ? 2 : 1]
          }
        />
      )}
    </div>
  );
}
export function Practice({ w }: { w: Walk }) {
  const en = useLocale() === "en";
  const [choice, set] = useState("");
  const answers = [w.end, w.other].sort();
  return (
    <div className="grid gap-3" data-practice="">
      <div>
        {en ? "Change the input to" : "Ubah masukan menjadi"} <b>{w.variant}</b>
        . {en ? "Choose the result of" : "Pilih hasil dari"}{" "}
        <Tokens code={w.action} />.
      </div>
      <div className="flex flex-wrap gap-3">
        {answers.map((x) => (
          <Button
            key={x}
            className="h-auto min-h-9 max-w-full py-2 whitespace-normal"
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
  const [step, move] = useState(0),
    [variant, change] = useState(false),
    [output, log] = useState("");
  const generation = useRef(0);
  const rows = [
    variant ? w.variant : w.start,
    w.action,
    variant ? w.other : w.end,
  ];
  function jump(i: number) {
    generation.current++;
    move(i);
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
  return (
    <Panel
      title={en ? "Worked example" : "Contoh bertahap"}
      tone="sky"
      meta={String(step + 1) + " / 3"}
      bodyClassName="min-w-0"
    >
      <div
        data-walk={w.track}
        className="grid min-w-0 gap-4 text-body [overflow-wrap:anywhere] [&_button]:scroll-mt-44 [&_button]:scroll-mb-56"
      >
        <strong>{w.goal}</strong>
        <div>
          {en
            ? "Press Next to highlight the operation, then Reveal result to see its effect."
            : "Tekan Lanjut untuk menyorot operasi, lalu Buka hasil untuk melihat dampaknya."}{" "}
          <b>{en ? "Simulation" : "Simulasi"}</b>
        </div>
        <div aria-live="polite">
          <Board w={w} rows={rows} step={step} variant={variant} />
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            size="sm"
            variant="secondary"
            disabled={!step}
            onClick={() => jump(step - 1)}
          >
            {en ? "Back" : "Kembali"}
          </Button>
          <Button
            data-next=""
            size="sm"
            disabled={step === 2}
            onClick={() => jump(step + 1)}
          >
            {step === 1
              ? en
                ? "Reveal result"
                : "Buka hasil"
              : en
                ? "Next"
                : "Lanjut"}
          </Button>
          <Button
            size="sm"
            variant="soft"
            data-reset=""
            onClick={() => {
              jump(0);
              change(false);
            }}
          >
            {en ? "Reset" : "Ulangi"}
          </Button>
        </div>
        {step === 2 && (
          <>
            <p>{w.recap[0]}</p>
            {live && (
              <>
                <Button onClick={run}>
                  JavaScript · {en ? "Run in worker" : "Jalankan di worker"}
                </Button>
                <output className="font-mono">{output}</output>
              </>
            )}
            {!variant && <Practice w={w} />}
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                jump(0);
                change(!variant);
              }}
            >
              {variant
                ? en
                  ? "First input"
                  : "Masukan awal"
                : en
                  ? "Trace second input"
                  : "Telusuri masukan kedua"}
            </Button>
          </>
        )}
        <div className="flex flex-wrap gap-3">
          <AskTutor
            title={w.title}
            task={rows.slice(0, step + 1).join(" → ")}
          />
          <Button size="sm" variant="secondary" data-notes="" onClick={print}>
            {en ? "Illustrated notes / PDF" : "Catatan bergambar / PDF"}
          </Button>
        </div>
      </div>
    </Panel>
  );
}

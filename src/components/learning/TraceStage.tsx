import { memo, type ReactNode } from "react";
import { Sprite } from "@/components/illustrations/Sprite";
import { useProgress } from "@/lib/progress/store";
import { TechIcon } from "@/components/shell/TechIcon";
import type { Trace } from "./trace";

type StageProps = { s: Trace; progress: number; en: boolean };
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const at = (p: number, n: number) =>
  Math.max(0, Math.min(n - 1, Math.floor(p * n)));

function Tile({
  active,
  dim,
  children,
  label,
  lift = 0,
}: {
  active?: boolean;
  dim?: boolean;
  children: ReactNode;
  label?: string;
  lift?: number;
}) {
  return (
    <div
      className={
        "grid max-w-full min-w-0 justify-items-center gap-1 " +
        (dim ? "opacity-50" : "")
      }
      style={{ transform: "translateY(" + Math.round(lift) + "px)" }}
    >
      {label && (
        <span className="text-xs font-semibold text-[#c3dcff]">{label}</span>
      )}
      <div
        className={
          "max-w-full min-w-9 border-2 px-2 py-1.5 text-center font-mono text-sm font-bold whitespace-pre-wrap " +
          (active
            ? "border-[#fff3ab] bg-[#ffd254] text-[#20213e] shadow-[0_4px_#bf7931]"
            : "border-[#6881b2] bg-[#344872] text-white shadow-[0_4px_#14213b]")
        }
      >
        {children}
      </div>
    </div>
  );
}

function Slots({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-wrap items-center justify-center gap-x-2 gap-y-4 py-3">
      {children}
    </div>
  );
}

function Table({ s, progress, en }: StageProps) {
  const { values, output, op } = s;
  const end = output.split("/");
  const scans = values.slice(1);
  const current = at(clamp(progress * 1.42), scans.length);
  const sum = op.includes("SUM(");
  const group = op.includes("GROUP BY");
  const join = op.includes("JOIN");
  function retained(row: string) {
    if (sum) return row !== "NULL";
    if (group) return true;
    if (join) return row === values.at(-1);
    if (op.startsWith("UPDATE")) return row.startsWith("1,");
    if (op.startsWith("INSERT")) return output.includes("error");
    return end
      .slice(1)
      .includes(row.split(",")[values[0].split(",").indexOf(end[0])]);
  }
  const grid = (rows: string[], source: boolean) => (
    <div className="min-w-0">
      <div className="mb-1 text-center text-xs font-bold text-[#bcdbff]">
        {source ? (en ? "Source" : "Sumber") : en ? "Result" : "Hasil"}
      </div>
      <table className="mx-auto w-full table-fixed border-collapse font-mono text-xs sm:text-sm">
        <tbody>
          {rows.map((row, i) => {
            const header = !i || (join && row === "b.id");
            const seen = source && progress > 0 && i - 1 <= current;
            return (
              <tr
                key={i}
                className={
                  header
                    ? "bg-[#465987]"
                    : seen && retained(row)
                      ? "bg-[#98efc1] text-[#19223b]"
                      : seen
                        ? "opacity-60"
                        : "bg-[#29365f]"
                }
                style={{
                  outline:
                    seen && i === current + 1 && progress < 0.76
                      ? "2px solid #ffd254"
                      : undefined,
                }}
              >
                {row.split(",").map((x, j) => (
                  <td
                    key={j}
                    className="border border-[#667cab] p-1 text-center"
                  >
                    {x}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
  return (
    <div className="grid w-full min-w-0 grid-cols-[1fr_auto_1fr] items-center gap-2">
      {grid(values, true)}
      <span className="font-bold text-[#ffd254]">→</span>
      {progress >= 0.74 ? (
        grid(end, false)
      ) : (
        <div className="text-center font-mono text-sm">
          {sum
            ? "Σ " +
              scans
                .slice(0, progress === 0 ? 0 : current + 1)
                .reduce((n, v) => n + (Number(v) || 0), 0)
            : group
              ? ["A", "B"]
                  .map(
                    (key) =>
                      key +
                      " × " +
                      scans
                        .slice(0, progress === 0 ? 0 : current + 1)
                        .filter((v) => v === key).length,
                  )
                  .join(" · ")
              : "…"}
        </div>
      )}
    </div>
  );
}

export const Preview = memo(function Preview({
  markup,
  label,
}: {
  markup: string;
  label: string;
}) {
  return (
    <iframe
      title={label}
      sandbox=""
      tabIndex={-1}
      className="block h-32 w-full bg-white text-ink"
      srcDoc={
        '<meta http-equiv="Content-Security-Policy" content="default-src &apos;none&apos;; style-src &apos;unsafe-inline&apos;"><style>body{font:16px system-ui;color:#1f2040;margin:12px;overflow-wrap:anywhere}img,video,iframe{max-width:100%}</style>' +
        markup
      }
    />
  );
});

function Git({ s, progress: p }: StageProps) {
  const { values, output, op } = s;
  const next = output.split("·"),
    target = next.findIndex((v, i) => v !== values[i]);
  const from =
    op.startsWith("git commit") || op.startsWith("git restore")
      ? 1
      : op.startsWith("git stash")
        ? 0
        : 2;
  const cursor =
    next.length === 3
      ? from + (target - from) * clamp((p - 0.1) * 1.6)
      : op.endsWith("--cached")
        ? clamp(p * 1.6)
        : 1 + clamp(p * 1.6);
  return (
    <div className="relative w-full">
      <div
        className="absolute top-0 h-1 w-1/3 bg-[#ffd254]"
        style={{ left: (cursor * 100) / 3 + "%" }}
      />
      <div className="grid grid-cols-3 gap-2 pt-4">
        {values.map((v, i) => (
          <Tile
            key={i}
            active={
              p > 0.67 && next.length === 3
                ? next[i] !== v
                : i === Math.round(cursor)
            }
            label={["HEAD", "index", "worktree"][i]}
          >
            {p > 0.67 && next.length === 3 ? next[i] : v}
          </Tile>
        ))}
      </div>
      <div className="mt-4 text-center font-mono text-[#98efc1]">
        {p > 0.72 && next.length !== 3 ? output : op}
      </div>
    </div>
  );
}

function ArrayStage({ s, progress: p }: StageProps) {
  const { kind, values, focus, op, output } = s;
  const pos = at(p, values.length);
  const stop = kind === "break" && focus >= 0 ? Math.min(focus, pos) : pos;
  const selected =
    kind === "max"
      ? values.indexOf(
          String(Math.max(...values.slice(0, pos + 1).map(Number))),
        )
      : focus;
  const calc = kind === "sum" || kind === "product";
  const stack = kind === "stack",
    remove = stack || kind === "line";
  const used = values.slice(0, p === 0 ? 0 : stop + 1);
  const total = used.reduce(
    (n, v) =>
      kind === "sum"
        ? n + Number(v) * (op.includes("x*2") ? 2 : 1)
        : n * Number(v),
    kind === "sum" ? 0 : 1,
  );
  return (
    <div className="grid min-w-0 gap-1">
      {values.length === 0 && <div className="text-center font-mono">[ ]</div>}
      <div
        className={
          "flex items-center justify-center gap-2 py-3 " +
          (stack ? "flex-col-reverse" : "flex-wrap")
        }
      >
        {values.map((v, i) => {
          const dup =
            kind === "unique" && values.indexOf(v) !== i && i <= pos && p > 0;
          const indexed =
            kind === "cells" || kind === "chars" || kind === "append";
          const on =
            op === "s[1:4]"
              ? i >= 1 && i < 4 && p > 0 && i <= pos
              : kind === "max"
                ? i === selected
                : focus !== -1
                  ? i === focus && p > 0.24
                  : i === stop;
          const lift =
            remove && i === focus
              ? -14 * clamp((p - 0.45) * 3)
              : kind === "append" && i === focus
                ? -12 * (1 - p)
                : on
                  ? -4
                  : 0;
          return (
            <Tile
              key={i}
              active={on && !dup}
              lift={lift}
              dim={
                dup ||
                (kind === "break" && i > stop) ||
                (kind === "append" && i === focus && p < 0.5)
              }
              label={
                indexed
                  ? "[" + i + "]"
                  : kind === "ascii"
                    ? String.fromCharCode(Number(v))
                    : undefined
              }
            >
              {dup ? (
                <s>{v}</s>
              ) : kind === "append" && i === focus && p < 0.5 ? (
                "·"
              ) : v === " " ? (
                "␣"
              ) : (
                v
              )}
            </Tile>
          );
        })}
      </div>
      <div className="min-h-5 text-center font-mono text-sm text-[#98efc1]">
        {calc
          ? s.title + " = " + total
          : kind === "unique"
            ? "Set · " + new Set(used).size
            : kind === "max"
              ? "max = " + values[selected]
              : kind === "break" && pos >= focus && focus >= 0
                ? "break"
                : p >= 0.82
                  ? output
                  : kind === "chars"
                    ? used.join("")
                    : ""}
      </div>
    </div>
  );
}

function Blocks({ s, progress: p }: StageProps) {
  const { kind, values, focus } = s;
  const n = values.length;
  const cols =
    kind === "grid"
      ? Math.sqrt(n)
      : kind === "capacity"
        ? 4
        : kind === "remainder"
          ? focus
          : 2;
  const filled =
    kind === "capacity" ? focus + (p > 0.62 ? 1 : 0) : Math.floor(n * p);
  return (
    <div className="flex items-center justify-center gap-5">
      <div
        className="grid gap-1"
        style={{ gridTemplateColumns: "repeat(" + cols + ", 1fr)" }}
      >
        {values.map((_, i) => (
          <div
            key={i}
            className={
              "size-4 border border-[#8ba3d2] " +
              (i >= filled
                ? "bg-[#344872]"
                : (kind === "capacity" && i === focus) ||
                    (i >= n - (n % cols) && kind !== "capacity")
                  ? "bg-[#ffd254]"
                  : "bg-[#88e9b5]")
            }
            style={{
              visibility:
                kind === "capacity" && n === focus * 2 && p < 0.38 && i >= focus
                  ? "hidden"
                  : "visible",
            }}
          />
        ))}
      </div>
      <b className="font-mono text-[#ffd254]">
        {kind === "capacity"
          ? filled + " / " + (n === focus * 2 && p < 0.38 ? focus : n)
          : kind === "grid"
            ? filled + " / " + n
            : Math.floor(filled / cols) +
              " × " +
              cols +
              " + " +
              (filled % cols)}
      </b>
    </div>
  );
}

function Machine({ s, progress: p, en }: StageProps) {
  const avatar = useProgress((state) => state.avatar);
  const print = s.kind === "print";
  const error = /Exception|Error|E0[0-9]/i.test(s.output);
  const distance = clamp((p - 0.04) * 2);
  const text = s.output.slice(
    0,
    Math.ceil(clamp((p - 0.48) * 2.5) * s.output.length),
  );
  return (
    <div className="mx-auto grid w-full max-w-lg min-w-0 grid-cols-[minmax(0,1fr)_12%_minmax(0,1.15fr)] items-center gap-1">
      <div className="flex min-w-0 flex-col items-center gap-2">
        <div className="font-pixel text-[#cce2ff]">
          {print
            ? en
              ? "Arguments"
              : "Argumen"
            : s.kind === "object"
              ? en
                ? "Object"
                : "Objek"
              : en
                ? "Input"
                : "Masukan"}
        </div>
        <div className="flex max-w-full min-w-0 flex-wrap justify-center gap-1.5">
          {(print ? s.values : [s.input]).map((v, i) => (
            <Tile
              key={i}
              active={p < 0.5 && i === at(distance, s.values.length)}
            >
              {v}
            </Tile>
          ))}
        </div>
        <div
          className="relative mt-1 h-10 w-full border-b-4 border-[#75bf56]"
          aria-hidden="true"
        >
          <Sprite
            avatar={avatar}
            pose={
              p > 0.82
                ? "happy"
                : distance === 1
                  ? "point"
                  : distance === 0
                    ? "idle"
                    : Math.floor(distance * 10) % 2
                      ? "carry1"
                      : "carry2"
            }
            className="absolute bottom-0 h-10 w-8"
            style={{
              left: "calc(" + distance * 88 + "% - " + distance * 26 + "px)",
            }}
          />
        </div>
      </div>
      <div
        className="relative border-t-2 border-dashed border-[#86a4ba]"
        aria-hidden="true"
      >
        <span
          style={{ left: Math.round(clamp((p - 0.25) * 4) * 80) + "%" }}
          className="absolute -top-3 text-[#ffe594]"
        >
          ▶
        </span>
      </div>
      <div className="grid min-w-0 justify-items-center">
        <div className="min-h-24 w-full border-4 border-[#9aabc9] bg-[#13182c] px-2 py-1 shadow-[0_4px_#5a6581]">
          <div className="mb-2 flex items-center gap-1 border-b border-[#485577] pb-1 font-pixel text-[#b8dfff]">
            {print ? "Console" : en ? "Result" : "Hasil"}
            <span
              className={
                "ml-auto size-1.5 " +
                (p < 0.5
                  ? "bg-[#ffd254]"
                  : error
                    ? "bg-[#ff918a]"
                    : "bg-[#a1e69e]")
              }
            />
          </div>
          <span
            className={
              "font-mono font-bold whitespace-pre-wrap " +
              (error ? "text-[#ff9d91]" : "text-[#a6f4c4]")
            }
          >
            {text}
          </span>
          <span className="ml-1 inline-block h-3 w-2 bg-[#ffd254]" />
        </div>
        <div className="h-2 w-7 bg-[#8495b1]" />
        <div className="h-1 w-16 bg-[#b1c5de]" />
      </div>
    </div>
  );
}
function Pipeline({ s, progress: p, en }: StageProps) {
  const { kind, values, input, output } = s;
  const cursor = at(p, values.length);
  const bad =
    /^(TS\d+|E0\d|Err|error|.+Exception|404|500|ENOENT|redirect|fail|conflict)/i.test(
      output,
    );
  if (kind === "steps" && values.length === 1)
    return (
      <Slots>
        <Tile active={p < 0.5}>{input}</Tile>
        <span className="text-[#ffd254]">{p < 0.4 ? "?" : "→"}</span>
        <Tile label={en ? "Iterations" : "Iterasi"} active={p >= 0.5}>
          {p > 0.53 ? "0" : "…"}
        </Tile>
        <Tile active={p > 0.76}>{p > 0.76 ? output : "…"}</Tile>
      </Slots>
    );
  if (kind === "network")
    return (
      <div className="grid w-full grid-cols-[1fr_25%_1fr] items-center gap-2">
        <Tile label="Client" active={p < 0.4 || p > 0.84}>
          {p > 0.84 ? output : input}
        </Tile>
        <div className="relative h-1 bg-[#8da9c8]">
          <span
            className="absolute -top-2.5 font-mono font-bold text-[#ffd254]"
            style={{ left: Math.round((1 - Math.abs(p * 2 - 1)) * 80) + "%" }}
          >
            {p < 0.5 ? "▶" : "◀"}
          </span>
        </div>
        <Tile label="Server" active={p >= 0.4 && p <= 0.84}>
          {p > 0.56 ? output : "{ }"}
        </Tile>
      </div>
    );
  if (kind === "swap")
    return (
      <div className="flex justify-center gap-6">
        {values.map((x, i) => (
          <div key={i} className="w-16 text-center">
            <b>{i ? "y" : "x"}</b>
            <div
              style={{
                transform:
                  "translate(" +
                  Math.round((i ? -1 : 1) * 88 * p) +
                  "px," +
                  Math.round((i ? 1 : -1) * 19 * Math.sin(Math.PI * p)) +
                  "px)",
              }}
            >
              <Tile active={i === 0}>{x}</Tile>
            </div>
          </div>
        ))}
      </div>
    );
  if (kind === "types" || kind === "branch") {
    const gate = kind === "types" ? "TS" : "?";
    return (
      <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-3">
        <Tile label={en ? "Value" : "Nilai"} active={p < 0.32}>
          {input}
        </Tile>
        <div className="relative size-10 rotate-45 border-2 border-[#ffe394] bg-[#ffcf50]">
          <b className="grid h-full -rotate-45 place-items-center font-mono text-[#172039]">
            {p > 0.68
              ? bad
                ? "×"
                : "→"
              : kind === "types" &&
                  s.title !== "Type check" &&
                  s.title !== "Pemeriksaan tipe"
                ? "T"
                : gate}
          </b>
          <div
            className="absolute -left-2 w-14 border-t-2 border-white"
            style={{ top: clamp(p * 1.3) * 100 + "%" }}
          />
        </div>
        <Tile label={en ? "Result" : "Hasil"} active={p > 0.62}>
          {p > 0.62 ? output : "…"}
        </Tile>
      </div>
    );
  }
  if (kind === "register" || kind === "object" || kind === "print")
    return <Machine s={s} progress={p} en={en} />;
  const items = kind === "refs" && p > 0.65 ? output.split(" → ") : values;
  return (
    <Slots>
      {items.map((v, i) => (
        <div className="flex max-w-full min-w-0 items-center gap-2" key={i}>
          {i > 0 && (
            <span className="text-[#9bb8df]">
              {kind === "refs" ? "━" : "→"}
            </span>
          )}
          <Tile
            active={i === at(p, items.length)}
            lift={i === cursor ? -4 : 0}
            dim={i > at(p, items.length)}
            label={
              kind === "refs" ? "●" : kind === "state" ? "#" + i : undefined
            }
          >
            {kind === "links" && i === 1 && p < 0.35 ? "+" : v}
          </Tile>
        </div>
      ))}
    </Slots>
  );
}

function BrowserStage({
  s,
  progress: p,
  en,
  second,
  track,
}: StageProps & { second: boolean; track: string }) {
  const html = s.values[second ? 2 : 1];
  const hasBaseline = track === "css";
  const label = en ? "Visual comparison" : "Perbandingan visual";
  const width = clamp((p - 0.12) / 0.74) * 100;
  return (
    <div className="relative min-w-0 overflow-hidden bg-white">
      <Preview markup={html} label={label} />
      {p < 0.86 && (
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{ clipPath: "inset(0 0 0 " + width + "%)" }}
        >
          {hasBaseline ? (
            <Preview
              markup={s.values[0]}
              label={en ? "Unstyled" : "Tanpa gaya"}
            />
          ) : (
            <div className="grid h-full items-center bg-[#243760] px-4 py-2 font-mono text-sm text-[#acecc6]">
              {s.input}
            </div>
          )}
        </div>
      )}
      {p > 0.12 && p < 0.86 && (
        <div
          className="absolute inset-y-0 border-l-4 border-[#ffce54]"
          style={{ left: width + "%" }}
        />
      )}
    </div>
  );
}

export function TraceStage({
  s,
  progress,
  en,
  track,
  second,
}: { track: string; second: boolean } & StageProps) {
  const props = { s, progress, en };
  const k = s.kind;
  return (
    <div
      data-stage={k}
      className="min-w-0 overflow-hidden bg-[#1f2040] text-[#fffaf0] pixel"
    >
      <div className="flex min-w-0 items-center justify-between gap-2 border-b-2 border-[#637599] bg-[#33456b] px-3 py-1 font-pixel">
        <span className="flex min-w-0 items-center gap-2">
          <TechIcon track={track} size={24} />
          <span className="truncate">{s.title}</span>
        </span>
        <span className="flex gap-1" aria-hidden="true">
          {["#ff9283", "#ffd654", "#85e9af"].map((c) => (
            <i key={c} className="size-2" style={{ background: c }} />
          ))}
        </span>
      </div>
      <div
        className="relative grid min-h-36 min-w-0 items-center overflow-hidden p-3"
        style={{
          backgroundImage: "radial-gradient(#38476c 1px,transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      >
        {k === "web" ? (
          <BrowserStage {...props} second={second} track={track} />
        ) : k === "sql" ? (
          <Table {...props} />
        ) : k === "index" ? (
          <Git {...props} />
        ) : ["grid", "capacity", "pairs", "remainder"].includes(k) ? (
          <Blocks {...props} />
        ) : [
            "stack",
            "line",
            "sum",
            "product",
            "unique",
            "max",
            "cells",
            "chars",
            "append",
            "break",
            "ascii",
          ].includes(k) ? (
          <ArrayStage {...props} />
        ) : (
          <Pipeline {...props} />
        )}
      </div>
    </div>
  );
}

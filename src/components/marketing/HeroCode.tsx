import { Panel } from "@/components/ui/Panel";

// Token colors mirror the Shiki theme (src/lib/shiki-theme.ts).
const K = "text-coral-700"; // keyword
const S = "text-teal-700"; // string
const N = "text-sun-700"; // number
const F = "text-sky-700"; // function
const P = "text-secondary"; // punctuation and names

const LINES: [string, string][][] = [
  [[K, "const "], [P, "nama = "], [S, '"kamu"'], [P, ";"]],
  [[K, "const "], [P, "hari = "], [N, "1"], [P, ";"]],
  [],
  [[P, "console."], [F, "log"], [P, "("], [S, "`Halo, ${nama}!`"], [P, ");"]],
  [[P, "console."], [F, "log"], [P, "("], [S, "`Hari ke-${hari} belajar ngoding.`"], [P, ");"]],
];

/** The hero's picture is the product itself: a small program and what it prints. */
export function HeroCode() {
  return (
    <Panel file="halo.js" tone="sun" meta={<span className="text-teal-700">● siap dijalankan</span>} bodyClassName="p-0">
      <pre aria-label="Contoh kode JavaScript" className="overflow-x-auto py-5 font-mono text-code">
        {LINES.map((line, i) => (
          <div key={i} className="flex">
            <span aria-hidden="true" className="w-12 shrink-0 pr-4 text-right text-muted select-none">
              {i + 1}
            </span>
            <code className="pr-5 text-primary">
              {line.map(([c, t], j) => (
                <span key={j} className={c}>
                  {t}
                </span>
              ))}
            </code>
          </div>
        ))}
      </pre>
      <div className="border-t border-border bg-page px-5 py-4 font-mono text-code">
        <p className="mb-2 text-tiny text-muted">{"// keluaran"}</p>
        <p>
          <span className="text-muted">› </span>Halo, kamu!
        </p>
        <p>
          <span className="text-muted">› </span>Hari ke-1 belajar ngoding.
          <span aria-hidden="true" className="ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-blink bg-teal-700" />
        </p>
      </div>
    </Panel>
  );
}

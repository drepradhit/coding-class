import { Rich } from "@/components/exercise/Rich";
import { getMessages } from "@/lib/i18n/server";
import { createShell, pretty, run, type Tree } from "@/lib/terminal/shell";

/** Runs the commands in the practice terminal, so the printed result always matches what learners get. */
export async function Run({ cmd, before = "", files = {} }: { cmd: string; before?: string; files?: Tree }) {
  const m = await getMessages();
  let shell = createShell(files);
  for (const line of before.split("\n").filter(Boolean)) shell = run(shell, line).shell;
  const shown = [];
  for (const line of cmd.split("\n")) {
    const r = run(shell, line, m.terminal);
    shown.push({ line, cwd: pretty(shell.cwd), lines: r.lines });
    shell = r.shell;
  }
  return (
    <div
      role="group"
      aria-label={m.lab.output}
      tabIndex={0}
      className="my-6 overflow-x-auto bg-code-bg px-4 py-3 font-mono text-[14px] leading-relaxed text-on-dark pixel"
    >
      {shown.map(({ line, cwd, lines }, i) => (
        <div key={i} className="[&+&]:mt-3">
          <p className="m-0! [overflow-wrap:anywhere] whitespace-pre-wrap">
            <span className="text-teal-300">
              {cwd} <span className="text-sun-400 select-none">$</span>
            </span>{" "}
            <b>{line}</b>
          </p>
          {lines.map((l, k) =>
            l.kind === "help" ? (
              <p key={k} className="my-1! border-l-4 border-coral-500 bg-surface px-3 py-2 font-sans text-small text-ink">
                <b>{m.lab.why}</b> <Rich text={l.text} />
              </p>
            ) : (
              <p key={k} className={`m-0! min-h-[1lh] [overflow-wrap:anywhere] whitespace-pre-wrap ${l.kind === "error" ? "text-code-tag" : ""}`}>
                {l.text}
              </p>
            ),
          )}
        </div>
      ))}
    </div>
  );
}

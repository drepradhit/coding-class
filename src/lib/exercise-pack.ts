import { defineExercise, type DomCheck, type DoStep } from "./exercise";
import type { Tree } from "./terminal/shell";
import type { Check as LabCheck } from "./terminal/steps";

type Opt = [text: string, explain: string];
const trackOf = (id: string) => (id.startsWith("mulai-ngoding-") ? "mulai-ngoding" : id.split("-")[0]!);
type Text = { title: string; prompt: string; hint: string; code?:string; lines?:string[]; explain?: string };

export function quiz(id: string, correct: number, idText: Text & { options: Opt[] }, en: Text & { options: Opt[] }) {
  return defineExercise({
    id,
    track: trackOf(id),
    type: "quiz",
    title: idText.title,
    prompt: idText.prompt,
    hint: idText.hint,
    explain: idText.explain,
    options: idText.options.map(([text, explain], i) => ({ text, explain, correct: i === correct })),
    en: { title: en.title, prompt: en.prompt, hint: en.hint, explain: en.explain, options: en.options.map(([text, explain]) => ({ text, explain })) },
  });
}

type Both = readonly [id: string, en: string];
/** A two-language quiz. The first option is the right one; the page shuffles them. */
export function ask(id: string, title: Both, prompt: Both, hint: Both, options: readonly [text: Both, why: Both][]) {
  const at = (i: 0 | 1) => ({ title: title[i], prompt: prompt[i], hint: hint[i], explain: options[0]![1][i], options: options.map(([text, why]): Opt => [text[i], why[i]]) });
  return quiz(id, 0, at(0), at(1));
}

type Say = readonly [title: Both, prompt: Both, hint: Both, explain: Both];
const say = ([title, prompt, hint, explain]: Say, i: 0 | 1) => ({ title: title[i], prompt: prompt[i], hint: hint[i], explain: explain[i] });
/** Two-language fill-in; one string is used for both languages. */
export const gap = (id: string, text: Say, code: Both | string, answers: string[][]) =>
  typeof code === "string" ? blank(id, code, answers, say(text, 0), say(text, 1)) : blank(id, code[0], answers, say(text, 0), { ...say(text, 1), code: code[1] });
/** Two-language ordering; list both languages when the lines hold words people read. */
export const order = (id: string, text: Say, lines: string[], en?: string[]) => arrange(id, lines, say(text, 0), { ...say(text, 1), ...(en && { lines: en }) });

export type LabStep = readonly [text: Both, check: LabCheck[], hints: readonly [Both, Both, Both], solution: string];
/** Two-language terminal lab. `setup` commands run before the learner starts. */
export function terminal(id: string, text: Say, steps: LabStep[], { files = {}, setup }: { files?: Tree; setup?: string[] } = {}) {
  const at = (i: 0 | 1) => steps.map(([line, , hints]) => ({ text: line[i], hints: [hints[0][i], hints[1][i], hints[2][i]] as [string, string, string] }));
  return defineExercise({
    id,
    track: trackOf(id),
    type: "terminal",
    ...say(text, 0),
    files,
    setup,
    steps: at(0).map((s, i) => ({ ...s, check: steps[i]![1], solution: steps[i]![3] })),
    en: { ...say(text, 1), steps: at(1) },
  });
}

export function blank(id: string, code: string, answers: string[][], idText: Text, en: Text) {
  return defineExercise({ id, track: trackOf(id), type: "fill-blank", code, answers, ...idText, en });
}

export function arrange(id: string, lines: string[], idText: Text, en: Text) {
  return defineExercise({ id, track: trackOf(id), type: "parsons", lines, ...idText, en });
}

type Check = { call: string; expect: unknown } | { do?: DoStep[]; dom: DomCheck };

export function challenge(
  id: string,
  runner: "js" | "html" | "python" | "react",
  code: { starter: string; solution: string; checks: Check[]; input?: string[] },
  idText: Text & { tests: string[] },
  en: Text & { tests: string[] },
) {
  const tests = code.checks.map((c, i) => ({ name: idText.tests[i]!, ...c }));
  return defineExercise({
    id,
    track: trackOf(id),
    type: "code-challenge",
    runner,
    starter: code.starter,
    solution: code.solution,
    input: code.input,
    tests,
    title: idText.title,
    prompt: idText.prompt,
    hint: idText.hint,
    explain: idText.explain,
    en,
  } as Parameters<typeof defineExercise>[0]);
}

/** Two-language HTML task, checked against the rendered page. The code itself is shared, so keep its words neutral. */
export function build(id: string, text: Say, starter: string, solution: string, tests: readonly [name: Both, dom: DomCheck][]) {
  return challenge(
    id,
    "html",
    { starter, solution, checks: tests.map(([, dom]) => ({ dom })) },
    { ...say(text, 0), tests: tests.map(([name]) => name[0]) },
    { ...say(text, 1), tests: tests.map(([name]) => name[1]) },
  );
}

/** Two-language React task: one App.jsx. Tests run in order on the same page; `steps` are done before the check. */
export function component(id: string, text: Say, starter: string, solution: string, tests: readonly [name: Both, dom: DomCheck, steps?: DoStep[]][]) {
  return challenge(
    id,
    "react",
    { starter, solution, checks: tests.map(([, dom, steps]) => ({ dom, do: steps })) },
    { ...say(text, 0), tests: tests.map(([name]) => name[0]) },
    { ...say(text, 1), tests: tests.map(([name]) => name[1]) },
  );
}

/** Two-language JavaScript task. Each `call` runs after the learner's code, in the same scope, in the order listed. */
export function solve(id: string, text: Say, starter: string, solution: string, tests: readonly [name: Both, call: string, expect: unknown][]) {
  return challenge(
    id,
    "js",
    { starter, solution, checks: tests.map(([, call, expect]) => ({ call, expect })) },
    { ...say(text, 0), tests: tests.map(([name]) => name[0]) },
    { ...say(text, 1), tests: tests.map(([name]) => name[1]) },
  );
}

/** Two-language Python task. Each `call` is an expression that runs after the learner's code; `output` is what it printed. */
export function script(id: string, text: Say, starter: string, solution: string, tests: readonly [name: Both, call: string, expect: unknown][], input?: string[]) {
  return challenge(
    id,
    "python",
    { starter, solution, input, checks: tests.map(([, call, expect]) => ({ call, expect })) },
    { ...say(text, 0), tests: tests.map(([name]) => name[0]) },
    { ...say(text, 1), tests: tests.map(([name]) => name[1]) },
  );
}

const SQL_TESTS = {
  columns: ["Kolomnya sesuai", "The columns match"],
  rows: ["Barisnya sesuai", "The rows match"],
  order: ["Urutannya sesuai", "The order matches"],
  data: ["Isi tabel sesudahnya sesuai", "The table is right afterwards"],
} as const;
/** Two-language SQL task: the answer must give the same table as `solution`, or leave the same data behind when `after` is given. */
export function query(id: string, text: Say, starter: string, solution: string, after?: string) {
  const checks = after ? (["data"] as const) : /\border by\b/i.test(solution) ? (["columns", "rows", "order"] as const) : (["columns", "rows"] as const);
  return defineExercise({
    id,
    track: trackOf(id),
    type: "code-challenge",
    runner: "sql",
    starter,
    solution,
    after,
    ...say(text, 0),
    tests: checks.map((check) => ({ check, name: SQL_TESTS[check][0] })),
    en: { ...say(text, 1), tests: checks.map((check) => SQL_TESTS[check][1]) },
  });
}

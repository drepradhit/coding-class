import { defineExercise, type DomCheck } from "./exercise";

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
    options: idText.options.map(([text, explain], i) => ({ text, explain, correct: i === correct })),
    en: { title: en.title, prompt: en.prompt, hint: en.hint, options: en.options.map(([text, explain]) => ({ text, explain })) },
  });
}

export function blank(id: string, code: string, answers: string[][], idText: Text, en: Text) {
  return defineExercise({ id, track: trackOf(id), type: "fill-blank", code, answers, ...idText, en });
}

export function arrange(id: string, lines: string[], idText: Text, en: Text) {
  return defineExercise({ id, track: trackOf(id), type: "parsons", lines, ...idText, en });
}

type Check = { call: string; expect: unknown } | { dom: DomCheck };

export function challenge(
  id: string,
  runner: "js" | "html",
  code: { starter: string; solution: string; checks: Check[] },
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
    tests,
    title: idText.title,
    prompt: idText.prompt,
    hint: idText.hint,
    explain: idText.explain,
    en,
  } as Parameters<typeof defineExercise>[0]);
}

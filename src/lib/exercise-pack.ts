import { defineExercise, type DomCheck } from "./exercise";

// Compact authoring for course packs: each exercise written once per language, side by side.
type Opt = [text: string, explain: string];
/** The id prefix is the track; "mulai-ngoding" is the one track whose slug has a dash. */
const trackOf = (id: string) => (id.startsWith("mulai-ngoding-") ? "mulai-ngoding" : id.split("-")[0]!);
/** `explain`: shown after a right answer (quizzes use the right option's explain instead). */
type Text = { title: string; prompt: string; hint: string; code?:string; lines?:string[]; explain?: string };

/** Quiz with four options; `correct` is the index of the right one (same in both languages). */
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

/** Fill-in-the-blank: `code` marks blanks as [[0]], [[1]]…; `answers[i]` lists accepted answers. */
export function blank(id: string, code: string, answers: string[][], idText: Text, en: Text) {
  return defineExercise({ id, track: trackOf(id), type: "fill-blank", code, answers, ...idText, en });
}

/** Arrange the code: `lines` in the solved order; learners get them shuffled. */
export function arrange(id: string, lines: string[], idText: Text, en: Text) {
  return defineExercise({ id, track: trackOf(id), type: "parsons", lines, ...idText, en });
}

type Check = { call: string; expect: unknown } | { dom: DomCheck };

/** Code challenge graded in the browser. `checks[i]` is named by `idText.tests[i]` and `en.tests[i]`. */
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

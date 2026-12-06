import { defineExercise } from "./exercise";

// Compact authoring for course packs: each exercise written once per language, side by side.
type Opt = [text: string, explain: string];
type Text = { title: string; prompt: string; hint: string };

/** Quiz with four options; `correct` is the index of the right one (same in both languages). */
export function quiz(id: string, correct: number, idText: Text & { options: Opt[] }, en: Text & { options: Opt[] }) {
  return defineExercise({
    id,
    track: id.split("-")[0]!,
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
  return defineExercise({ id, track: id.split("-")[0]!, type: "fill-blank", code, answers, ...idText, en });
}

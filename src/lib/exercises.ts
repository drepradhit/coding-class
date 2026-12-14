import { walkthrough } from "../../content/walkthroughs";
import { exercises } from "#exercises";
import type { Locale } from "./i18n/locale";
import { answerBank } from "./answer-bank";
import type { Exercise } from "./exercise";
import { withSlots } from "./slots";

/** The exercise in the reader's language; missing English text falls back to Indonesian. */
export function localizeExercise<E extends Exercise>(e: E, locale: Locale): E {
  if (locale === "id" || !e.en) return e;
  const t = e.en;
  const out = {
    ...e,
    title: t.title,
    prompt: t.prompt,
    hint: t.hint,
    explain: t.explain ?? e.explain,
  } as E;
  if (out.type === "parsons" && t.lines) out.lines = t.lines;
  if (out.type === "fill-blank" && t.code) out.code = t.code;
  if (out.type === "quiz" && t.options)
    out.options = out.options.map((o, i) => ({
      ...o,
      text: t.options![i]!.text,
      explain: t.options![i]!.explain,
    }));
  if (out.type === "code-challenge" && t.tests)
    (out.tests as { name: string }[]) = out.tests.map((x, i) => ({
      ...x,
      name: t.tests![i] ?? x.name,
    }));
  return out;
}

export const allExercises = (locale: Locale = "id") =>
  exercises.map((e) => localizeExercise(e, locale));
export const getExercise = (id: string, locale: Locale = "id") => {
  const e = exercises.find((x) => x.id === id);
  if (!e) return undefined;
  const bank = answerBank(e);
  const out = { ...localizeExercise(e, locale) };
  if (out.type !== "cyber") {
    const w = walkthrough(id, locale);
    out.walk = w;
    if (!out.explain || out.explain === out.hint)
      out.explain =
        out.type === "code-challenge"
          ? out.tests.map((t) => t.name).join(" · ")
          : w.recap[0];
  }
  if (!bank) return out;
  if (out.type !== "code-challenge") return { ...out, bank } as Exercise;
  // One empty slot per line the learner has to add.
  const { code, lines } = withSlots(out.starter, 1);
  return { ...out, bank, starter: code, slots: lines } as Exercise;
};

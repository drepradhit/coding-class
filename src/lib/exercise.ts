import { scene } from "./cyber/schema";
import { z } from "zod";
import { parseBlanks } from "./fill-blank";

/** English text for an exercise. Lists follow the Indonesian order (options, tests, blanks stay the same). */
const translation = z
  .object({
    title: z.string().min(1),
    prompt: z.string().min(1),
    hint: z.string().min(1),
    explain: z.string().min(1).optional(),
    options: z.array(z.object({ text: z.string(), explain: z.string() })).length(4).optional(),
    tests: z.array(z.string()).optional(),
    code:z.string().optional(),
    lines:z.array(z.string()).optional(),
  })
  .optional();

const base = {
  en: translation,
  id: z.string().regex(/^[a-z]+(-[a-z0-9]+)+-\d{2}$/, "format id: <track>-<topik>-<nomor>"),
  track: z.string(),
  title: z.string().min(1),
  prompt: z.string().min(1),
  hint: z.string().min(1),
  /** Shown after a correct answer: why it is right. Quizzes use the right option's explain instead. */
  explain: z.string().min(1).optional(),
  /** Draggable answer chips, filled in by getExercise (see answer-bank.ts). */
  bank: z.array(z.string()).optional(),
};

const quiz = z.object({
  ...base,
  type: z.literal("quiz"),
  options: z
    .array(z.object({ text: z.string(), correct: z.boolean(), explain: z.string().min(1) }))
    .length(4)
    .refine((o) => o.filter((x) => x.correct).length === 1, "kuis harus punya tepat 1 jawaban benar"),
  xp: z.number().int().default(20),
});

const fillBlank = z
  .object({
    ...base,
    type: z.literal("fill-blank"),
    code: z.string(),
    answers: z.array(z.array(z.string().min(1)).min(1)),
    xp: z.number().int().default(20),
  })
  .refine((e) => {
    const slots = parseBlanks(e.code).flatMap(s=>"blank" in s?[s.blank]:[]);
    return slots.length>0 && slots.length===e.answers.length && new Set(slots).size===slots.length && slots.every(n=>n<e.answers.length);
  }, "jumlah [[n]] harus sama dengan jumlah answers");

const parsons = z.object({
  ...base,
  type: z.literal("parsons"),
  // In the solved order; indentation is part of each line.
  lines: z.array(z.string().min(1)).min(3),
  xp: z.number().int().default(20),
});

const jsTest = z.object({ name: z.string(), call: z.string(), expect: z.unknown() });
export const domCheck = z.object({
  selector: z.string(),
  exists: z.boolean().optional(),
  count: z.number().int().optional(),
  text: z.string().optional(),
  attr: z.record(z.string(), z.string()).optional(),
  style: z.record(z.string(), z.string()).optional(),
});
const domTest = z.object({ name: z.string(), dom: domCheck });

const challenge = {
  ...base,
  type: z.literal("code-challenge"),
  starter: z.string(),
  solution: z.string(),
  /** Empty answer slots in the starter (1-based lines), filled in by getExercise. */
  slots: z.array(z.number().int()).optional(),
  xp: z.number().int().default(30),
};
const jsChallenge = z.object({ ...challenge, runner: z.literal("js"), tests: z.array(jsTest).min(3) });
const htmlChallenge = z.object({ ...challenge, runner: z.literal("html"), tests: z.array(domTest).min(3) });

const cyber = z.object({...base, type: z.literal("cyber"), scene, xp: z.number().int().positive()});

export const exerciseSchema = z.union([cyber, quiz, fillBlank, parsons, jsChallenge, htmlChallenge]);
export type Exercise = z.infer<typeof exerciseSchema> & {walk?: import("./learning").Walk};
export type JsChallenge = z.infer<typeof jsChallenge>;
export type HtmlChallenge = z.infer<typeof htmlChallenge>;
export type DomCheck = z.infer<typeof domCheck>;

/** Validates at import time, so a broken exercise fails `content:check`, the build and the tests. */
export function defineExercise(input: z.input<typeof exerciseSchema>): Exercise {
  return exerciseSchema.parse(input);
}

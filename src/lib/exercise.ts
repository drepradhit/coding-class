import { z } from "zod";
import { PALETTE, RADII, SIZES, type Color } from "./canvas/engine";
import { parseBlanks } from "./fill-blank";
import { treeSchema } from "./terminal/draft";

const hints = z.tuple([z.string().min(1), z.string().min(1), z.string().min(1)]);

const words = z.array(z.object({ id: z.string(), name: z.string().min(1), text: z.string() }));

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
    goal: z.string().optional(),
    steps: z.array(z.object({ text: z.string().min(1), hints })).optional(),
    start: words.optional(),
    target: words.optional(),
  })
  .optional();

const base = {
  en: translation,
  id: z.string().regex(/^[a-z]+(-[a-z0-9]+)+-\d{2}$/, "format id: <track>-<topik>-<nomor>"),
  track: z.string(),
  title: z.string().min(1),
  prompt: z.string().min(1),
  hint: z.string().min(1),
  explain: z.string().min(1).optional(),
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
/** What a visitor does before the check. Tests run in order on the same page. */
const doStep = z.union([z.strictObject({ click: z.string() }), z.strictObject({ type: z.string(), text: z.string() })]);
export type DoStep = z.infer<typeof doStep>;
const reactTest = z.object({ name: z.string(), do: z.array(doStep).optional(), dom: domCheck });

const challenge = {
  ...base,
  type: z.literal("code-challenge"),
  starter: z.string(),
  solution: z.string(),
  xp: z.number().int().default(30),
};
const jsChallenge = z.object({ ...challenge, runner: z.literal("js"), tests: z.array(jsTest).min(3) });
/** `input` answers the program's `input()` calls, in order. */
const pyChallenge = z.object({ ...challenge, runner: z.literal("python"), input: z.array(z.string()).optional(), tests: z.array(jsTest).min(3) });
const sqlCheck = z.enum(["columns", "rows", "order", "data"]);
export type SqlCheck = z.infer<typeof sqlCheck>;
/** The answer must give the same table as `solution`. For answers that change data, `after` is the query that shows it. */
const sqlChallenge = z.object({ ...challenge, runner: z.literal("sql"), after: z.string().optional(), tests: z.array(z.object({ name: z.string(), check: sqlCheck })).min(1) });
const reactChallenge = z.object({ ...challenge, runner: z.literal("react"), tests: z.array(reactTest).min(3) });
const htmlChallenge = z.object({ ...challenge, runner: z.literal("html"), tests: z.array(domTest).min(3) });

const terminalCheck = z.union([
  z.strictObject({ cwd: z.string() }),
  z.strictObject({ dir: z.string() }),
  z.strictObject({ file: z.string(), has: z.string().optional() }),
  z.strictObject({ missing: z.string() }),
  z.strictObject({ ran: z.string() }),
  z.strictObject({ saw: z.string() }),
  z.strictObject({
    git: z.string(),
    on: z.string().optional(),
    commits: z.number().int().optional(),
    last: z.string().optional(),
    staged: z.string().optional(),
    clean: z.literal(true).optional(),
    branch: z.string().optional(),
    gone: z.string().optional(),
    pushed: z.literal(true).optional(),
    ignored: z.string().optional(),
  }),
]);
const terminal = z
  .object({
    ...base,
    type: z.literal("terminal"),
    files: treeSchema,
    /** Commands that run before the learner starts, such as a finished Git history. */
    setup: z.array(z.string()).optional(),
    /** Drawing of the finished folders, for labs without guided steps. */
    goal: z.string().optional(),
    steps: z.array(z.object({ text: z.string().min(1), check: z.array(terminalCheck).min(1), hints, solution: z.string().min(1) })).min(1),
    xp: z.number().int().default(30),
  })
  .refine((e) => !e.en || e.en.steps?.length === e.steps.length, "terjemahan harus punya langkah yang sama banyak");

const color = z.enum(Object.keys(PALETTE) as [Color, ...Color[]]);
const px = z.number().int().multipleOf(8);
export const layerSchema = z.object({
  id: z.string(),
  kind: z.enum(["box", "text", "button"]),
  name: z.string().min(1),
  x: px,
  y: px,
  w: px,
  h: px,
  fill: color.default("mist"),
  color: color.default("ink"),
  size: z.number().refine((n) => SIZES.includes(n), "ukuran huruf harus ada di daftar canvas").default(16),
  bold: z.boolean().default(false),
  radius: z.number().refine((n) => RADII.includes(n), "sudut harus ada di daftar canvas").default(0),
  text: z.string().default(""),
});
const prop = z.enum(["x", "y", "w", "h", "fill", "color", "size", "bold", "radius", "text"]);
const canvasCheck = z.union([
  z.strictObject({ layer: z.string(), only: z.array(prop).min(1).optional() }),
  z.strictObject({ gap: z.tuple([z.string(), z.string()]), px }),
  z.strictObject({ align: z.array(z.string()).min(2), edge: z.enum(["left", "center", "right"]) }),
  z.strictObject({ contrast: z.string(), min: z.number() }),
  z.strictObject({ bigger: z.tuple([z.string(), z.string()]), by: z.number() }),
  z.strictObject({ gone: z.string() }),
]);
const canvas = z
  .object({
    ...base,
    type: z.literal("canvas"),
    frame: z.object({ w: px, h: px, fill: color }),
    start: z.array(layerSchema),
    target: z.array(layerSchema).min(1),
    steps: z.array(z.object({ text: z.string().min(1), check: z.array(canvasCheck).min(1), hints })).min(1),
    xp: z.number().int().default(30),
  })
  .refine((e) => !e.en || (e.en.steps?.length === e.steps.length && (["start", "target"] as const).every((k) => e[k].every((l, i) => e.en![k]?.[i]?.id === l.id))), "terjemahan harus punya langkah dan nama elemen yang sama");

export const exerciseSchema = z.union([canvas, terminal, quiz, fillBlank, parsons, jsChallenge, pyChallenge, sqlChallenge, reactChallenge, htmlChallenge]);
export type Exercise = z.infer<typeof exerciseSchema>;
export type JsChallenge = z.infer<typeof jsChallenge>;
export type HtmlChallenge = z.infer<typeof htmlChallenge>;
export type CanvasExercise = z.infer<typeof canvas>;
export type TerminalExercise = z.infer<typeof terminal>;
export type DomCheck = z.infer<typeof domCheck>;

export function defineExercise(input: z.input<typeof exerciseSchema>): Exercise {
  return exerciseSchema.parse(input);
}

import { z } from "zod";

const text = z.string().trim().min(1);
export const rubric = z.object({
  question: text,
  model: text,
  feedback: text,
  criteria: z.array(z.array(text).min(1)).min(1),
});
export type Rubric = z.infer<typeof rubric>;
export const scene = z
  .object({
    source: z.string().regex(/^p[1-6]-l\d{2}$/),
    prerequisites: z.array(text),
    slug: text,
    area: text,
    title: text,
    goal: text,
    concept: text,
    example: text,
    paths: z.array(z.tuple([text, text, text])).min(2),
    situation: text,
    prompt: text,
    hint: text,
    options: z
      .array(z.object({ text, correct: z.boolean(), explain: text }))
      .length(2)
      .refine(
        (xs) =>
          xs.length === 2 &&
          xs[0].text !== xs[1].text &&
          xs[0].correct !== xs[1].correct,
      ),
    questions: z.array(rubric).min(2),
    exam: z.array(z.number().int().nonnegative()).min(1),
  })
  .refine((s) => s.exam.every((i) => i < s.questions.length));
export type SceneData = z.infer<typeof scene>;

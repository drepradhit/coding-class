import { ask, terminal, type LabStep } from "../../src/lib/exercise-pack";
import type { Tree } from "../../src/lib/terminal/shell";

type Both = readonly [id: string, en: string];
type Copy = { title: Both; prompt: Both; hint: Both; explain: Both };

/** `lesson` is a short name such as `p1-l01`; the lab becomes `cyber-p1-l01-02`. */
export const lab = (lesson: string, c: Copy, steps: LabStep[], files: Tree = {}) =>
  terminal(`cyber-${lesson}-02`, [c.title, c.prompt, c.hint, c.explain], steps, { files });

/** The first option is the right one; the page shuffles them. */
export const quiz = (lesson: string, c: Omit<Copy, "explain">, options: readonly [text: Both, why: Both][]) =>
  ask(`cyber-${lesson}-03`, c.title, c.prompt, c.hint, options);

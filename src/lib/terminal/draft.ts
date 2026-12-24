import { z } from "zod";
import type { Shell, Tree } from "./shell";

export const treeSchema: z.ZodType<Tree> = z.lazy(() => z.record(z.string(), z.union([z.string(), treeSchema])));
const shellSchema = z.object({ root: treeSchema, cwd: z.string(), prev: z.string(), web: z.record(z.string(), z.string()).optional() });

export type Draft = { at: number; shell: Shell; start: Shell };
type Steps = { solution: string }[];

const key = (id: string) => "cc-lab:" + id;
// A draft only fits the lab it was made in; edited labs start fresh.
const version = (steps: Steps) => steps.map((s) => s.solution).join("\n");

export function readDraft(id: string, steps: Steps): Draft | null {
  try {
    const raw = localStorage.getItem(key(id));
    if (!raw) return null;
    return z
      .object({ version: z.literal(version(steps)), at: z.number().int().min(0).max(steps.length - 1), shell: shellSchema, start: shellSchema })
      .parse(JSON.parse(raw));
  } catch {
    return null;
  }
}

/** A finished lab restarts after a reload, so guests can still earn the pass again. */
export function clearDraft(id: string) {
  try {
    localStorage.removeItem(key(id));
  } catch {}
}

export function saveDraft(id: string, steps: Steps, { at, shell, start }: Draft) {
  try {
    localStorage.setItem(key(id), JSON.stringify({ version: version(steps), at, shell, start }));
  } catch {
    // Private mode or full storage: the lab still works, it just restarts after a refresh.
  }
}

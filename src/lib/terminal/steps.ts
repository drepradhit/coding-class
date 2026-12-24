import { gitPasses, type GitCheck } from "./git";
import { HOME, lookup, resolve, type Shell } from "./shell";

/** Paths are relative to HOME. */
export type Check = { cwd: string } | { dir: string } | { file: string; has?: string } | { missing: string } | { ran: string } | { saw: string } | GitCheck;

function passes(check: Check, shell: Shell, ran: string[], seen: string) {
  const find = (path: string) => lookup(shell, `${HOME}/${path}`);
  if ("git" in check) return gitPasses(check, shell);
  if ("saw" in check) return seen.includes(check.saw);
  if ("ran" in check) return ran.includes(check.ran);
  if ("cwd" in check) return shell.cwd === resolve(shell, `${HOME}/${check.cwd}`);
  if ("dir" in check) return typeof find(check.dir) === "object";
  if ("missing" in check) return find(check.missing) === undefined;
  const file = find(check.file);
  return typeof file === "string" && file.includes(check.has ?? "");
}

/** `ran` lists the commands that worked since the current step started, `seen` what they printed. */
export const failing = (checks: Check[], shell: Shell, ran: string[], seen = "") => checks.filter((c) => !passes(c, shell, ran, seen));

export function advance(steps: { check: Check[] }[], at: number, shell: Shell, ran: string[], seen = "") {
  let next = at;
  while (next < steps.length && !failing(steps[next]!.check, shell, next === at ? ran : [], next === at ? seen : "").length) next++;
  return next;
}

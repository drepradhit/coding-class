import { spawn } from "node:child_process";
import { PY_INPUT } from "./python";
import type { RunResult } from "./types";

/** Runs Python on this computer for content checks and tests. Learners run it in the browser. */
export function nodePython(input: string[] = []) {
  return (source: string) =>
    new Promise<RunResult>((resolve, reject) => {
      const child = spawn("python3", ["-I", "-"], { timeout: 5000 });
      let out = "";
      child.stdout.on("data", (d) => (out += d));
      child.on("error", reject);
      child.on("close", (_code, signal) => resolve({ timedOut: !!signal, logs: out.split("\n").map((text) => ({ level: "log", text })) }));
      child.stdin.end(`${PY_INPUT}\n__feed(json.loads(${JSON.stringify(JSON.stringify(input))}))\n${source}`);
    });
}

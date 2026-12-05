// Node-only: runs the browser worker source in a worker thread (unit tests and content:check).
import { Worker } from "node:worker_threads";
import type { WorkerLike } from "./js";

export function nodeWorker(source: string): WorkerLike {
  const w = new Worker(
    `const { parentPort } = require("node:worker_threads");
     globalThis.self = globalThis;
     globalThis.postMessage = (m) => parentPort.postMessage(m);
     parentPort.on("message", (data) => globalThis.onmessage && globalThis.onmessage({ data }));
     ${source}`,
    { eval: true },
  );
  const api: WorkerLike = { onmessage: null, postMessage: (m) => w.postMessage(m), terminate: () => void w.terminate() };
  w.on("message", (data) => api.onmessage?.({ data } as MessageEvent));
  return api;
}

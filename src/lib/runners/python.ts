import { id } from "../i18n/id";
import { fill } from "../i18n/locale";
import { MAX_LOGS, type LogEntry, type RunResult } from "./types";

// Pyodide (CPython compiled to WebAssembly) from the jsDelivr CDN: free, and nothing to self-host.
const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
const LOAD_TIMEOUT_MS = 60_000;

const WORKER_SOURCE = `
importScripts("${PYODIDE}pyodide.js");
var ready = loadPyodide({ indexURL: "${PYODIDE}" });
var sent = 0;
function log(level, text) {
  if (sent > ${MAX_LOGS}) return;
  sent++;
  postMessage({ type: "log", level: level, text: sent > ${MAX_LOGS} ? truncated : text });
}
var truncated = "";
self.onmessage = async function (e) {
  var py = await ready;
  truncated = e.data.truncated;
  sent = 0;
  postMessage({ type: "ready" });
  py.setStdout({ batched: function (t) { log("log", t); } });
  py.setStderr({ batched: function (t) { log("error", t); } });
  py.setStdin({ stdin: function () { return null; } });
  // Fresh globals every run, so old variables don't leak into the next one.
  var ns = py.globals.get("dict")();
  try { await py.runPythonAsync(e.data.code, { globals: ns }); }
  catch (err) { postMessage({ type: "log", level: "error", text: String(err && err.message || err) }); }
  ns.destroy();
  postMessage({ type: "done" });
};
`;

/** Keeps only the part of a Pyodide traceback that points at the user's code. */
export function trimTraceback(text: string) {
  if (!text.startsWith("Traceback")) return text;
  const lines = text.trimEnd().split("\n");
  const start = lines.findIndex((l) => l.includes('File "<exec>"'));
  return start < 0 ? lines.slice(-1).join("\n") : ["Traceback (most recent call last):", ...lines.slice(start).map((l) => l.replace('File "<exec>"', 'File "main.py"'))].join("\n");
}

let worker: Worker | null = null;
function getWorker() {
  if (!worker) {
    const url = URL.createObjectURL(new Blob([WORKER_SOURCE], { type: "text/javascript" }));
    worker = new Worker(url);
    URL.revokeObjectURL(url);
  }
  return worker;
}

/**
 * Runs Python in a Web Worker. The first run downloads Pyodide (a few MB, cached by the browser after that).
 * The time limit starts once Python is ready; a run that hits it kills the worker, so the next run reloads Python.
 */
export function runPython(code: string, { timeoutMs = 5000, text = id.run } = {}) {
  return new Promise<RunResult>((resolve) => {
    const logs: LogEntry[] = [];
    const w = getWorker();
    let timer = setTimeout(() => finish(true, text.loadFailed), LOAD_TIMEOUT_MS);
    function finish(timedOut: boolean, message?: string) {
      clearTimeout(timer);
      w.onmessage = null;
      if (timedOut) {
        w.terminate();
        worker = null;
        logs.push({ level: "error", text: message ?? fill(text.timeout, timeoutMs / 1000) });
      }
      resolve({ logs, timedOut });
    }
    w.onerror = () => finish(true, text.loadFailed);
    w.onmessage = (e) => {
      const m = e.data;
      if (m.type === "ready") {
        clearTimeout(timer);
        timer = setTimeout(() => finish(true), timeoutMs);
      } else if (m.type === "log") logs.push({ level: m.level, text: m.level === "error" ? trimTraceback(m.text) : m.text });
      else if (m.type === "done") finish(false);
    };
    w.postMessage({ code, truncated: fill(text.truncated, MAX_LOGS) });
  });
}

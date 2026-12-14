import { id } from "../i18n/id";
import { fill } from "../i18n/locale";
import { FORMAT_SOURCE } from "./format";
import { MAX_LOGS, type CallResult, type LogEntry, type RunResult } from "./types";

export type WorkerLike = {
  onmessage: ((e: MessageEvent) => void) | null;
  postMessage: (msg: unknown) => void;
  terminate: () => void;
};

const WORKER_SOURCE = `${FORMAT_SOURCE}
var __trunc = "", __sent = 0, __live = new Set(), __mainDone = false, __doneSent = false;
var __st = setTimeout, __ct = clearTimeout, __si = setInterval, __ci = clearInterval;
function __send(m) { postMessage(m); }
function __log(level, args) {
  if (__sent > ${MAX_LOGS}) return;
  __sent++;
  __send({ type: "log", level: level, text: __sent > ${MAX_LOGS} ? __trunc : Array.prototype.map.call(args, function (a) { return __ccFormat(a); }).join(" ") });
}
function __error(e) { __log("error", [e && e.name ? e.name + ": " + e.message : "Error: " + __ccFormat(e)]); }
function __finish() {
  if (__mainDone && __live.size === 0 && !__doneSent) { __doneSent = true; __st(function () { __send({ type: "done" }); }, 0); }
}
["log", "info", "warn", "error"].forEach(function (l) { console[l] = function () { __log(l, arguments); }; });
console.table = console.log;
self.setTimeout = function (fn, ms) {
  var args = Array.prototype.slice.call(arguments, 2);
  var id = __st(function () { __live.delete(id); try { if (typeof fn === "function") fn.apply(null, args); } catch (e) { __error(e); } __finish(); }, ms);
  __live.add(id); return id;
};
self.clearTimeout = function (id) { __live.delete(id); __ct(id); __finish(); };
self.setInterval = function (fn, ms) {
  var args = Array.prototype.slice.call(arguments, 2);
  var id = __si(function () { try { fn.apply(null, args); } catch (e) { __error(e); } }, ms);
  __live.add(id); return id;
};
self.clearInterval = function (id) { __live.delete(id); __ci(id); __finish(); };
if (self.addEventListener) self.addEventListener("unhandledrejection", function (e) { __error(e.reason); });
self.onmessage = async function (e) {
  var code = e.data.code, calls = e.data.calls || [];
  __trunc = e.data.truncated;
  var probe = calls.map(function (c) {
    return "(async function () { try { return { ok: true, value: await (" + c + ") }; } catch (e) { return { ok: false, error: e && e.name ? e.name + ': ' + e.message : String(e) }; } })()";
  });
  try {
    var values = await new Function("return (async function () {\\n" + code + "\\n;return [" + probe.join(",") + "];\\n})()")();
    if (calls.length) {
      values = await Promise.all(values);
      try { __send({ type: "values", values: values }); }
      catch (_) { __send({ type: "values", values: values.map(function (v) { return v.ok ? { ok: true, value: __ccFormat(v.value) } : v; }) }); }
    }
  } catch (err) { __error(err); }
  __mainDone = true; __finish();
};
`;

function defaultCreateWorker(source: string): WorkerLike {
  const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
  const worker = new Worker(url);
  URL.revokeObjectURL(url);
  return worker;
}

type RunJsOptions = { timeoutMs?: number; calls?: string[]; createWorker?: (source: string) => WorkerLike; text?: typeof id.run };

/** Runs user JS in a fresh Web Worker; terminates it after `timeoutMs` so infinite loops can't freeze the tab. */
export function runJs(code: string, { timeoutMs = 3000, calls, createWorker = defaultCreateWorker, text = id.run }: RunJsOptions = {}) {
  return new Promise<RunResult>((resolve) => {
    const logs: LogEntry[] = [];
    let values: CallResult[] | undefined;
    const worker = createWorker(WORKER_SOURCE);
    const finish = (timedOut: boolean) => {
      clearTimeout(timer);
      worker.terminate();
      if (timedOut)
        logs.push({
          level: "error",
          text: fill(text.timeout, timeoutMs / 1000),
        });
      resolve({ logs, timedOut, values });
    };
    const timer = setTimeout(() => finish(true), timeoutMs);
    worker.onmessage = (e) => {
      const m = e.data;
      if (m.type === "log") logs.push({ level: m.level, text: m.text });
      else if (m.type === "values") values = m.values;
      else if (m.type === "done") finish(false);
    };
    worker.postMessage({ code, calls, truncated: fill(text.truncated, MAX_LOGS) });
  });
}

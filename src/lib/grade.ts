import { deepEqual } from "./deep-equal";
import type { DomCheck } from "./exercise";
import { buildSrcdoc } from "./runners/html";
import { runJs, type WorkerLike } from "./runners/js";
import type { LogEntry } from "./runners/types";

export type TestResult = { name: string; passed: boolean; message?: string };

const show = (v: unknown) => (typeof v === "string" ? JSON.stringify(v) : v === undefined ? "undefined" : JSON.stringify(v) ?? String(v));

/** Runs the user's code once in a worker, evaluates each `call` in its scope and compares with `expect`. */
export async function gradeJs(
  code: string,
  tests: { name: string; call: string; expect?: unknown }[],
  createWorker?: (src: string) => WorkerLike,
): Promise<{ results: TestResult[]; logs: LogEntry[] }> {
  const r = await runJs(code, { calls: tests.map((t) => t.call), createWorker });
  const results = tests.map((t, i): TestResult => {
    const v = r.values?.[i];
    if (!v) return { name: t.name, passed: false, message: r.timedOut ? "Waktu habis" : "Kode gagal dijalankan, cek pesan error di console" };
    if (!v.ok) return { name: t.name, passed: false, message: v.error };
    return deepEqual(v.value, t.expect)
      ? { name: t.name, passed: true }
      : { name: t.name, passed: false, message: `Diharapkan ${show(t.expect)}, didapat ${show(v.value)}` };
  });
  return { results, logs: r.logs };
}

// Plain JS evaluated inside the test document after the user's page has loaded.
const CHECKER = String.raw`
function __ccCheck(t) {
  var d = t.dom, els = document.querySelectorAll(d.selector), el = els[0];
  var q = "\"" + d.selector + "\"";
  if (d.exists !== undefined) {
    if ((els.length > 0) !== d.exists) return d.exists ? "Elemen " + q + " tidak ditemukan" : "Elemen " + q + " seharusnya tidak ada";
    if (!d.exists) return null;
  }
  if (d.count !== undefined && els.length !== d.count) return "Diharapkan " + d.count + " elemen " + q + ", ditemukan " + els.length;
  if (!el && (d.text !== undefined || d.attr || d.style)) return "Elemen " + q + " tidak ditemukan";
  if (d.text !== undefined && el.textContent.trim().replace(/\s+/g, " ") !== d.text) return "Teks " + q + ": diharapkan \"" + d.text + "\", didapat \"" + el.textContent.trim() + "\"";
  for (var a in d.attr || {}) if (el.getAttribute(a) !== d.attr[a]) return "Atribut " + a + " pada " + q + ": diharapkan \"" + d.attr[a] + "\", didapat \"" + el.getAttribute(a) + "\"";
  var cs = d.style ? getComputedStyle(el) : null;
  for (var p in d.style || {}) if (cs.getPropertyValue(p).trim() !== d.style[p]) return "Style " + p + " pada " + q + ": diharapkan " + d.style[p] + ", didapat " + (cs.getPropertyValue(p).trim() || "kosong");
  return null;
}`;

/** The user's HTML plus a checker that posts results to the parent and also exposes them as window.__ccResults. */
export function buildTestDoc(html: string, tests: { name: string; dom: DomCheck }[]) {
  const js = `${CHECKER}
window.addEventListener("load", function () { setTimeout(function () {
  var results = ${JSON.stringify(tests)}.map(function (t) {
    var msg; try { msg = __ccCheck(t); } catch (e) { msg = String(e); }
    return msg ? { name: t.name, passed: false, message: msg } : { name: t.name, passed: true };
  });
  window.__ccResults = results;
  parent.postMessage({ source: "cc-tests", results: results }, "*");
}, 30); });`;
  return buildSrcdoc({ html, js });
}

/** Browser only: renders the page in a hidden sandboxed iframe and collects the DOM test results. */
export function gradeDom(html: string, tests: { name: string; dom: DomCheck }[], timeoutMs = 3000) {
  return new Promise<TestResult[]>((resolve) => {
    const frame = document.createElement("iframe");
    frame.sandbox.add("allow-scripts");
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    frame.style.cssText = "position:fixed;left:-10000px;top:0;width:1024px;height:768px;border:0;";
    const done = (results: TestResult[]) => {
      clearTimeout(timer);
      window.removeEventListener("message", onMessage);
      frame.remove();
      resolve(results);
    };
    const onMessage = (e: MessageEvent) => {
      if (e.source === frame.contentWindow && e.data?.source === "cc-tests") done(e.data.results);
    };
    const timer = setTimeout(() => done(tests.map((t) => ({ name: t.name, passed: false, message: "Waktu habis" }))), timeoutMs);
    window.addEventListener("message", onMessage);
    frame.srcdoc = buildTestDoc(html, tests);
    document.body.append(frame);
  });
}

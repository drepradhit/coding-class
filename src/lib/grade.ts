import { deepEqual } from "./deep-equal";
import type { DomCheck, DoStep, SqlCheck } from "./exercise";
import { id } from "./i18n/id";
import { fill } from "./i18n/locale";
import { buildSrcdoc } from "./runners/html";
import { runJs, type WorkerLike } from "./runners/js";
import { runPython } from "./runners/python";
import { compileReact, REACT_CSS, REACT_PAGE } from "./runners/react";
import { runSql, type SqlResult } from "./runners/sql";
import type { CallResult, Files, LogEntry, RunResult } from "./runners/types";

export type TestResult = { name: string; passed: boolean; message?: string };
export type GradeText = typeof id.grade;

const show = (v: unknown) => (typeof v === "string" ? JSON.stringify(v) : v === undefined ? "undefined" : JSON.stringify(v) ?? String(v));

export async function gradeJs(
  code: string,
  tests: { name: string; call: string; expect?: unknown }[],
  createWorker?: (src: string) => WorkerLike,
  text: GradeText = id.grade,
  runText = id.run,
): Promise<{ results: TestResult[]; logs: LogEntry[] }> {
  const r = await runJs(code, { calls: tests.map((t) => t.call), createWorker, text: runText });
  return { results: compare(tests, r, text), logs: r.logs };
}

function compare(tests: { name: string; expect?: unknown }[], r: Pick<RunResult, "values" | "timedOut">, text: GradeText) {
  return tests.map((t, i): TestResult => {
    const v = r.values?.[i];
    if (!v) return { name: t.name, passed: false, message: r.timedOut ? text.timeout : text.crashed };
    if (!v.ok) return { name: t.name, passed: false, message: v.error };
    return deepEqual(v.value, t.expect)
      ? { name: t.name, passed: true }
      : { name: t.name, passed: false, message: fill(text.expected, show(t.expect), show(v.value)) };
  });
}

const PY_MARK = "__cc_result__";
/** Runs the answer as main.py, then each test expression in the same names. `output` holds everything it printed. */
export function pythonGrader(code: string, calls: string[]) {
  return String.raw`
import io as __io, json as __json, sys as __sys, traceback as __tb
def __grade(code, calls):
    names = {"__name__": "__main__"}
    real, out = __sys.stdout, __io.StringIO()
    error, values = None, None
    def reason(e):
        lines = [f.lineno for f in __tb.extract_tb(e.__traceback__) if f.filename == "main.py"]
        line = e.lineno if isinstance(e, SyntaxError) else lines[-1] if lines else None
        what = f"{type(e).__name__}: {e.msg if isinstance(e, SyntaxError) else e}"
        return f'File "main.py", line {line}\n{what}' if line else what
    __sys.stdout = out
    try:
        exec(compile(code, "main.py", "exec"), names)
        printed = out.getvalue()
        names["output"], values = printed.rstrip("\n"), []
        for call in calls:
            try:
                values.append({"ok": True, "value": __json.loads(__json.dumps(eval(call, names), default=repr))})
            except Exception as e:
                values.append({"ok": False, "error": reason(e)})
    except BaseException as e:
        printed, error = out.getvalue(), reason(e)
    finally:
        __sys.stdout = real
    print("${PY_MARK}" + __json.dumps({"printed": printed[:20000], "error": error, "values": values}))
__grade(*__json.loads(${JSON.stringify(JSON.stringify([code, calls]))}))
`;
}

export async function gradePython(
  code: string,
  tests: { name: string; call: string; expect?: unknown }[],
  text: GradeText = id.grade,
  runText = id.run,
  input: string[] = [],
  run: (source: string) => Promise<RunResult> = (source) => runPython(source, { text: runText, input }),
): Promise<{ results: TestResult[]; logs: LogEntry[] }> {
  const r = await run(pythonGrader(code, tests.map((t) => t.call)));
  const line = r.logs.find((l) => l.text.startsWith(PY_MARK));
  if (!line) return { results: compare(tests, r, text), logs: r.logs };
  const { printed, error, values } = JSON.parse(line.text.slice(PY_MARK.length)) as { printed: string; error: string | null; values: CallResult[] | null };
  const logs: LogEntry[] = [];
  if (printed.trim()) logs.push({ level: "log", text: printed.trimEnd() });
  if (error) logs.push({ level: "error", text: error });
  return { results: compare(tests, { timedOut: false, values: values ?? undefined }, text), logs };
}

const line = (row: unknown[]) => row.map((v) => v ?? "NULL").join(", ");
/** The first row of `a` that `b` does not hold as often. */
function surplus(a: unknown[][], b: unknown[][]) {
  const left = b.map((row) => JSON.stringify(row));
  return a.find((row) => {
    const i = left.indexOf(JSON.stringify(row));
    if (i < 0) return true;
    left.splice(i, 1);
    return false;
  });
}

/** Runs the answer and the example answer on the same data and compares the last table. `after` looks at the data once a change is done. */
export async function gradeSql(
  code: string,
  { solution, after, tests }: { solution: string; after?: string; tests: { name: string; check: SqlCheck }[] },
  text: GradeText = id.grade,
  runText = id.run,
  run: (code: string) => Promise<SqlResult> = (sql) => runSql(sql, { text: runText }),
): Promise<{ results: TestResult[]; result: SqlResult }> {
  const look = after ? `\n;\n${after}` : "";
  const result = await run(code + look);
  const want = (await run(solution + look)).tables.at(-1)!;
  const got = result.tables.at(-1) ?? { columns: [], values: [] };
  // An alias the answer has to give is compared by name; an expression is only counted, since its name is its spelling.
  const named = want.columns.every((c, i) => !/^\w+$/.test(c) || c.toLowerCase() === got.columns[i]?.toLowerCase());
  const columns = named && got.columns.length === want.columns.length;
  const missing = surplus(want.values, got.values);
  const extra = surplus(got.values, want.values);
  const wrongRow = missing && !extra ? fill(text.rowMissing, line(missing)) : extra ? fill(text.rowExtra, line(extra)) : undefined;
  const messages: Record<SqlCheck, string | undefined> = {
    columns: columns ? undefined : got.columns.length ? fill(text.columns, want.columns.join(", "), got.columns.join(", ")) : text.noRows,
    rows: !got.values.length ? text.noRows : !columns ? text.columnsFirst : wrongRow,
    order: wrongRow || !columns ? text.rowsFirst : deepEqual(got.values, want.values) ? undefined : fill(text.order, line(want.values.find((row, i) => !deepEqual(row, got.values[i]))!)),
    data: wrongRow ?? (missing ? fill(text.rowMissing, line(missing)) : undefined),
  };
  return {
    result,
    results: tests.map(({ name, check }) => {
      const message = result.error ? text.crashedSql : messages[check];
      return message ? { name, passed: false, message } : { name, passed: true };
    }),
  };
}

const CHECKER = String.raw`
function __f(t) { var a = arguments; return t.replace(/\{(\d)\}/g, function (_, i) { return a[+i + 1]; }); }
function __ccCheck(t) {
  var d = t.dom, els = document.querySelectorAll(d.selector), el = els[0];
  var q = "\"" + d.selector + "\"";
  if (d.exists !== undefined) {
    if ((els.length > 0) !== d.exists) return __f(d.exists ? __T.missing : __T.unwanted, q);
    if (!d.exists) return null;
  }
  if (d.count !== undefined && els.length !== d.count) return __f(__T.count, d.count, q, els.length);
  if (!el && (d.text !== undefined || d.attr || d.style)) return __f(__T.missing, q);
  if (d.text !== undefined && el.textContent.trim().replace(/\s+/g, " ") !== d.text) return __f(__T.text, q, d.text, el.textContent.trim());
  for (var a in d.attr || {}) if (el.getAttribute(a) !== d.attr[a]) return __f(__T.attr, a, q, d.attr[a], el.getAttribute(a));
  var cs = d.style ? getComputedStyle(el) : null;
  for (var p in d.style || {}) if (cs.getPropertyValue(p).trim() !== d.style[p]) return __f(__T.style, p, q, d.style[p], cs.getPropertyValue(p).trim() || __T.empty);
  return null;
}`;

type DomTest = { name: string; do?: DoStep[]; dom: DomCheck };

const STEPS = String.raw`
var __err = "";
window.addEventListener("error", function (e) { __err = __err || e.message; });
var __reload = "";
window.addEventListener("submit", function (e) { if (!e.defaultPrevented) { e.preventDefault(); __reload = __T.reload; } });
function __wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function __ccDo(s) {
  var el = document.querySelector(s.click || s.type);
  if (!el) throw __f(__T.missing, "\"" + (s.click || s.type) + "\"");
  if (s.click) return el.click();
  // React only notices a value set through the element's own prototype.
  Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value").set.call(el, s.text);
  el.dispatchEvent(new Event(el.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
}`;

export function buildTestDoc(page: Files, tests: DomTest[], text: GradeText = id.grade) {
  const js = `var __T = ${JSON.stringify(text)};${CHECKER}${STEPS}
window.addEventListener("load", async function () {
  await __wait(30);
  var root = document.getElementById("root");
  for (var i = 0; root && !root.firstChild && !__err && i < 25; i++) await __wait(20);
  var results = [];
  for (var t of ${JSON.stringify(tests)}) {
    var msg = null;
    try {
      for (var s of t.do || []) { __ccDo(s); await __wait(30); }
      msg = __ccCheck(t);
    } catch (e) { msg = String(e); }
    if (msg && __err) { msg = __err; __err = ""; }
    msg = __reload || msg;
    results.push(msg ? { name: t.name, passed: false, message: msg } : { name: t.name, passed: true });
  }
  window.__ccResults = results;
  parent.postMessage({ source: "cc-tests", results: results }, "*");
});`;
  // First in the page, so an unclosed tag in the answer cannot swallow the checker.
  return `<!DOCTYPE html><script>${js.replace(/<\//g, "<\\/")}</script>${buildSrcdoc(page)}`;
}

/** The page for a React answer, or the reason it cannot be read. */
export async function buildReactTestDoc(code: string, tests: DomTest[], text: GradeText = id.grade, reactText = id.react) {
  try {
    return { doc: buildTestDoc({ html: REACT_PAGE, css: REACT_CSS, js: await compileReact(code, reactText) }, tests, text) };
  } catch (e) {
    return { results: tests.map((t, i): TestResult => ({ name: t.name, passed: false, message: i ? undefined : (e as Error).message })) };
  }
}

export async function gradeReact(code: string, tests: DomTest[], text: GradeText = id.grade, reactText = id.react) {
  const built = await buildReactTestDoc(code, tests, text, reactText);
  return built.results ?? gradePage(built.doc, tests, text, 8000);
}

export const gradeDom = (html: string, tests: DomTest[], text: GradeText = id.grade, timeoutMs = 3000) => gradePage(buildTestDoc({ html }, tests, text), tests, text, timeoutMs);

function gradePage(doc: string, tests: { name: string }[], text: GradeText, timeoutMs: number) {
  return new Promise<TestResult[]>((resolve) => {
    const frame = document.createElement("iframe");
    frame.sandbox.add("allow-scripts", "allow-forms"); // without allow-forms the submit event never fires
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
    const timer = setTimeout(() => done(tests.map((t) => ({ name: t.name, passed: false, message: text.timeout }))), timeoutMs);
    window.addEventListener("message", onMessage);
    frame.srcdoc = doc;
    document.body.append(frame);
  });
}

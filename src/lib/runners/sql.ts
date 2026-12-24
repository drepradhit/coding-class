import { id } from "../i18n/id";
import { fill } from "../i18n/locale";
import { SAMPLE_DB } from "./sql-sample";

const SQLJS = "https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/";

const WORKER_SOURCE = `
importScripts("${SQLJS}sql-wasm.js");
var ready = initSqlJs({ locateFile: function (f) { return "${SQLJS}" + f; } });
self.onmessage = async function (e) {
  var SQL = await ready;
  var db = new SQL.Database();
  try {
    db.run(e.data.seed);
    postMessage({ type: "result", tables: db.exec(e.data.code), changes: db.getRowsModified() });
  } catch (err) {
    postMessage({ type: "error", text: String(err && err.message || err) });
  }
  db.close();
};
`;

export type SqlTable = { columns: string[]; values: unknown[][] };
export type SqlResult = { tables: SqlTable[]; error?: string; changes: number };

let worker: Worker | null = null;

export function runSql(code: string, { seed = SAMPLE_DB, timeoutMs = 60_000, text = id.run } = {}) {
  worker ??= (() => {
    const url = URL.createObjectURL(new Blob([WORKER_SOURCE], { type: "text/javascript" }));
    const w = new Worker(url);
    URL.revokeObjectURL(url);
    return w;
  })();
  const w = worker;
  return new Promise<SqlResult>((resolve) => {
    const done = (r: SqlResult) => {
      clearTimeout(timer);
      w.onmessage = null;
      resolve(r);
    };
    const timer = setTimeout(() => {
      w.terminate();
      worker = null;
      done({ tables: [], error: text.loadFailed, changes: 0 });
    }, timeoutMs);
    w.onerror = () => done({ tables: [], error: text.loadFailed, changes: 0 });
    w.onmessage = (e) => done(e.data.type === "error" ? { tables: [], error: e.data.text, changes: 0 } : { tables: e.data.tables, changes: e.data.changes });
    w.postMessage({ code, seed });
  });
}

/** Why SQLite refused the query, in plain words. Empty when the message is not one beginners usually meet. */
export function explainSql(error: string, why: typeof id.sqlWhy) {
  const rules: [RegExp, string][] = [
    [/near "(.+?)": syntax error/, why.near],
    [/no such column: "?([\w.]+)/, why.column],
    [/no such table: (\S+)/, why.table],
    [/no such function: (\S+)/, why.function],
    [/incomplete input/, why.unfinished],
    [/unrecognized token/, why.quote],
    [/ambiguous column name: (\S+)/, why.ambiguous],
    [/misuse of aggregate/, why.aggregate],
    [/UNIQUE constraint failed: ([^\n]+)/, why.unique],
    [/NOT NULL constraint failed: (\S+)/, why.notNull],
    [/CHECK constraint failed: ([^\n]+)/, why.check],
    [/FOREIGN KEY constraint failed/, why.foreign],
    [/table (\S+) already exists/, why.exists],
    [/table (\S+) has (\d+) columns but (\d+) values|(\d+) values for (\d+) columns/, why.values],
  ];
  for (const [pattern, text] of rules) {
    const m = pattern.exec(error);
    if (m) return fill(text, m[1] ?? "");
  }
  return "";
}

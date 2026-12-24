import { SAMPLE_DB } from "./sql-sample";
import type { SqlResult } from "./sql";

/** Runs SQL with Node's own SQLite for content checks and tests. Learners run it in the browser. */
export async function nodeSql(code: string): Promise<SqlResult> {
  const { DatabaseSync } = process.getBuiltinModule("node:sqlite");
  const db = new DatabaseSync(":memory:", { enableForeignKeyConstraints: false }); // off by default in the browser version
  const tables: SqlResult["tables"] = [];
  let changes = 0;
  try {
    db.exec(SAMPLE_DB);
    for (const sql of code.match(/(?:'(?:[^']|'')*'|--[^\n]*|[^;])+/g) ?? []) {
      if (!sql.replace(/--[^\n]*/g, "").trim()) continue;
      const statement = db.prepare(sql);
      const columns = statement.columns().map((c) => c.name);
      if (!columns.length) {
        changes = Number(statement.run().changes);
        continue;
      }
      statement.setReturnArrays(true);
      const values = statement.all() as unknown as unknown[][];
      if (values.length) tables.push({ columns, values }); // the browser version leaves out empty results too
    }
    return { tables, changes };
  } catch (e) {
    return { tables: [], changes: 0, error: (e as Error).message };
  } finally {
    db.close();
  }
}

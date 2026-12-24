import { expect, test } from "vitest";
import { gradeSql } from "@/lib/grade";
import { id } from "@/lib/i18n/id";
import { nodeSql } from "@/lib/runners/node-sql";
import { explainSql } from "@/lib/runners/sql";

const tests = (["columns", "rows", "order"] as const).map((check) => ({ name: check, check }));
const grade = (code: string, solution: string, after?: string) =>
  gradeSql(code, { solution, after, tests: after ? [{ name: "data", check: "data" }] : tests }, undefined, undefined, nodeSql);
const cheap = "SELECT name, price FROM products WHERE price < 10000 ORDER BY price";

test("accepts another way to write the same answer", async () => {
  const { results } = await grade("select p.name, p.price from products p where not p.price >= 10000 order by 2;", cheap);
  expect(results.map((r) => r.passed)).toEqual([true, true, true]);
});

test("says which row or column is wrong", async () => {
  const more = await grade("SELECT name, price FROM products WHERE price <= 10000 ORDER BY price", cheap);
  expect(more.results.map((r) => r.passed)).toEqual([true, false, false]);
  expect(more.results[1]!.message).toContain("Es Jeruk, 10000");
  const fewer = await grade("SELECT name, price FROM products WHERE price < 8000", cheap);
  expect(fewer.results[1]!.message).toContain("Teh Manis, 8000");
  const columns = await grade("SELECT name FROM products WHERE price < 10000 ORDER BY price", cheap);
  expect(columns.results.map((r) => r.passed)).toEqual([false, false, false]);
  expect(columns.results[0]!.message).toContain("name, price");
  const order = await grade("SELECT name, price FROM products WHERE price < 10000 ORDER BY price DESC", cheap);
  expect(order.results.map((r) => r.passed)).toEqual([true, true, false]);
  expect(order.results[2]!.message).toContain("Air Mineral, 5000");
});

test("counts equal rows, and an empty or broken answer fails", async () => {
  const city = "SELECT city FROM customers WHERE city = 'Jakarta'";
  expect((await grade("SELECT DISTINCT city FROM customers WHERE city = 'Jakarta'", city)).results[1]!.passed).toBe(false);
  expect((await grade("SELECT name, price FROM products WHERE price < 0", cheap)).results.every((r) => !r.passed)).toBe(true);
  const broken = await grade("SELECT nme FROM products", cheap);
  expect(broken.results.every((r) => !r.passed)).toBe(true);
  expect(broken.result.error).toContain("nme");
  expect((await grade("", cheap)).results.some((r) => r.passed)).toBe(false);
});

test("checks the data after a change, not how it was written", async () => {
  const solution = "UPDATE products SET stock = 50 WHERE id = 3";
  const after = "SELECT id, stock FROM products ORDER BY id";
  expect((await grade("UPDATE products SET stock = 50 WHERE name = 'Es Jeruk';", solution, after)).results[0]!.passed).toBe(true);
  const all = (await grade("UPDATE products SET stock = 50", solution, after)).results[0]!;
  expect(all.passed).toBe(false);
  expect(all.message).toContain("1, 50");
});

test("explains database errors in plain words", async () => {
  const why = async (sql: string) => explainSql((await nodeSql(sql)).error!, id.sqlWhy);
  expect(await why("SELECT nme FROM products")).toContain("`nme`");
  expect(await why("SELECT name FROM product")).toContain("customers, products, orders");
  expect(await why("SELECT name FORM products")).toContain("`products`");
  expect(await why("SELECT name FROM products WHERE (price > 1")).toContain("belum selesai");
  expect(await why("SELECT id FROM customers JOIN orders ON customers.id = customer_id")).toContain("`id`");
  expect(await why("SELECT name FROM products WHERE SUM(price) > 1")).toContain("HAVING");
  expect(await why("INSERT INTO products (id, name) VALUES (1, 'X')")).toContain("`products.id`");
  expect(await why("INSERT INTO products (price) VALUES (1)")).toContain("`products.name`");
  expect(explainSql("something new", id.sqlWhy)).toBe("");
});

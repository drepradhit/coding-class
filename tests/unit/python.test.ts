import { trimTraceback } from "@/lib/runners/python";

test("Python tracebacks only show the user's own lines", () => {
  const raw = `Traceback (most recent call last):
  File "/lib/python312.zip/_pyodide/_base.py", line 574, in eval_code_async
    await CodeRunner(
  File "<exec>", line 2, in <module>
NameError: name 'nama' is not defined
`;
  expect(trimTraceback(raw)).toBe(`Traceback (most recent call last):
  File "main.py", line 2, in <module>
NameError: name 'nama' is not defined`);
  expect(trimTraceback("plain error")).toBe("plain error");
});

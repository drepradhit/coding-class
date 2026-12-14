import { act, fireEvent, render, screen } from "@testing-library/react";
import { checkBlank } from "@/lib/fill-blank";
import { checkOrder } from "@/lib/parsons";
import { promptFor } from "@/lib/learning";
import { CodeChallenge } from "@/components/exercise/CodeChallenge";
import pack from "../../content/exercises/javascript";
import { id } from "@/lib/i18n/id";
const { grade, report } = vi.hoisted(() => ({
  grade: vi.fn(),
  report: vi.fn(),
}));
vi.mock("@/lib/grade", () => ({ gradeJs: grade }));
vi.mock("@/components/i18n/I18nProvider", () => ({ useMessages: () => id }));
vi.mock("@/components/exercise/ExerciseShell", () => ({
  ExerciseShell: ({ children }: { children: React.ReactNode }) => children,
  useExerciseFeedback: () => ({ report }),
}));
vi.mock("@/components/code/CodeEditor", () => ({
  CodeEditor: ({
    value,
    onChange,
  }: {
    value: string;
    onChange: (v: string) => void;
  }) => <textarea value={value} onChange={(e) => onChange(e.target.value)} />,
}));
test("literal spelling, keywords and explicit equivalents", () => {
  expect(checkBlank("Print", ["print"], "python-print-01")).toBe(false);
  expect(checkBlank("'X'", ['"X"'], "c-test")).toBe(false);
  expect(checkBlank("showmodal", ["showModal"], "html-api-01")).toBe(false);
  expect(checkBlank(" select ", ["SELECT"], "sql-select-02")).toBe(true);
  expect(checkBlank("no contrast", ["contrast"], "uiux-test")).toBe(false);
  expect(checkBlank("0.5", [".5", "0.5"], "css-test")).toBe(true);
});
test("only independent statements can move", () => {
  const lines = ["a", "b", "while", "add", "sub", "}", "print"];
  for (const order of [
    [0, 0, 2, 3, 4, 5, 6],
    [0, 1, 2, 3, 4, 5],
    [0, 1, 2, 3, 4, 5, 7],
    [0, 2, 1, 3, 4, 5, 6],
  ])
    expect(checkOrder(lines, order, "javascript-loop-03").every(Boolean)).toBe(
      false,
    );
  expect(
    checkOrder(lines, [1, 0, 2, 4, 3, 5, 6], "javascript-loop-03").every(
      Boolean,
    ),
  ).toBe(true);
});
test("clipboard includes selected answer and excludes private data", () => {
  expect(promptFor("Goal", "a b", "b", "retry", true)).toContain("Attempt · b");
  expect(
    promptFor("Goal", "a b", "secretKey=12345", "retry", true),
  ).not.toContain("secretKey");
});
for (const action of ["edit", "reset", "unmount", "failure"])
  test("pending code grading · " + action, async () => {
    report.mockClear();
    const e = pack.find((e) => e.id === "javascript-asyncawait-03")!;
    if (e.type !== "code-challenge") throw Error();
    const { unmount } = render(<CodeChallenge exercise={e} />);
    const response = Promise.withResolvers<unknown>();
    grade.mockReturnValueOnce(response.promise);
    const click = () => fireEvent.click(screen.getByText(id.exercise.check));
    const pass = {
      results: e.tests.map((t) => ({ name: t.name, passed: true })),
      logs: [],
    };
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "answer" },
    });
    click();
    if (action === "edit")
      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "new" },
      });
    if (action === "reset")
      fireEvent.click(screen.getByText(id.exercise.resetCode));
    if (action === "unmount") unmount();
    await act(async () => {
      if (action === "failure") response.reject(Error());
      else response.resolve(pass);
    });
    expect(report).not.toHaveBeenCalled();
    if (action === "failure") {
      expect(screen.getByRole("alert")).toBeVisible();
      expect(screen.getByRole("textbox")).toHaveValue("answer");
      grade.mockResolvedValueOnce(pass);
      await act(async () => {
        click();
      });
      expect(report).toHaveBeenCalledWith(true);
    }
  });

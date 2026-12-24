import { act, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { Terminal, type Entry } from "@/components/lab/Terminal";
import { ToolPanel, useToolPanel } from "@/components/lab/ToolPanel";
import { createShell } from "@/lib/terminal/shell";

vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("min-width"), media: query, addEventListener() {}, removeEventListener() {} }));

const shell = createShell({ toko: {}, tokyo: {}, Documents: {} });
const entries: Entry[] = [
  { cwd: "~", input: "pwd", lines: [{ kind: "out", text: "/home/budi" }] },
  { cwd: "~", input: "ls", lines: [{ kind: "error", text: "salah" }, { kind: "help", text: "karena `x`" }] },
];
function setup() {
  const onRun = vi.fn();
  render(<Terminal shell={shell} entries={entries} keys={["/", "-"]} onRun={onRun} />);
  return { onRun, input: screen.getByRole<HTMLInputElement>("textbox") };
}
const type = (input: HTMLElement, value: string) => fireEvent.change(input, { target: { value } });

test("Enter runs the command and clears the input", () => {
  const { onRun, input } = setup();
  type(input, "ls");
  fireEvent.submit(input.closest("form")!);
  expect(onRun).toHaveBeenCalledWith("ls");
  expect(input.value).toBe("");
});
test("arrows walk through earlier commands", () => {
  const { input } = setup();
  fireEvent.keyDown(input, { key: "ArrowUp" });
  expect(input.value).toBe("ls");
  fireEvent.keyDown(input, { key: "ArrowUp" });
  expect(input.value).toBe("pwd");
  fireEvent.keyDown(input, { key: "ArrowDown" });
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(input.value).toBe("");
});
test("Tab completes, lists choices, and leaves an empty input", () => {
  const { input } = setup();
  type(input, "cd Doc");
  expect(fireEvent.keyDown(input, { key: "Tab" })).toBe(false);
  expect(input.value).toBe("cd Documents/");
  type(input, "cd to");
  fireEvent.keyDown(input, { key: "Tab" });
  expect(screen.getByText("toko tokyo")).toBeInTheDocument();
  type(input, "");
  expect(fireEvent.keyDown(input, { key: "Tab" })).toBe(true);
});
test("pasting several lines runs them in order", () => {
  const { onRun, input } = setup();
  fireEvent.paste(input, { clipboardData: { getData: () => "mkdir a\nmkdir b\n" } });
  expect(onRun.mock.calls).toEqual([["mkdir a"], ["mkdir b"]]);
});
test("phone keyboards do not rewrite commands", () => {
  const { input } = setup();
  expect(input).toHaveAttribute("autocapitalize", "none");
  expect(input).toHaveAttribute("autocorrect", "off");
  expect(input).toHaveAttribute("spellcheck", "false");
});
test("output is a log and explanations are labelled in words", () => {
  setup();
  expect(screen.getByRole("log")).toHaveTextContent("/home/budi");
  expect(screen.getByText("Kenapa?")).toBeInTheDocument();
});
test("helper keys insert at the end", () => {
  const { input } = setup();
  type(input, "cd toko");
  fireEvent.click(screen.getByRole("button", { name: "/" }));
  expect(input.value).toBe("cd toko/");
});

function Lab({ name }: { name: string }) {
  const { open, show, close } = useToolPanel();
  return (
    <>
      <button onClick={(e) => show(e.currentTarget)}>buka {name}</button>
      {open && (
        <ToolPanel closeLabel="Tutup terminal" title={"panel " + name} status="Langkah 1/2" task={<p>tugas {name}</p>} onClose={close}>
          <input aria-label={"isi " + name} />
        </ToolPanel>
      )}
    </>
  );
}
function Page() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <button onClick={() => setShown(false)}>pindah</button>
      {shown && <Lab name="satu" />}
      <Lab name="dua" />
    </>
  );
}
test("one panel at a time, Escape closes it and returns focus", () => {
  render(<Page />);
  fireEvent.click(screen.getByText("buka satu"));
  expect(screen.getByRole("region", { name: "panel satu" })).toBeInTheDocument();
  expect(document.documentElement).toHaveAttribute("data-tool");
  fireEvent.click(screen.getByText("buka dua"));
  expect(screen.queryByRole("region", { name: "panel satu" })).toBeNull();
  const panel = screen.getByRole("region", { name: "panel dua" });
  fireEvent.keyDown(panel, { key: "Escape" });
  expect(screen.queryByRole("region")).toBeNull();
  expect(screen.getByText("buka dua")).toHaveFocus();
  expect(document.documentElement).not.toHaveAttribute("data-tool");
});
test("leaving the page removes the panel; the divider moves with the keyboard", () => {
  render(<Page />);
  fireEvent.click(screen.getByText("buka satu"));
  const divider = screen.getByRole("separator");
  expect(divider).toHaveAttribute("aria-valuenow", "50");
  fireEvent.keyDown(divider, { key: "ArrowLeft" });
  expect(divider).toHaveAttribute("aria-valuenow", "55");
  for (let i = 0; i < 9; i++) fireEvent.keyDown(divider, { key: "ArrowLeft" });
  expect(divider).toHaveAttribute("aria-valuenow", "70");
  act(() => screen.getByText("pindah").click());
  expect(screen.queryByRole("region")).toBeNull();
  expect(document.documentElement).not.toHaveAttribute("data-tool");
});

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { ExerciseView } from "@/components/exercise/ExerciseView";
import { defineExercise } from "@/lib/exercise";
import { useProgress } from "@/lib/progress/store";

vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("min-width"), media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
Element.prototype.scrollIntoView = vi.fn();
vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/components/ui/Toast", () => ({ useToast: () => ({ show: vi.fn() }) }));
vi.mock("@/lib/sound", () => ({ playSound: vi.fn() }));
vi.mock("@/components/exercise/feedback", () => ({ confetti: vi.fn(), SHAKE: {} }));

const hints: [string, string, string] = ["arah", "nama perintah", "contoh lain"];
const id = "mulai-ngoding-uji-01";
const lab = defineExercise({
  id, track: "mulai-ngoding", type: "terminal", title: "Uji", prompt: "p", hint: "h", files: { Documents: {} },
  steps: [
    { text: "Lihat lokasi", check: [{ ran: "pwd" }], hints, solution: "pwd" },
    { text: "Buat folder", check: [{ dir: "toko-kue" }], hints, solution: "mkdir toko-kue" },
    { text: "Buat css", check: [{ dir: "toko-kue/css" }], hints, solution: "mkdir toko-kue/css" },
  ],
});

const open = () => fireEvent.click(screen.getByRole("button", { name: "Buka terminal" }));
const panel = () => screen.getByRole("region", { name: "Terminal: Uji" });
const run = (command: string) => {
  const input = within(panel()).getByRole("textbox");
  fireEvent.change(input, { target: { value: command } });
  fireEvent.submit(input.closest("form")!);
};
const status = () => within(panel()).getByRole("button", { name: /Lihat tugas lengkap/ }).textContent;
const press = (name: string) => fireEvent.click(screen.getAllByRole("button", { name })[0]!);

beforeEach(() => {
  localStorage.clear();
  useProgress.getState().reset();
  render(<ExerciseView exercise={lab} />);
});
afterEach(cleanup);

test("finishing every step passes the exercise once", () => {
  open();
  ["pwd", "mkdir toko-kue", "mkdir toko-kue/css"].forEach(run);
  expect(useProgress.getState().exercises[id]?.status).toBe("passed");
  const { xp } = useProgress.getState();
  expect(xp).toBeGreaterThan(0);
  expect(status()).toContain("Semua langkah selesai!");
  run("mkdir lagi");
  expect(useProgress.getState().xp).toBe(xp);
  expect(useProgress.getState().exercises[id]?.attempts).toBe(1);
});
test("looking around is free; three failures open the solution", () => {
  open();
  run("pwd");
  run("ls");
  expect(screen.queryByText(/Petunjuk 1/)).toBeNull();
  run("cd x");
  expect(screen.getAllByText(/Petunjuk 1/).length).toBeGreaterThan(0);
  run("cd x");
  expect(screen.queryByRole("button", { name: "Lihat solusi" })).toBeNull();
  run("cd x");
  press("Lihat solusi");
  expect(within(panel()).getByRole("log")).toHaveTextContent("mkdir toko-kue");
  run("mkdir toko-kue");
  expect(screen.queryByRole("button", { name: "Lihat solusi" })).toBeNull();
});
test("Check names what is missing", () => {
  open();
  run("pwd");
  press("Cek");
  expect(screen.getAllByText(/belum ada/)[0]).toHaveTextContent("Folder ~/toko-kue belum ada.");
  expect(useProgress.getState().exercises[id]?.status).toBe("failed");
});
test("Redo step brings back what the step started with", () => {
  open();
  run("pwd");
  run("mkdir toko-kue");
  run("rm -r toko-kue");
  press("Ulangi langkah");
  run("mkdir toko-kue/css");
  expect(useProgress.getState().exercises[id]?.status).toBe("passed");
});
test("closing keeps the work, and so does a reload", () => {
  open();
  run("pwd");
  run("mkdir toko-kue");
  fireEvent.click(within(panel()).getByRole("button", { name: "Tutup terminal" }));
  expect(screen.getByRole("button", { name: "Buka terminal" })).toHaveFocus();
  open();
  expect(status()).toContain("Langkah 3/3");
  cleanup();
  render(<ExerciseView exercise={lab} />);
  open();
  expect(status()).toContain("Langkah 3/3");
  run("mkdir toko-kue/css");
  expect(useProgress.getState().exercises[id]?.status).toBe("passed");
  expect(localStorage.getItem("cc-lab:" + id)).toBeNull();
});
test.each(["{", '{"at":99}', "null", '{"at":1,"shell":{"root":{},"cwd":"/","prev":"/"}}'])("starts fresh from a broken draft: %s", (raw) => {
  localStorage.setItem("cc-lab:" + id, raw);
  open();
  expect(status()).toContain("Langkah 1/3");
  run("pwd");
  expect(status()).toContain("Langkah 2/3");
});
test("pasted commands build on each other", () => {
  open();
  fireEvent.paste(within(panel()).getByRole("textbox"), { clipboardData: { getData: () => "$ pwd\n$ mkdir toko-kue\n$ mkdir toko-kue/css" } });
  expect(useProgress.getState().exercises[id]?.status).toBe("passed");
});

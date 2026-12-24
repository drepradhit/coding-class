import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { ExerciseView } from "@/components/exercise/ExerciseView";
import { fightable } from "@/lib/boss";
import { defineExercise } from "@/lib/exercise";
import { useProgress } from "@/lib/progress/store";

vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("min-width"), media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
Element.prototype.scrollIntoView = vi.fn();
Element.prototype.setPointerCapture = vi.fn();
vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/components/ui/Toast", () => ({ useToast: () => ({ show: vi.fn() }) }));
vi.mock("@/lib/sound", () => ({ playSound: vi.fn() }));
vi.mock("@/components/exercise/feedback", () => ({ confetti: vi.fn(), SHAKE: {} }));

const hints: [string, string, string] = ["arah", "alat", "contoh lain"];
const id = "uiux-uji-01";
const title = { id: "judul", kind: "text", name: "Judul", x: 16, y: 16, w: 200, h: 32, size: 24, text: "Kue Cokelat" } as const;
const buy = { id: "beli", kind: "button", name: "Tombol beli", x: 16, y: 72, w: 144, h: 48, fill: "blue", color: "white", radius: 8, text: "Beli" } as const;
const lab = defineExercise({
  id, track: "uiux", type: "canvas", title: "Uji", prompt: "p", hint: "h", frame: { w: 320, h: 240, fill: "white" },
  start: [{ ...title, x: 40 }],
  target: [title, buy],
  steps: [
    { text: "Geser judul", check: [{ layer: "judul", only: ["x"] }], hints },
    { text: "Buat tombol", check: [{ layer: "beli", only: ["text"] }, { gap: ["judul", "beli"], px: 24 }], hints },
  ],
});

const panel = () => within(screen.getByRole("region", { name: "Canvas: Uji" }));
const mine = (name: RegExp) => panel().getByRole("button", { name });
const check = () => fireEvent.click(panel().getAllByRole("button", { name: "Cek" })[0]!);
const toolbar = (name: string) => fireEvent.click(within(panel().getByRole("toolbar")).getByRole("button", { name }));
const open = () => fireEvent.click(screen.getByRole("button", { name: "Buka canvas" }));
beforeEach(() => {
  localStorage.clear();
  useProgress.getState().reset();
  render(<ExerciseView exercise={lab} />);
});
afterEach(cleanup);

test("says what is off, then passes both steps and records the exercise", () => {
  open();
  check();
  expect(panel().getAllByText(/jarak dari kiri 40px. Contohnya 16px/).length).toBeGreaterThan(0);
  for (let i = 0; i < 3; i++) fireEvent.keyDown(mine(/^Judul, Teks/), { key: "ArrowLeft" });
  check();
  expect(panel().getByText(/Langkah 1 selesai/)).toBeTruthy();

  toolbar("Tombol");
  fireEvent.change(panel().getByRole("textbox"), { target: { value: "Beli" } });
  check();
  expect(screen.getByRole("region", { name: "Canvas: Uji" }).textContent).toMatch(/Beri jarak 24px|Seharusnya 24px/);
  for (let i = 0; i < 20 && Number(within(panel().getByRole("group", { name: "jarak dari atas" })).getByRole("status").textContent) < 72; i++)
    fireEvent.click(panel().getByRole("button", { name: "Tambah jarak dari atas" }));
  check();
  expect(useProgress.getState().exercises[id]?.status).toBe("passed");
});

test("one drag and one text edit are each one undo", () => {
  open();
  const el = mine(/^Judul, Teks/);
  fireEvent.pointerDown(el, { button: 0, clientX: 0, clientY: 0, pointerId: 1 });
  for (const clientY of [20, 60, 120]) fireEvent(el, new MouseEvent("pointermove", { clientX: 0, clientY, bubbles: true }));
  fireEvent(el, new Event("lostpointercapture"));
  const y = () => within(panel().getByRole("group", { name: "jarak dari atas" })).getByRole("status").textContent;
  expect(y()).not.toBe("16");
  const field = panel().getByRole("textbox");
  fireEvent.focus(field);
  fireEvent.change(field, { target: { value: "K" } });
  fireEvent.change(field, { target: { value: "Ku" } });
  toolbar("Urungkan");
  expect((panel().getByRole("textbox") as HTMLInputElement).value).toBe("Kue Cokelat");
  expect(y()).not.toBe("16");
  toolbar("Urungkan");
  expect(y()).toBe("16");
});

test("keeps the drawing after a reload and never appears in a boss fight", () => {
  open();
  fireEvent.keyDown(mine(/^Judul, Teks/), { key: "ArrowLeft" });
  cleanup();
  render(<ExerciseView exercise={lab} />);
  open();
  fireEvent.focus(mine(/^Judul, Teks/));
  expect(within(panel().getByRole("group", { name: "jarak dari kiri" })).getByRole("status").textContent).toBe("32");
  expect(fightable(lab)).toBe(false);
});

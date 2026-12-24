import type { Check, Frame, Layer } from "../../src/lib/canvas/engine";
import { defineExercise } from "../../src/lib/exercise";

export type Both = readonly [id: string, en: string];
type Shape = Omit<Partial<Layer>, "id" | "kind" | "name" | "text"> & Pick<Layer, "x" | "y" | "w">;
type Made = Shape & { id: string; kind: Layer["kind"]; name: Both; text: Both; h: number };
type Step = readonly [text: Both, check: Check[], hint: Both, how: keyof typeof HOW];

/** The second hint names the tool, the third says where the numbers are. */
const HOW = {
  move: [["Pilih elemennya, lalu geser. Bisa juga pakai tombol tambah dan kurang di jarak dari kiri dan jarak dari atas.", "Select the element and drag it. The plus and minus buttons for distance from the left and top work too."], ["Ketuk elemen yang sama di contoh. Angkanya muncul di bagian bawah.", "Tap the same element in the example. Its numbers show at the bottom."]],
  size: [["Pilih elemennya, lalu ubah lebar dan tinggi di bagian bawah.", "Select the element, then change its width and height at the bottom."], ["Ketuk elemen yang sama di contoh untuk melihat lebar dan tingginya.", "Tap the same element in the example to see its width and height."]],
  color: [["Pilih elemennya, lalu pilih warna di bagian bawah. Ada warna isi dan warna teks.", "Select the element, then pick a color at the bottom. There is a fill color and a text color."], ["Ketuk elemen yang sama di contoh untuk melihat nama warnanya.", "Tap the same element in the example to see the color names."]],
  letter: [["Pilih teksnya, lalu ubah ukuran huruf dan centang tebal kalau perlu.", "Select the text, then change its size and tick bold if needed."], ["Ketuk teks yang sama di contoh untuk melihat ukuran hurufnya.", "Tap the same text in the example to see its size."]],
  words: [["Pilih elemennya, lalu ganti tulisan di kolom isi teks.", "Select the element, then replace the words in the text field."], ["Tulisannya harus sama dengan contoh. Huruf besar dan kecil tidak dihitung.", "The words must match the example. Upper and lower case do not matter."]],
  add: [["Tekan Kotak, Teks, atau Tombol di atas canvas. Elemen baru langsung terpilih dan siap diatur.", "Press Box, Text or Button above the canvas. The new element is selected and ready to change."], ["Ketuk elemen itu di contoh untuk melihat tulisan, letak, dan ukurannya.", "Tap that element in the example to see its text, place and size."]],
} satisfies Record<string, [Both, Both]>;

const height = (size: number) => Math.ceil((size * 1.25) / 8) * 8;
const none: Both = ["", ""];
export const box = (id: string, name: Both, s: Shape & { h: number }): Made => ({ id, kind: "box", name, text: none, ...s });
export const text = (id: string, name: Both, words: Both, s: Shape): Made => ({ id, kind: "text", name, text: words, h: height(s.size ?? 16), ...s });
export const button = (id: string, name: Both, words: Both, s: Shape): Made => ({ id, kind: "button", name, text: words, h: 48, fill: "blue", color: "white", radius: 8, bold: true, ...s });

/** `start` lists the given elements and how they differ from the example. Elements left out must be added. */
export function canvas(
  id: string,
  copy: { title: Both; prompt: Both; hint: Both; explain: Both },
  frame: Frame,
  target: Made[],
  start: Record<string, Omit<Partial<Made>, "id" | "kind" | "name">>,
  steps: Step[],
) {
  const given = target.filter((l) => start[l.id]).map((l) => ({ ...l, ...start[l.id] }));
  const at = (i: 0 | 1) => {
    const layers = (list: Made[]) => list.map((l) => ({ ...l, name: l.name[i], text: l.text[i] }));
    return {
      title: copy.title[i],
      prompt: copy.prompt[i],
      hint: copy.hint[i],
      explain: copy.explain[i],
      target: layers(target),
      start: layers(given),
      steps: steps.map(([words, check, hint, how]) => ({ text: words[i], check, hints: [hint[i], HOW[how][0][i], HOW[how][1][i]] as [string, string, string] })),
    };
  };
  return defineExercise({ id, track: "uiux", type: "canvas", frame, ...at(0), en: at(1) });
}

import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "html-struktur-02",
  track: "html",
  type: "fill-blank",
  title: "Kerangka dokumen",
  prompt: "Lengkapi baris pembuka dokumen HTML modern dan atribut bahasanya.",
  code: '<!DOCTYPE [[0]]>\n<html [[1]]="id">',
  answers: [["html"], ["lang"]],
  hint: "Baris pertama menyebut jenis dokumennya. Atribut bahasa namanya singkatan dari language.",
});

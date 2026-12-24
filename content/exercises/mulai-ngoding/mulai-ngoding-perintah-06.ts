import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-perintah-06",
  track: "mulai-ngoding",
  type: "terminal",
  title: "Folder blog, tanpa dipandu",
  prompt:
    "Sekarang giliranmu tanpa panduan. Buat susunan folder seperti gambar, lalu hapus folder `blog-lama` yang sudah tidak dipakai. Urutannya bebas.",
  hint: "Tekan Cek kapan saja untuk melihat apa yang masih kurang.",
  explain:
    "Tidak ada satu urutan yang benar. Yang penting susunan akhirnya sesuai, dan kamu mengecek isi folder sebelum menghapusnya.",
  files: { "blog-lama": { "coba.txt": "percobaan lama\n" } },
  goal: `~
└── blog
    ├── index.html
    ├── css
    │   └── style.css
    ├── gambar
    └── catatan
        └── ide.txt`,
  steps: [
    {
      text: "Buat susunan `blog` seperti gambar dan hapus `blog-lama`. Tekan Cek kalau mau tahu apa yang kurang.",
      check: [
        { file: "blog/index.html" },
        { file: "blog/css/style.css" },
        { dir: "blog/gambar" },
        { file: "blog/catatan/ide.txt" },
        { missing: "blog-lama" },
      ],
      hints: [
        "Buat folder terluar dulu, baru isinya. Hapus `blog-lama` paling akhir.",
        "Kamu butuh `mkdir`, `cd`, `touch`, dan `rm -r`. Pakai `cd ..` untuk kembali ke luar.",
        "Contoh pola untuk proyek lain: `mkdir musik`, `cd musik`, `mkdir lagu`, `touch lagu/daftar.txt`, `cd ..`, `rm -r musik-lama`.",
      ],
      solution:
        "mkdir -p blog/css blog/gambar blog/catatan && touch blog/index.html blog/css/style.css blog/catatan/ide.txt && rm -r blog-lama",
    },
  ],
  en: {
    title: "Blog folder, on your own",
    prompt:
      "Now it is your turn, without guidance. Build the folders in the drawing, then delete the unused `blog-lama` (old blog) folder. Any order works.",
    hint: "Press Check at any time to see what is still missing.",
    explain: "There is no single right order. What matters is the final result, and that you look inside a folder before deleting it.",
    steps: [
      {
        text: "Build `blog` as in the drawing and delete `blog-lama`. Press Check to see what is missing.",
        hints: [
          "Create the outer folder first, then its contents. Delete `blog-lama` last.",
          "You need `mkdir`, `cd`, `touch` and `rm -r`. Use `cd ..` to go back out.",
          "The pattern for another project: `mkdir music`, `cd music`, `mkdir songs`, `touch songs/list.txt`, `cd ..`, `rm -r old-music`.",
        ],
      },
    ],
  },
});

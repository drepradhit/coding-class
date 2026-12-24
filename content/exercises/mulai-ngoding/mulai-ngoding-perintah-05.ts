import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-perintah-05",
  track: "mulai-ngoding",
  type: "terminal",
  title: "Rapikan file yang berantakan",
  prompt:
    "Website toko kue tampil polos dan tombolnya mati, karena ada dua file yang salah tempat. Perbaiki tanpa membuat file baru, supaya isinya tidak hilang.",
  hint: "Lihat dulu isinya, baru pindahkan.",
  explain:
    "`mv` memindahkan file sekaligus bisa mengganti namanya. Isinya tetap sama, jadi lebih aman daripada menghapus lalu membuat ulang.",
  files: {
    "toko-kue": {
      "index.html": "<h1>Toko Kue</h1>\n",
      "stlye.css": "body { color: brown; }\n",
      css: {},
      js: {},
      gambar: { "app.js": 'console.log("Toko buka");\n' },
    },
  },
  steps: [
    {
      text: "Masuk ke folder `toko-kue`.",
      check: [{ cwd: "toko-kue" }],
      hints: [
        "Kamu masih di luar folder proyeknya.",
        "Pakai `cd` diikuti nama foldernya.",
        "Contoh dengan nama lain: `cd resep`.",
      ],
      solution: "cd toko-kue",
    },
    {
      text: "Lihat isi folder `gambar`. Ada satu file yang jelas bukan gambar.",
      check: [{ ran: "ls" }],
      hints: [
        "Kamu bisa melihat isi folder lain tanpa masuk ke dalamnya.",
        "Tulis nama foldernya setelah `ls`.",
        "Untuk melihat isi folder `foto`, perintahnya `ls foto`.",
      ],
      solution: "ls gambar",
    },
    {
      text: "Pindahkan `app.js` dari folder `gambar` ke folder `js`.",
      check: [{ file: "toko-kue/js/app.js", has: "Toko buka" }, { missing: "toko-kue/gambar/app.js" }],
      hints: [
        "Kamu butuh perintah untuk memindahkan, bukan menyalin.",
        "Pakai `mv`, lalu tulis asal filenya, lalu folder tujuannya.",
        "Contoh dengan nama lain: `mv foto/daftar.txt catatan`.",
      ],
      solution: "mv gambar/app.js js",
    },
    {
      text: "File `stlye.css` salah ketik dan salah tempat. Pindahkan ke folder `css` dengan nama yang benar: `style.css`.",
      check: [{ file: "toko-kue/css/style.css", has: "brown" }, { missing: "toko-kue/stlye.css" }, { missing: "toko-kue/css/stlye.css" }],
      hints: [
        "Memindahkan dan mengganti nama memakai perintah yang sama.",
        "Pakai `mv`. Di bagian tujuan, tulis folder dan nama barunya sekaligus.",
        "Contoh dengan nama lain: `mv reesp.txt catatan/resep.txt`.",
      ],
      solution: "mv stlye.css css/style.css",
    },
  ],
  en: {
    title: "Tidy up misplaced files",
    prompt:
      "The bakery website looks plain and its buttons are dead because two files are in the wrong place. Fix it without creating new files, so their contents are kept.",
    hint: "Look first, then move.",
    explain: "`mv` moves a file and can rename it at the same time. The contents stay the same, so it is safer than deleting and starting over.",
    steps: [
      {
        text: "Go into the `toko-kue` folder.",
        hints: ["You are still outside the project folder.", "Use `cd` followed by the folder name.", "With another name: `cd recipes`."],
      },
      {
        text: "Look inside the `gambar` (images) folder. One file is clearly not an image.",
        hints: [
          "You can look inside another folder without entering it.",
          "Write the folder name after `ls`.",
          "To look inside a folder called `photos`, you would type `ls photos`.",
        ],
      },
      {
        text: "Move `app.js` from the `gambar` folder to the `js` folder.",
        hints: [
          "You need the command that moves, not the one that copies.",
          "Use `mv`, then the file's current place, then the destination folder.",
          "With other names: `mv photos/list.txt notes`.",
        ],
      },
      {
        text: "The file `stlye.css` is misspelled and misplaced. Move it to the `css` folder with the right name: `style.css`.",
        hints: [
          "Moving and renaming use the same command.",
          "Use `mv`. In the destination, write the folder and the new name together.",
          "With other names: `mv reicpe.txt notes/recipe.txt`.",
        ],
      },
    ],
  },
});

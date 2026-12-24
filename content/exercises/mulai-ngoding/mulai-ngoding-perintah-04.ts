import { defineExercise } from "@/lib/exercise";

export default defineExercise({
  id: "mulai-ngoding-perintah-04",
  track: "mulai-ngoding",
  type: "terminal",
  title: "Buat folder toko kue",
  prompt:
    "Temanmu membuka toko kue dan minta dibuatkan website. Siapkan folder proyeknya lewat terminal. Tiap langkah tercentang sendiri begitu hasilnya benar.",
  hint: "Kerjakan satu langkah, lihat hasilnya, baru lanjut.",
  explain:
    "Kamu mengecek posisi, membuat folder, masuk ke dalamnya, lalu mengisinya. Hampir semua proyek dimulai dengan urutan ini.",
  files: { Documents: {}, Downloads: {} },
  steps: [
    {
      text: "Cek kamu sedang di folder mana. Hasilnya harus `/home/budi`.",
      check: [{ ran: "pwd" }],
      hints: [
        "Ada perintah pendek yang menampilkan alamat folder tempatmu sekarang.",
        "Pakai `pwd`, singkatan dari print working directory.",
        "Ketik `pwd` saja, tanpa tambahan apa pun, lalu tekan Enter.",
      ],
      solution: "pwd",
    },
    {
      text: "Lihat isi folder ini. Harus muncul `Documents` dan `Downloads`.",
      check: [{ ran: "ls" }],
      hints: [
        "Bayangkan menyalakan lampu ruangan untuk melihat isinya.",
        "Pakai `ls`, singkatan dari list.",
        "Ketik `ls` saja, lalu tekan Enter.",
      ],
      solution: "ls",
    },
    {
      text: "Buat folder bernama `toko-kue`. Tidak ada pesan yang muncul kalau berhasil. Cek dengan `ls` kalau ragu.",
      check: [{ dir: "toko-kue" }],
      hints: [
        "Kamu butuh perintah untuk membuat folder, diikuti nama foldernya.",
        "Pakai `mkdir`, singkatan dari make directory.",
        "Untuk membuat folder bernama `resep`, perintahnya `mkdir resep`. Ganti namanya.",
      ],
      solution: "mkdir toko-kue",
    },
    {
      text: "Masuk ke folder `toko-kue`. Tulisan di sebelah kiri tanda `$` ikut berubah.",
      check: [{ cwd: "toko-kue" }],
      hints: [
        "Membuat folder tidak otomatis memindahkanmu ke dalamnya.",
        "Pakai `cd`, singkatan dari change directory.",
        "Untuk masuk ke folder `resep`, perintahnya `cd resep`. Ganti namanya.",
      ],
      solution: "cd toko-kue",
    },
    {
      text: "Di dalam `toko-kue`, buat tiga folder: `css`, `js`, dan `gambar`.",
      check: [{ dir: "toko-kue/css" }, { dir: "toko-kue/js" }, { dir: "toko-kue/gambar" }],
      hints: [
        "Pakai perintah yang sama dengan waktu membuat `toko-kue`.",
        "`mkdir` bisa menerima beberapa nama sekaligus, dipisahkan spasi.",
        "Untuk membuat dua folder, contohnya `mkdir foto video`.",
      ],
      solution: "mkdir css js gambar",
    },
    {
      text: "Buat dua file kosong: `index.html` di sini, dan `style.css` di dalam folder `css`.",
      check: [{ file: "toko-kue/index.html" }, { file: "toko-kue/css/style.css" }],
      hints: [
        "File dibuat dengan perintah yang berbeda dari folder.",
        "Pakai `touch`. Untuk file di dalam folder, tulis nama foldernya, garis miring, lalu nama filenya.",
        "Contoh dengan nama lain: `touch catatan.txt` dan `touch foto/daftar.txt`.",
      ],
      solution: "touch index.html css/style.css",
    },
  ],
  en: {
    title: "Create the bakery folder",
    prompt:
      "A friend is opening a bakery (toko kue) and wants a website. Prepare the project folder from the terminal. Each step ticks itself once the result is right.",
    hint: "Do one step, look at the result, then continue.",
    explain:
      "You checked where you were, created a folder, went in, then filled it. Almost every project starts in this order.",
    steps: [
      {
        text: "Check which folder you are in. The result should be `/home/budi`.",
        hints: [
          "A short command shows the address of the folder you are in.",
          "Use `pwd`, short for print working directory.",
          "Type just `pwd`, nothing else, and press Enter.",
        ],
      },
      {
        text: "Look at what is in this folder. You should see `Documents` and `Downloads`.",
        hints: ["Think of switching on the light to see what is in a room.", "Use `ls`, short for list.", "Type just `ls` and press Enter."],
      },
      {
        text: "Create a folder called `toko-kue`. No message appears when it works. Check with `ls` if you are unsure.",
        hints: [
          "You need the command that creates a folder, followed by the folder's name.",
          "Use `mkdir`, short for make directory.",
          "To create a folder called `recipes`, you would type `mkdir recipes`. Change the name.",
        ],
      },
      {
        text: "Go into the `toko-kue` folder. The text to the left of the `$` changes too.",
        hints: [
          "Creating a folder does not move you into it.",
          "Use `cd`, short for change directory.",
          "To enter a folder called `recipes`, you would type `cd recipes`. Change the name.",
        ],
      },
      {
        text: "Inside `toko-kue`, create three folders: `css`, `js` and `gambar` (images).",
        hints: [
          "Use the same command you used to create `toko-kue`.",
          "`mkdir` accepts several names at once, separated by spaces.",
          "To create two folders, for example: `mkdir photos videos`.",
        ],
      },
      {
        text: "Create two empty files: `index.html` here, and `style.css` inside the `css` folder.",
        hints: [
          "Files are created with a different command from folders.",
          "Use `touch`. For a file inside a folder, write the folder name, a slash, then the file name.",
          "With other names: `touch notes.txt` and `touch photos/list.txt`.",
        ],
      },
    ],
  },
});

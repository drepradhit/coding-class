import { ask, challenge, gap, order, terminal } from "@/lib/exercise-pack";

const shop = { toko: { "index.html": "<h1>Toko Kue Rani</h1>\n", gambar: { "donat.jpg": "(foto donat)\n" }, halaman: { "kontak.html": "<h1>Kontak</h1>\n" } } };
const me = ['git config --global user.name "Budi Santoso"', 'git config --global user.email "budi@contoh.com"'];
const github = "https://github.com/budi/resep.git";

/** Modules 5 to 9: the terminal, thinking in steps, fixing bugs, Git and the final project. */
export const logikaDanGit = [
  terminal(
    "mulai-ngoding-terminal-04",
    [
      ["Empat perintah pertamamu", "Your first four commands"],
      ["Ketik perintahnya, tekan Enter, lalu baca jawabannya. Salah ketik tidak merusak apa pun.", "Type a command, press Enter and read the answer. A typo breaks nothing."],
      ["Selalu beri spasi setelah nama perintah.", "Always put a space after the command's name."],
      ["Ada perintah yang menjawab, seperti `echo` dan `ls`. Ada juga yang diam saat berhasil, seperti `mkdir`.", "Some commands answer, such as `echo` and `ls`. Others stay silent when they work, such as `mkdir`."],
    ],
    [
      [
        ["Buat terminal menampilkan `Halo, terminal`.", "Make the terminal show `Halo, terminal` (hello, terminal)."],
        [{ ran: "echo" }, { saw: "Halo, terminal" }],
        [
          ["Ada perintah yang mengulang tulisan yang kamu berikan.", "One command repeats the text you give it."],
          ["Pakai `echo`, spasi, lalu tulisannya di dalam tanda kutip.", "Use `echo`, a space, then the text in quotes."],
          ["Untuk tulisan lain, contohnya `echo \"Selamat pagi\"`.", "For other text it would be `echo \"Good morning\"`."],
        ],
        'echo "Halo, terminal"',
      ],
      [
        ["Lihat isi folder tempatmu sekarang.", "Look at what is in the folder you are in."],
        [{ ran: "ls" }],
        [
          ["Perintahnya hanya dua huruf.", "The command has only two letters."],
          ["Pakai `ls`, singkatan dari list.", "Use `ls`, short for list."],
          ["Ketik `ls` saja, lalu tekan Enter.", "Type just `ls` and press Enter."],
        ],
        "ls",
      ],
      [
        ["Buat folder bernama `resep`. Kalau berhasil, tidak ada jawaban.", "Create a folder called `resep` (recipes). There is no answer when it works."],
        [{ dir: "resep" }],
        [
          ["Kamu butuh perintah pembuat folder, diikuti namanya.", "You need the command that creates a folder, followed by its name."],
          ["Pakai `mkdir`, singkatan dari make directory.", "Use `mkdir`, short for make directory."],
          ["Untuk folder `foto`, contohnya `mkdir foto`. Ganti namanya.", "For a folder called `photos` it would be `mkdir photos`. Change the name."],
        ],
        "mkdir resep",
      ],
      [
        ["Layarnya sudah penuh. Bersihkan supaya kosong lagi.", "The screen is getting full. Clear it."],
        [{ ran: "clear" }],
        [
          ["Perintahnya kata bahasa Inggris yang berarti bersihkan.", "The command is a plain word for making something empty."],
          ["Pakai `clear`.", "Use `clear`."],
          ["Ketik `clear` saja, lalu tekan Enter. Foldermu tidak ikut terhapus.", "Type just `clear` and press Enter. Your folders are not deleted."],
        ],
        "clear",
      ],
    ],
  ),
  ask(
    "mulai-ngoding-terminal-05",
    ["`command not found`", "`command not found`"],
    ["Kamu mengetik `echo\"Halo\"` dan terminal menjawab `command not found: echoHalo`. Apa yang salah?", "You type `echo\"Hello\"` and the terminal answers `command not found: echoHello`. What is wrong?"],
    ["Baca nama perintah yang disebut di pesannya.", "Read the command name in the message."],
    [
      [["Tidak ada spasi setelah `echo`", "There is no space after `echo`"], ["Tanpa spasi, semuanya dianggap satu nama perintah.", "Without a space it is all read as one command name."]],
      [["Terminalnya rusak", "The terminal is broken"], ["Terminal bekerja, dan bahkan menyebut nama yang tidak ia kenal.", "It works, and even names what it does not know."]],
      [["Tanda kutipnya harus dihapus", "The quotes must go"], ["Tanpa kutip tetap salah kalau spasinya tidak ada.", "It is still wrong without quotes if the space is missing."]],
      [["`echo` harus dipasang dulu", "`echo` must be installed first"], ["`echo` sudah ada di setiap terminal.", "`echo` comes with every terminal."]],
    ],
  ),
  gap(
    "mulai-ngoding-terminal-06",
    [
      ["Bagian dari prompt", "Parts of the prompt"],
      ["Lihat prompt ini:\n\n```text\nbudi@laptop ~/resep $\n```\n\nIsi jawabannya.", "Look at this prompt:\n\n```text\nbudi@laptop ~/resep $\n```\n\nFill in the answers."],
      ["Nama pengguna ada di depan `@`. Tempatmu ada di antara nama komputer dan `$`.", "The user is before the `@`. Your location is between the computer's name and the `$`."],
      ["Prompt selalu memberi tahu siapa kamu dan di folder mana.", "The prompt always tells you who you are and which folder you are in."],
    ],
    ["Pengguna : [[0]]\nKomputer : [[1]]\nFolder   : [[2]]", "User     : [[0]]\nComputer : [[1]]\nFolder   : [[2]]"],
    [["budi"], ["laptop"], ["~/resep", "resep"]],
  ),

  terminal(
    "mulai-ngoding-path-04",
    [
      ["Berpindah dengan path", "Moving with paths"],
      ["Folder `toko` berisi `gambar` dan `halaman`. Jelajahi keduanya dengan path relatif dan absolut.", "The folder `toko` (shop) holds `gambar` (images) and `halaman` (pages). Explore both with relative and absolute paths."],
      ["Lupa posisimu? Ketik `pwd`.", "Lost? Type `pwd`."],
      ["`..` membawamu keluar satu folder, sehingga dari `halaman` kamu bisa menunjuk isi `gambar`.", "`..` takes you out one folder, so from `halaman` you can point at what is in `gambar`."],
    ],
    [
      [
        ["Masuk ke folder `halaman` yang ada di dalam `toko`, dengan **satu** perintah.", "Go into the folder `halaman` inside `toko` with **one** command."],
        [{ cwd: "toko/halaman" }],
        [
          ["`cd` bisa menerima beberapa folder sekaligus.", "`cd` accepts several folders at once."],
          ["Pisahkan nama foldernya dengan garis miring.", "Separate the folder names with a slash."],
          ["Untuk folder lain, contohnya `cd toko/gambar`.", "For another folder it would be `cd toko/gambar`."],
        ],
        "cd toko/halaman",
      ],
      [
        ["Dari sini, lihat isi folder `gambar` **tanpa berpindah**. Harus muncul `donat.jpg`.", "From here, list the folder `gambar` **without moving**. You should see `donat.jpg`."],
        [{ ran: "ls" }, { saw: "donat.jpg" }, { cwd: "toko/halaman" }],
        [
          ["Keluar satu folder dulu, lalu masuk ke `gambar`, semuanya di dalam satu path.", "Go out one folder, then into `gambar`, all in one path."],
          ["Pakai `ls`, dengan path yang diawali `../`.", "Use `ls` with a path that starts with `../`."],
          ["Untuk folder bernama `css`, contohnya `ls ../css`.", "For a folder called `css` it would be `ls ../css`."],
        ],
        "ls ../gambar",
      ],
      [
        ["Naik satu folder, kembali ke `toko`.", "Go up one folder, back to `toko`."],
        [{ cwd: "toko" }],
        [
          ["Ada tanda dua karakter yang berarti folder di luarnya.", "Two characters stand for the folder outside."],
          ["Pakai `cd` dengan dua titik.", "Use `cd` with two dots."],
          ["Untuk naik dua folder, contohnya `cd ../..`. Kamu hanya perlu satu.", "To go up two folders it would be `cd ../..`. You need only one."],
        ],
        "cd ..",
      ],
      [
        ["Pindah ke `gambar` memakai path **absolut**, yang dimulai dari `/home/budi`.", "Go to `gambar` with an **absolute** path, starting at `/home/budi`."],
        [{ cwd: "toko/gambar" }],
        [
          ["Path absolut menyebut semua folder dari paling luar.", "An absolute path names every folder from the outermost one."],
          ["Tulis `cd`, lalu `/home/budi`, lalu folder berikutnya sampai `gambar`.", "Write `cd`, then `/home/budi`, then each folder until `gambar`."],
          ["Untuk `halaman`, contohnya `cd /home/budi/toko/halaman`.", "For `halaman` it would be `cd /home/budi/toko/halaman`."],
        ],
        "cd /home/budi/toko/gambar",
      ],
    ],
    { files: shop },
  ),
  gap(
    "mulai-ngoding-path-05",
    [
      ["Gambar yang tidak muncul", "The missing image"],
      ["File `halaman/kontak.html` ingin menampilkan `gambar/donat.jpg`. Kedua folder itu bersebelahan di dalam `toko`. Lengkapi alamatnya.", "The file `halaman/kontak.html` should show `gambar/donat.jpg`. Both folders sit side by side in `toko`. Complete the address."],
      ["Dari folder `halaman`, kamu harus keluar dulu.", "From the folder `halaman` you must go out first."],
      ["`../` keluar ke `toko`, lalu `gambar/donat.jpg` menunjuk fotonya.", "`../` goes out to `toko`, then `gambar/donat.jpg` points at the photo."],
    ],
    '<img src="[[0]]/[[1]]/donat.jpg" alt="Donat">',
    [[".."], ["gambar"]],
  ),
  ask(
    "mulai-ngoding-path-06",
    ["Hanya tampil di laptopmu", "It only shows on your laptop"],
    ["Halamanmu memakai `<img src=\"/Users/budi/toko/gambar/donat.jpg\">`. Fotonya tampil di laptopmu, tapi tidak di laptop teman. Kenapa?", "Your page uses `<img src=\"/Users/budi/toko/gambar/donat.jpg\">`. The photo shows on your laptop but not on a friend's. Why?"],
    ["Folder siapa yang disebut di alamat itu?", "Whose folder does that address name?"],
    [
      [["Alamatnya absolut dan menunjuk folder di laptopmu", "The address is absolute and points at a folder on your laptop"], ["Pakai `gambar/donat.jpg`, yang dimulai dari letak file HTML-nya.", "Use `gambar/donat.jpg`, which starts from where the HTML file is."]],
      [["Laptop teman tidak bisa menampilkan `.jpg`", "Your friend's laptop cannot show `.jpg`"], ["Semua browser bisa menampilkan `.jpg`.", "Every browser can show `.jpg`."]],
      [["Kurang `../` di depannya", "It needs `../` in front"], ["`../` di depan path absolut tetap menunjuk tempat yang salah.", "`../` in front of an absolute path still points at the wrong place."]],
      [["Fotonya terlalu besar", "The photo is too big"], ["Ukuran foto tidak membuatnya hilang hanya di satu laptop.", "Size does not make it vanish on just one laptop."]],
    ],
  ),

  order(
    "mulai-ngoding-algoritma-04",
    [
      ["Menghitung kembalian", "Working out change"],
      ["Susun langkah kasir, dari menghitung sampai memberi kembalian.", "Order the cashier's steps, from adding up to giving change."],
      ["Kembalian baru bisa dihitung setelah tahu total dan uangnya.", "Change can only be worked out once you know the total and the money."],
      ["Setiap langkah memakai hasil dari langkah sebelumnya.", "Each step uses the result of the one before."],
    ],
    ["Kalikan harga dengan jumlah barang untuk mendapat total", "Sebutkan total itu ke pembeli", "Terima uang dari pembeli", "Kurangi uang itu dengan total", "Berikan hasilnya sebagai kembalian"],
    ["Multiply the price by the number of items to get the total", "Tell the customer that total", "Take the customer's money", "Subtract the total from that money", "Give the result as change"],
  ),
  challenge(
    "mulai-ngoding-algoritma-05",
    "js",
    {
      starter: "function change(price, amount, paid) {\n  const total = price * amount;\n  return 0;\n}\n",
      solution: "function change(price, amount, paid) {\n  const total = price * amount;\n  return paid - total;\n}\n",
      checks: [{ call: "change(5000, 3, 20000)", expect: 5000 }, { call: "change(8000, 2, 50000)", expect: 34000 }, { call: "change(3000, 1, 3000)", expect: 0 }],
    },
    {
      title: "Mesin kembalian",
      prompt: "Ganti `0` supaya hasilnya kembalian. `price` adalah harga, `amount` jumlah barang, dan `paid` uang pembeli. Kata `function` hanya membungkus kode supaya bisa dicoba dengan banyak angka, dan `return` memberi hasilnya.",
      hint: "Total sudah dihitung di baris atasnya. Kembalian adalah uang dikurangi total.",
      explain: "Satu rumus yang benar bekerja untuk semua angka. Karena itu ujiannya memakai tiga contoh, termasuk uang pas.",
      tests: ["3 donat Rp5.000, bayar Rp20.000", "2 bolu Rp8.000, bayar Rp50.000", "Uang pas, kembaliannya 0"],
    },
    {
      title: "The change machine",
      prompt: "Replace `0` so the result is the change. `price` is the price, `amount` the number of items and `paid` the customer's money. The word `function` only wraps the code so it can be tried with many numbers, and `return` gives the result.",
      hint: "The total is worked out on the line above. Change is the money minus the total.",
      explain: "One correct formula works for every number. That is why it is tested with three examples, including exact money.",
      tests: ["3 donuts at 5,000, paid with 20,000", "2 cakes at 8,000, paid with 50,000", "Exact money, so the change is 0"],
    },
  ),
  ask(
    "mulai-ngoding-algoritma-06",
    ["Langkah yang jelas", "The clear step"],
    ["Kamu menulis langkah membuat teh untuk robot. Kalimat mana yang tidak bisa disalahartikan?", "You write steps for a robot making tea. Which sentence cannot be misread?"],
    ["Cari angka dan tanda kapan selesainya.", "Look for a number and a clear end."],
    [
      [["Aduk 10 kali, lalu angkat sendoknya", "Stir 10 times, then lift the spoon"], ["Jumlahnya jelas dan ada akhirnya.", "The count is clear and it ends."]],
      [["Aduk secukupnya", "Stir enough"], ["Robot tidak tahu berapa yang cukup.", "A robot does not know how much is enough."]],
      [["Aduk terus", "Keep stirring"], ["Tidak ada akhirnya, jadi robot akan mengaduk selamanya.", "It has no end, so the robot stirs forever."]],
      [["Aduk seperti biasa", "Stir as usual"], ["Robot tidak punya kebiasaan. Semua harus ditulis.", "A robot has no habits. Everything must be written."]],
    ],
  ),

  ask(
    "mulai-ngoding-flowchart-04",
    ["Bentuk untuk pertanyaan", "The shape for a question"],
    ["Di flowchart, bentuk mana yang dipakai untuk \"Apakah total lebih dari 50.000?\"", "In a flowchart, which shape is used for \"Is the total over 50,000?\""],
    ["Bentuk itu selalu punya dua panah keluar.", "That shape always has two arrows going out."],
    [
      [["Belah ketupat", "A diamond"], ["Belah ketupat berisi pertanyaan ya atau tidak.", "A diamond holds a yes or no question."]],
      [["Kotak", "A box"], ["Kotak untuk proses, misalnya menghitung total.", "A box is a process, such as working out the total."]],
      [["Lonjong", "An oval"], ["Lonjong untuk mulai dan selesai.", "An oval is the start or end."]],
      [["Jajar genjang", "A slanted box"], ["Jajar genjang untuk input dan output.", "A slanted box is input or output."]],
    ],
  ),
  challenge(
    "mulai-ngoding-flowchart-05",
    "js",
    {
      starter: "function delivery(total) {\n  if (total > 50000) {\n    return 0;\n  } else {\n    return 10000;\n  }\n}\n",
      solution: "function delivery(total) {\n  if (total >= 50000) {\n    return 0;\n  } else {\n    return 10000;\n  }\n}\n",
      checks: [{ call: "delivery(60000)", expect: 0 }, { call: "delivery(50000)", expect: 0 }, { call: "delivery(49000)", expect: 10000 }],
    },
    {
      title: "Salah tepat di batasnya",
      prompt: "Belanja minimal Rp50.000 harusnya gratis ongkir. Pembeli yang belanja **tepat** Rp50.000 masih membayar 10.000. Perbaiki satu tanda di kode ini.",
      hint: "`>` berarti lebih dari. Kamu butuh tanda yang berarti lebih dari atau sama dengan.",
      explain: "`>=` ikut menghitung angka batasnya. Kesalahan seperti ini hanya ketahuan kalau batasnya diuji.",
      tests: ["Rp60.000 gratis ongkir", "Tepat Rp50.000 gratis ongkir", "Rp49.000 membayar 10.000"],
    },
    {
      title: "Wrong exactly at the limit",
      prompt: "Orders of at least 50,000 should get free delivery. A customer who spends **exactly** 50,000 still pays 10,000. Fix one sign in this code.",
      hint: "`>` means greater than. You need the sign for greater than or equal to.",
      explain: "`>=` includes the limit itself. A mistake like this only shows when you test the limit.",
      tests: ["60,000 gets free delivery", "Exactly 50,000 gets free delivery", "49,000 pays 10,000"],
    },
  ),
  gap(
    "mulai-ngoding-flowchart-06",
    [
      ["Dari belah ketupat ke `if`", "From diamond to `if`"],
      ["Belah ketupatnya: \"Apakah hujan?\" Ya: bawa payung. Tidak: pakai topi. Lengkapi kodenya.", "The diamond asks \"Is it raining?\" Yes: take an umbrella. No: wear a hat. Complete the code."],
      ["Kosong pertama berarti jika, kosong kedua berarti selain itu.", "The first gap means if, the second means otherwise."],
      ["Panah ya menjadi isi `if`, panah tidak menjadi isi `else`.", "The yes arrow becomes the `if` part, the no arrow becomes the `else` part."],
    ],
    ['const raining = true;\n\n[[0]] (raining) {\n  console.log("Bawa payung");\n} [[1]] {\n  console.log("Pakai topi");\n}', 'const raining = true;\n\n[[0]] (raining) {\n  console.log("Take an umbrella");\n} [[1]] {\n  console.log("Wear a hat");\n}'],
    [["if"], ["else"]],
  ),

  order(
    "mulai-ngoding-pseudocode-04",
    [
      ["Rencana menjumlahkan belanja", "A plan for adding prices"],
      ["Susun pseudocode yang menjumlahkan semua harga, lalu menampilkannya.", "Order the pseudocode that adds up every price and then shows the sum."],
      ["Nilai awal dibuat sebelum mengulang. Hasil ditampilkan setelah semuanya selesai.", "The starting value comes before the loop. The result is shown after it."],
      ["Mulai dari 0, tambah satu per satu, lalu tampilkan sekali di akhir.", "Start at 0, add one by one, then show it once at the end."],
    ],
    ["SIMPAN daftar harga: 5000, 8000, 3000", "SIMPAN total = 0, untuk menjumlahkan daftar itu", "UNTUK SETIAP harga di daftar", "    tambah total dengan harga", "TAMPILKAN total"],
    ["STORE list of prices: 5000, 8000, 3000", "STORE total = 0, to add up that list", "FOR EACH price in the list", "    add the price to total", "SHOW total"],
  ),
  challenge(
    "mulai-ngoding-pseudocode-05",
    "js",
    {
      starter: "function countPassed(scores) {\n  let passed = 0;\n  for (const score of scores) {\n    // JIKA score >= 70 MAKA tambah passed dengan 1\n\n  }\n  return passed;\n}\n",
      solution: "function countPassed(scores) {\n  let passed = 0;\n  for (const score of scores) {\n    if (score >= 70) {\n      passed = passed + 1;\n    }\n  }\n  return passed;\n}\n",
      checks: [{ call: "countPassed([80, 65, 90, 70])", expect: 3 }, { call: "countPassed([50, 60])", expect: 0 }, { call: "countPassed([])", expect: 0 }],
    },
    {
      title: "Ubah rencana menjadi kode",
      prompt: "Satu baris masih berupa rencana: JIKA `score` minimal 70, tambah `passed` dengan 1. Ubah komentar itu menjadi kode.",
      hint: "Tulis `if (...) { ... }`. Di dalamnya, `passed = passed + 1;`.",
      explain: "Rencananya sudah lengkap, jadi yang tersisa hanya menerjemahkan. Daftar kosong menghasilkan 0 karena perulangannya tidak pernah jalan.",
      tests: ["80, 65, 90, 70: tiga lulus", "50 dan 60: tidak ada yang lulus", "Daftar kosong: 0"],
    },
    {
      title: "Turn the plan into code",
      prompt: "One line is still a plan (in Indonesian): IF `score` is at least 70, add 1 to `passed`. Turn that comment into code.",
      hint: "Write `if (...) { ... }`. Inside it, `passed = passed + 1;`.",
      explain: "The plan was complete, so only the translation was left. An empty list gives 0 because the loop never runs.",
      tests: ["80, 65, 90, 70: three passed", "50 and 60: nobody passed", "An empty list: 0"],
    },
  ),
  ask(
    "mulai-ngoding-pseudocode-06",
    ["Telusuri di kepala", "Trace it in your head"],
    ["Pseudocode ini dijalankan:\n\n```text\nSIMPAN total = 0\nUNTUK SETIAP angka di 2, 5, 1\n    JIKA angka > 1 MAKA\n        tambah total dengan angka\nTAMPILKAN total\n```\n\nBerapa yang tampil?", "This pseudocode runs:\n\n```text\nSTORE total = 0\nFOR EACH number in 2, 5, 1\n    IF number > 1 THEN\n        add number to total\nSHOW total\n```\n\nWhat does it show?"],
    ["Buat tabel kecil: angka, apakah lolos, dan totalnya.", "Make a small table: the number, does it pass, and the total."],
    [
      [["7", "7"], ["2 dan 5 lolos. Angka 1 tidak lebih dari 1, jadi dilewati.", "2 and 5 pass. 1 is not greater than 1, so it is skipped."]],
      [["8", "8"], ["Angka 1 ikut dijumlahkan. Tandanya `>`, jadi 1 tidak lolos.", "This also adds 1. The sign is `>`, so 1 does not pass."]],
      [["2", "2"], ["Itu banyaknya angka yang lolos, bukan jumlahnya.", "That is how many numbers pass, not their sum."]],
      [["0", "0"], ["Total bertambah setiap ada angka yang lolos.", "The total grows for each number that passes."]],
    ],
  ),

  challenge(
    "mulai-ngoding-proyek-04",
    "js",
    {
      starter: "function water(people) {\n  return 400;\n}\n",
      solution: "function water(people) {\n  return people * 400;\n}\n",
      checks: [{ call: "water(1)", expect: 400 }, { call: "water(2)", expect: 800 }, { call: "water(5)", expect: 2000 }],
    },
    {
      title: "Air untuk beberapa orang",
      prompt: "Setiap orang butuh 400 ml air. Ubah supaya hasilnya sesuai jumlah orang di `people`.",
      hint: "Kalikan jumlah orang dengan kebutuhan satu orang.",
      explain: "Jawaban `400` benar untuk satu orang saja. Rumusnya benar untuk semua.",
      tests: ["1 orang: 400 ml", "2 orang: 800 ml", "5 orang: 2000 ml"],
    },
    {
      title: "Water for several people",
      prompt: "Each person needs 400 ml of water. Change it so the result fits the number in `people`.",
      hint: "Multiply the number of people by what one person needs.",
      explain: "The answer `400` is right for one person only. The formula is right for everyone.",
      tests: ["1 person: 400 ml", "2 people: 800 ml", "5 people: 2000 ml"],
    },
  ),
  order(
    "mulai-ngoding-proyek-05",
    [
      ["Cabai sebelum dituang", "Chilli before pouring"],
      ["Susun kodenya: rebus air, tambahkan cabai kalau pedas, lalu tuang.", "Order the code: boil water, add chilli if it is spicy, then pour."],
      ["Daftar kosong dibuat dulu. Kurung tutup `}` mengakhiri isi `if`.", "The empty list comes first. The closing `}` ends the `if` part."],
      ["Urutan `push` menentukan urutan langkah di hasil akhirnya.", "The order of each `push` decides the order of the steps."],
    ],
    ["const steps = [];", 'steps.push("Rebus air");', "if (spicy) {", '  steps.push("Tambahkan cabai");', "}", 'steps.push("Tuang ke mangkuk");'],
    ["const steps = [];", 'steps.push("Boil water");', "if (spicy) {", '  steps.push("Add chilli");', "}", 'steps.push("Pour into a bowl");'],
  ),
  challenge(
    "mulai-ngoding-proyek-06",
    "js",
    {
      starter: 'function cook(people) {\n  return `Rebus ${people * 400} ml air`;\n}\n',
      solution: 'function cook(people) {\n  if (people < 1) {\n    return "Jumlah orang minimal 1";\n  }\n  return `Rebus ${people * 400} ml air`;\n}\n',
      checks: [{ call: "cook(2)", expect: "Rebus 800 ml air" }, { call: "cook(0)", expect: "Jumlah orang minimal 1" }, { call: "cook(1)", expect: "Rebus 400 ml air" }],
    },
    {
      title: "Bagaimana kalau 0 orang?",
      prompt: "Kalau `people` kurang dari 1, hasilnya harus `Jumlah orang minimal 1`. Selain itu, hasilnya tetap seperti sekarang.",
      hint: "Tulis `if (people < 1) { return \"...\"; }` di baris pertama, sebelum `return` yang sudah ada.",
      explain: "Masalah diperiksa di awal, jadi sisa kodenya hanya mengurus keadaan yang benar.",
      tests: ["2 orang: Rebus 800 ml air", "0 orang: pesan minimal 1", "1 orang: Rebus 400 ml air"],
    },
    {
      title: "What about 0 people?",
      prompt: "When `people` is less than 1, the result should be `Jumlah orang minimal 1` (at least 1 person). Otherwise it stays as it is now (*Rebus ... ml air* means boil ... ml of water).",
      hint: "Write `if (people < 1) { return \"...\"; }` on the first line, before the `return` that is there.",
      explain: "Problems are checked first, so the rest of the code only handles the normal case.",
      tests: ["2 people: Rebus 800 ml air", "0 people: the minimum message", "1 person: Rebus 400 ml air"],
    },
  ),

  gap(
    "mulai-ngoding-error-04",
    [
      ["Ambil tiga informasi", "Take three facts"],
      ["Pesan errornya:\n\n```text\nTypeError: name.toUppercase is not a function\n    at script.js:5:18\n```\n\nIsi jawabannya.", "The error message:\n\n```text\nTypeError: name.toUppercase is not a function\n    at script.js:5:18\n```\n\nFill in the answers."],
      ["Jenis ada di paling depan. Setelah nama file ada nomor baris, lalu nomor hurufnya.", "The kind comes first. After the file name comes the line, then the character."],
      ["Buka baris 5, lalu perbaiki menjadi `toUpperCase`.", "Open line 5 and correct it to `toUpperCase`."],
    ],
    ["Jenis error : [[0]]\nNama file   : [[1]]\nNomor baris : [[2]]", "Kind of error : [[0]]\nFile name     : [[1]]\nLine number   : [[2]]"],
    [["TypeError"], ["script.js"], ["5"]],
  ),
  challenge(
    "mulai-ngoding-error-05",
    "js",
    {
      starter: "function total(price, amount) {\n  const result = price * amuont;\n  return reslt;\n}\n",
      solution: "function total(price, amount) {\n  const result = price * amount;\n  return result;\n}\n",
      checks: [{ call: "total(5000, 3)", expect: 15000 }, { call: "total(2000, 1)", expect: 2000 }, { call: "total(9000, 0)", expect: 0 }],
    },
    {
      title: "Dua nama yang salah ketik",
      prompt: "Kode ini punya dua `ReferenceError`. Jalankan, baca nama yang tidak dikenal, lalu perbaiki satu per satu.",
      hint: "Error kedua baru muncul setelah yang pertama diperbaiki. Cocokkan setiap nama dengan tempat ia dibuat.",
      explain: "Program berhenti di error pertama. Karena itu, perbaiki satu, jalankan lagi, lalu lihat yang berikutnya.",
      tests: ["3 barang seharga 5000", "1 barang seharga 2000", "Tanpa barang hasilnya 0"],
    },
    {
      title: "Two misspelled names",
      prompt: "This code has two `ReferenceError`s. Run it, read which name is unknown and fix them one at a time.",
      hint: "The second error only appears after the first is fixed. Match each name with the place it was created.",
      explain: "A program stops at the first error. So fix one, run again, then look at the next.",
      tests: ["3 items at 5000", "1 item at 2000", "No items give 0"],
    },
  ),
  ask(
    "mulai-ngoding-error-06",
    ["Tidak ada yang tampil", "Nothing shows"],
    ["Program ini tidak menampilkan apa pun selain error, padahal baris pertamanya benar:\n\n```js\nconsole.log(\"Mulai\");\nconsole.log(\"Selesai\";\n```\n\nKenapa `Mulai` tidak tampil?", "This program shows nothing but an error, even though line one is correct:\n\n```js\nconsole.log(\"Start\");\nconsole.log(\"Done\";\n```\n\nWhy does `Start` not show?"],
    ["Ada kurung yang hilang. Jenis error apa itu?", "A bracket is missing. What kind of error is that?"],
    [
      [["SyntaxError membuat tidak satu baris pun dijalankan", "A SyntaxError means not a single line runs"], ["Kode dibaca seluruhnya dulu. Kalau susunannya salah, program tidak dimulai.", "The code is read in full first. When the structure is wrong, it never starts."]],
      [["Baris pertama juga salah", "Line one is wrong too"], ["Baris pertama lengkap: kutip dan kurungnya berpasangan.", "Line one is complete: its quotes and brackets are paired."]],
      [["Komputer mengerjakan dari bawah ke atas", "Computers work from bottom to top"], ["Program berjalan dari atas. Masalahnya, program ini tidak pernah mulai.", "Programs run from the top. This one never started."]],
      [["`console.log` hanya boleh dipakai sekali", "`console.log` can be used only once"], ["Boleh dipakai sebanyak yang kamu mau.", "You can use it as often as you like."]],
    ],
  ),

  challenge(
    "mulai-ngoding-debug-04",
    "js",
    {
      starter: "function sum(prices) {\n  let total = 0;\n  for (const price of prices) {\n    total = price;\n  }\n  return total;\n}\n",
      solution: "function sum(prices) {\n  let total = 0;\n  for (const price of prices) {\n    total = total + price;\n  }\n  return total;\n}\n",
      checks: [{ call: "sum([10000, 8000])", expect: 18000 }, { call: "sum([500, 500, 500])", expect: 1500 }, { call: "sum([])", expect: 0 }],
    },
    {
      title: "Total yang selalu diganti",
      prompt: "`sum([10000, 8000])` menghasilkan 8000, padahal harusnya 18000. Tidak ada pesan error. Temukan barisnya dan perbaiki.",
      hint: "Tambahkan `console.log(total);` di dalam perulangan, lalu lihat apakah nilainya bertambah.",
      explain: "`total = price` mengganti nilai lama. `total = total + price` menambahkannya.",
      tests: ["10000 dan 8000 menjadi 18000", "Tiga kali 500 menjadi 1500", "Tanpa barang hasilnya 0"],
    },
    {
      title: "A total that keeps being replaced",
      prompt: "`sum([10000, 8000])` gives 8000 but should give 18000. There is no error message. Find the line and fix it.",
      hint: "Add `console.log(total);` inside the loop and see whether the value grows.",
      explain: "`total = price` replaces the old value. `total = total + price` adds to it.",
      tests: ["10000 and 8000 make 18000", "Three times 500 make 1500", "No items give 0"],
    },
  ),
  order(
    "mulai-ngoding-debug-05",
    [
      ["Urutan mencari bug", "The order for finding a bug"],
      ["Urutkan cara melacak hasil yang salah.", "Order the steps for tracking down a wrong result."],
      ["Kamu perlu tahu hasil yang benar sebelum bisa membandingkan.", "You need the right result before you can compare."],
      ["Harapkan, cetak, bandingkan, perbaiki, lalu uji lagi.", "Expect, print, compare, fix, then test again."],
    ],
    ["Tulis hasil yang seharusnya", "Cetak nilai di tengah program", "Bandingkan yang tercetak dengan yang seharusnya", "Ubah satu baris yang membuatnya berbeda", "Uji perbaikan itu dengan data lain"],
    ["Write down what the result should be", "Print a value in the middle of the program", "Compare what is printed with what it should be", "Change the one line that makes them differ", "Test that fix with other data"],
  ),
  ask(
    "mulai-ngoding-debug-06",
    ["Salahnya sebelum atau sesudah?", "Before or after?"],
    ["Program punya 20 baris dan hasil akhirnya salah. Kamu mencetak nilai di baris 10, dan nilainya **benar**. Di mana kamu mencari berikutnya?", "A program has 20 lines and its final result is wrong. You print a value on line 10 and it is **right**. Where do you look next?"],
    ["Kalau sampai baris 10 masih benar, bagian mana yang tersisa?", "If all is well up to line 10, what is left?"],
    [
      [["Di baris 11 sampai 20", "In lines 11 to 20"], ["Sampai baris 10 masih benar, jadi kesalahannya terjadi setelahnya. Separuh program sudah bisa dicoret.", "Up to line 10 it is right, so the mistake comes later. Half the program is ruled out."]],
      [["Di baris 1 sampai 9", "In lines 1 to 9"], ["Kalau salahnya di sana, nilai di baris 10 sudah ikut salah.", "A mistake there would already make line 10 wrong."]],
      [["Tidak perlu, programnya sudah benar", "Nowhere, the program is right"], ["Hasil akhirnya masih salah, jadi bug-nya masih ada.", "The final result is still wrong, so the bug is still there."]],
      [["Tulis ulang semuanya dari awal", "Rewrite everything"], ["Kamu sudah tahu separuhnya benar. Menulis ulang bisa membuat bug baru.", "You know half of it is right. A rewrite can add new bugs."]],
    ],
  ),

  ask(
    "mulai-ngoding-bantuan-04",
    ["Pertanyaan yang bisa dijawab", "A question people can answer"],
    ["Mana pesan yang paling cepat mendapat jawaban di grup?", "Which message gets an answer in the group the fastest?"],
    ["Cari yang menyebut tujuan, hasil, dan kodenya.", "Look for the goal, the result and the code."],
    [
      [["\"Harapannya 18000, hasilnya 8000. Ini 3 baris kodenya: ...\"", "\"I expect 18000 but get 8000. Here are the 3 lines: ...\""], ["Orang langsung bisa mencoba dan menemukan masalahnya.", "People can try it and spot the problem straight away."]],
      [["\"Ada yang jago JavaScript?\"", "\"Is anyone good at JavaScript?\""], ["Belum ada pertanyaannya, jadi orang harus bertanya balik.", "There is no question yet, so people must ask you back."]],
      [["\"Kodeku error, tolong!!\"", "\"My code has an error, help!!\""], ["Errornya apa dan kodenya mana? Tidak ada yang bisa dijawab.", "Which error, and where is the code? Nobody can answer this."]],
      [["Foto layar yang miring, tanpa penjelasan", "A tilted photo of the screen with no explanation"], ["Kode di foto tidak bisa disalin untuk dicoba.", "Code in a photo cannot be copied and tried."]],
    ],
  ),
  order(
    "mulai-ngoding-bantuan-05",
    [
      ["Susun pertanyaannya", "Put the question together"],
      ["Susun pesan minta bantuan sesuai pola di materi.", "Order this request for help following the template in the lesson."],
      ["Mulai dari tujuanmu. Yang sudah dicoba ditulis paling akhir.", "Start with your goal. What you tried comes last."],
      ["Tujuan, harapan, hasil, kode, lalu yang sudah dicoba.", "Goal, expected, got, code, then what you tried."],
    ],
    ["Tujuan: menghitung total belanja", "Harapan: 18000", "Hasilnya: 8000, tanpa pesan error", "Kodenya: total = price;", "Dicoba: mencetak total di dalam loop"],
    ["Goal: add up an order", "Expected: 18000", "Got: 8000, no error message", "Code: total = price;", "Tried: printing total inside the loop"],
  ),
  ask(
    "mulai-ngoding-bantuan-06",
    ["Jawaban dari AI", "An answer from AI"],
    ["AI memberi kode yang katanya pasti benar. Apa yang kamu lakukan dulu?", "An AI gives you code and says it is certainly correct. What do you do first?"],
    ["Nada yakin tidak sama dengan benar.", "Sounding sure is not the same as being right."],
    [
      [["Menjalankannya dan mencocokkan dengan hasil yang diharapkan", "Run it and compare it with the result you expect"], ["AI bisa salah dengan nada yakin. Hasil yang kamu lihat sendiri yang menentukan.", "AI can be wrong and sound sure. What you see for yourself decides."]],
      [["Langsung menempelkannya ke proyek", "Paste it straight into the project"], ["Kamu bisa memasukkan bug yang tidak kamu pahami.", "You may add a bug you do not understand."]],
      [["Mengirim password supaya AI bisa mengeceknya", "Send your password so the AI can check it"], ["Jangan pernah mengirim password atau kunci API ke mana pun.", "Never send passwords or API keys anywhere."]],
      [["Menghapus kodemu dan memakai punya AI", "Delete your code and use the AI's"], ["Kamu kehilangan kerjaanmu dan tidak belajar apa yang salah.", "You lose your work and do not learn what was wrong."]],
    ],
  ),

  terminal(
    "mulai-ngoding-git-04",
    [
      ["Repo pertamamu", "Your first repo"],
      ["Perkenalkan dirimu ke Git, lalu buat folder yang riwayatnya dicatat. Boleh memakai nama dan email karangan.", "Introduce yourself to Git, then create a folder whose history is recorded. You may use a made-up name and email."],
      ["Perintah `git config` tidak menjawab apa-apa kalau berhasil.", "`git config` answers nothing when it works."],
      ["Mulai sekarang Git mencatat folder `resep`. Folder lain tidak ikut dicatat.", "From now on Git records the folder `resep`. Other folders are not recorded."],
    ],
    [
      [
        ["Beri tahu Git namamu, dengan `user.name`.", "Tell Git your name with `user.name`."],
        [{ file: ".gitconfig", has: "name =" }],
        [
          ["Pengaturan Git diubah dengan perintah yang diawali `git config`.", "You change Git's settings with a command that starts with `git config`."],
          ["Pakai `git config --global user.name`, lalu namamu di dalam kutip.", "Use `git config --global user.name`, then your name in quotes."],
          ["Contoh untuk Siti: `git config --global user.name \"Siti Aminah\"`.", "For Siti it would be `git config --global user.name \"Siti Aminah\"`."],
        ],
        'git config --global user.name "Budi Santoso"',
      ],
      [
        ["Beri tahu Git email-mu, dengan `user.email`.", "Tell Git your email with `user.email`."],
        [{ file: ".gitconfig", has: "email =" }],
        [
          ["Perintahnya hampir sama dengan langkah sebelumnya.", "It is almost the same as the step before."],
          ["Ganti `user.name` menjadi `user.email`.", "Change `user.name` to `user.email`."],
          ["Contohnya `git config --global user.email \"siti@contoh.com\"`.", "For example `git config --global user.email \"siti@example.com\"`."],
        ],
        'git config --global user.email "budi@contoh.com"',
      ],
      [
        ["Buat folder `resep`, lalu masuk ke dalamnya.", "Create the folder `resep` (recipes) and go into it."],
        [{ cwd: "resep" }],
        [
          ["Ini perintah terminal biasa, bukan perintah Git.", "These are ordinary terminal commands, not Git ones."],
          ["Pakai `mkdir`, lalu `cd`.", "Use `mkdir`, then `cd`."],
          ["Untuk folder `foto`: `mkdir foto`, Enter, lalu `cd foto`.", "For a folder called `photos`: `mkdir photos`, Enter, then `cd photos`."],
        ],
        "mkdir resep && cd resep",
      ],
      [
        ["Jadikan folder ini repo Git.", "Turn this folder into a Git repo."],
        [{ git: "resep" }],
        [
          ["Perintahnya berarti memulai, disingkat dari initialize.", "The command means begin, short for initialize."],
          ["Kata keduanya `init`. Pastikan kamu sudah berada di `resep`.", "The second word is `init`. Make sure you are in `resep`."],
          ["Bentuknya seperti `git status`: kata `git`, spasi, lalu satu kata. Tidak perlu nama folder.", "It has the shape of `git status`: the word `git`, a space, then one word. No folder name is needed."],
        ],
        "git init",
      ],
      [
        ["Tanya Git bagaimana keadaannya sekarang.", "Ask Git how things stand now."],
        [{ ran: "git status" }],
        [
          ["Ini perintah Git yang paling sering dipakai.", "This is the Git command you will use most."],
          ["Pakai `git`, lalu kata Inggris untuk keadaan: status.", "Use `git`, then the word status."],
          ["Bentuknya sama dengan `git init`, hanya kata keduanya berarti keadaan. Lalu baca baris `No commits yet`.", "It has the shape of `git init`, but the second word means how things are. Then read the line `No commits yet`."],
        ],
        "git status",
      ],
    ],
  ),
  ask(
    "mulai-ngoding-git-05",
    ["Git atau GitHub?", "Git or GitHub?"],
    ["Internet di rumahmu mati. Mana yang masih bisa kamu lakukan?", "Your internet at home is down. What can you still do?"],
    ["Mana yang berjalan di laptop, dan mana yang berupa web?", "Which one runs on your laptop, and which one is a website?"],
    [
      [["Menyimpan commit dengan Git", "Save commits with Git"], ["Git berjalan di laptopmu dan menyimpan riwayat di folder `.git`.", "Git runs on your laptop and keeps the history in the `.git` folder."]],
      [["Membuka repo di web GitHub", "Open a repo on GitHub's website"], ["GitHub adalah web, jadi butuh internet.", "GitHub is a website, so it needs the internet."]],
      [["Mengirim commit ke GitHub", "Send commits to GitHub"], ["Mengirim butuh koneksi. Commit-nya aman di laptop sampai internet kembali.", "Sending needs a connection. The commits stay safe on your laptop until then."]],
      [["Tidak ada, Git butuh internet", "Nothing, Git needs the internet"], ["Hampir semua perintah Git bekerja tanpa internet.", "Almost every Git command works offline."]],
    ],
  ),
  gap(
    "mulai-ngoding-git-06",
    [
      ["Mulai proyek baru", "Start a new project"],
      ["Lengkapi perintah untuk membuat folder `blog`, masuk ke dalamnya, lalu mulai mencatat dengan Git.", "Complete the commands that create the folder `blog`, go into it and start recording with Git."],
      ["Buat folder, pindah ke folder, lalu mulai.", "Make a folder, move into it, then begin."],
      ["`git init` dijalankan di dalam folder proyek, bukan di luarnya.", "`git init` runs inside the project folder, not outside it."],
    ],
    "[[0]] blog\n[[1]] blog\ngit [[2]]",
    [["mkdir"], ["cd"], ["init"]],
  ),

  terminal(
    "mulai-ngoding-commit-04",
    [
      ["Simpan dua versi", "Save two versions"],
      ["Kamu ada di repo `resep` yang masih kosong. Buat daftar menu, simpan, ubah, lalu simpan lagi.", "You are in the repo `resep`, which is still empty. Write a menu, save it, change it and save it again."],
      ["Bingung posisinya? `git status` selalu boleh dijalankan.", "Unsure where you are? You can always run `git status`."],
      ["Sekarang ada dua titik simpan. Git tahu persis baris mana yang bertambah di antara keduanya.", "There are now two save points. Git knows exactly which line was added between them."],
    ],
    [
      [
        ["Masuk ke folder `resep`, lalu buat file `menu.txt` berisi `Donat 5000`.", "Go into the folder `resep`, then create the file `menu.txt` with the text `Donat 5000` (donut)."],
        [{ file: "resep/menu.txt", has: "Donat 5000" }],
        [
          ["Pindah dulu dengan `cd`. Lalu simpan hasil `echo` ke sebuah file.", "Move first with `cd`. Then store what `echo` prints in a file."],
          ["Tanda `>` mengarahkan tulisan ke file: `echo \"...\" > namafile`.", "The `>` sign sends text to a file: `echo \"...\" > filename`."],
          ["Contoh dengan isi lain: `echo \"Teh 3000\" > minuman.txt`.", "With other text: `echo \"Tea 3000\" > drinks.txt`."],
        ],
        'cd resep && echo "Donat 5000" > menu.txt',
      ],
      [
        ["Pilih `menu.txt` untuk disimpan (masukkan ke kardus).", "Choose `menu.txt` to be saved (put it in the box)."],
        [{ git: "resep", staged: "menu.txt" }],
        [
          ["Langkah memilih selalu datang sebelum menyimpan.", "Choosing always comes before saving."],
          ["Pakai `git add`, lalu nama filenya.", "Use `git add`, then the file's name."],
          ["Untuk file lain, contohnya `git add minuman.txt`.", "For another file it would be `git add drinks.txt`."],
        ],
        "git add menu.txt",
      ],
      [
        ["Simpan sebagai commit, dengan pesan `Tambah menu donat`.", "Save it as a commit with the message `Tambah menu donat` (add donut to menu)."],
        [{ git: "resep", commits: 1 }, { git: "resep", last: "Tambah menu donat" }],
        [
          ["Setiap commit butuh pesan yang menjelaskan isinya.", "Every commit needs a message that explains it."],
          ["Pakai `git commit -m`, lalu pesannya di dalam kutip.", "Use `git commit -m`, then the message in quotes."],
          ["Contohnya `git commit -m \"Tambah daftar minuman\"`.", "For example `git commit -m \"Add drinks list\"`."],
        ],
        'git commit -m "Tambah menu donat"',
      ],
      [
        ["Tambahkan baris `Bolu 8000` ke `menu.txt` tanpa menghapus isi lamanya.", "Add the line `Bolu 8000` (sponge cake) to `menu.txt` without losing the old text."],
        [{ file: "resep/menu.txt", has: "Donat 5000\nBolu 8000" }],
        [
          ["Satu tanda `>` mengganti isi file. Kamu butuh yang menambah di akhir.", "One `>` replaces the file. You need the one that adds to the end."],
          ["Pakai dua tanda: `echo \"...\" >> menu.txt`.", "Use two signs: `echo \"...\" >> menu.txt`."],
          ["Terlanjur terhapus? Kembalikan dengan `git restore menu.txt`, lalu ulangi.", "Lost the old text? Bring it back with `git restore menu.txt` and try again."],
        ],
        'echo "Bolu 8000" >> menu.txt',
      ],
      [
        ["Simpan perubahan itu sebagai commit kedua, dengan pesanmu sendiri.", "Save that change as a second commit, with your own message."],
        [{ git: "resep", commits: 2 }, { git: "resep", clean: true }],
        [
          ["Urutannya sama seperti tadi: pilih, lalu simpan.", "The order is the same: choose, then save."],
          ["Pakai `git add`, lalu `git commit -m`.", "Use `git add`, then `git commit -m`."],
          ["Contohnya `git add menu.txt`, Enter, lalu `git commit -m \"Tambah harga teh\"`.", "For example `git add menu.txt`, Enter, then `git commit -m \"Add tea price\"`."],
        ],
        'git add menu.txt && git commit -m "Tambah menu bolu"',
      ],
      [
        ["Lihat riwayatnya, satu baris untuk setiap commit.", "Look at the history, one line per commit."],
        [{ ran: "git log" }],
        [
          ["Riwayat dalam bahasa Inggris komputer sering disebut log.", "Computers often call a history a log."],
          ["Pakai `git log`. Tambahkan `--oneline` supaya ringkas.", "Use `git log`. Add `--oneline` to keep it short."],
          ["Untuk melihat dua commit terakhir saja, contohnya `git log -2`. Yang terbaru ada di atas.", "To see only the last two commits it would be `git log -2`. The newest is on top."],
        ],
        "git log --oneline",
      ],
    ],
    { setup: [...me, "mkdir resep", "git init resep"] },
  ),
  order(
    "mulai-ngoding-commit-05",
    [
      ["Dari perubahan ke riwayat", "From change to history"],
      ["Susun perintah untuk menyimpan `menu.txt`, lalu melihat riwayatnya.", "Order the commands that save `menu.txt` and then show the history."],
      ["Filenya harus ada dulu sebelum bisa dipilih.", "The file must exist before you can choose it."],
      ["Buat, pilih, simpan, lalu lihat.", "Create, choose, save, then look."],
    ],
    ['echo "Donat 5000" > menu.txt', "git add menu.txt", 'git commit -m "Tambah menu"', "git log --oneline"],
    ['echo "Donut 5000" > menu.txt', "git add menu.txt", 'git commit -m "Add menu"', "git log --oneline"],
  ),
  ask(
    "mulai-ngoding-commit-06",
    ["Perubahan yang tertinggal", "The change left behind"],
    ["Kamu menjalankan `git add menu.txt`, lalu memperbaiki satu harga di file itu, lalu `git commit`. Harga baru tidak ikut tersimpan. Kenapa?", "You run `git add menu.txt`, then correct a price in that file, then `git commit`. The new price is not saved. Why?"],
    ["Apa isi kardus saat ditutup?", "What was in the box when it was closed?"],
    [
      [["`git add` menyimpan isi file pada saat itu saja", "`git add` takes the file as it was at that moment"], ["Perubahan setelahnya perlu `git add` lagi sebelum commit.", "Later changes need another `git add` before the commit."]],
      [["Harga tidak bisa disimpan di Git", "Git cannot store prices"], ["Git menyimpan teks apa pun, termasuk angka.", "Git stores any text, numbers included."]],
      [["Pesan commit-nya terlalu pendek", "The commit message is too short"], ["Pesan tidak menentukan apa yang tersimpan.", "The message does not decide what is saved."]],
      [["Satu file hanya bisa di-commit sekali", "A file can be committed only once"], ["File yang sama bisa di-commit sebanyak apa pun.", "The same file can be committed any number of times."]],
    ],
  ),

  terminal(
    "mulai-ngoding-github-04",
    [
      ["Kirim proyek ke GitHub", "Send a project to GitHub"],
      [`Repo \`resep\` di laptop sudah punya satu commit. Kirim ke repo kosong di \`${github}\`. GitHub di sini hanya tiruan, jadi tidak perlu login.`, `The repo \`resep\` on this laptop has one commit. Send it to the empty repo at \`${github}\`. This GitHub is only a copy, so you do not need to log in.`],
      ["Sambungkan alamatnya dulu, baru kirim.", "Connect the address first, then send."],
      ["Commit pertama butuh `-u origin main`. Setelah itu Git sudah ingat tujuannya, jadi cukup `git push`.", "The first push needs `-u origin main`. After that Git remembers where to send, so `git push` is enough."],
    ],
    [
      [
        ["Masuk ke folder `resep`.", "Go into the folder `resep`."],
        [{ cwd: "resep" }],
        [
          ["Perintah Git bekerja di dalam folder repo-nya.", "Git commands work inside the repo's folder."],
          ["Pakai `cd`.", "Use `cd`."],
          ["Untuk folder `foto`, contohnya `cd foto`.", "For a folder called `photos` it would be `cd photos`."],
        ],
        "cd resep",
      ],
      [
        [`Sambungkan repo ini ke \`${github}\`, dengan nama \`origin\`.`, `Connect this repo to \`${github}\` under the name \`origin\`.`],
        [{ file: "resep/.git/repo", has: github }],
        [
          ["Alamat di internet disebut remote. Kamu ingin menambah satu.", "An address online is called a remote. You want to add one."],
          ["Pakai `git remote add origin`, lalu alamatnya.", "Use `git remote add origin`, then the address."],
          ["Untuk repo lain, contohnya `git remote add origin https://github.com/siti/blog.git`.", "For another repo it would be `git remote add origin https://github.com/siti/blog.git`."],
        ],
        `git remote add origin ${github}`,
      ],
      [
        ["Kirim commit-mu untuk pertama kali.", "Send your commit for the first time."],
        [{ git: "resep", pushed: true }],
        [
          ["Mengirim ke remote disebut push.", "Sending to a remote is called pushing."],
          ["Pengiriman pertama menyebut tujuannya: nama remote, lalu nama branch.", "The first push names where to go: the remote, then the branch."],
          ["Kalau branch-nya bernama `coba`, bentuknya `git push -u origin coba`. Branch-mu bernama `main`.", "For a branch called `test` it would be `git push -u origin test`. Yours is called `main`."],
        ],
        "git push -u origin main",
      ],
      [
        ["Buat file `catatan.txt` berisi apa saja, lalu simpan sebagai commit kedua.", "Create the file `catatan.txt` (notes) with any text and save it as a second commit."],
        [{ git: "resep", commits: 2 }, { file: "resep/catatan.txt" }, { git: "resep", clean: true }],
        [
          ["Sama seperti latihan sebelumnya: buat file, pilih, simpan.", "Just like the last exercise: create the file, choose it, save it."],
          ["Pakai `echo \"...\" > catatan.txt`, `git add`, lalu `git commit -m`.", "Use `echo \"...\" > catatan.txt`, `git add`, then `git commit -m`."],
          ["Contoh pesannya: `git commit -m \"Tambah catatan\"`.", "A message could be `git commit -m \"Add notes\"`."],
        ],
        'echo "Beli tepung" > catatan.txt && git add catatan.txt && git commit -m "Tambah catatan"',
      ],
      [
        ["Kirim commit kedua itu. Kali ini perintahnya lebih pendek.", "Send that second commit. This time the command is shorter."],
        [{ git: "resep", pushed: true }, { ran: "git push" }],
        [
          ["`-u` tadi membuat Git mengingat tujuannya.", "The earlier `-u` made Git remember where to send."],
          ["Pakai perintah push lagi, kali ini tanpa `-u origin main`.", "Use the push command again, this time without `-u origin main`."],
          ["Mengambil commit terbaru bentuknya `git pull`. Untuk mengirim, ganti kata keduanya.", "Getting new commits looks like `git pull`. To send, change the second word."],
        ],
        "git push",
      ],
      [
        [`Keluar satu folder, lalu ambil salinan repo itu dari GitHub ke folder \`salinan\`, seperti yang dilakukan temanmu.`, `Go up one folder, then get a copy of that repo from GitHub into the folder \`salinan\` (copy), as a friend would.`],
        [{ git: "salinan", commits: 2 }],
        [
          ["Mengambil seluruh repo untuk pertama kali disebut clone.", "Getting a whole repo for the first time is called cloning."],
          ["Pakai `cd ..`, lalu `git clone`, alamatnya, dan nama foldernya.", "Use `cd ..`, then `git clone`, the address and the folder's name."],
          ["Untuk repo lain, contohnya `git clone https://github.com/siti/blog.git blog-siti`.", "For another repo it would be `git clone https://github.com/siti/blog.git siti-blog`."],
        ],
        `cd .. && git clone ${github} salinan`,
      ],
    ],
    { setup: [`git init -q --bare ${github}`, ...me, "mkdir resep", "cd resep", "git init", 'echo "Donat 5000" > menu.txt', "git add menu.txt", 'git commit -m "Tambah menu donat"'] },
  ),
  ask(
    "mulai-ngoding-github-05",
    ["Commit ada, GitHub kosong", "A commit, but GitHub is empty"],
    ["Kamu sudah `git commit`, tapi file baru belum terlihat di GitHub. Apa yang kurang?", "You ran `git commit`, but the new file is not on GitHub. What is missing?"],
    ["Di mana commit disimpan?", "Where is a commit stored?"],
    [
      [["`git push`", "`git push`"], ["Commit tersimpan di laptop. Push mengirimnya ke GitHub.", "A commit is saved on your laptop. A push sends it to GitHub."]],
      [["`git init`", "`git init`"], ["Repo-nya sudah ada, karena commit-nya berhasil.", "The repo exists, since the commit worked."]],
      [["`git clone`", "`git clone`"], ["Clone mengambil dari GitHub, bukan mengirim ke sana.", "A clone gets things from GitHub, it does not send them."]],
      [["Menunggu sampai besok", "Waiting until tomorrow"], ["GitHub tidak mengambil commit dari laptopmu dengan sendirinya.", "GitHub does not fetch commits from your laptop by itself."]],
    ],
  ),
  ask(
    "mulai-ngoding-github-06",
    ["Sebelum push ke repo publik", "Before pushing to a public repo"],
    ["Repo-mu **Public**. Mana file yang tidak boleh ikut dikirim?", "Your repo is **Public**. Which file must not be sent?"],
    ["Siapa saja bisa membaca repo publik.", "Anyone can read a public repo."],
    [
      [["`rahasia.txt` berisi password database", "`secrets.txt` with the database password"], ["Password di repo publik bisa ditemukan orang dalam hitungan menit. Sekali terkirim, passwordnya harus diganti.", "A password in a public repo can be found within minutes. Once sent, it must be changed."]],
      [["`index.html`", "`index.html`"], ["Halaman web memang untuk dilihat orang.", "A web page is meant to be seen."]],
      [["`style.css`", "`style.css`"], ["CSS dikirim ke setiap pengunjung, jadi bukan rahasia.", "CSS is sent to every visitor, so it is no secret."]],
      [["`README.md` berisi penjelasan proyek", "`README.md` explaining the project"], ["Penjelasan proyek justru membantu orang lain.", "A project description helps other people."]],
    ],
  ),

  order(
    "mulai-ngoding-rencana-04",
    [
      ["Alur satu perubahan", "The flow of one change"],
      ["Urutkan yang kamu lakukan setiap kali mengubah halamanmu.", "Order what you do each time you change your page."],
      ["Lihat hasilnya dulu sebelum menyimpannya ke riwayat.", "Look at the result before you save it to the history."],
      ["Ubah, lihat, add, commit, push. Alur ini sama di semua proyek web.", "Change, look, add, commit, push. It is the same in every web project."],
    ],
    ["Ubah index.html dan simpan", "Cek hasilnya di browser", "git add index.html", 'git commit -m "Ganti warna judul"', "git push"],
    ["Change index.html and save it", "Check the result in the browser", "git add index.html", 'git commit -m "Change title colour"', "git push"],
  ),
  challenge(
    "mulai-ngoding-rencana-05",
    "html",
    {
      starter: "<h1>Rencana Belajarku</h1>\n\n<h2>Urutan course</h2>\n<ol>\n  <li>HTML</li>\n</ol>\n",
      solution: "<h1>Rencana Belajarku</h1>\n\n<h2>Urutan course</h2>\n<ol>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ol>\n\n<h2>Jadwal</h2>\n<p>Senin sampai Jumat, 19.00</p>\n",
      checks: [{ dom: { selector: "ol > li", count: 3 } }, { dom: { selector: "h2:nth-of-type(2)", text: "Jadwal" } }, { dom: { selector: "h2:nth-of-type(2) + p", exists: true } }],
    },
    {
      title: "Lengkapi halaman rencanamu",
      prompt: "Tambahkan dua course lagi supaya daftarnya berisi **tiga**. Di bawah daftar, buat judul kecil `Jadwal`, lalu satu paragraf berisi waktu belajarmu.",
      hint: "Isi daftar ditulis dengan `<li>...</li>` di dalam `<ol>`. Judul kecil memakai `<h2>`, dan paragraf memakai `<p>`.",
      explain: "Kamu baru saja memakai judul, daftar, dan paragraf, tiga bagian yang ada di hampir semua halaman web.",
      tests: ["Daftar berisi tiga course", "Ada judul kecil Jadwal", "Ada paragraf tepat di bawah Jadwal"],
    },
    {
      title: "Complete your plan page",
      prompt: "Add two more courses so the list has **three**. Below the list, make a small title `Jadwal` (schedule), then a paragraph with your study time.",
      hint: "List items are `<li>...</li>` inside the `<ol>`. The small title uses `<h2>` and the paragraph `<p>`.",
      explain: "You just used a title, a list and a paragraph, three parts found on almost every web page.",
      tests: ["The list has three courses", "There is a small title Jadwal", "There is a paragraph right below Jadwal"],
    },
  ),
  ask(
    "mulai-ngoding-rencana-06",
    ["Halaman kosong", "An empty page"],
    ["Halamanmu terbuka, tapi kosong. Apa yang paling cepat dicek dulu?", "Your page opens but is empty. What is the quickest thing to check first?"],
    ["Mulai dari penyebab yang paling sering dan paling mudah dicek.", "Start with the cause that is most common and easiest to check."],
    [
      [["Apakah `index.html` sudah disimpan", "Whether `index.html` is saved"], ["Titik putih di VS Code menunjukkan file belum disimpan. Simpan, lalu refresh.", "The white dot in VS Code means it is not saved. Save it, then refresh."]],
      [["Apakah repo-nya sudah di-push", "Whether the repo was pushed"], ["Halaman di laptop dibaca dari laptop, bukan dari GitHub.", "A page on your laptop is read from your laptop, not from GitHub."]],
      [["Apakah domainnya sudah dibeli", "Whether a domain was bought"], ["File di laptop terbuka tanpa domain.", "A file on your laptop opens without a domain."]],
      [["Apakah laptopnya perlu diganti", "Whether you need a new laptop"], ["Halaman sederhana terbuka di laptop mana pun.", "A simple page opens on any laptop."]],
    ],
  ),
];

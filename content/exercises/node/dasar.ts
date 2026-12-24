import type { Exercise } from "@/lib/exercise";
import { ask, gap, order, solve } from "@/lib/exercise-pack";

export const dasar: Exercise[] = [
  ask(
    "node-intro-04",
    ["Browser atau Node?", "Browser or Node?"],
    ["Mana yang bisa dilakukan Node, tapi tidak bisa dilakukan JavaScript di halaman web?", "What can Node do that JavaScript on a web page cannot?"],
    ["Halaman web tidak boleh menyentuh isi laptop pengunjung begitu saja.", "A web page may not simply touch what is on a visitor's laptop."],
    [
      [["Membaca file `orders.txt` di komputer", "Read the file `orders.txt` on the computer"], ["Node berjalan langsung di komputer, jadi punya akses ke file.", "Node runs right on the computer, so it can reach files."]],
      [["Mengganti teks di `<h1>`", "Change the text of an `<h1>`"], ["Itu butuh `document`, yang hanya ada di browser.", "That needs `document`, which only exists in a browser."]],
      [["Menjalankan `setTimeout`", "Run `setTimeout`"], ["Dua-duanya punya.", "Both have it."]],
      [["Mengambil data dengan `fetch`", "Get data with `fetch`"], ["Dua-duanya punya.", "Both have it."]],
    ],
  ),
  ask(
    "node-intro-05",
    ["Baca error-nya", "Read the error"],
    ["`node page.js` menampilkan `ReferenceError: document is not defined`. Apa artinya?", "`node page.js` shows `ReferenceError: document is not defined`. What does it mean?"],
    ["Apa yang tidak dimiliki Node?", "What does Node not have?"],
    [
      [["Kode ini dibuat untuk halaman, dan Node tidak punya halaman", "This code is meant for a page, and Node has no page"], ["Jalankan lewat HTML di browser.", "Run it through HTML in a browser."]],
      [["Paket `document` harus dipasang", "You have to install the package `document`"], ["`document` bagian dari browser, bukan paket.", "`document` is part of the browser, not a package."]],
      [["Node versi lama", "Node is too old"], ["Versi terbaru pun tidak punya.", "The newest version does not have it either."]],
      [["Nama file-nya salah", "The file name is wrong"], ["File-nya terbaca. Yang gagal isinya.", "The file was read. Its contents failed."]],
    ],
  ),
  ask(
    "node-intro-06",
    ["Rahasia disimpan di mana?", "Where does a secret go?"],
    ["Aplikasimu butuh kata sandi database. Di kode mana dia boleh dipakai?", "Your app needs a database password. Which code may use it?"],
    ["Siapa yang bisa membuka kode sumber sebuah halaman?", "Who can open the source code of a page?"],
    [
      [["Kode Node di server", "Node code on the server"], ["Pengunjung hanya menerima jawabannya, bukan kodenya.", "Visitors only get the answer, not the code."]],
      [["JavaScript di halaman", "JavaScript on the page"], ["Semua orang bisa membacanya di DevTools.", "Everyone can read it in DevTools."]],
      [["HTML, di dalam komentar", "HTML, inside a comment"], ["Komentar juga ikut terkirim ke pengunjung.", "Comments are sent to visitors too."]],
      [["Komponen React", "A React component"], ["Komponen itu berjalan di browser pengunjung.", "That component runs in the visitor's browser."]],
    ],
  ),

  order(
    "node-repl-04",
    [
      ["Folder proyek baru", "A new project folder"],
      ["Susun perintah sampai file pertamamu berjalan.", "Arrange the commands until your first file runs."],
      ["Buat folder, masuk, jadikan proyek, atur modulnya, lalu jalankan.", "Make a folder, enter it, make it a project, set the modules, then run."],
      ["`package.json` dibuat di folder tempat terminalmu berada, jadi `cd` harus lebih dulu.", "`package.json` is made in the folder your terminal is in, so `cd` has to come first."],
    ],
    ["mkdir belajar-node", "cd belajar-node", "npm init -y", "npm pkg set type=module", "node hello.js"],
    ["mkdir learn-node", "cd learn-node", "npm init -y", "npm pkg set type=module", "node hello.js"],
  ),
  ask(
    "node-repl-05",
    ["Tanda `>`", "The `>` sign"],
    ["Kamu mengetik `node hello.js`, tapi muncul `SyntaxError` dan tandanya masih `>`. Kenapa?", "You type `node hello.js`, but get a `SyntaxError` and the sign is still `>`. Why?"],
    ["Siapa yang sedang membaca ketikanmu?", "Who is reading what you type?"],
    [
      [["Kamu masih di REPL, yang hanya mengerti JavaScript", "You are still in the REPL, which only understands JavaScript"], ["Ketik `.exit`, lalu coba lagi.", "Type `.exit` and try again."]],
      [["`hello.js` rusak", "`hello.js` is broken"], ["File-nya belum sempat dibaca.", "The file was never read."]],
      [["Node belum terpasang", "Node is not installed"], ["Kalau belum, REPL-nya tidak akan terbuka.", "Then the REPL would not open."]],
      [["Harus memakai `sudo`", "You need `sudo`"], ["Menjalankan file sendiri tidak butuh hak khusus.", "Running your own file needs no special rights."]],
    ],
  ),
  ask(
    "node-repl-06",
    ["Perintah tidak dikenal", "Command not found"],
    ["Node baru saja dipasang, tapi terminal berkata `node: command not found`. Apa yang dicoba dulu?", "You just installed Node, but the terminal says `node: command not found`. What do you try first?"],
    ["Terminal membaca daftar program saat dibuka.", "A terminal reads its list of programs when it opens."],
    [
      [["Tutup terminalnya, lalu buka yang baru", "Close the terminal and open a new one"], ["Yang lama belum tahu ada program baru.", "The old one does not know about the new program."]],
      [["Pasang ulang laptopnya", "Set up the laptop again"], ["Jauh terlalu besar untuk masalah ini.", "Far too much for this problem."]],
      [["Ketik `npm install node`", "Type `npm install node`"], ["`npm` datang bersama Node, jadi belum dikenal juga.", "`npm` comes with Node, so it is unknown too."]],
      [["Ganti nama file menjadi `node.js`", "Rename the file to `node.js`"], ["Yang tidak ditemukan programnya, bukan file-mu.", "The program is missing, not your file."]],
    ],
  ),

  ask(
    "node-file-04",
    ["Isi `argv`", "What is in `argv`"],
    ["`node bill.js Sari 3`. Apa isi `process.argv.slice(2)`?", "`node bill.js Sari 3`. What is `process.argv.slice(2)`?"],
    ["Dua yang pertama dibuang. Semua yang datang dari terminal punya jenis yang sama.", "The first two are dropped. Everything from the terminal is of the same kind."],
    [
      [["`[\"Sari\", \"3\"]`", "`[\"Sari\", \"3\"]`"], ["Angka pun datang sebagai teks.", "Even a number arrives as text."]],
      [["`[\"Sari\", 3]`", "`[\"Sari\", 3]`"], ["Kamu yang harus mengubahnya dengan `Number`.", "You have to turn it into a number yourself."]],
      [["`[\"node\", \"bill.js\"]`", "`[\"node\", \"bill.js\"]`"], ["Dua itu justru yang dibuang, dan isinya alamat lengkap.", "Those two are dropped, and they hold full paths."]],
      [["`\"Sari 3\"`", "`\"Sari 3\"`"], ["Hasilnya array, dipisah oleh spasi.", "It is an array, split at the spaces."]],
    ],
  ),
  ask(
    "node-file-05",
    ["Di baris berapa?", "On which line?"],
    ["Error-nya berisi `file:///home/sari/shop/bill.js:12:9`, lalu `TypeError: name.trim is not a function`. Ke mana kamu melihat?", "The error holds `file:///home/sari/shop/bill.js:12:9`, then `TypeError: name.trim is not a function`. Where do you look?"],
    ["File, lalu baris, lalu posisi huruf.", "The file, then the line, then the position."],
    [
      [["`bill.js`, baris 12", "`bill.js`, line 12"], ["Di sana `name` ternyata bukan teks.", "There, `name` turns out not to be text."]],
      [["`bill.js`, baris 9", "`bill.js`, line 9"], ["9 adalah posisi hurufnya di baris itu.", "9 is the position on that line."]],
      [["File bernama `trim`", "A file called `trim`"], ["`trim` adalah fungsi yang dipanggil.", "`trim` is the function you called."]],
      [["Kode Node di dalam", "Node's own code"], ["Alamatnya menunjuk file-mu sendiri.", "The path points at your own file."]],
    ],
  ),
  solve(
    "node-file-06",
    [
      ["Baca masukan", "Read the input"],
      ["Tulis `readArgs(argv)`. Dari array seperti `process.argv`, beri `{ name, quantity }`. `quantity` berupa **angka**, dan bernilai 1 kalau tidak ditulis.", "Write `readArgs(argv)`. From an array like `process.argv`, return `{ name, quantity }`. `quantity` is a **number**, and 1 when it is left out."],
      ["Buang dua isi pertama, lalu bongkar sisanya. Nilai bawaan ditulis dengan `=`.", "Drop the first two, then unpack the rest. A default goes after an `=`."],
      ["Fungsi yang menerima array mudah dites tanpa membuka terminal.", "A function that takes an array is easy to test without a terminal."],
    ],
    `function readArgs(argv) {
  // TODO
}`,
    `function readArgs(argv) {
  const [name, quantity = "1"] = argv.slice(2);
  return { name, quantity: Number(quantity) };
}`,
    [
      [["Nama dan jumlah terbaca", "Name and quantity are read"], 'readArgs(["node", "bill.js", "Sari", "3"])', { name: "Sari", quantity: 3 }],
      [["Tanpa jumlah menjadi 1", "Without a quantity it is 1"], 'readArgs(["node", "bill.js", "Budi"])', { name: "Budi", quantity: 1 }],
      [["Jumlahnya benar-benar angka", "The quantity really is a number"], 'typeof readArgs(["node", "bill.js", "Sari", "3"]).quantity', "number"],
    ],
  ),

  gap(
    "node-cjs-04",
    [
      ["Kirim dan ambil", "Send and take"],
      ["Kirim fungsi `rupiah` dari `price.cjs`, lalu ambil di `main.cjs`.", "Send the function `rupiah` from `price.cjs` and take it in `main.cjs`."],
      ["Yang dikirim ditaruh di sebuah objek milik `module`. Alamat file di folder yang sama diawali titik.", "What you send goes on an object that belongs to `module`. A file in the same folder starts with a dot."],
      ["Tanpa `./`, Node mencari sebuah paket.", "Without `./`, Node looks for a package."],
    ],
    '// price.cjs\nmodule.[[0]] = { rupiah };\n\n// main.cjs\nconst { rupiah } = [[1]]("[[2]]price.cjs");',
    [["exports"], ["require"], ["./"]],
  ),
  ask(
    "node-cjs-05",
    ["Menemukan `require`", "You find a `require`"],
    ["Tutorial lama memakai `const express = require(\"express\")`. Proyekmu memakai `\"type\": \"module\"`. Apa yang kamu tulis?", "An older tutorial has `const express = require(\"express\")`. Your project uses `\"type\": \"module\"`. What do you write?"],
    ["Terjemahkan ke bentuk ES Module.", "Translate it to an ES module."],
    [
      [["`import express from \"express\";`", "`import express from \"express\";`"], ["Artinya sama, dan cocok dengan proyekmu.", "It means the same and fits your project."]],
      [["Barisnya apa adanya", "The line as it is"], ["`require` tidak ada di file ES Module.", "There is no `require` in an ES module."]],
      [["`import { require } from \"express\";`", "`import { require } from \"express\";`"], ["`require` bukan bagian dari Express.", "`require` is not part of Express."]],
      [["`export express from \"express\";`", "`export express from \"express\";`"], ["`export` mengirim, bukan mengambil.", "`export` sends, it does not take."]],
    ],
  ),
  ask(
    "node-cjs-06",
    ["Apa yang bisa dipakai?", "What can you use?"],
    ["`price.cjs` berisi `TAX`, `rupiah`, dan `withTax`. Baris terakhirnya `module.exports = { rupiah }`. Apa yang bisa dipakai file lain?", "`price.cjs` has `TAX`, `rupiah` and `withTax`. Its last line is `module.exports = { rupiah }`. What can other files use?"],
    ["Hanya yang dikirim keluar.", "Only what is sent out."],
    [
      [["`rupiah` saja", "Only `rupiah`"], ["Sisanya tetap milik file itu.", "The rest stays inside that file."]],
      [["Ketiganya", "All three"], ["Setiap file punya ruangnya sendiri.", "Every file has its own space."]],
      [["`TAX` dan `rupiah`", "`TAX` and `rupiah`"], ["`TAX` tidak ada di `module.exports`.", "`TAX` is not in `module.exports`."]],
      [["Tidak ada", "None"], ["`rupiah` sudah dikirim.", "`rupiah` is sent."]],
    ],
  ),

  gap(
    "node-esm-04",
    [
      ["Tiga jenis import", "Three kinds of import"],
      ["Ambil fungsi bernama dari file sendiri, dan `readFile` dari Node.", "Take a named function from your own file, and `readFile` from Node."],
      ["Akhiran file wajib di Node. Bagian bawaan punya awalan sendiri.", "Node needs the file's ending. Built-in parts have their own prefix."],
      ["Awalan `node:` membuatnya tidak tertukar dengan paket bernama sama.", "The `node:` prefix keeps it apart from a package with the same name."],
    ],
    'import { rupiah } from "./price[[0]]";\nimport { readFile } from "[[1]]fs/promises";',
    [[".js"], ["node:"]],
  ),
  ask(
    "node-esm-05",
    ["Kenapa gagal?", "Why does it fail?"],
    ["`import { rupiah } from \"./price\"` memberi `ERR_MODULE_NOT_FOUND`, padahal `price.js` ada di folder yang sama. Kenapa?", "`import { rupiah } from \"./price\"` gives `ERR_MODULE_NOT_FOUND`, although `price.js` is in the same folder. Why?"],
    ["Bandingkan nama di `import` dengan nama file-nya.", "Compare the name in the `import` with the file's name."],
    [
      [["Akhiran `.js` harus ditulis", "You have to write the `.js`"], ["Node tidak menebak akhirannya.", "Node does not guess the ending."]],
      [["`./` harus dihapus", "The `./` has to go"], ["Tanpa itu, Node mencari paket.", "Without it, Node looks for a package."]],
      [["Fungsinya harus `default`", "The function has to be `default`"], ["Itu akan memberi pesan lain, soal nama ekspor.", "That would give another message, about the export's name."]],
      [["`price.js` harus dijalankan dulu", "You have to run `price.js` first"], ["`import` yang menjalankannya.", "The `import` runs it."]],
    ],
  ),
  ask(
    "node-esm-06",
    ["Kurung kurawal atau tidak?", "Curly brackets or not?"],
    ["`shop.js` berisi `export default { name: \"Toko\" }`. Bagaimana mengambilnya?", "`shop.js` holds `export default { name: \"Shop\" }`. How do you take it?"],
    ["Ekspor utama diambil tanpa kurung.", "The main export is taken without brackets."],
    [
      [["`import shop from \"./shop.js\";`", "`import shop from \"./shop.js\";`"], ["Namanya boleh apa saja.", "You may pick any name."]],
      [["`import { shop } from \"./shop.js\";`", "`import { shop } from \"./shop.js\";`"], ["Itu mencari ekspor yang bernama `shop`.", "That looks for an export called `shop`."]],
      [["`import default from \"./shop.js\";`", "`import default from \"./shop.js\";`"], ["`default` tidak bisa menjadi nama variabel.", "`default` cannot be the name of a variable."]],
      [["`import \"./shop.js\" as shop;`", "`import \"./shop.js\" as shop;`"], ["Bentuk ini tidak ada.", "There is no such form."]],
    ],
  ),

  ask(
    "node-npm-04",
    ["Apa yang masuk Git?", "What goes into Git?"],
    ["Mana yang **tidak** dimasukkan ke Git?", "Which of these do you **not** put in Git?"],
    ["Cari yang bisa dibuat ulang dengan satu perintah.", "Look for what one command can make again."],
    [
      [["`node_modules`", "`node_modules`"], ["`npm install` membuatnya lagi.", "`npm install` makes it again."]],
      [["`package.json`", "`package.json`"], ["Tanpa ini, orang lain tidak tahu paket apa yang dibutuhkan.", "Without it, nobody knows which packages you need."]],
      [["`package-lock.json`", "`package-lock.json`"], ["Ini menjaga semua orang memakai versi yang sama.", "It keeps everyone on the same versions."]],
      [["`order.js`", "`order.js`"], ["Itu kodemu sendiri.", "That is your own code."]],
    ],
  ),
  ask(
    "node-npm-05",
    ["Proyek dari teman", "A friend's project"],
    ["Kamu baru mengambil proyek teman dari GitHub. `node app.js` berkata `Cannot find package 'express'`. Apa perintahnya?", "You just got a friend's project from GitHub. `node app.js` says `Cannot find package 'express'`. Which command do you run?"],
    ["Daftar paketnya sudah ada di `package.json`.", "The list of packages is already in `package.json`."],
    [
      [["`npm install`", "`npm install`"], ["Memasang semua yang ada di daftar.", "It installs everything on the list."]],
      [["`npm init -y`", "`npm init -y`"], ["Itu untuk proyek baru, dan `package.json` sudah ada.", "That is for a new project, and there is a `package.json` already."]],
      [["`npm uninstall express`", "`npm uninstall express`"], ["Itu menghapusnya dari daftar.", "That removes it from the list."]],
      [["`npm update -g`", "`npm update -g`"], ["Itu mengurus paket di luar proyek ini.", "That is about packages outside this project."]],
    ],
  ),
  ask(
    "node-npm-06",
    ["Paket yang mencurigakan", "A suspicious package"],
    ["Sebuah tutorial menyuruh memasang `expres` (satu huruf s). Apa yang kamu lakukan?", "A tutorial tells you to install `expres` (one s). What do you do?"],
    ["Paket berjalan dengan hak aksesmu di laptop.", "A package runs with your access to the laptop."],
    [
      [["Periksa namanya di npmjs.com sebelum memasang", "Check the name on npmjs.com before you install it"], ["Nama yang mirip sering dipakai untuk menipu.", "Similar names are often used to trick people."]],
      [["Pasang, lalu hapus kalau aneh", "Install it, and remove it if it looks odd"], ["Kodenya bisa sudah jalan saat dipasang.", "Its code may already run while it installs."]],
      [["Pasang dengan `sudo` supaya aman", "Install it with `sudo` to be safe"], ["Itu memberinya hak yang lebih besar lagi.", "That gives it even more rights."]],
      [["Pasang dua-duanya", "Install both"], ["Yang palsu tetap ikut berjalan.", "The fake one still runs."]],
    ],
  ),

  gap(
    "node-pkg-04",
    [
      ["Perintah sendiri", "Your own command"],
      ["Buat perintah `dev` yang menyalakan ulang server setiap file disimpan, lalu jalankan.", "Make a `dev` command that restarts the server when you save, then run it."],
      ["Satu bagian di `package.json` menyimpan semua perintah. Selain `start` dan `test`, ada satu kata tambahan.", "One part of `package.json` holds all commands. Other than `start` and `test`, you need one extra word."],
      ["Teman satu tim cukup menghafal `npm run dev`, apa pun isinya.", "Your team only has to remember `npm run dev`, whatever is behind it."],
    ],
    '// package.json\n"[[0]]": {\n  "dev": "node [[1]] app.js"\n}\n\n// terminal\nnpm [[2]] dev',
    [["scripts"], ["--watch"], ["run"]],
  ),
  ask(
    "node-pkg-05",
    ["Sampai versi berapa?", "Up to which version?"],
    ["Di `package.json` tertulis `\"express\": \"^5.1.0\"`. Versi mana yang **tidak** akan dipasang?", "`package.json` says `\"express\": \"^5.1.0\"`. Which version will **not** be installed?"],
    ["`^` menjaga angka pertama.", "The `^` keeps the first number."],
    [
      [["6.0.0", "6.0.0"], ["Angka besar berubah berarti bisa tidak cocok lagi.", "A new major number means it may no longer fit."]],
      [["5.1.4", "5.1.4"], ["Hanya perbaikan. Boleh.", "Only fixes. That is fine."]],
      [["5.3.0", "5.3.0"], ["Tambahan yang masih cocok. Boleh.", "Additions that still fit. That is fine."]],
      [["5.1.0", "5.1.0"], ["Ini batas bawahnya.", "This is the lower limit."]],
    ],
  ),
  ask(
    "node-pkg-06",
    ["Biasa atau `-D`?", "Ordinary or `-D`?"],
    ["Paket mana yang dipasang dengan `npm install -D`?", "Which package do you install with `npm install -D`?"],
    ["Cari yang tidak dibutuhkan saat aplikasinya berjalan untuk pengunjung.", "Look for the one the app does not need while it runs for visitors."],
    [
      [["Alat untuk merapikan tulisan kode", "A tool that tidies your code"], ["Hanya dipakai saat menulis kode.", "You only use it while writing code."]],
      [["Express, untuk server", "Express, for the server"], ["Server tidak bisa jalan tanpanya.", "The server cannot run without it."]],
      [["`nanoid`, untuk nomor pesanan", "`nanoid`, for order numbers"], ["Dipakai di setiap pesanan.", "Every order uses it."]],
      [["`helmet`, untuk keamanan", "`helmet`, for security"], ["Justru dibutuhkan saat sudah di internet.", "You need it most once you are online."]],
    ],
  ),

  gap(
    "node-fs-04",
    [
      ["Simpan dan baca JSON", "Store and read JSON"],
      ["Tulis array `menu` ke file, lalu baca kembali.", "Write the array `menu` to a file, then read it back."],
      ["File hanya menyimpan teks. Satu fungsi mengubah ke teks, satu lagi mengembalikannya.", "A file only holds text. One function turns data into text, another turns it back."],
      ["`null, 2` membuat isi file mudah dibaca manusia.", "`null, 2` makes the file easy for people to read."],
    ],
    'await writeFile("menu.json", JSON.[[0]](menu, null, 2));\n\nconst text = await [[1]]("menu.json", "utf8");\nconst again = JSON.[[2]](text);',
    [["stringify"], ["readFile"], ["parse"]],
  ),
  ask(
    "node-fs-05",
    ["Pesanan yang hilang", "The missing orders"],
    ["Setiap pesanan baru disimpan dengan `writeFile(\"orders.txt\", line)`. Di file selalu hanya ada satu pesanan. Kenapa?", "Each new order is stored with `writeFile(\"orders.txt\", line)`. The file always holds only one order. Why?"],
    ["Apa yang terjadi dengan isi lama?", "What happens to the old contents?"],
    [
      [["`writeFile` mengganti seluruh isi file", "`writeFile` replaces the whole file"], ["`appendFile` menambah di akhir.", "`appendFile` adds at the end."]],
      [["File teks hanya bisa menyimpan satu baris", "A text file can only hold one line"], ["Tidak ada batas seperti itu.", "There is no such limit."]],
      [["`await`-nya kurang", "An `await` is missing"], ["Dengan `await` pun isi lamanya tetap tertimpa.", "Even with `await` the old contents are overwritten."]],
      [["Harus memakai `readFile` dulu", "You have to use `readFile` first"], ["Membaca saja tidak mencegah `writeFile` menimpa.", "Reading alone does not stop `writeFile` from overwriting."]],
    ],
  ),
  ask(
    "node-fs-06",
    ["Tangkap yang mana?", "Which one do you catch?"],
    ["Saat pertama dijalankan, `menu.json` belum ada, dan itu wajar. Apa isi `catch` yang paling baik?", "The first time, there is no `menu.json`, and that is fine. What is the best `catch`?"],
    ["Terima satu keadaan yang wajar, dan biarkan sisanya terlihat.", "Accept the one normal case, and let the rest be seen."],
    [
      [["Kalau `error.code` bernilai `ENOENT`, beri `[]`. Selain itu, lempar lagi", "If `error.code` is `ENOENT`, return `[]`. Otherwise throw it again"], ["File yang rusak tetap ketahuan.", "You still find out about a broken file."]],
      [["Selalu beri `[]`", "Always return `[]`"], ["File yang rusak akan dianggap kosong, lalu tertimpa.", "A broken file would count as empty and then be overwritten."]],
      [["Biarkan `catch` kosong", "Leave the `catch` empty"], ["Masalah apa pun akan hilang tanpa jejak.", "Any problem would vanish without a trace."]],
      [["Panggil `process.exit(0)`", "Call `process.exit(0)`"], ["Program berhenti seolah berhasil.", "The program stops as if all went well."]],
    ],
  ),

  ask(
    "node-path-04",
    ["Dari folder mana?", "From which folder?"],
    ["`tools/show.js` membaca `readFile(\"note.txt\")`. Berhasil dari folder `tools`, gagal dari folder di atasnya. Kenapa?", "`tools/show.js` does `readFile(\"note.txt\")`. It works from the folder `tools` and fails from the one above. Why?"],
    ["Alamat relatif dihitung dari mana?", "Where does a relative path start?"],
    [
      [["Alamat relatif dihitung dari folder terminal", "A relative path starts at the terminal's folder"], ["`import.meta.dirname` membuatnya mengikuti letak skrip.", "`import.meta.dirname` makes it follow the script instead."]],
      [["Folder `tools` tidak boleh dibaca dari luar", "The folder `tools` cannot be read from outside"], ["Izinnya sama. Yang salah alamatnya.", "The rights are the same. The path is wrong."]],
      [["`readFile` hanya mencari di folder skrip", "`readFile` only looks in the script's folder"], ["Justru sebaliknya.", "It is the other way around."]],
      [["`note.txt` harus bernama `note.js`", "`note.txt` has to be called `note.js`"], ["Akhirannya tidak berpengaruh.", "The ending makes no difference."]],
    ],
  ),
  gap(
    "node-path-05",
    [
      ["Di samping skrip", "Next to the script"],
      ["Susun alamat ke `data/menu.json` di samping skrip ini, dari mana pun dijalankan.", "Build the path to `data/menu.json` next to this script, wherever you run it from."],
      ["Satu fungsi menyusun bagian-bagiannya. Folder skrip ada di `import.meta`.", "One function puts the parts together. The script's folder is on `import.meta`."],
      ["Tanda pemisahnya dipilih sesuai sistem: `\\` di Windows, `/` di yang lain.", "The separator follows the system: `\\` on Windows, `/` elsewhere."],
    ],
    'import path from "node:path";\n\nconst file = path.[[0]](import.meta.[[1]], "data", "menu.json");',
    [["join", "resolve"], ["dirname"]],
  ),
  ask(
    "node-path-06",
    ["Nama dari pengunjung", "A name from a visitor"],
    ["Servermu mengirim file dari folder `photos` sesuai nama yang diminta. Seseorang meminta `../.env`. Apa perlindungan yang tepat?", "Your server sends files from the folder `photos` by the name people ask for. Someone asks for `../.env`. What is the right protection?"],
    ["Yang penting hasil akhirnya, bukan bentuk tulisannya.", "The final result matters, not how it is written."],
    [
      [["Hitung alamat akhirnya, lalu pastikan masih di dalam `photos`", "Work out the final path and make sure it is still inside `photos`"], ["Cara menulis apa pun akhirnya menjadi satu alamat.", "However they write it, it becomes one path in the end."]],
      [["Hapus tulisan `../` sekali dari namanya", "Remove `../` from the name once"], ["`....//` akan berubah kembali menjadi `../`.", "`....//` would turn back into `../`."]],
      [["Tidak perlu, `photos` hanya berisi foto", "Not needed, `photos` only holds pictures"], ["`..` keluar dari folder itu.", "`..` leaves that folder."]],
      [["Ganti nama `.env`", "Rename `.env`"], ["File lain tetap bisa diambil.", "Other files could still be taken."]],
    ],
  ),

  ask(
    "node-os-04",
    ["Port yang aneh", "A strange port"],
    ["`PORT` diisi `3000`. Hasil `process.env.PORT + 1` adalah?", "`PORT` is set to `3000`. What is `process.env.PORT + 1`?"],
    ["Apa jenis semua isi `process.env`?", "What kind of value is everything in `process.env`?"],
    [
      [["`\"30001\"`", "`\"30001\"`"], ["Teks ditambah angka berarti disambung.", "Text plus a number joins them."]],
      [["`3001`", "`3001`"], ["Perlu `Number(process.env.PORT)` dulu.", "You need `Number(process.env.PORT)` first."]],
      [["`NaN`", "`NaN`"], ["`+` dengan teks menyambung, bukan menghitung.", "With text, `+` joins instead of adding."]],
      [["Error", "An error"], ["JavaScript tidak mengeluh, dan itu bahayanya.", "JavaScript does not complain, which is the danger."]],
    ],
  ),
  ask(
    "node-os-05",
    ["Ctrl + C yang rapi", "A neat Ctrl + C"],
    ["Servermu harus menutup database sebelum berhenti karena Ctrl + C. Apa yang kamu pasang?", "Your server has to close its database before Ctrl + C stops it. What do you add?"],
    ["Ctrl + C mengirim sebuah tanda ke program.", "Ctrl + C sends the program a signal."],
    [
      [["`process.on(\"SIGINT\", ...)`", "`process.on(\"SIGINT\", ...)`"], ["Fungsinya jalan saat Ctrl + C ditekan.", "Its function runs when you press Ctrl + C."]],
      [["`process.argv.on(\"exit\", ...)`", "`process.argv.on(\"exit\", ...)`"], ["`argv` hanya sebuah array.", "`argv` is only an array."]],
      [["`os.platform()`", "`os.platform()`"], ["Itu memberi nama sistemnya.", "That gives the name of the system."]],
      [["`setTimeout(close, 0)`", "`setTimeout(close, 0)`"], ["Itu menutupnya segera setelah server menyala.", "That closes it right after the server starts."]],
    ],
  ),
  solve(
    "node-os-06",
    [
      ["Baca pengaturan", "Read the settings"],
      ["Tulis `settings(env)` yang memberi `{ port, shop }`. `port` berupa angka, 3000 kalau `env.PORT` tidak ada. `shop` bernilai `\"Shop\"` kalau `env.SHOP_NAME` tidak ada.", "Write `settings(env)` that returns `{ port, shop }`. `port` is a number, 3000 when there is no `env.PORT`. `shop` is `\"Shop\"` when there is no `env.SHOP_NAME`."],
      ["`??` memberi pengganti untuk nilai yang tidak ada.", "`??` gives a replacement for a missing value."],
      ["Membaca pengaturan di satu tempat membuat salah ketik mudah ditemukan.", "Reading settings in one place makes typing mistakes easy to find."],
    ],
    `function settings(env) {
  // TODO
}`,
    `function settings(env) {
  return { port: Number(env.PORT ?? 3000), shop: env.SHOP_NAME ?? "Shop" };
}`,
    [
      [["Memakai nilai yang ada", "Uses the values that are there"], 'settings({ PORT: "8080", SHOP_NAME: "Rani" })', { port: 8080, shop: "Rani" }],
      [["Memakai nilai bawaan", "Uses the defaults"], "settings({})", { port: 3000, shop: "Shop" }],
      [["Satu saja yang diisi", "Only one is set"], 'settings({ SHOP_NAME: "Budi" })', { port: 3000, shop: "Budi" }],
    ],
  ),
];

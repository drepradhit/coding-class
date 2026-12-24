import { ask, gap, order } from "@/lib/exercise-pack";

/** Modules 1 and 2: what programs are, and files on your own laptop. */
export const dasar = [
  gap(
    "mulai-ngoding-program-04",
    [
      ["Tampilkan sapaan", "Show a greeting"],
      ["Lengkapi supaya program menampilkan `Selamat pagi`.", "Complete it so the program shows `Good morning`."],
      ["Isi dua kosong pertama dengan nama perintahnya, lalu tutup teksnya.", "Fill the first two gaps with the command's name, then close the text."],
      ["`console.log` menampilkan isi kurungnya. Teks dibuka dan ditutup dengan tanda kutip.", "`console.log` shows what is in the brackets. Text opens and closes with a quote."],
    ],
    ['[[0]].[[1]]("Selamat pagi[[2]]);', '[[0]].[[1]]("Good morning[[2]]);'],
    [["console"], ["log"], ['"']],
  ),
  ask(
    "mulai-ngoding-program-05",
    ["Teks atau hitungan?", "Text or a sum?"],
    ['Program ini dijalankan:\n\n```js\nconsole.log("2 * 5000");\nconsole.log(2 * 5000);\n```\n\nApa yang tampil?', 'This program runs:\n\n```js\nconsole.log("2 * 5000");\nconsole.log(2 * 5000);\n```\n\nWhat does it show?'],
    ["Lihat baris mana yang memakai tanda kutip.", "Look at which line has quotes."],
    [
      [["`2 * 5000`, lalu `10000`", "`2 * 5000`, then `10000`"], ["Yang di dalam kutip ditampilkan apa adanya. Yang tanpa kutip dihitung dulu.", "Text in quotes is shown as it is. Without quotes it is worked out first."]],
      [["`10000`, lalu `10000`", "`10000`, then `10000`"], ["Baris pertama memakai kutip, jadi isinya teks dan tidak dihitung.", "The first line has quotes, so it is text and is not worked out."]],
      [["`2 * 5000`, lalu `2 * 5000`", "`2 * 5000`, then `2 * 5000`"], ["Baris kedua tidak memakai kutip, jadi komputer menghitungnya.", "The second line has no quotes, so the computer works it out."]],
      [["Muncul error", "An error"], ["Kedua baris ditulis dengan benar. Kutip dan kurungnya lengkap.", "Both lines are correct. All quotes and brackets are there."]],
    ],
  ),
  order(
    "mulai-ngoding-program-06",
    [
      ["Susun struk donat", "Order the donut receipt"],
      ["Susun supaya program menampilkan judul, lalu harga 2 donat, lalu ucapan terima kasih.", "Order the lines so the program shows a title, then the price of 2 donuts, then a thank you."],
      ["Program dikerjakan dari atas ke bawah. Baris yang tampil pertama ditulis paling atas.", "A program runs from top to bottom. What shows first is written first."],
      ["Urutan baris menentukan urutan hasil.", "The order of the lines decides the order of the results."],
    ],
    ['console.log("Struk Toko Rani");', "console.log(2 * 5000);", 'console.log("Terima kasih");'],
    ['console.log("Rani\'s Receipt");', "console.log(2 * 5000);", 'console.log("Thank you");'],
  ),

  ask(
    "mulai-ngoding-komputer-04",
    ["Tulisan yang hilang", "The lost text"],
    ["Budi mengetik tugas selama satu jam tanpa menyimpan. Listrik mati dan laptopnya ikut mati. Kenapa tulisannya hilang?", "Budi types an essay for an hour without saving. The power goes out and the laptop turns off. Why is the text gone?"],
    ["Bagian mana yang kosong lagi saat komputer mati?", "Which part becomes empty when a computer turns off?"],
    [
      [["Tulisannya masih di RAM", "The text was still in RAM"], ["RAM hanya menaruh sementara. Menekan simpan memindahkannya ke penyimpanan.", "RAM only holds things for a while. Saving moves them to storage."]],
      [["CPU-nya rusak", "The CPU broke"], ["CPU mengerjakan perintah. Ia tidak menyimpan tulisan.", "The CPU carries out commands. It does not keep text."]],
      [["Penyimpanan ikut kosong saat listrik mati", "Storage empties when the power goes out"], ["Penyimpanan tetap berisi walau komputer mati.", "Storage keeps its files when the computer is off."]],
      [["Tulisannya terlalu panjang", "The text was too long"], ["Panjang tulisan tidak berpengaruh. Yang menentukan adalah sudah disimpan atau belum.", "Length does not matter. What matters is whether it was saved."]],
    ],
  ),
  order(
    "mulai-ngoding-komputer-05",
    [
      ["Input, proses, output", "Input, process, output"],
      ["Susun program yang menghitung total 4 buku, lalu menampilkannya.", "Order a program that works out the total for 4 books and then shows it."],
      ["Sebuah nama harus dibuat dulu sebelum dipakai. `amount` dibuat setelah `price`.", "A name must be created before it is used. `amount` comes after `price`."],
      ["Dua baris pertama adalah input, lalu proses, lalu output.", "The first two lines are input, then the process, then the output."],
    ],
    ["const price = 7000;", "const amount = 4;", "const total = price * amount;", "console.log(total);"],
  ),
  gap(
    "mulai-ngoding-komputer-06",
    [
      ["Tambah ongkos kirim", "Add the delivery cost"],
      ["Lengkapi supaya program menampilkan `28000`: harga 18000 ditambah ongkir 10000.", "Complete it so the program shows `28000`: a price of 18000 plus 10000 for delivery."],
      ["Kosong pertama memberi nama pada nilai. Kosong kedua adalah nama yang dibuat di baris kedua.", "The first gap gives a value a name. The second is the name created on line two."],
      ["`const` memberi nama, lalu nama itu dipakai dalam hitungan.", "`const` gives a name, and the name is then used in the sum."],
    ],
    "[[0]] price = 18000;\nconst delivery = 10000;\nconsole.log(price + [[1]]);",
    [["const", "let"], ["delivery"]],
  ),

  ask(
    "mulai-ngoding-ragam-04",
    ["Bahasa untuk otomatisasi", "A language for automation"],
    ["Sari ingin membuat program yang membaca ratusan data penjualan dan menghitung totalnya otomatis. Bahasa mana yang paling cocok untuk mulai?", "Sari wants a program that reads hundreds of sales records and adds them up by itself. Which language is the best start?"],
    ["Cari kata data dan otomatisasi di tabel materi.", "Find the words data and automation in the lesson's table."],
    [
      [["Python", "Python"], ["Python banyak dipakai untuk data dan otomatisasi, dan kodenya pendek.", "Python is widely used for data and automation, and its code is short."]],
      [["HTML", "HTML"], ["HTML hanya menyusun isi halaman web. Ia tidak bisa menghitung.", "HTML only arranges the content of a web page. It cannot calculate."]],
      [["CSS", "CSS"], ["CSS mengatur tampilan halaman, bukan mengolah data.", "CSS controls how a page looks, not data."]],
      [["Swift", "Swift"], ["Swift dipakai terutama untuk aplikasi iPhone.", "Swift is mainly for iPhone apps."]],
    ],
  ),
  gap(
    "mulai-ngoding-ragam-05",
    [
      ["Cara menampilkan di tiga bahasa", "Showing text in three languages"],
      ["Isi perintah untuk menampilkan `Halo` di setiap bahasa.", "Fill in the command that shows `Halo` in each language."],
      ["Lihat lagi contoh `Total: 15000` di materi. Perintahnya ada di baris terakhir.", "Look at the `Total: 15000` examples in the lesson. The command is on the last line."],
      ["Idenya sama, hanya nama perintahnya yang berbeda.", "The idea is the same, only the command's name differs."],
    ],
    '// JavaScript\nconsole.[[0]]("Halo");\n\n# Python\n[[1]]("Halo")\n\n// PHP\n[[2]] "Halo";',
    [["log"], ["print"], ["echo", "print"]],
  ),
  ask(
    "mulai-ngoding-ragam-06",
    ["Bahasa kedua lebih mudah", "The second language is easier"],
    ["Setelah paham JavaScript, Andi bisa memahami Python jauh lebih cepat. Kenapa?", "After learning JavaScript, Andi understands Python much faster. Why?"],
    ["Bandingkan empat program di materi. Apa yang sama?", "Compare the four programs in the lesson. What is the same?"],
    [
      [["Idenya sama, hanya cara menulisnya berbeda", "The ideas are the same, only the writing differs"], ["Menyimpan nilai, menghitung, dan menampilkan ada di hampir semua bahasa.", "Storing values, calculating and showing results exist in almost every language."]],
      [["Python adalah versi baru JavaScript", "Python is a newer JavaScript"], ["Keduanya bahasa yang terpisah, dibuat oleh orang yang berbeda.", "They are separate languages made by different people."]],
      [["Kode JavaScript bisa langsung dijalankan di Python", "JavaScript code runs in Python as it is"], ["Aturan menulisnya berbeda, jadi harus ditulis ulang.", "The writing rules differ, so it has to be rewritten."]],
      [["Python tidak punya aturan penulisan", "Python has no writing rules"], ["Setiap bahasa punya aturan. Python bahkan memperhatikan jarak di awal baris.", "Every language has rules. Python even cares about the space at the start of a line."]],
    ],
  ),

  ask(
    "mulai-ngoding-stack-04",
    ["Harga yang diubah", "The changed price"],
    ["Seseorang mengubah harga donat menjadi Rp1 lewat browsernya, lalu menekan **Pesan**. Apa yang mencegah pesanan itu diterima?", "Someone changes the donut price to 1 in their browser and presses **Order**. What stops that order from being accepted?"],
    ["Bagian mana yang tidak bisa diubah pembeli?", "Which part can a customer not change?"],
    [
      [["Backend mengecek harga aslinya di database", "The backend checks the real price in the database"], ["Pembeli tidak bisa mengubah isi server, jadi pengecekan di sana bisa dipercaya.", "Customers cannot change the server, so a check there can be trusted."]],
      [["Tombol **Pesan** diberi warna lain", "The **Order** button gets another colour"], ["Warna hanya tampilan. Pesanannya tetap terkirim.", "Colour is only looks. The order is still sent."]],
      [["Harganya disembunyikan di halaman", "The price is hidden on the page"], ["Yang disembunyikan di browser tetap bisa dilihat dan diubah.", "What is hidden in a browser can still be seen and changed."]],
      [["JavaScript di halaman mengecek harganya", "JavaScript on the page checks the price"], ["Kode di browser juga bisa diubah atau dimatikan oleh pembeli.", "Code in the browser can be changed or switched off too."]],
    ],
  ),
  order(
    "mulai-ngoding-stack-05",
    [
      ["Perjalanan satu pesanan", "The journey of one order"],
      ["Urutkan yang terjadi saat pembeli memesan donat.", "Put the events of a donut order in the right order."],
      ["Mulai dari yang disentuh pembeli, lalu ke server, lalu kembali ke layar.", "Start with what the customer touches, go to the server, then back to the screen."],
      ["Frontend meminta, backend mengecek dan mencatat, frontend menampilkan jawabannya.", "The frontend asks, the backend checks and records, the frontend shows the answer."],
    ],
    ["Pembeli menekan tombol Pesan", "Halaman mengirim pesanan ke server", "Server mengecek stok donat", "Server mencatat pesanan yang stoknya ada", "Halaman menampilkan nomor pesanan"],
    ["The customer presses Order", "The page sends the order to the server", "The server checks the donut stock", "The server records the order that is in stock", "The page shows the order number"],
  ),
  gap(
    "mulai-ngoding-stack-06",
    [
      ["Isi istilahnya", "Fill in the words"],
      ["Isi dengan `frontend`, `backend`, atau `database`.", "Fill in `frontend`, `backend` or `database`."],
      ["Yang disentuh pengguna, yang bekerja di server, dan yang menyimpan data.", "What people touch, what works on the server, and what stores data."],
      ["Frontend tampil di layar, backend mengecek di server, database menyimpan datanya.", "The frontend is on the screen, the backend checks on the server, the database stores the data."],
    ],
    ["Warna tombol diatur di [[0]].\nPassword dicek oleh [[1]].\nRiwayat pesanan disimpan di [[2]].", "The button's colour is set in the [[0]].\nPasswords are checked by the [[1]].\nThe order history is kept in the [[2]]."],
    [["frontend", "front-end", "front end"], ["backend", "back-end", "back end"], ["database"]],
  ),

  ask(
    "mulai-ngoding-jalur-04",
    ["Tujuan yang bisa dikerjakan", "A goal you can work on"],
    ["Mana tujuan yang paling mudah diubah menjadi rencana belajar?", "Which goal is the easiest to turn into a learning plan?"],
    ["Cari yang menyebut benda nyata dan jelas kapan selesainya.", "Look for a real thing that is clearly finished at some point."],
    [
      [["Membuat web menu untuk warung ibu", "Make a menu website for my mum's shop"], ["Ada bendanya, ada pemakainya, dan jelas kapan selesai. Jalurnya langsung terlihat: frontend.", "There is a thing, someone who uses it and a clear end. The path is obvious: frontend."]],
      [["Menjadi programmer hebat", "Become a great programmer"], ["Tidak ada yang bisa mulai dikerjakan hari ini dari kalimat ini.", "Nothing in this sentence can be started today."]],
      [["Menguasai semua bahasa", "Master every language"], ["Tidak pernah selesai, dan tidak ada yang jadi.", "It never ends and nothing gets finished."]],
      [["Belajar teknologi paling baru", "Learn the newest technology"], ["Yang terbaru selalu berganti. Mulai dari yang ingin kamu buat.", "The newest always changes. Start from what you want to make."]],
    ],
  ),
  order(
    "mulai-ngoding-jalur-05",
    [
      ["Urutan jalur frontend", "The frontend path in order"],
      ["Urutkan course untuk Budi yang ingin membuat tampilan web dari nol.", "Order the courses for Budi, who wants to build web pages from zero."],
      ["Isi halaman dulu, lalu tampilannya, lalu perilakunya. React dibuat dengan JavaScript.", "Content first, then looks, then behaviour. React is built with JavaScript."],
      ["Setiap course memakai yang sebelumnya: CSS menata HTML, JavaScript mengubah keduanya, React memakai JavaScript.", "Each course uses the one before: CSS styles HTML, JavaScript changes both, React uses JavaScript."],
    ],
    ["HTML", "CSS", "JavaScript", "React"],
  ),
  ask(
    "mulai-ngoding-jalur-06",
    ["Setelah satu bulan", "After one month"],
    ["Sudah sebulan Dina belajar HTML dan CSS. Temannya bilang Python lebih keren. Apa langkah terbaiknya?", "Dina has studied HTML and CSS for a month. A friend says Python is cooler. What is the best next step?"],
    ["Lihat kebiasaan kedua di tabel kesalahan.", "Look at the second habit in the mistakes table."],
    [
      [["Menyelesaikan satu proyek kecil di jalurnya dulu", "Finish a small project on the current path first"], ["Proyek yang selesai membuktikan dasarnya sudah dipahami. Python tetap bisa dipelajari nanti.", "A finished project shows the basics are there. Python can still come later."]],
      [["Pindah ke Python sekarang juga", "Switch to Python right away"], ["Pindah terlalu cepat membuatmu mengulang dasar dari nol lagi.", "Switching too soon means starting the basics over."]],
      [["Belajar HTML, CSS, dan Python bersamaan", "Study HTML, CSS and Python together"], ["Waktunya terbagi, dan biasanya tidak ada yang selesai.", "Your time is split, and usually nothing gets finished."]],
      [["Berhenti sampai yakin mana yang terbaik", "Stop until sure which one is best"], ["Kepastian itu tidak datang dari menunggu. Berlatih lebih membantu.", "Waiting does not bring certainty. Practice helps more."]],
    ],
  ),

  ask(
    "mulai-ngoding-kebiasaan-04",
    ["Dua cara belajar", "Two ways to study"],
    ["Rina punya 2,5 jam seminggu untuk belajar. Pembagian mana yang paling membuatnya ingat?", "Rina has 2.5 hours a week to study. Which plan helps her remember the most?"],
    ["Kapan kamu lebih sering bertemu lagi dengan materinya?", "Which plan makes you meet the material again more often?"],
    [
      [["30 menit, lima hari seminggu", "30 minutes, five days a week"], ["Setiap hari ada kesempatan mengingat lagi yang kemarin.", "Each day gives a chance to recall the day before."]],
      [["2,5 jam di hari Minggu", "2.5 hours on Sunday"], ["Jeda satu minggu membuat sebagian besar terlupa.", "A week's gap makes you forget most of it."]],
      [["5 jam, dua minggu sekali", "5 hours, every two weeks"], ["Jedanya makin panjang, jadi lebih banyak yang terlupa.", "The gap is even longer, so more is forgotten."]],
      [["Menonton video setiap malam tanpa mengetik", "Watching videos every night without typing"], ["Menonton terasa paham, tapi kamu tidak berlatih menulis kode.", "Watching feels like learning, but you do not practise writing code."]],
    ],
  ),
  order(
    "mulai-ngoding-kebiasaan-05",
    [
      ["Sesi 30 menit", "A 30-minute session"],
      ["Urutkan satu sesi belajar sesuai pola di materi.", "Order one study session following the pattern in the lesson."],
      ["Mengingat dilakukan sebelum membaca. Catatan ditulis paling akhir.", "Recall comes before reading. Notes come last."],
      ["Ingat, baca, ketik dan ubah, lalu catat.", "Recall, read, type and change, then write notes."],
    ],
    ["Mengingat materi kemarin tanpa melihat catatan", "Membaca materi baru sampai contoh pertama", "Mengetik ulang contohnya dan menjalankannya", "Mengubah contoh yang sudah jalan", "Menulis tiga baris catatan"],
    ["Recall yesterday's lesson without looking", "Read the new lesson up to the first example", "Type the example again and run it", "Change the example that now works", "Write three lines of notes"],
  ),
  gap(
    "mulai-ngoding-kebiasaan-06",
    [
      ["Perbaiki nama yang beda", "Fix the name that differs"],
      ["Errornya: `nama is not defined`. Isi supaya program menampilkan `Halo, Budi`.", "The error was `nama is not defined`. Fill it in so the program shows `Halo, Budi`."],
      ["Namanya harus sama persis dengan yang dibuat di baris pertama.", "The name must match the one created on line one exactly."],
      ["Komputer tidak tahu bahwa `nama` dan `name` maksudnya sama.", "A computer does not know that `nama` and `name` mean the same."],
    ],
    'const name = "Budi";\nconsole.log("Halo, " + [[0]]);',
    [["name"]],
  ),

  ask(
    "mulai-ngoding-file-04",
    ["Gambar hilang setelah online", "The image is gone online"],
    ["Foto `Donat.JPG` dipanggil di HTML sebagai `donat.jpg`. Di laptop fotonya tampil, setelah online hilang. Kenapa?", "The photo `Donat.JPG` is called `donat.jpg` in the HTML. It shows on the laptop but not online. Why?"],
    ["Bandingkan kedua nama itu huruf demi huruf.", "Compare the two names letter by letter."],
    [
      [["Server membedakan huruf besar dan kecil", "The server treats upper and lower case as different"], ["Bagi server, itu dua file yang berbeda. Pakai huruf kecil di semua nama.", "To the server these are two different files. Use lower case in every name."]],
      [["Foto tidak bisa dibuka lewat internet", "Photos do not work over the internet"], ["Foto bisa dikirim lewat internet, asal namanya benar.", "Photos can be sent over the internet if the name is right."]],
      [["File `.JPG` harus diubah menjadi `.html`", "A `.JPG` file must become `.html`"], ["Ekstensi menunjukkan jenis file. Foto tetap `.jpg`.", "The extension shows the file's kind. A photo stays `.jpg`."]],
      [["Laptopnya kurang cepat", "The laptop is too slow"], ["Di laptop fotonya justru tampil. Masalahnya ada di nama.", "It works on the laptop. The name is the problem."]],
    ],
  ),
  ask(
    "mulai-ngoding-file-05",
    ["Nama file yang aman", "A safe file name"],
    ["Mana nama terbaik untuk halaman daftar harga?", "Which is the best name for a price list page?"],
    ["Huruf kecil, tanpa spasi, tanpa tanda khusus, dan menjelaskan isinya.", "Lower case, no spaces, no special signs, and it says what is inside."],
    [
      [["`daftar-harga.html`", "`price-list.html`"], ["Huruf kecil, kata dipisah tanda hubung, dan isinya jelas.", "Lower case, words joined by a hyphen, and the content is clear."]],
      [["`Daftar Harga.html`", "`Price List.html`"], ["Ada spasi dan huruf besar. Keduanya sering membuat link tidak bekerja.", "It has a space and capitals. Both often break links."]],
      [["`harga&menu!.html`", "`price&menu!.html`"], ["Tanda `&` dan `!` punya arti khusus di alamat web atau terminal.", "`&` and `!` have special meanings in web addresses or the terminal."]],
      [["`baru2.html`", "`new2.html`"], ["Namanya aman, tapi bulan depan tidak ada yang tahu isinya.", "The name is safe, but next month nobody knows what it holds."]],
    ],
  ),
  gap(
    "mulai-ngoding-file-06",
    [
      ["Beri ekstensi yang benar", "Give each file its extension"],
      ["Isi ekstensi setiap file, tanpa titik.", "Fill in each file's extension, without the dot."],
      ["Halaman web, tampilan, lalu kode JavaScript.", "A web page, the styling, then JavaScript code."],
      ["Ekstensi memberi tahu komputer jenis isinya.", "The extension tells the computer what kind of file it is."],
    ],
    "belajar-web\n├── index.[[0]]\n├── style.[[1]]\n└── script.[[2]]",
    [["html"], ["css"], ["js"]],
  ),

  gap(
    "mulai-ngoding-keyboard-04",
    [
      ["Shortcut yang tepat", "The right shortcut"],
      ["Isi satu huruf untuk setiap shortcut. Di Mac, `Ctrl` menjadi `Cmd`.", "Fill in one letter for each shortcut. On a Mac, `Ctrl` becomes `Cmd`."],
      ["Simpan adalah save, dan cari adalah find.", "Think of save, and find."],
      ["`S` untuk simpan, `Z` untuk membatalkan, `F` untuk mencari.", "`S` saves, `Z` undoes, `F` finds."],
    ],
    ["Simpan file    : Ctrl + [[0]]\nBatalkan       : Ctrl + [[1]]\nCari kata      : Ctrl + [[2]]", "Save the file  : Ctrl + [[0]]\nUndo           : Ctrl + [[1]]\nFind a word    : Ctrl + [[2]]"],
    [["S"], ["Z"], ["F"]],
  ),
  gap(
    "mulai-ngoding-keyboard-05",
    [
      ["Tutup semua pasangannya", "Close every pair"],
      ["Isi tanda penutup yang hilang supaya program menampilkan `Bolu`.", "Fill in the missing closing signs so the program shows `Bolu`."],
      ["Lihat tanda apa yang dibuka, lalu pakai pasangannya.", "See which sign was opened, then use its partner."],
      ["`[` ditutup `]`, dan `(` ditutup `)`.", "`[` closes with `]`, and `(` closes with `)`."],
    ],
    'const menu = ["Donat", "Bolu"[[0]];\nconsole.log(menu[1][[1]];',
    [["]"], [")"]],
  ),
  ask(
    "mulai-ngoding-keyboard-06",
    ["`${name}` tampil apa adanya", "`${name}` shows up as it is"],
    ["Kode ini menampilkan `Halo, ${name}`, padahal harusnya `Halo, Budi`:\n\n```js\nconst name = \"Budi\";\nconsole.log('Halo, ${name}');\n```\n\nApa yang harus diganti?", "This code shows `Halo, ${name}` but should show `Halo, Budi`:\n\n```js\nconst name = \"Budi\";\nconsole.log('Halo, ${name}');\n```\n\nWhat should change?"],
    ["Perhatikan tanda di awal dan akhir teksnya.", "Look at the sign at the start and end of the text."],
    [
      [["Kutip `'` menjadi backtick", "The `'` quotes become backticks"], ["Hanya backtick yang mengganti `${...}` dengan nilainya. Letaknya di bawah tombol `Esc`.", "Only backticks replace `${...}` with its value. The key is below `Esc`."]],
      [["`$` dihapus", "Remove the `$`"], ["Yang tampil menjadi `Halo, {name}`. Masalahnya ada di tanda kutipnya.", "It would show `Halo, {name}`. The quotes are the problem."]],
      [["Kutip `'` menjadi `\"`", "The `'` quotes become `\"`"], ["Kutip dua juga menampilkan `${name}` apa adanya.", "Double quotes also show `${name}` as it is."]],
      [["`name` menjadi `Name`", "`name` becomes `Name`"], ["Nama `Name` tidak pernah dibuat, dan kutipnya tetap salah.", "`Name` was never created, and the quotes are still wrong."]],
    ],
  ),
];

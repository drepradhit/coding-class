import { arrange, blank, challenge, quiz } from "@/lib/exercise-pack";

// javascript course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  // 01 JavaScript Basics
  quiz("javascript-halo-01", 2, {
    title: "Tugas JavaScript",
    prompt: "HTML itu kerangka, CSS itu tampilan. Lalu apa tugas JavaScript di halaman web?",
    hint: "Ingat penjaga warung yang menghitung dan menyapa.",
    options: [
      ["Menentukan warna dan ukuran huruf", "Itu tugas CSS."],
      ["Menyusun judul, paragraf, dan gambar", "Itu tugas HTML."],
      ["Membuat halaman bisa menghitung, memutuskan, dan bereaksi", "Betul. JavaScript adalah perilaku halaman."],
      ["Mempercepat koneksi internet", "JavaScript tidak mengatur koneksi."],
    ],
  }, {
    title: "JavaScript's job",
    prompt: "HTML is structure and CSS is looks. So what is JavaScript's job on a web page?",
    hint: "Remember the shopkeeper who counts and greets.",
    options: [
      ["Setting colors and font sizes", "That's CSS."],
      ["Laying out headings, paragraphs and images", "That's HTML."],
      ["Making the page count, decide and react", "Right. JavaScript is the page's behavior."],
      ["Making the internet connection faster", "JavaScript doesn't control the connection."],
    ],
  }),
  blank("javascript-halo-02", "[[0]] Print a greeting\n[[1]].log(\"Halo, Rani!\");", [["//"], ["console"]], {
    title: "Komentar dan console",
    prompt: "Jadikan baris pertama komentar, lalu tampilkan Halo, Rani! di console.",
    hint: "Komentar satu baris diawali dua garis miring.",
    explain: "// membuat sisa baris diabaikan, dan console.log menuliskan nilai ke console.",
  }, {
    title: "Comment and console",
    prompt: "Turn the first line into a comment, then print Halo, Rani! to the console.",
    hint: "A one-line comment starts with two slashes.",
    explain: "// makes the rest of the line ignored, and console.log writes a value to the console.",
  }),
  challenge("javascript-halo-03", "js", {
    starter: "function hello() {\n  // return the text \"Halo, JavaScript!\"\n}",
    solution: "function hello() {\n  return \"Halo, JavaScript!\";\n}",
    checks: [
      { call: "hello()", expect: "Halo, JavaScript!" },
      { call: "typeof hello()", expect: "string" },
      { call: "hello().length", expect: 17 },
    ],
  }, {
    title: "Sapaan pertama",
    prompt: "Lengkapi function hello() supaya menghasilkan teks \"Halo, JavaScript!\". Tulis return lalu teksnya di dalam kutip.",
    hint: "return \"Halo, JavaScript!\"; Perhatikan huruf besar, koma, dan tanda seru.",
    tests: ["Hasilnya \"Halo, JavaScript!\"", "Hasilnya berupa teks", "Tidak ada spasi tambahan"],
  }, {
    title: "First greeting",
    prompt: "Complete function hello() so it gives the text \"Halo, JavaScript!\". Write return followed by the text in quotes.",
    hint: "return \"Halo, JavaScript!\"; Watch the capitals, the comma and the exclamation mark.",
    tests: ["The result is \"Halo, JavaScript!\"", "The result is text", "No extra spaces"],
  }),
  quiz("javascript-variabel-01", 1, {
    title: "let atau const",
    prompt: "Kode `const tax = 11; tax = 12;` akan...",
    hint: "Apa arti const?",
    options: [
      ["Mengubah tax menjadi 12", "const tidak boleh diberi nilai baru."],
      ["Menghasilkan TypeError", "Betul. Variabel const tidak bisa diisi ulang."],
      ["Membuat variabel tax kedua", "Tidak ada variabel baru di sini."],
      ["Diam saja tanpa efek", "JavaScript memberi tahu kesalahan ini dengan error."],
    ],
  }, {
    title: "let or const",
    prompt: "The code `const tax = 11; tax = 12;` will...",
    hint: "What does const mean?",
    options: [
      ["Change tax to 12", "A const can't get a new value."],
      ["Throw a TypeError", "Right. A const variable can't be reassigned."],
      ["Create a second tax variable", "No new variable is made here."],
      ["Do nothing silently", "JavaScript reports this mistake with an error."],
    ],
  }),
  blank("javascript-variabel-02", "[[0]] shopName = \"Warung Bu Siti\";\n[[1]] stock = 10;\nstock [[2]] stock - 3;\nconsole.log(stock); // 7", [["const"], ["let"], ["="]], {
    title: "Kotak yang tepat",
    prompt: "Nama toko tidak pernah berubah, stok berubah. Pilih kata kunci yang tepat, lalu kurangi stok.",
    hint: "const untuk nilai tetap, let untuk nilai yang berubah. Mengisi ulang memakai satu tanda =.",
    explain: "shopName disegel dengan const, stock dibuat dengan let supaya bisa diisi ulang dengan stock = stock - 3.",
  }, {
    title: "The right box",
    prompt: "The shop name never changes, the stock does. Pick the right keywords, then reduce the stock.",
    hint: "const for fixed values, let for changing ones. Refilling uses a single =.",
    explain: "shopName is sealed with const, stock is made with let so it can be refilled with stock = stock - 3.",
  }),
  challenge("javascript-variabel-03", "js", {
    starter: "function change(paid, price) {\n  // store the change in a variable, then return it\n}",
    solution: "function change(paid, price) {\n  const result = paid - price;\n  return result;\n}",
    checks: [
      { call: "change(20000, 12500)", expect: 7500 },
      { call: "change(50000, 50000)", expect: 0 },
      { call: "change(10000, 3000)", expect: 7000 },
    ],
  }, {
    title: "Uang kembalian",
    prompt: "Lengkapi change(paid, price). Simpan selisih uang bayar dan harga di variabel const, lalu return variabel itu.",
    hint: "const result = paid - price; lalu return result;",
    tests: ["Bayar 20000, harga 12500, kembali 7500", "Uang pas, kembali 0", "Bayar 10000, harga 3000, kembali 7000"],
  }, {
    title: "Change money",
    prompt: "Complete change(paid, price). Store the difference between the money paid and the price in a const variable, then return it.",
    hint: "const result = paid - price; then return result;",
    tests: ["Pay 20000, price 12500, change 7500", "Exact money, change 0", "Pay 10000, price 3000, change 7000"],
  }),
  quiz("javascript-tipe-01", 3, {
    title: "Tebak hasilnya",
    prompt: "Apa yang ditampilkan `console.log(\"5\" + 3)`?",
    hint: "Salah satu sisi + adalah teks.",
    options: [
      ["8", "Itu kalau keduanya number."],
      ["2", "Itu hasil \"5\" - 3."],
      ["NaN", "Tidak ada yang gagal diubah di sini."],
      ["53", "Betul. + dengan string berarti menyambung teks."],
    ],
  }, {
    title: "Guess the result",
    prompt: "What does `console.log(\"5\" + 3)` print?",
    hint: "One side of + is text.",
    options: [
      ["8", "Only if both were numbers."],
      ["2", "That's \"5\" - 3."],
      ["NaN", "Nothing fails to convert here."],
      ["53", "Right. + with a string joins text."],
    ],
  }),
  blank("javascript-tipe-02", "console.log(typeof \"20\");   // [[0]]\nconsole.log(typeof 20);     // [[1]]\nconsole.log(typeof false);  // [[2]]\nconsole.log(typeof null);   // [[3]]", [["string"], ["number"], ["boolean"], ["object"]], {
    title: "Tebak tipenya",
    prompt: "Isi komentar dengan hasil typeof setiap nilai.",
    hint: "Tanda kutip mengubah segalanya, dan null punya bug lama.",
    explain: "\"20\" teks, 20 angka, false boolean, dan typeof null menghasilkan object karena bug sejak versi pertama.",
  }, {
    title: "Guess the type",
    prompt: "Fill each comment with what typeof prints for that value.",
    hint: "Quotes change everything, and null has an old bug.",
    explain: "\"20\" is text, 20 is a number, false is a boolean, and typeof null gives object because of a bug from the first version.",
  }),
  challenge("javascript-tipe-03", "js", {
    starter: "function addPrices(a, b) {\n  // a and b come from a form as text, e.g. \"5000\"\n}",
    solution: "function addPrices(a, b) {\n  return Number(a) + Number(b);\n}",
    checks: [
      { call: "addPrices(\"5000\", \"3000\")", expect: 8000 },
      { call: "addPrices(\"12500\", \"0\")", expect: 12500 },
      { call: "typeof addPrices(\"1\", \"2\")", expect: "number" },
    ],
  }, {
    title: "Jumlahkan input form",
    prompt: "Harga dari form datang sebagai teks. Lengkapi addPrices(a, b) supaya mengembalikan jumlahnya sebagai number. addPrices(\"5000\", \"3000\") harus 8000, bukan \"50003000\".",
    hint: "Ubah keduanya dengan Number() sebelum dijumlah.",
    tests: ["\"5000\" + \"3000\" jadi 8000", "\"12500\" + \"0\" jadi 12500", "Hasilnya number"],
  }, {
    title: "Add form inputs",
    prompt: "Prices from a form arrive as text. Complete addPrices(a, b) so it returns their sum as a number. addPrices(\"5000\", \"3000\") must be 8000, not \"50003000\".",
    hint: "Convert both with Number() before adding.",
    tests: ["\"5000\" + \"3000\" becomes 8000", "\"12500\" + \"0\" becomes 12500", "The result is a number"],
  }),
  // 02 Operators
  quiz("javascript-aritmatika-01", 0, {
    title: "Sisa bagi",
    prompt: "Berapa hasil `17 % 5`?",
    hint: "17 dibagi 5 dapat berapa kali, lalu sisanya berapa?",
    options: [
      ["2", "Betul. 5 x 3 = 15, sisa 2."],
      ["3", "3 adalah hasil baginya, bukan sisanya."],
      ["3.4", "Itu 17 / 5."],
      ["85", "Itu 17 x 5."],
    ],
  }, {
    title: "Remainder",
    prompt: "What is `17 % 5`?",
    hint: "How many times does 5 fit into 17, and what's left over?",
    options: [
      ["2", "Right. 5 x 3 = 15, with 2 left."],
      ["3", "3 is how many times it fits, not the remainder."],
      ["3.4", "That's 17 / 5."],
      ["85", "That's 17 x 5."],
    ],
  }),
  blank("javascript-aritmatika-02", "let points = 50;\npoints [[0]] 25;   // now 75\npoints[[1]];       // now 76\nconsole.log(points);", [["+="], ["++"]], {
    title: "Tambah poin",
    prompt: "Tambahkan 25 poin dengan operator singkat, lalu tambah satu lagi.",
    hint: "Operator singkat untuk menambah lalu menyimpan, dan operator tambah satu.",
    explain: "points += 25 sama dengan points = points + 25, dan points++ menambah satu.",
  }, {
    title: "Add points",
    prompt: "Add 25 points with the short operator, then add one more.",
    hint: "The short operator that adds and stores, and the plus-one operator.",
    explain: "points += 25 is points = points + 25, and points++ adds one.",
  }),
  challenge("javascript-aritmatika-03", "js", {
    starter: "function toHours(minutes) {\n  // return text like \"2 jam 5 menit\"\n}",
    solution: "function toHours(minutes) {\n  const hours = Math.floor(minutes / 60);\n  const rest = minutes % 60;\n  return hours + \" jam \" + rest + \" menit\";\n}",
    checks: [
      { call: "toHours(125)", expect: "2 jam 5 menit" },
      { call: "toHours(60)", expect: "1 jam 0 menit" },
      { call: "toHours(45)", expect: "0 jam 45 menit" },
    ],
  }, {
    title: "Menit ke jam",
    prompt: "Lengkapi toHours(minutes) supaya 125 menjadi \"2 jam 5 menit\". Jam adalah hasil bagi 60 yang dibulatkan ke bawah dengan Math.floor, menit adalah sisa baginya.",
    hint: "Math.floor(minutes / 60) untuk jam, minutes % 60 untuk sisa menit, lalu sambung dengan +.",
    tests: ["125 menit = 2 jam 5 menit", "60 menit = 1 jam 0 menit", "45 menit = 0 jam 45 menit"],
  }, {
    title: "Minutes to hours",
    prompt: "Complete toHours(minutes) so 125 becomes \"2 jam 5 menit\". Hours is the division by 60 rounded down with Math.floor, minutes is the remainder.",
    hint: "Math.floor(minutes / 60) for hours, minutes % 60 for the rest, then join with +.",
    tests: ["125 minutes = 2 jam 5 menit", "60 minutes = 1 jam 0 menit", "45 minutes = 0 jam 45 menit"],
  }),
  quiz("javascript-logika-01", 3, {
    title: "Dua atau tiga sama dengan",
    prompt: "Apa hasil `5 === \"5\"`?",
    hint: "=== membandingkan nilai dan tipe.",
    options: [
      ["true", "Itu hasil 5 == \"5\" yang mengubah tipe dulu."],
      ["\"5\"", "Perbandingan selalu menghasilkan boolean."],
      ["Error", "Membandingkan tipe berbeda itu boleh."],
      ["false", "Betul. Angka 5 dan teks \"5\" beda tipe."],
    ],
  }, {
    title: "Two or three equals",
    prompt: "What is `5 === \"5\"`?",
    hint: "=== compares value and type.",
    options: [
      ["true", "That's 5 == \"5\", which converts the type first."],
      ["\"5\"", "A comparison always gives a boolean."],
      ["An error", "Comparing different types is allowed."],
      ["false", "Right. The number 5 and the text \"5\" are different types."],
    ],
  }),
  quiz("javascript-logika-02", 1, {
    title: "Stok nol",
    prompt: "`const stock = 0;` Mana yang menampilkan 0, bukan 10?",
    hint: "Satu operator menganggap 0 kosong, satu lagi hanya peduli null dan undefined.",
    options: [
      ["`stock || 10`", "|| menganggap 0 falsy, jadi hasilnya 10."],
      ["`stock ?? 10`", "Betul. ?? hanya mengganti null dan undefined."],
      ["`!stock`", "Hasilnya true, bukan 0."],
      ["`stock + 10`", "Itu menjumlah, hasilnya 10."],
    ],
  }, {
    title: "Zero stock",
    prompt: "`const stock = 0;` Which one shows 0, not 10?",
    hint: "One operator treats 0 as empty, the other only cares about null and undefined.",
    options: [
      ["`stock || 10`", "|| treats 0 as falsy, so the result is 10."],
      ["`stock ?? 10`", "Right. ?? only replaces null and undefined."],
      ["`!stock`", "That gives true, not 0."],
      ["`stock + 10`", "That adds them, giving 10."],
    ],
  }),
  challenge("javascript-logika-03", "js", {
    starter: "function canWatch(age, hasTicket) {\n  // true if age is 17 or more AND hasTicket is true\n}",
    solution: "function canWatch(age, hasTicket) {\n  return age >= 17 && hasTicket === true;\n}",
    checks: [
      { call: "canWatch(18, true)", expect: true },
      { call: "canWatch(17, true)", expect: true },
      { call: "canWatch(16, true)", expect: false },
      { call: "canWatch(20, false)", expect: false },
    ],
  }, {
    title: "Boleh nonton?",
    prompt: "Lengkapi canWatch(age, hasTicket). Kembalikan true hanya jika umur minimal 17 dan punya tiket.",
    hint: "Gabungkan dua perbandingan dengan &&. Umur 17 tepat juga boleh.",
    tests: ["18 tahun dengan tiket boleh", "Tepat 17 dengan tiket boleh", "16 tahun ditolak", "Tanpa tiket ditolak"],
  }, {
    title: "Can they watch?",
    prompt: "Complete canWatch(age, hasTicket). Return true only if age is at least 17 and they have a ticket.",
    hint: "Join two comparisons with &&. Exactly 17 is allowed too.",
    tests: ["18 with a ticket is allowed", "Exactly 17 with a ticket is allowed", "16 is refused", "No ticket is refused"],
  }),
  // 03 Strings and Numbers
  quiz("javascript-string-01", 2, {
    title: "Potongan teks",
    prompt: "Apa hasil `\"Bandung\".slice(0, 4)`?",
    hint: "slice mengambil dari awal sampai sebelum akhir, dan hitungan mulai dari 0.",
    options: [
      ["\"Bandu\"", "Indeks 4 tidak ikut terambil."],
      ["\"andu\"", "Hitungan dimulai dari 0, jadi B ikut."],
      ["\"Band\"", "Betul. Indeks 0, 1, 2, 3."],
      ["\"dung\"", "Itu slice(-4) atau slice(3)."],
    ],
  }, {
    title: "A slice of text",
    prompt: "What is `\"Bandung\".slice(0, 4)`?",
    hint: "slice takes from start up to just before end, counting from 0.",
    options: [
      ["\"Bandu\"", "Index 4 isn't included."],
      ["\"andu\"", "Counting starts at 0, so B is included."],
      ["\"Band\"", "Right. Indexes 0, 1, 2, 3."],
      ["\"dung\"", "That's slice(-4) or slice(3)."],
    ],
  }),
  blank("javascript-string-02", "const name = \"  budi  \";\nconst clean = name.[[0]]().[[1]]();\nconsole.log([[2]]Halo ${clean}![[3]]); // Halo BUDI!", [["trim"], ["toUpperCase"], ["`"], ["`"]], {
    title: "Rapikan nama",
    prompt: "Buang spasi di kedua ujung, jadikan huruf besar, lalu tampilkan dengan template literal.",
    hint: "Satu method membuang spasi, satu lagi membuat kapital. Template literal diapit backtick.",
    explain: "trim() membuang spasi, toUpperCase() membuat kapital, dan backtick membuat ${clean} bekerja.",
  }, {
    title: "Tidy a name",
    prompt: "Remove spaces at both ends, make it uppercase, then show it with a template literal.",
    hint: "One method strips spaces, another capitalizes. A template literal is wrapped in backticks.",
    explain: "trim() removes spaces, toUpperCase() capitalizes, and backticks make ${clean} work.",
  }),
  challenge("javascript-string-03", "js", {
    starter: "function maskPhone(phone) {\n  // \"081234567890\" -> \"********7890\"\n}",
    solution: "function maskPhone(phone) {\n  return \"*\".repeat(phone.length - 4) + phone.slice(-4);\n}",
    checks: [
      { call: "maskPhone(\"081234567890\")", expect: "********7890" },
      { call: "maskPhone(\"08561234\")", expect: "****1234" },
      { call: "maskPhone(\"1234\")", expect: "1234" },
    ],
  }, {
    title: "Sembunyikan nomor HP",
    prompt: "Lengkapi maskPhone(phone): ganti semua digit dengan * kecuali 4 digit terakhir. \"081234567890\" menjadi \"********7890\".",
    hint: "\"*\".repeat(berapa) membuat bintang, phone.slice(-4) mengambil 4 digit terakhir. Jumlah bintang = panjang - 4.",
    tests: ["12 digit jadi 8 bintang + 4 digit", "8 digit jadi 4 bintang + 4 digit", "4 digit tidak diberi bintang"],
  }, {
    title: "Hide a phone number",
    prompt: "Complete maskPhone(phone): replace every digit with * except the last 4. \"081234567890\" becomes \"********7890\".",
    hint: "\"*\".repeat(n) makes stars, phone.slice(-4) takes the last 4 digits. The number of stars is length - 4.",
    tests: ["12 digits become 8 stars + 4 digits", "8 digits become 4 stars + 4 digits", "4 digits get no stars"],
  }),
  quiz("javascript-number-01", 1, {
    title: "Berapa bus?",
    prompt: "45 siswa, satu bus muat 20. Kode mana yang memberi jumlah bus yang harus disewa?",
    hint: "Sisa 5 siswa tetap butuh bus.",
    options: [
      ["`Math.floor(45 / 20)`", "Hasilnya 2, lima siswa tertinggal."],
      ["`Math.ceil(45 / 20)`", "Betul. 2.25 dibulatkan ke atas jadi 3."],
      ["`Math.round(45 / 20)`", "2.25 dibulatkan ke 2, lima siswa tertinggal."],
      ["`45 % 20`", "Itu sisa siswanya, 5."],
    ],
  }, {
    title: "How many buses?",
    prompt: "45 students, 20 per bus. Which code gives the number of buses to rent?",
    hint: "The 5 leftover students still need a bus.",
    options: [
      ["`Math.floor(45 / 20)`", "That gives 2; five students are left behind."],
      ["`Math.ceil(45 / 20)`", "Right. 2.25 rounded up is 3."],
      ["`Math.round(45 / 20)`", "2.25 rounds to 2; five students are left behind."],
      ["`45 % 20`", "That's the leftover students, 5."],
    ],
  }),
  blank("javascript-number-02", "// random whole number from 1 to 6\nconst dice = Math.[[0]](Math.[[1]]() * 6) + [[2]];", [["floor"], ["random"], ["1"]], {
    title: "Lempar dadu",
    prompt: "Lengkapi resep angka acak dadu 1 sampai 6.",
    hint: "Ambil desimal acak, kali 6, bulatkan ke bawah, lalu geser supaya mulai dari 1.",
    explain: "Math.random() memberi 0 sampai 0.999, dikali 6 lalu Math.floor memberi 0 sampai 5, ditambah 1 jadi 1 sampai 6.",
  }, {
    title: "Roll a die",
    prompt: "Complete the recipe for a random die roll from 1 to 6.",
    hint: "Take a random decimal, times 6, round down, then shift so it starts at 1.",
    explain: "Math.random() gives 0 to 0.999, times 6 and Math.floor gives 0 to 5, plus 1 gives 1 to 6.",
  }),
  challenge("javascript-number-03", "js", {
    starter: "function splitBill(total, people) {\n  // each person pays an equal share, rounded UP to a whole rupiah\n}",
    solution: "function splitBill(total, people) {\n  return Math.ceil(total / people);\n}",
    checks: [
      { call: "splitBill(100000, 3)", expect: 33334 },
      { call: "splitBill(90000, 3)", expect: 30000 },
      { call: "splitBill(10001, 2)", expect: 5001 },
    ],
  }, {
    title: "Patungan",
    prompt: "Lengkapi splitBill(total, people). Setiap orang membayar bagian yang sama, dibulatkan ke atas supaya tagihan pasti tertutup. splitBill(100000, 3) menghasilkan 33334.",
    hint: "Bagi total dengan jumlah orang, lalu Math.ceil.",
    tests: ["100000 untuk 3 orang = 33334", "90000 untuk 3 orang = 30000", "10001 untuk 2 orang = 5001"],
  }, {
    title: "Split the bill",
    prompt: "Complete splitBill(total, people). Everyone pays an equal share, rounded up so the bill is surely covered. splitBill(100000, 3) gives 33334.",
    hint: "Divide total by people, then Math.ceil.",
    tests: ["100000 for 3 people = 33334", "90000 for 3 people = 30000", "10001 for 2 people = 5001"],
  }),
  // 04 Conditions
  quiz("javascript-kondisi-01", 0, {
    title: "Truthy atau falsy",
    prompt: "Nilai mana yang dianggap true oleh if?",
    hint: "Hanya teks kosong yang falsy, bukan teks berisi nol.",
    options: [
      ["`\"0\"`", "Betul. Teks berisi karakter apa pun itu truthy, walau isinya angka nol."],
      ["`0`", "Angka 0 itu falsy."],
      ["`\"\"`", "Teks kosong itu falsy."],
      ["`null`", "null itu falsy."],
    ],
  }, {
    title: "Truthy or falsy",
    prompt: "Which value does an if treat as true?",
    hint: "Only empty text is falsy, not text holding a zero.",
    options: [
      ["`\"0\"`", "Right. Text with any character is truthy, even a zero."],
      ["`0`", "The number 0 is falsy."],
      ["`\"\"`", "Empty text is falsy."],
      ["`null`", "null is falsy."],
    ],
  }),
  quiz("javascript-kondisi-02", 2, {
    title: "Urutan else if",
    prompt: "Dengan kode `if (n >= 55) g = \"C\"; else if (n >= 85) g = \"A\";`, nilai 90 mendapat apa?",
    hint: "JavaScript berhenti di syarat pertama yang benar.",
    options: [
      ["A", "Syarat A tidak pernah diperiksa untuk 90."],
      ["Tidak dapat apa-apa", "Syarat pertama sudah benar."],
      ["C", "Betul. 90 >= 55 benar duluan, jadi berhenti di C. Urutannya harus dibalik."],
      ["Error", "Kodenya sah, hanya urutannya keliru."],
    ],
  }, {
    title: "else if order",
    prompt: "With `if (n >= 55) g = \"C\"; else if (n >= 85) g = \"A\";`, what does a score of 90 get?",
    hint: "JavaScript stops at the first true condition.",
    options: [
      ["A", "The A condition is never checked for 90."],
      ["Nothing", "The first condition is already true."],
      ["C", "Right. 90 >= 55 is true first, so it stops at C. The order should be reversed."],
      ["An error", "The code is valid, just in the wrong order."],
    ],
  }),
  challenge("javascript-kondisi-03", "js", {
    starter: "function grade(score) {\n  // 85+ is \"A\", 70+ is \"B\", 55+ is \"C\", otherwise \"D\"\n}",
    solution: "function grade(score) {\n  if (score >= 85) {\n    return \"A\";\n  } else if (score >= 70) {\n    return \"B\";\n  } else if (score >= 55) {\n    return \"C\";\n  } else {\n    return \"D\";\n  }\n}",
    checks: [
      { call: "grade(90)", expect: "A" },
      { call: "grade(85)", expect: "A" },
      { call: "grade(70)", expect: "B" },
      { call: "grade(60)", expect: "C" },
      { call: "grade(12)", expect: "D" },
    ],
  }, {
    title: "Nilai rapor",
    prompt: "Lengkapi grade(score) dengan if, else if, else: 85 ke atas \"A\", 70 ke atas \"B\", 55 ke atas \"C\", sisanya \"D\".",
    hint: "Cek dari nilai tertinggi dulu, lalu return di setiap blok.",
    tests: ["90 dapat A", "Tepat 85 dapat A", "Tepat 70 dapat B", "60 dapat C", "12 dapat D"],
  }, {
    title: "Report card",
    prompt: "Complete grade(score) with if, else if, else: 85 and up is \"A\", 70 and up \"B\", 55 and up \"C\", everything else \"D\".",
    hint: "Check the highest grade first, and return in each block.",
    tests: ["90 gets A", "Exactly 85 gets A", "Exactly 70 gets B", "60 gets C", "12 gets D"],
  }),
  quiz("javascript-switch-01", 3, {
    title: "Lupa break",
    prompt: "`switch (2) { case 1: log(\"a\"); case 2: log(\"b\"); case 3: log(\"c\"); }` menampilkan apa?",
    hint: "Tanpa break, eksekusi jatuh ke case berikutnya.",
    options: [
      ["Hanya b", "Itu kalau setiap case punya break."],
      ["a, b, c", "case 1 tidak cocok, jadi a dilewati."],
      ["Tidak ada", "case 2 cocok."],
      ["b lalu c", "Betul. Mulai dari case yang cocok, lalu jatuh terus sampai akhir."],
    ],
  }, {
    title: "Forgot break",
    prompt: "What does `switch (2) { case 1: log(\"a\"); case 2: log(\"b\"); case 3: log(\"c\"); }` print?",
    hint: "Without break, execution falls into the next case.",
    options: [
      ["Only b", "That's if every case had a break."],
      ["a, b, c", "case 1 doesn't match, so a is skipped."],
      ["Nothing", "case 2 matches."],
      ["b then c", "Right. It starts at the matching case and falls through to the end."],
    ],
  }),
  blank("javascript-switch-02", "[[0]] (day) {\n  case \"Sabtu\":\n  case \"Minggu\":\n    console.log(\"Libur\");\n    [[1]];\n  [[2]]:\n    console.log(\"Kerja\");\n}", [["switch"], ["break"], ["default"]], {
    title: "Hari libur",
    prompt: "Lengkapi switch yang menampilkan Libur untuk Sabtu dan Minggu, dan Kerja untuk hari lain.",
    hint: "Kata kunci pembuka, kata untuk keluar, dan kata untuk pilihan cadangan.",
    explain: "Dua case ditumpuk supaya berbagi hasil, break mencegah jatuh ke default, dan default menangkap sisanya.",
  }, {
    title: "Days off",
    prompt: "Complete the switch that prints Libur for Sabtu and Minggu, and Kerja for any other day.",
    hint: "The opening keyword, the word to leave, and the word for the fallback.",
    explain: "Two cases are stacked to share a result, break stops falling into default, and default catches the rest.",
  }),
  challenge("javascript-switch-03", "js", {
    starter: "function orderStatus(code) {\n  // 1 -> \"Diproses\", 2 -> \"Dikirim\", 3 -> \"Selesai\", anything else -> \"Tidak dikenal\"\n}",
    solution: "function orderStatus(code) {\n  switch (code) {\n    case 1:\n      return \"Diproses\";\n    case 2:\n      return \"Dikirim\";\n    case 3:\n      return \"Selesai\";\n    default:\n      return \"Tidak dikenal\";\n  }\n}",
    checks: [
      { call: "orderStatus(1)", expect: "Diproses" },
      { call: "orderStatus(2)", expect: "Dikirim" },
      { call: "orderStatus(3)", expect: "Selesai" },
      { call: "orderStatus(9)", expect: "Tidak dikenal" },
    ],
  }, {
    title: "Status pesanan",
    prompt: "Lengkapi orderStatus(code) dengan switch: 1 \"Diproses\", 2 \"Dikirim\", 3 \"Selesai\", selain itu \"Tidak dikenal\".",
    hint: "Di dalam function, return di setiap case sekaligus berfungsi seperti break.",
    tests: ["1 = Diproses", "2 = Dikirim", "3 = Selesai", "Kode lain = Tidak dikenal"],
  }, {
    title: "Order status",
    prompt: "Complete orderStatus(code) with a switch: 1 \"Diproses\", 2 \"Dikirim\", 3 \"Selesai\", anything else \"Tidak dikenal\".",
    hint: "Inside a function, a return in each case also works like break.",
    tests: ["1 = Diproses", "2 = Dikirim", "3 = Selesai", "Other codes = Tidak dikenal"],
  }),
  // 05 Loops
  quiz("javascript-loop-01", 1, {
    title: "Berapa putaran?",
    prompt: "Berapa kali badan loop `for (let i = 0; i < 4; i++)` dijalankan?",
    hint: "Hitung nilai i yang lolos syarat: mulai dari 0, berhenti sebelum 4.",
    options: [
      ["3", "0, 1, 2, 3 itu empat nilai."],
      ["4", "Betul. i bernilai 0, 1, 2, 3."],
      ["5", "4 < 4 bernilai false, jadi 4 tidak ikut."],
      ["Selamanya", "i++ membuat syaratnya suatu saat false."],
    ],
  }, {
    title: "How many laps?",
    prompt: "How many times does the body of `for (let i = 0; i < 4; i++)` run?",
    hint: "Count the values of i that pass: start at 0, stop before 4.",
    options: [
      ["3", "0, 1, 2, 3 is four values."],
      ["4", "Right. i is 0, 1, 2, 3."],
      ["5", "4 < 4 is false, so 4 isn't included."],
      ["Forever", "i++ makes the condition false eventually."],
    ],
  }),
  challenge("javascript-loop-02", "js", {
    starter: "function sumTo(n) {\n  // add 1 + 2 + ... + n with a for loop\n}",
    solution: "function sumTo(n) {\n  let total = 0;\n  for (let i = 1; i <= n; i++) {\n    total += i;\n  }\n  return total;\n}",
    checks: [
      { call: "sumTo(3)", expect: 6 },
      { call: "sumTo(10)", expect: 55 },
      { call: "sumTo(1)", expect: 1 },
      { call: "sumTo(0)", expect: 0 },
    ],
  }, {
    title: "Jumlah 1 sampai n",
    prompt: "Lengkapi sumTo(n) supaya mengembalikan 1 + 2 + ... + n memakai loop for. sumTo(3) menghasilkan 6.",
    hint: "Siapkan total = 0 sebelum loop, tambahkan i di setiap putaran, lalu return total.",
    tests: ["sumTo(3) = 6", "sumTo(10) = 55", "sumTo(1) = 1", "sumTo(0) = 0"],
  }, {
    title: "Sum 1 to n",
    prompt: "Complete sumTo(n) so it returns 1 + 2 + ... + n using a for loop. sumTo(3) gives 6.",
    hint: "Set total = 0 before the loop, add i on every lap, then return total.",
    tests: ["sumTo(3) = 6", "sumTo(10) = 55", "sumTo(1) = 1", "sumTo(0) = 0"],
  }),
  arrange("javascript-loop-03", [
    "let saldo = 20000;",
    "let cups = 0;",
    "while (saldo >= 8000) {",
    "  saldo -= 8000;",
    "  cups++;",
    "}",
    "console.log(cups);",
  ], {
    title: "Beli kopi sampai saldo habis",
    prompt: "Susun kode yang membeli kopi seharga 8000 selama saldo cukup, lalu menampilkan jumlah gelas.",
    hint: "Variabel dulu, lalu while dengan syarat saldo, isi loop mengurangi saldo dan menambah gelas.",
    explain: "Saldo dan penghitung dibuat sebelum loop. Selama saldo cukup, saldo berkurang dan cups bertambah. Hasilnya ditampilkan setelah loop selesai.",
  }, {
    title: "Buy coffee until the money runs out",
    prompt: "Arrange the code that buys 8000 coffees while the balance is enough, then prints the number of cups.",
    hint: "Variables first, then while with the balance condition; inside, reduce the balance and add a cup.",
    explain: "The balance and counter are made before the loop. While the balance is enough, it shrinks and cups grows. The result is printed after the loop ends.",
  }),
  blank("javascript-forof-01", "const menu = [\"kopi\", \"teh\", \"susu\"];\nfor (const item [[0]] menu) {\n  console.log(item);\n}\nconst stock = { kopi: 3, teh: 0 };\nfor (const name [[1]] stock) {\n  console.log(name, stock[name]);\n}", [["of"], ["in"]], {
    title: "of atau in",
    prompt: "Ulangi isi array dengan satu loop, dan nama properti object dengan loop lain.",
    hint: "Isi array diambil dengan of, nama properti object dengan in.",
    explain: "for...of memberi isi array, for...in memberi nama properti object.",
  }, {
    title: "of or in",
    prompt: "Loop over the array's items with one loop, and the object's property names with another.",
    hint: "Array items come with of, object property names with in.",
    explain: "for...of gives array items, for...in gives object property names.",
  }),
  challenge("javascript-forof-02", "js", {
    starter: "function countCheap(prices, limit) {\n  // how many prices are below limit?\n}",
    solution: "function countCheap(prices, limit) {\n  let count = 0;\n  for (const price of prices) {\n    if (price < limit) count++;\n  }\n  return count;\n}",
    checks: [
      { call: "countCheap([5000, 12000, 3000], 6000)", expect: 2 },
      { call: "countCheap([20000, 15000], 10000)", expect: 0 },
      { call: "countCheap([], 5000)", expect: 0 },
      { call: "countCheap([1000, 1000, 1000], 1001)", expect: 3 },
    ],
  }, {
    title: "Hitung yang murah",
    prompt: "Lengkapi countCheap(prices, limit) dengan for...of: kembalikan berapa harga yang lebih kecil dari limit.",
    hint: "Penghitung mulai dari 0 sebelum loop, tambah satu kalau price < limit.",
    tests: ["Dua harga di bawah 6000", "Tidak ada yang murah", "Array kosong = 0", "Semua murah"],
  }, {
    title: "Count the cheap ones",
    prompt: "Complete countCheap(prices, limit) with for...of: return how many prices are below limit.",
    hint: "A counter starts at 0 before the loop; add one when price < limit.",
    tests: ["Two prices below 6000", "None are cheap", "Empty array = 0", "All are cheap"],
  }),
  challenge("javascript-forof-03", "js", {
    starter: "function triangle(n) {\n  // build rows of stars joined by \"\\n\"\n  // triangle(3) -> \"*\\n**\\n***\"\n}",
    solution: "function triangle(n) {\n  const rows = [];\n  for (let i = 1; i <= n; i++) {\n    let row = \"\";\n    for (let j = 1; j <= i; j++) {\n      row += \"*\";\n    }\n    rows.push(row);\n  }\n  return rows.join(\"\\n\");\n}",
    checks: [
      { call: "triangle(1)", expect: "*" },
      { call: "triangle(3)", expect: "*\n**\n***" },
      { call: "triangle(4).split(\"\\n\").length", expect: 4 },
    ],
  }, {
    title: "Segitiga bintang",
    prompt: "Lengkapi triangle(n) dengan loop bersarang. Baris ke-i berisi i bintang, dan baris digabung dengan \"\\n\". triangle(3) menghasilkan \"*\\n**\\n***\".",
    hint: "Loop luar untuk baris, loop dalam menambah bintang. Kumpulkan baris di array, lalu rows.join(\"\\n\"). Atau sambung string sendiri, asal tidak ada \\n di akhir.",
    tests: ["Satu baris", "Tiga baris", "Empat baris untuk n = 4"],
  }, {
    title: "Star triangle",
    prompt: "Complete triangle(n) with nested loops. Row i holds i stars, and rows are joined with \"\\n\". triangle(3) gives \"*\\n**\\n***\".",
    hint: "Outer loop for rows, inner loop adds stars. Collect rows in an array, then rows.join(\"\\n\"). Or build the string yourself, as long as there's no trailing \\n.",
    tests: ["One row", "Three rows", "Four rows for n = 4"],
  }),
  // 06 Functions
  quiz("javascript-fungsi-01", 1, {
    title: "Parameter atau argumen",
    prompt: "Pada `function greet(name) {...}` lalu `greet(\"Rani\")`, mana yang benar?",
    hint: "Satu ada di definisi, satu dikirim saat memanggil.",
    options: [
      ["name adalah argumen, \"Rani\" adalah parameter", "Terbalik."],
      ["name adalah parameter, \"Rani\" adalah argumen", "Betul. Parameter di definisi, argumen saat memanggil."],
      ["Keduanya parameter", "\"Rani\" adalah nilai yang dikirim, bukan kotak di definisi."],
      ["greet dijalankan saat ditulis", "Function baru berjalan saat dipanggil."],
    ],
  }, {
    title: "Parameter or argument",
    prompt: "Given `function greet(name) {...}` and then `greet(\"Rani\")`, which is true?",
    hint: "One lives in the definition, one is sent when calling.",
    options: [
      ["name is the argument, \"Rani\" is the parameter", "The other way round."],
      ["name is the parameter, \"Rani\" is the argument", "Right. Parameters are in the definition, arguments in the call."],
      ["Both are parameters", "\"Rani\" is a value being sent, not a box in the definition."],
      ["greet runs when it's written", "A function only runs when it's called."],
    ],
  }),
  blank("javascript-fungsi-02", "[[0]] greet(name) {\n  console.log(`Halo, ${name}!`);\n}\n\ngreet[[1]]\"Budi\"[[2]];", [["function"], ["("], [")"]], {
    title: "Tulis dan panggil",
    prompt: "Lengkapi definisi function, lalu panggil dengan argumen \"Budi\".",
    hint: "Kata kunci untuk membuat function, lalu kurung saat memanggil.",
    explain: "function membuat definisi, dan greet(\"Budi\") memanggilnya dengan argumen.",
  }, {
    title: "Write and call",
    prompt: "Finish the function definition, then call it with the argument \"Budi\".",
    hint: "The keyword that makes a function, then parentheses when calling.",
    explain: "function makes the definition, and greet(\"Budi\") calls it with an argument.",
  }),
  challenge("javascript-fungsi-03", "js", {
    starter: "function introduce(name, city) {\n  // return \"Rani dari Bandung\"\n}",
    solution: "function introduce(name, city) {\n  return `${name} dari ${city}`;\n}",
    checks: [
      { call: "introduce(\"Rani\", \"Bandung\")", expect: "Rani dari Bandung" },
      { call: "introduce(\"Budi\", \"Medan\")", expect: "Budi dari Medan" },
      { call: "introduce(\"Siti\", \"Jakarta\")", expect: "Siti dari Jakarta" },
    ],
  }, {
    title: "Perkenalan",
    prompt: "Lengkapi introduce(name, city) supaya mengembalikan teks seperti \"Rani dari Bandung\".",
    hint: "Gunakan kedua parameter di dalam template literal, lalu return.",
    tests: ["Rani dari Bandung", "Budi dari Medan", "Siti dari Jakarta"],
  }, {
    title: "Introduction",
    prompt: "Complete introduce(name, city) so it returns text like \"Rani dari Bandung\".",
    hint: "Use both parameters inside a template literal, then return it.",
    tests: ["Rani dari Bandung", "Budi dari Medan", "Siti dari Jakarta"],
  }),
  quiz("javascript-return-01", 2, {
    title: "Tanpa return",
    prompt: "`function f(a) { console.log(a * 2); }` lalu `const x = f(5);`. Apa isi x?",
    hint: "Function ini hanya menampilkan, tidak menyerahkan.",
    options: [
      ["10", "10 hanya ditampilkan, tidak di-return."],
      ["5", "5 adalah argumennya."],
      ["undefined", "Betul. Function tanpa return menghasilkan undefined."],
      ["NaN", "NaN baru muncul kalau undefined dipakai berhitung."],
    ],
  }, {
    title: "No return",
    prompt: "`function f(a) { console.log(a * 2); }` and then `const x = f(5);`. What is x?",
    hint: "This function only displays; it doesn't hand anything back.",
    options: [
      ["10", "10 is only shown, not returned."],
      ["5", "5 is the argument."],
      ["undefined", "Right. A function without return gives undefined."],
      ["NaN", "NaN only appears if undefined is used in math."],
    ],
  }),
  blank("javascript-return-02", "function order(item, qty [[0]] 1) {\n  [[1]] `${qty} ${item}`;\n}\nconsole.log(order(\"kopi\"));    // 1 kopi\nconsole.log(order(\"teh\", 3));  // 3 teh", [["="], ["return"]], {
    title: "Jumlah bawaan",
    prompt: "Beri qty nilai bawaan 1, lalu serahkan hasilnya keluar dari function.",
    hint: "Nilai bawaan ditulis seperti mengisi variabel. Kata untuk menyerahkan hasil.",
    explain: "qty = 1 dipakai kalau argumen kedua tidak dikirim, dan return menyerahkan teksnya.",
  }, {
    title: "Default amount",
    prompt: "Give qty a default value of 1, then hand the result out of the function.",
    hint: "A default is written like filling a variable. Then the word that hands back a result.",
    explain: "qty = 1 is used when the second argument isn't sent, and return hands back the text.",
  }),
  challenge("javascript-return-03", "js", {
    starter: "function finalPrice(price, discountPercent = 0) {\n  // return the price after discount, rounded to a whole number\n}",
    solution: "function finalPrice(price, discountPercent = 0) {\n  return Math.round(price - price * discountPercent / 100);\n}",
    checks: [
      { call: "finalPrice(50000, 10)", expect: 45000 },
      { call: "finalPrice(50000)", expect: 50000 },
      { call: "finalPrice(19999, 15)", expect: 16999 },
    ],
  }, {
    title: "Harga setelah diskon",
    prompt: "Lengkapi finalPrice(price, discountPercent). Kembalikan harga setelah diskon, dibulatkan dengan Math.round. Kalau persen diskon tidak dikirim, diskonnya 0.",
    hint: "Potongan = price * discountPercent / 100. Kurangi dari price, lalu Math.round, lalu return.",
    tests: ["Diskon 10% dari 50000 = 45000", "Tanpa diskon = harga asli", "Diskon 15% dari 19999 dibulatkan = 16999"],
  }, {
    title: "Price after discount",
    prompt: "Complete finalPrice(price, discountPercent). Return the price after the discount, rounded with Math.round. If no discount percent is sent, the discount is 0.",
    hint: "Discount = price * discountPercent / 100. Subtract it from price, Math.round, then return.",
    tests: ["10% off 50000 = 45000", "No discount = original price", "15% off 19999 rounded = 16999"],
  }),
  quiz("javascript-scope-01", 0, {
    title: "Variabel di dalam if",
    prompt: "`if (true) { const msg = \"hai\"; }` lalu `console.log(msg);`. Apa yang terjadi?",
    hint: "const terkurung di dalam blok.",
    options: [
      ["ReferenceError: msg is not defined", "Betul. msg hanya hidup di dalam blok if."],
      ["Menampilkan hai", "Itu kalau memakai var, yang bocor keluar blok."],
      ["Menampilkan undefined", "Variabelnya bahkan tidak terlihat dari luar."],
      ["Menampilkan true", "Syarat if tidak disimpan di msg."],
    ],
  }, {
    title: "A variable inside if",
    prompt: "`if (true) { const msg = \"hai\"; }` and then `console.log(msg);`. What happens?",
    hint: "const is locked inside the block.",
    options: [
      ["ReferenceError: msg is not defined", "Right. msg only lives inside the if block."],
      ["It prints hai", "That's what var would do, since it leaks out of blocks."],
      ["It prints undefined", "The variable isn't visible from outside at all."],
      ["It prints true", "The if condition isn't stored in msg."],
    ],
  }),
  quiz("javascript-scope-02", 3, {
    title: "Nama yang sama",
    prompt: "`const name = \"Rani\"; function f() { const name = \"Budi\"; } f(); console.log(name);` menampilkan apa?",
    hint: "name di dalam function adalah kotak lain.",
    options: [
      ["Budi", "Budi hanya ada di dalam f."],
      ["undefined", "name global berisi Rani."],
      ["Error karena nama ganda", "Nama sama di scope berbeda itu boleh."],
      ["Rani", "Betul. Kotak di dalam function tidak mengubah kotak global."],
    ],
  }, {
    title: "Same name",
    prompt: "What does `const name = \"Rani\"; function f() { const name = \"Budi\"; } f(); console.log(name);` print?",
    hint: "name inside the function is a different box.",
    options: [
      ["Budi", "Budi only exists inside f."],
      ["undefined", "The global name holds Rani."],
      ["An error for the duplicate name", "The same name in different scopes is allowed."],
      ["Rani", "Right. The box inside the function doesn't change the global one."],
    ],
  }),
  challenge("javascript-scope-03", "js", {
    starter: "function makeCounter() {\n  // keep a private count starting at 0\n  // return a function that adds 1 and returns the new count\n}",
    solution: "function makeCounter() {\n  let count = 0;\n  return () => {\n    count++;\n    return count;\n  };\n}",
    checks: [
      { call: "(() => { const next = makeCounter(); next(); next(); return next(); })()", expect: 3 },
      { call: "(() => { const a = makeCounter(); const b = makeCounter(); a(); a(); return b(); })()", expect: 1 },
      { call: "typeof makeCounter()", expect: "function" },
    ],
  }, {
    title: "Mesin antrean",
    prompt: "Lengkapi makeCounter(). Ia menyimpan count pribadi mulai dari 0 dan me-return sebuah function. Setiap kali function itu dipanggil, count bertambah 1 dan nilainya di-return.",
    hint: "let count = 0 di dalam makeCounter, lalu return () => { count++; return count; }.",
    tests: ["Panggilan ketiga menghasilkan 3", "Dua mesin punya hitungan sendiri-sendiri", "makeCounter me-return function"],
  }, {
    title: "Queue machine",
    prompt: "Complete makeCounter(). It keeps a private count starting at 0 and returns a function. Each time that function is called, count goes up by 1 and is returned.",
    hint: "let count = 0 inside makeCounter, then return () => { count++; return count; }.",
    tests: ["The third call gives 3", "Two machines keep separate counts", "makeCounter returns a function"],
  }),
  quiz("javascript-arrow-01", 3, {
    title: "Arrow yang benar",
    prompt: "Mana yang mengembalikan n dikali 2?",
    hint: "Kurung kurawal butuh return.",
    options: [
      ["`(n) => { n * 2 }`", "Kurung kurawal tanpa return menghasilkan undefined."],
      ["`(n) -> n * 2`", "Panahnya => bukan ->."],
      ["`n => return n * 2`", "Tanpa kurung kurawal, return tidak boleh ditulis."],
      ["`(n) => n * 2`", "Betul. Satu ekspresi tanpa kurung kurawal di-return otomatis."],
    ],
  }, {
    title: "The right arrow",
    prompt: "Which one returns n times 2?",
    hint: "Curly braces need return.",
    options: [
      ["`(n) => { n * 2 }`", "Braces without return give undefined."],
      ["`(n) -> n * 2`", "The arrow is => not ->."],
      ["`n => return n * 2`", "Without braces you can't write return."],
      ["`(n) => n * 2`", "Right. A single expression without braces is returned automatically."],
    ],
  }),
  blank("javascript-arrow-02", "const add = (a, b) [[0]] a + b;\n\nfunction run(fn) {\n  return fn(2, 3);\n}\nconsole.log(run([[1]])); // 5", [["=>"], ["add"]], {
    title: "Kirim function",
    prompt: "Buat arrow function add, lalu kirim function itu (bukan hasilnya) ke run.",
    hint: "Panah arrow function, lalu nama function tanpa kurung.",
    explain: "add dikirim tanpa kurung sebagai callback, lalu run yang memanggilnya dengan fn(2, 3).",
  }, {
    title: "Pass a function",
    prompt: "Make the arrow function add, then pass the function itself (not its result) to run.",
    hint: "The arrow, then the function name without parentheses.",
    explain: "add is passed without parentheses as a callback, and run calls it with fn(2, 3).",
  }),
  challenge("javascript-arrow-03", "js", {
    starter: "const applyTwice = (value, fn) => {\n  // call fn on value, then call fn again on that result\n};",
    solution: "const applyTwice = (value, fn) => fn(fn(value));",
    checks: [
      { call: "applyTwice(3, (x) => x * 2)", expect: 12 },
      { call: "applyTwice(10, (x) => x - 1)", expect: 8 },
      { call: "applyTwice(\"ha\", (s) => s + \"!\")", expect: "ha!!" },
    ],
  }, {
    title: "Dua kali",
    prompt: "Lengkapi applyTwice(value, fn): jalankan callback fn pada value, lalu jalankan fn lagi pada hasilnya. applyTwice(3, (x) => x * 2) menghasilkan 12.",
    hint: "fn(fn(value)). Jangan lupa return kalau memakai kurung kurawal.",
    tests: ["3 digandakan dua kali = 12", "10 dikurangi 1 dua kali = 8", "Bekerja juga untuk string"],
  }, {
    title: "Twice",
    prompt: "Complete applyTwice(value, fn): run the callback fn on value, then run fn again on that result. applyTwice(3, (x) => x * 2) gives 12.",
    hint: "fn(fn(value)). Don't forget return if you use curly braces.",
    tests: ["3 doubled twice = 12", "10 minus 1 twice = 8", "Works for strings too"],
  }),

  // 07 Array
  quiz("javascript-array-01", 2, {
    title: "Array kosong",
    prompt: "Mana cara yang benar membuat array kosong lalu menambah dua item?",
    hint: "push menambah item ke ujung.",
    options: [
      ["`const a = {}; a.push(1)`", "Objek, bukan array."],
      ["`const a = []; a[0] = 1`", "Benar, tapi ada cara yang lebih lazim."],
      ["`const a = []; a.push(1); a.push(2)`", "Betul. push menambah item ke ujung array."],
      ["`const a = new Array(); a.add(1)`", "Array tidak punya method add."],
    ],
  }, {
    title: "Empty array",
    prompt: "Which is the right way to create an empty array and then add two items?",
    hint: "push adds an item to the end.",
    options: [
      ["`const a = {}; a.push(1)`", "That's an object, not an array."],
      ["`const a = []; a[0] = 1`", "Works, but there's a more common way."],
      ["`const a = []; a.push(1); a.push(2)`", "Right. push adds items to the end."],
      ["`const a = new Array(); a.add(1)`", "Arrays don't have an add method."],
    ],
  }),
  blank("javascript-array-02", "const menu = [\"Kopi\", \"Teh\", \"Susu\"];\nconsole.log(menu[[0]]);    // Kopi\nconsole.log(menu.[[1]]); // 3", [["0"], ["length"]], {
    title: "Indeks dan panjang",
    prompt: "Akses item pertama dengan indeks, lalu tampilkan panjang array.",
    hint: "Indeks dimulai dari 0, panjang diambil dengan properti length.",
    explain: "menu[0] mengambil 'Kopi', menu.length mengembalikan jumlah item.",
  }, {
    title: "Index and length",
    prompt: "Access the first item by index, then show the array's length.",
    hint: "Index starts at 0, length is a property.",
    explain: "menu[0] gets 'Kopi', menu.length returns the number of items.",
  }),
  challenge("javascript-array-03", "js", {
    starter: "function sumArray(nums) {\n  // return the sum of all numbers in nums\n}",
    solution: "function sumArray(nums) {\n  return nums.reduce((total, n) => total + n, 0);\n}",
    checks: [
      { call: "sumArray([1, 2, 3])", expect: 6 },
      { call: "sumArray([10, 20])", expect: 30 },
      { call: "sumArray([])", expect: 0 },
    ],
  }, {
    title: "Total belanja",
    prompt: "Lengkapi sumArray(nums): kembalikan jumlah semua angka. sumArray([1, 2, 3]) = 6.",
    hint: "Pakai reduce dengan nilai awal 0.",
    tests: ["[1,2,3] = 6", "[10,20] = 30", "Array kosong = 0"],
  }, {
    title: "Shopping total",
    prompt: "Complete sumArray(nums): return the sum of all numbers. sumArray([1, 2, 3]) = 6.",
    hint: "Use reduce with an initial value of 0.",
    tests: ["[1,2,3] = 6", "[10,20] = 30", "Empty array = 0"],
  }),

  // 07 Array push/pop
  quiz("javascript-push-01", 1, {
    title: "pop vs shift",
    prompt: "`const a = [1,2,3]; a.pop();` hasilnya apa?",
    hint: "pop mengambil dari ujung.",
    options: [
      ["a menjadi [2,3]", "Itu shift, dari awal."],
      ["a menjadi [1,2]", "Betul. pop menghapus dan mengembalikan item terakhir."],
      ["a menjadi [1,3]", "pop tidak menghapus item di tengah."],
      ["a tidak berubah", "pop mengubah array aslinya."],
    ],
  }, {
    title: "pop vs shift",
    prompt: "What does `const a = [1,2,3]; a.pop();` result in?",
    hint: "pop takes from the end.",
    options: [
      ["a becomes [2,3]", "That's shift, from the front."],
      ["a becomes [1,2]", "Right. pop removes and returns the last item."],
      ["a becomes [1,3]", "pop doesn't remove items in the middle."],
      ["a stays the same", "pop does mutate the array."],
    ],
  }),
  blank("javascript-push-02", "const cart = [\"Roti\", \"Susu\"];\ncart.[[0]](\"Telur\");       // tambah ke ujung\nconst first = cart.[[1]](); // hapus dari awal\nconsole.log(first);        // Roti\nconsole.log(cart);         // [\"Susu\", \"Telur\"]", [["push"], ["shift"]], {
    title: "Tambah dan hapus",
    prompt: "Tambahkan Telur ke ujung, lalu hapus item dari awal.",
    hint: "push untuk ujung, shift untuk awal.",
    explain: "push menambah ke ujung, shift menghapus dari awal dan mengembalikan item tersebut.",
  }, {
    title: "Add and remove",
    prompt: "Add Telur to the end, then remove an item from the front.",
    hint: "push for the end, shift for the front.",
    explain: "push adds to the end, shift removes from the front and returns that item.",
  }),
  challenge("javascript-push-03", "js", {
    starter: "function lastN(arr, n) {\n  // return the last n items as a new array\n}",
    solution: "function lastN(arr, n) {\n  return arr.slice(-n);\n}",
    checks: [
      { call: "lastN([1,2,3,4,5], 2)", expect: [3, 4, 5].slice(-2) },
      { call: "lastN([\"a\",\"b\",\"c\"], 1)", expect: ["c"] },
      { call: "lastN([10,20], 5)", expect: [10, 20] },
    ],
  }, {
    title: "N terakhir",
    prompt: "Lengkapi lastN(arr, n): kembalikan n item terakhir. lastN([1,2,3,4,5], 2) = [4,5].",
    hint: "slice(-n) mengambil dari n item sebelum akhir.",
    tests: ["2 item terakhir dari 5", "1 item terakhir", "n lebih besar dari array"],
  }, {
    title: "Last N",
    prompt: "Complete lastN(arr, n): return the last n items. lastN([1,2,3,4,5], 2) = [4,5].",
    hint: "slice(-n) takes from n items before the end.",
    tests: ["Last 2 of 5", "Last 1 item", "n bigger than array"],
  }),

  // 07 Array map/filter
  quiz("javascript-map-01", 0, {
    title: "map vs forEach",
    prompt: "Apa perbedaan utama `map` dibanding `forEach`?",
    hint: "Salah satu menghasilkan array baru.",
    options: [
      ["`map` menghasilkan array baru, `forEach` tidak", "Betul. forEach hanya melakukan aksi, map menghasilkan array baru."],
      ["`map` lebih cepat dari `forEach`", "Kecepatan bukan perbedaan utamanya."],
      ["`forEach` bisa dipakai untuk string juga", "forEach ada di Array, bukan String."],
      ["`map` mengubah array aslinya", "map tidak mengubah array asli."],
    ],
  }, {
    title: "map vs forEach",
    prompt: "What is the main difference between `map` and `forEach`?",
    hint: "One produces a new array.",
    options: [
      ["`map` returns a new array, `forEach` does not", "Right. forEach just runs the action, map gives a new array."],
      ["`map` is faster than `forEach`", "Speed isn't the main difference."],
      ["`forEach` works on strings too", "forEach is an Array method, not String."],
      ["`map` changes the original array", "map does not change the original."],
    ],
  }),
  blank("javascript-map-02", "const prices = [5000, 12000, 8000];\n// multiply each price by 1.1 (10% tax)\nconst withTax = prices.[[0]](p => p * [[1]]);\nconsole.log(withTax); // [5500, 13200, 8800]", [["map"], ["1.1"]], {
    title: "Harga + pajak",
    prompt: "Gunakan map untuk membuat array harga baru dengan pajak 10%.",
    hint: "map, lalu arrow function yang mengalikan harga dengan 1.1.",
    explain: "map mengembalikan array baru di mana setiap item adalah hasil dari callback.",
  }, {
    title: "Price + tax",
    prompt: "Use map to make a new price array with 10% tax added.",
    hint: "map, then an arrow that multiplies by 1.1.",
    explain: "map returns a new array where every item is the callback's result.",
  }),
  challenge("javascript-map-03", "js", {
    starter: "function cheaperThan(items, limit) {\n  // return only items with price < limit\n  // items is an array of {name, price} objects\n}",
    solution: "function cheaperThan(items, limit) {\n  return items.filter(item => item.price < limit);\n}",
    checks: [
      { call: "cheaperThan([{name:'Kopi',price:5000},{name:'Jus',price:12000}], 10000).length", expect: 1 },
      { call: "cheaperThan([{name:'Kopi',price:5000},{name:'Jus',price:12000}], 10000)[0].name", expect: "Kopi" },
      { call: "cheaperThan([], 10000).length", expect: 0 },
    ],
  }, {
    title: "Filter murah",
    prompt: "Lengkapi cheaperThan(items, limit): kembalikan hanya item dengan price kurang dari limit.",
    hint: "filter dengan arrow function item => item.price < limit.",
    tests: ["Hanya 1 item lebih murah dari 10000", "Namanya Kopi", "Array kosong"],
  }, {
    title: "Filter cheap",
    prompt: "Complete cheaperThan(items, limit): return only items with price below limit.",
    hint: "filter with item => item.price < limit.",
    tests: ["Only 1 item under 10000", "Its name is Kopi", "Empty array"],
  }),

  // 07 Array reduce/sort
  quiz("javascript-reduce-01", 3, {
    title: "Nilai awal reduce",
    prompt: "`[1,2,3].reduce((acc, n) => acc + n)` hasilnya berapa?",
    hint: "Tanpa nilai awal, akumulator dimulai dari item pertama.",
    options: [
      ["0", "0 adalah nilai awal default-nya? Tidak, harus ditulis eksplisit."],
      ["5", "Kamu melewatkan nilai awal 1 saat menjumlahkan 2 dan 3."],
      ["3", "Ini hasil langkah pertama. Tambahkan item terakhir juga."],
      ["6", "Betul. 1+2+3=6. Item pertama (1) jadi akumulator awal."],
    ],
  }, {
    title: "reduce initial value",
    prompt: "What does `[1,2,3].reduce((acc, n) => acc + n)` return?",
    hint: "Without an initial value, the accumulator starts at the first item.",
    options: [
      ["0", "0 is not the default initial value — it must be written explicitly."],
      ["5", "This ignores the initial accumulator of 1."],
      ["3", "This is the first intermediate sum. Add the final item too."],
      ["6", "Right. 1+2+3=6. The first item (1) becomes the initial accumulator."],
    ],
  }),
  blank("javascript-reduce-02", "const scores = [70, 85, 60, 90];\nconst avg = scores.[[0]]((sum, s) => sum + s, [[1]]) / scores.[[2]];\nconsole.log(avg); // 76.25", [["reduce"], ["0"], ["length"]], {
    title: "Rata-rata",
    prompt: "Hitung rata-rata nilai dengan reduce: jumlahkan dulu (mulai dari 0), lalu bagi dengan panjang.",
    hint: "reduce((sum, s) => sum + s, 0) lalu bagi dengan length.",
    explain: "reduce mengumpulkan semua nilai menjadi satu angka, lalu dibagi jumlah item.",
  }, {
    title: "Average",
    prompt: "Calculate the average score with reduce: sum first (starting from 0), then divide by length.",
    hint: "reduce((sum, s) => sum + s, 0) then divide by length.",
    explain: "reduce folds all values into one number, then divide by the item count.",
  }),
  challenge("javascript-reduce-03", "js", {
    starter: "function groupByInitial(words) {\n  // group words by their first letter\n  // return an object like { K: [\"Kopi\"], T: [\"Teh\", \"Tempe\"] }\n}",
    solution: "function groupByInitial(words) {\n  return words.reduce((acc, word) => {\n    const key = word[0];\n    if (!acc[key]) acc[key] = [];\n    acc[key].push(word);\n    return acc;\n  }, {});\n}",
    checks: [
      { call: "groupByInitial([\"Kopi\",\"Teh\",\"Tempe\"]).T.length", expect: 2 },
      { call: "groupByInitial([\"Kopi\",\"Teh\",\"Tempe\"]).K[0]", expect: "Kopi" },
      { call: "Object.keys(groupByInitial([\"Roti\",\"Ramen\"])).length", expect: 1 },
    ],
  }, {
    title: "Kelompok huruf",
    prompt: "groupByInitial(['Kopi','Teh','Tempe']) = { K: ['Kopi'], T: ['Teh','Tempe'] }. Gunakan reduce dengan akumulator objek.",
    hint: "Periksa apakah acc[key] sudah ada, kalau belum buat array baru.",
    tests: ["T punya 2 kata", "K punya Kopi", "Semua R dalam satu grup"],
  }, {
    title: "Group by initial",
    prompt: "groupByInitial(['Kopi','Teh','Tempe']) = { K: ['Kopi'], T: ['Teh','Tempe'] }. Use reduce with an object accumulator.",
    hint: "Check if acc[key] exists; if not, create a new array.",
    tests: ["T has 2 words", "K has Kopi", "All R words in one group"],
  }),

  // 08 Object basics
  quiz("javascript-object-01", 1, {
    title: "Akses properti",
    prompt: "`const p = { nama: \"Rani\", usia: 20 }`. Cara mana yang **tidak** bisa mengakses usia?",
    hint: "Ada dua cara mengakses properti: titik dan kurung siku.",
    options: [
      ["`p[\"usia\"]`", "Ini cara kurung siku, benar."],
      ["`p.(usia)`", "Betul, ini sintaks yang salah. Pakai p.usia atau p['usia']."],
      ["`p.usia`", "Ini cara titik, benar."],
      ["`const k = 'usia'; p[k]`", "Dynamic key dengan kurung siku, ini benar."],
    ],
  }, {
    title: "Property access",
    prompt: "`const p = { nama: 'Rani', usia: 20 }`. Which way CANNOT access usia?",
    hint: "There are two ways to access a property: dot and bracket.",
    options: [
      ["`p[\"usia\"]`", "Bracket notation is valid."],
      ["`p.(usia)`", "Right, this is invalid syntax. Use p.usia or p['usia']."],
      ["`p.usia`", "Dot notation is valid."],
      ["`const k = 'usia'; p[k]`", "Dynamic key with brackets is valid."],
    ],
  }),
  blank("javascript-object-02", "const warung = {\n  nama: \"Warung Bu Siti\",\n  buka: true,\n  stok: 20,\n};\n// add a new property\nwarung.[[0]] = \"Jl. Merdeka 10\";\n// remove a property\n[[1]] warung.stok;\nconsole.log(warung);", [["alamat"], ["delete"]], {
    title: "Tambah dan hapus properti",
    prompt: "Tambahkan properti alamat dengan nilai jalan Merdeka 10, lalu hapus stok.",
    hint: "Tambah properti dengan titik, hapus dengan delete.",
    explain: "warung.alamat = '...' menambah properti baru. delete warung.stok menghapus stok dari objek.",
  }, {
    title: "Add and remove properties",
    prompt: "Add an alamat property with the street address, then remove stok.",
    hint: "Add with dot notation, remove with delete.",
    explain: "warung.alamat = '...' adds a new property. delete warung.stok removes stok from the object.",
  }),
  challenge("javascript-object-03", "js", {
    starter: "function fullName(person) {\n  // return first + \" \" + last from person object\n}",
    solution: "function fullName(person) {\n  return person.first + \" \" + person.last;\n}",
    checks: [
      { call: "fullName({first:'Rani',last:'Sari'})", expect: "Rani Sari" },
      { call: "fullName({first:'Budi',last:'Santoso'})", expect: "Budi Santoso" },
      { call: "fullName({first:'A',last:'B'}).length", expect: 3 },
    ],
  }, {
    title: "Nama lengkap",
    prompt: "fullName({first:'Rani',last:'Sari'}) = 'Rani Sari'. Gabungkan dua properti objek.",
    hint: "person.first + \" \" + person.last",
    tests: ["Rani Sari", "Budi Santoso", "A B = 3 karakter"],
  }, {
    title: "Full name",
    prompt: "fullName({first:'Rani',last:'Sari'}) = 'Rani Sari'. Combine two object properties.",
    hint: "person.first + \" \" + person.last",
    tests: ["Rani Sari", "Budi Santoso", "A B has 3 chars"],
  }),

  // 08 Object methods
  quiz("javascript-method-01", 2, {
    title: "Method dalam objek",
    prompt: "Di dalam method, `this` merujuk ke apa?",
    hint: "this adalah pemilik method.",
    options: [
      ["Jendela browser (window)", "Hanya di function biasa di luar objek."],
      ["Parameter pertama function", "this bukan parameter."],
      ["Objek yang memanggil method itu", "Betul. this merujuk ke objek di kiri tanda titik."],
      ["Nilai undefined", "this hanya undefined di mode strict di luar objek."],
    ],
  }, {
    title: "Method inside object",
    prompt: "Inside a method, what does `this` refer to?",
    hint: "this is the owner of the method.",
    options: [
      ["The browser window", "Only in a regular function outside any object."],
      ["The first parameter", "this is not a parameter."],
      ["The object calling the method", "Right. this refers to the object left of the dot."],
      ["undefined", "this is only undefined in strict mode outside an object."],
    ],
  }),
  blank("javascript-method-02", "const kasir = {\n  total: 0,\n  tambah(harga) {\n    [[0]].total += harga;\n  },\n  reset() {\n    this.[[1]] = 0;\n  },\n};\nkasir.tambah(5000);\nkasir.tambah(3000);\nconsole.log(kasir.total); // 8000", [["this"], ["total"]], {
    title: "Method kasir",
    prompt: "Gunakan this untuk mengakses properti total dari dalam method.",
    hint: "this merujuk ke objek kasir itu sendiri.",
    explain: "this.total += harga menambahkan ke properti total milik objek kasir.",
  }, {
    title: "Cashier method",
    prompt: "Use this to access the total property from inside the method.",
    hint: "this refers to the kasir object itself.",
    explain: "this.total += harga adds to the total property of the kasir object.",
  }),
  challenge("javascript-method-03", "js", {
    starter: "function makeCounter(start) {\n  return {\n    value: start,\n    // add increment() that adds 1 to value and returns value\n    // add reset() that sets value back to start\n  };\n}",
    solution: "function makeCounter(start) {\n  return {\n    value: start,\n    increment() { this.value += 1; return this.value; },\n    reset() { this.value = start; },\n  };\n}",
    checks: [
      { call: "(() => { const c = makeCounter(5); c.increment(); return c.increment(); })()", expect: 7 },
      { call: "(() => { const c = makeCounter(0); c.increment(); c.reset(); return c.value; })()", expect: 0 },
      { call: "(() => { const c = makeCounter(10); return c.value; })()", expect: 10 },
    ],
  }, {
    title: "Objek counter",
    prompt: "Tambahkan method increment() yang menambah 1 ke value dan me-return value, serta reset() yang mengembalikan value ke start.",
    hint: "Pakai this.value di dalam method.",
    tests: ["Dua kali increment dari 5 = 7", "increment lalu reset = kembali ke awal", "Value awal 10"],
  }, {
    title: "Counter object",
    prompt: "Add increment() that adds 1 to value and returns it, and reset() that sets value back to start.",
    hint: "Use this.value inside the methods.",
    tests: ["Two increments from 5 = 7", "Increment then reset = back to start", "Initial value 10"],
  }),

  // 09 Destructuring
  quiz("javascript-spread-01", 0, {
    title: "Destructuring array",
    prompt: "`const [a, , b] = [10, 20, 30]`. Nilai b adalah?",
    hint: "Koma tanpa nama variabel melewati item.",
    options: [
      ["30", "Betul. Koma kosong melewati item kedua (20), sehingga b = 30."],
      ["20", "20 dilewati karena koma kosong."],
      ["10", "10 sudah diambil oleh a."],
      ["undefined", "b tetap mendapat nilai, hanya posisi kedua yang dilewati."],
    ],
  }, {
    title: "Array destructuring",
    prompt: "`const [a, , b] = [10, 20, 30]`. What is the value of b?",
    hint: "A comma without a name skips the item.",
    options: [
      ["30", "Right. The blank comma skips 20, so b = 30."],
      ["20", "20 is skipped by the blank comma."],
      ["10", "10 is taken by a."],
      ["undefined", "b still gets a value; only the second slot is skipped."],
    ],
  }),
  blank("javascript-spread-02", "const rani = { nama: \"Rani\", kota: \"Jakarta\", usia: 20 };\nconst { [[0]], [[1]] } = rani;\nconsole.log(nama);  // Rani\nconsole.log(kota);  // Jakarta", [["nama"], ["kota"]], {
    title: "Destructuring objek",
    prompt: "Ambil nama dan kota dari objek rani dengan destructuring.",
    hint: "Tulis nama propertinya di dalam kurung kurawal.",
    explain: "const { nama, kota } = rani mengambil dua properti sekaligus ke variabel lokal.",
  }, {
    title: "Object destructuring",
    prompt: "Pull nama and kota out of the rani object with destructuring.",
    hint: "Write the property names inside curly braces.",
    explain: "const { nama, kota } = rani pulls two properties at once into local variables.",
  }),
  challenge("javascript-spread-03", "js", {
    starter: "function merge(a, b) {\n  // return a new object combining a and b (b overrides a)\n}",
    solution: "function merge(a, b) {\n  return { ...a, ...b };\n}",
    checks: [
      { call: "merge({x:1},{y:2}).x", expect: 1 },
      { call: "merge({x:1},{y:2}).y", expect: 2 },
      { call: "merge({v:1},{v:9}).v", expect: 9 },
    ],
  }, {
    title: "Gabung objek",
    prompt: "Gunakan spread untuk membuat objek baru yang menggabungkan a dan b. Properti b menimpa a jika namanya sama.",
    hint: "{ ...a, ...b }",
    tests: ["x dari a ada", "y dari b ada", "b menimpa a"],
  }, {
    title: "Merge objects",
    prompt: "Use spread to make a new object combining a and b. b's properties override a's.",
    hint: "{ ...a, ...b }",
    tests: ["x from a is there", "y from b is there", "b overrides a"],
  }),

  // 10 DOM
  quiz("javascript-pilih-01", 2, {
    title: "querySelector vs getElementById",
    prompt: "Mana yang dipakai untuk memilih `<p class='info'>`?",
    hint: "querySelector menerima selector CSS.",
    options: [
      ["`getElementById('info')`", "id dan class berbeda. Info di sini adalah class, bukan id."],
      ["`querySelector('info')`", "Tanpa titik, ini mencari tag bernama info."],
      ["`querySelector('.info')`", "Betul. Titik di depan artinya class."],
      ["`getElementByClass('info')`", "Method ini tidak ada."],
    ],
  }, {
    title: "querySelector vs getElementById",
    prompt: "Which is used to select `<p class='info'>`?",
    hint: "querySelector accepts CSS selectors.",
    options: [
      ["`getElementById('info')`", "id and class are different. Info here is a class, not an id."],
      ["`querySelector('info')`", "Without a dot, this looks for a tag named info."],
      ["`querySelector('.info')`", "Right. The leading dot means class."],
      ["`getElementByClass('info')`", "This method does not exist."],
    ],
  }),
  blank("javascript-pilih-02", "// select the element with id \"harga\"\nconst harga = document.[[0]](\"harga\");\n// select all elements with class \"item\"\nconst items = document.[[1]](\".item\");\nconsole.log(items.[[2]]); // number of items", [["getElementById"], ["querySelectorAll"], ["length"]], {
    title: "Memilih elemen",
    prompt: "Pilih elemen by id, lalu semua elemen by class, lalu ambil jumlahnya.",
    hint: "getElementById tanpa #, querySelectorAll dengan ., length untuk jumlah.",
    explain: "getElementById('harga') memilih satu elemen. querySelectorAll('.item') mengembalikan NodeList.",
  }, {
    title: "Select elements",
    prompt: "Select by id, then all elements by class, then get the count.",
    hint: "getElementById without #, querySelectorAll with ., length for count.",
    explain: "getElementById('harga') selects one element. querySelectorAll('.item') returns a NodeList.",
  }),
  challenge("javascript-pilih-03", "js", {
    starter: "function countOdd(nums) {\n  // return how many numbers in nums are odd\n}",
    solution: "function countOdd(nums) {\n  return nums.filter(n => n % 2 !== 0).length;\n}",
    checks: [
      { call: "countOdd([1,2,3,4,5])", expect: 3 },
      { call: "countOdd([2,4,6])", expect: 0 },
      { call: "countOdd([7])", expect: 1 },
    ],
  }, {
    title: "Hitung ganjil",
    prompt: "Hitung berapa angka ganjil di dalam array. countOdd([1,2,3,4,5]) = 3.",
    hint: "filter(n => n % 2 !== 0) lalu ambil .length.",
    tests: ["[1,2,3,4,5] = 3", "[2,4,6] = 0", "[7] = 1"],
  }, {
    title: "Count odd",
    prompt: "Count how many numbers in the array are odd. countOdd([1,2,3,4,5]) = 3.",
    hint: "filter(n => n % 2 !== 0) then .length.",
    tests: ["[1,2,3,4,5] = 3", "[2,4,6] = 0", "[7] = 1"],
  }),

  // 10 DOM mengubah
  quiz("javascript-ubah-01", 1, {
    title: "textContent vs innerHTML",
    prompt: "`el.textContent = '<b>Halo</b>'`. Apa yang terlihat di halaman?",
    hint: "textContent tidak memproses HTML.",
    options: [
      ["Halo (teks tebal)", "innerHTML yang akan membuat teks tebal."],
      ["Teks literal: `<b>Halo</b>`", "Betul. textContent memperlakukan segalanya sebagai teks biasa."],
      ["Halaman error", "Tidak ada error, tapi hasilnya bukan yang diinginkan."],
      ["Tidak ada perubahan", "El tetap berubah, hanya hasilnya yang bukan HTML."],
    ],
  }, {
    title: "textContent vs innerHTML",
    prompt: "`el.textContent = '<b>Halo</b>'`. What appears on the page?",
    hint: "textContent does not parse HTML.",
    options: [
      ["Halo (bold text)", "innerHTML would make it bold."],
      ["Literal text: `<b>Halo</b>`", "Right. textContent treats everything as plain text."],
      ["A page error", "No error, just not what you intended."],
      ["Nothing changes", "The element does change, just not to HTML."],
    ],
  }),
  blank("javascript-ubah-02", "const title = document.getElementById(\"title\");\n// change the text\ntitle.[[0]] = \"Warung Baru\";\n// add a class\ntitle.classList.[[1]](\"highlight\");\n// remove an attribute\ntitle.[[2]](\"hidden\");", [["textContent"], ["add"], ["removeAttribute"]], {
    title: "Ubah, tambah kelas, hapus atribut",
    prompt: "Ubah teks, tambahkan class highlight, lalu hapus atribut hidden.",
    hint: "textContent untuk teks, classList.add untuk kelas, removeAttribute untuk atribut.",
    explain: "Ketiga operasi menggunakan properti dan method dari objek elemen DOM.",
  }, {
    title: "Change, add class, remove attribute",
    prompt: "Change the text, add class highlight, then remove the hidden attribute.",
    hint: "textContent for text, classList.add for class, removeAttribute for attributes.",
    explain: "All three operations use properties and methods of the DOM element object.",
  }),
  challenge("javascript-ubah-03", "js", {
    starter: "function doubleEach(nums) {\n  // return a new array where each number is doubled\n}",
    solution: "function doubleEach(nums) {\n  return nums.map(n => n * 2);\n}",
    checks: [
      { call: "doubleEach([1,2,3])[2]", expect: 6 },
      { call: "doubleEach([5,10]).length", expect: 2 },
      { call: "doubleEach([])[0]", expect: undefined },
    ],
  }, {
    title: "Gandakan setiap item",
    prompt: "doubleEach([1,2,3]) = [2,4,6]. Gunakan map.",
    hint: "map(n => n * 2)",
    tests: ["Item ketiga = 6", "Panjang tetap sama", "Array kosong = []"],
  }, {
    title: "Double each item",
    prompt: "doubleEach([1,2,3]) = [2,4,6]. Use map.",
    hint: "map(n => n * 2)",
    tests: ["Third item = 6", "Length stays the same", "Empty array = []"],
  }),

  // 11 Events
  quiz("javascript-event-01", 2, {
    title: "addEventListener",
    prompt: "Mana kode yang mendengarkan event klik pada elemen dengan id `tombol`?",
    hint: "addEventListener menerima dua argumen: nama event dan fungsi.",
    options: [
      ["`tombol.onClick = () => {}`", "Sintaks ini untuk properti on-event lama, bukan addEventListener."],
      ["`document.listen('tombol', 'click', fn)`", "Method ini tidak ada."],
      ["`document.getElementById('tombol').addEventListener('click', fn)`", "Betul. Pilih elemennya dulu, lalu addEventListener."],
      ["`click.addListener('#tombol', fn)`", "Sintaks ini tidak ada di JavaScript."],
    ],
  }, {
    title: "addEventListener",
    prompt: "Which code listens for a click on the element with id `tombol`?",
    hint: "addEventListener takes two arguments: the event name and a function.",
    options: [
      ["`tombol.onClick = () => {}`", "That's the old on-event property style, not addEventListener."],
      ["`document.listen('tombol', 'click', fn)`", "This method doesn't exist."],
      ["`document.getElementById('tombol').addEventListener('click', fn)`", "Right. Select the element first, then addEventListener."],
      ["`click.addListener('#tombol', fn)`", "This syntax doesn't exist in JavaScript."],
    ],
  }),
  blank("javascript-event-02", "const btn = document.getElementById(\"btn\");\nbtn.addEventListener([[0]], (e) => {\n  // stop form submit from reloading the page\n  e.[[1]]();\n  console.log(\"Dikirim!\");\n});", [["\"submit\""], ["preventDefault"]], {
    title: "preventDefault",
    prompt: "Tangkap event submit dan hentikan reload halaman.",
    hint: "Event-nya 'submit', dan panggil e.preventDefault() di dalam handler.",
    explain: "preventDefault() menghentikan perilaku bawaan browser, seperti reload saat submit form.",
  }, {
    title: "preventDefault",
    prompt: "Catch the submit event and stop the page from reloading.",
    hint: "The event is 'submit', and call e.preventDefault() inside the handler.",
    explain: "preventDefault() stops the browser's default behavior, such as reloading on form submit.",
  }),
  challenge("javascript-event-03", "js", {
    starter: "function addAndGet(arr, item) {\n  // add item to arr, then return the new length\n}",
    solution: "function addAndGet(arr, item) {\n  arr.push(item);\n  return arr.length;\n}",
    checks: [
      { call: "addAndGet([1,2], 3)", expect: 3 },
      { call: "addAndGet([], 'a')", expect: 1 },
      { call: "(() => { const a = [1]; addAndGet(a, 2); return a[1]; })()", expect: 2 },
    ],
  }, {
    title: "Tambah dan hitung",
    prompt: "addAndGet([1,2], 3) = 3 (panjang baru). Tambahkan item lalu kembalikan panjang array.",
    hint: "arr.push(item) lalu return arr.length.",
    tests: ["Panjang setelah push = 3", "Array kosong + 1 item = 1", "Item benar-benar masuk ke array"],
  }, {
    title: "Add and count",
    prompt: "addAndGet([1,2], 3) = 3 (new length). Push item then return length.",
    hint: "arr.push(item) then return arr.length.",
    tests: ["Length after push = 3", "Empty + 1 item = 1", "Item actually goes into array"],
  }),

  // 11 Events - delegation
  quiz("javascript-delegate-01", 0, {
    title: "Event bubbling",
    prompt: "Tombol ada di dalam `div`. Saat tombol diklik, event bubbles ke mana?",
    hint: "Bubble artinya naik ke atas.",
    options: [
      ["Ke div lalu ke document", "Betul. Event naik dari target ke semua parent-nya."],
      ["Hanya ke tombol saja", "Bubbling justru berarti event menyebar ke atas."],
      ["Ke semua saudara (sibling)", "Bubbling naik ke parent, bukan ke saudara."],
      ["Tidak kemana-mana jika pakai addEventListener", "Bubbling terjadi secara default."],
    ],
  }, {
    title: "Event bubbling",
    prompt: "A button is inside a `div`. When the button is clicked, where does the event bubble to?",
    hint: "Bubbling means rising upward.",
    options: [
      ["To the div then to document", "Right. The event rises from the target to all its parents."],
      ["Only to the button itself", "Bubbling means the event spreads upward."],
      ["To all siblings", "Bubbling goes up to parents, not siblings."],
      ["Nowhere if addEventListener is used", "Bubbling happens by default."],
    ],
  }),
  blank("javascript-delegate-02", "// delegation: satu listener untuk banyak tombol\ndocument.getElementById(\"list\").addEventListener(\"click\", (e) => {\n  if (e.[[0]].tagName === \"BUTTON\") {\n    console.log(\"Tombol diklik:\", e.target.[[1]]);\n  }\n});", [["target"], ["textContent"]], {
    title: "Delegasi event",
    prompt: "Gunakan e.target untuk memastikan yang diklik adalah BUTTON, lalu tampilkan teksnya.",
    hint: "e.target adalah elemen yang sebenarnya diklik, tagName dalam huruf kapital.",
    explain: "Delegation memanfaatkan bubbling: satu listener di parent menangkap klik dari semua child.",
  }, {
    title: "Event delegation",
    prompt: "Use e.target to check that a BUTTON was clicked, then log its text.",
    hint: "e.target is the actual element clicked, tagName is uppercase.",
    explain: "Delegation uses bubbling: one listener on the parent catches clicks from all children.",
  }),
  challenge("javascript-delegate-03", "js", {
    starter: "function firstWhere(arr, fn) {\n  // return the first item for which fn returns true\n  // return undefined if none match\n}",
    solution: "function firstWhere(arr, fn) {\n  return arr.find(fn);\n}",
    checks: [
      { call: "firstWhere([1,2,3,4], n => n > 2)", expect: 3 },
      { call: "firstWhere([1,2,3], n => n > 10)", expect: undefined },
      { call: "firstWhere(['a','bb','ccc'], s => s.length > 1)", expect: "bb" },
    ],
  }, {
    title: "Cari kondisi",
    prompt: "firstWhere([1,2,3,4], n => n > 2) = 3. Gunakan find.",
    hint: "arr.find(fn) mengembalikan item pertama yang lolos.",
    tests: ["Item pertama di atas 2 = 3", "Tidak ada = undefined", "String dengan panjang > 1 = 'bb'"],
  }, {
    title: "Find condition",
    prompt: "firstWhere([1,2,3,4], n => n > 2) = 3. Use find.",
    hint: "arr.find(fn) returns the first item that passes.",
    tests: ["First above 2 = 3", "None match = undefined", "String length > 1 = 'bb'"],
  }),

  // 12 Form
  quiz("javascript-form-01", 3, {
    title: "Membaca input",
    prompt: "Untuk membaca nilai yang diketik di `<input id='nama'>`, kode yang benar adalah?",
    hint: "Propertinya bukan textContent.",
    options: [
      ["`document.getElementById('nama').textContent`", "textContent untuk elemen yang bukan input."],
      ["`document.getElementById('nama').innerHTML`", "innerHTML untuk elemen yang bisa berisi HTML."],
      ["`document.getElementById('nama').text`", "Properti text tidak ada di input."],
      ["`document.getElementById('nama').value`", "Betul. value adalah properti untuk nilai input form."],
    ],
  }, {
    title: "Reading input",
    prompt: "To read the text typed in `<input id='nama'>`, the right code is?",
    hint: "The property is not textContent.",
    options: [
      ["`document.getElementById('nama').textContent`", "textContent is for non-input elements."],
      ["`document.getElementById('nama').innerHTML`", "innerHTML is for elements that can hold HTML."],
      ["`document.getElementById('nama').text`", "There is no text property on inputs."],
      ["`document.getElementById('nama').value`", "Right. value is the property for form input values."],
    ],
  }),
  blank("javascript-form-02", "const form = document.getElementById(\"loginForm\");\nform.addEventListener([[0]], (e) => {\n  e.[[1]]();\n  const user = document.getElementById(\"user\").[[2]];\n  console.log(\"Login:\", user);\n});", [["\"submit\""], ["preventDefault"], ["value"]], {
    title: "Handle form submit",
    prompt: "Tangkap submit form, hentikan reload, lalu baca nilai input username.",
    hint: "Event 'submit', preventDefault(), lalu .value.",
    explain: "preventDefault hentikan reload. .value membaca apa yang diketik pengguna.",
  }, {
    title: "Handle form submit",
    prompt: "Catch form submit, stop reload, then read the username input value.",
    hint: "Event 'submit', preventDefault(), then .value.",
    explain: "preventDefault stops reload. .value reads what the user typed.",
  }),
  challenge("javascript-form-03", "js", {
    starter: "function isValidEmail(email) {\n  // return true if email contains exactly one @ and at least one dot after @\n}",
    solution: "function isValidEmail(email) {\n  const parts = email.split('@');\n  return parts.length === 2 && parts[1].includes('.');\n}",
    checks: [
      { call: "isValidEmail('rani@example.com')", expect: true },
      { call: "isValidEmail('tidakvalid')", expect: false },
      { call: "isValidEmail('a@b')", expect: false },
    ],
  }, {
    title: "Validasi email",
    prompt: "isValidEmail('rani@example.com') = true. Pastikan ada tepat satu @ dan minimal satu titik setelah @.",
    hint: "split('@') lalu cek panjangnya 2 dan parts[1] berisi titik.",
    tests: ["Email valid = true", "Tanpa @ = false", "Tanpa titik setelah @ = false"],
  }, {
    title: "Email validation",
    prompt: "isValidEmail('rani@example.com') = true. Check for exactly one @ and a dot after @.",
    hint: "split('@') then check length is 2 and parts[1] includes a dot.",
    tests: ["Valid email = true", "No @ = false", "No dot after @ = false"],
  }),

  // 12 Form validasi
  quiz("javascript-validasi-01", 1, {
    title: "Pesan error",
    prompt: "Cara terbaik menampilkan pesan error validasi di bawah input adalah?",
    hint: "Pesan error butuh elemen khusus.",
    options: [
      ["`alert('Isi dulu!')`", "Alert mengganggu dan tidak bisa diakses keyboard dengan baik."],
      ["Tampilkan teks di elemen `<span>` yang sudah ada di HTML", "Betul. Span khusus error lebih aksesibel dan tidak mengganggu alur."],
      ["Ubah placeholder input", "Placeholder tidak muncul saat ada teks."],
      ["Reload halaman", "Reload menghapus semua input."],
    ],
  }, {
    title: "Error message",
    prompt: "The best way to show a validation error below an input is?",
    hint: "Error messages need their own element.",
    options: [
      ["`alert('Fill it in!')`", "Alerts are disruptive and hard to use with a keyboard."],
      ["Show text in a `<span>` already in the HTML", "Right. A dedicated error span is more accessible and less disruptive."],
      ["Change the input's placeholder", "Placeholders don't show when there's text."],
      ["Reload the page", "Reloading clears all input."],
    ],
  }),
  blank("javascript-validasi-02", "function showError(inputEl, msg) {\n  inputEl.[[0]].add(\"error\");\n  const errEl = inputEl.nextElementSibling;\n  errEl.[[1]] = msg;\n}\n\nfunction clearError(inputEl) {\n  inputEl.classList.[[2]](\"error\");\n  inputEl.nextElementSibling.textContent = \"\";\n}", [["classList"], ["textContent"], ["remove"]], {
    title: "Tampilkan dan hapus error",
    prompt: "Tampilkan error dengan menambah kelas dan mengisi span, lalu hapus error.",
    hint: "classList.add, .textContent =, lalu classList.remove.",
    explain: "classList.add/remove mengatur kelas visual. textContent mengisi span pesan error.",
  }, {
    title: "Show and clear error",
    prompt: "Show an error by adding a class and filling a span, then clear it.",
    hint: "classList.add, .textContent =, then classList.remove.",
    explain: "classList.add/remove sets the visual class. textContent fills the error span.",
  }),
  challenge("javascript-validasi-03", "js", {
    starter: "function isStrongPassword(pw) {\n  // at least 8 chars, contains a digit, contains a letter\n}",
    solution: "function isStrongPassword(pw) {\n  return pw.length >= 8 && /\\d/.test(pw) && /[a-zA-Z]/.test(pw);\n}",
    checks: [
      { call: "isStrongPassword('abc12345')", expect: true },
      { call: "isStrongPassword('abcdefg')", expect: false },
      { call: "isStrongPassword('12345678')", expect: false },
    ],
  }, {
    title: "Kata sandi kuat",
    prompt: "isStrongPassword: minimal 8 karakter, ada angka, ada huruf.",
    hint: "pw.length >= 8 && /\\d/.test(pw) && /[a-zA-Z]/.test(pw)",
    tests: ["abc12345 = kuat", "abcdefg = lemah (no angka)", "12345678 = lemah (no huruf)"],
  }, {
    title: "Strong password",
    prompt: "isStrongPassword: at least 8 chars, has a digit, has a letter.",
    hint: "pw.length >= 8 && /\\d/.test(pw) && /[a-zA-Z]/.test(pw)",
    tests: ["abc12345 = strong", "abcdefg = weak (no digit)", "12345678 = weak (no letter)"],
  }),

  // 13 Storage
  quiz("javascript-storage-01", 0, {
    title: "localStorage vs sessionStorage",
    prompt: "Perbedaan utama localStorage dan sessionStorage adalah?",
    hint: "Session = sesi tab.",
    options: [
      ["localStorage bertahan setelah tab ditutup, sessionStorage tidak", "Betul. sessionStorage dihapus saat tab atau browser ditutup."],
      ["localStorage hanya untuk string, sessionStorage untuk semua tipe", "Keduanya hanya menyimpan string."],
      ["sessionStorage lebih cepat dari localStorage", "Kecepatannya hampir sama."],
      ["localStorage hanya bisa dibaca, bukan ditulis", "localStorage bisa dibaca dan ditulis."],
    ],
  }, {
    title: "localStorage vs sessionStorage",
    prompt: "The main difference between localStorage and sessionStorage is?",
    hint: "Session = tab session.",
    options: [
      ["localStorage persists after the tab is closed, sessionStorage does not", "Right. sessionStorage is cleared when the tab or browser is closed."],
      ["localStorage is strings only, sessionStorage accepts all types", "Both only store strings."],
      ["sessionStorage is faster than localStorage", "They are roughly the same speed."],
      ["localStorage can only be read, not written", "localStorage can be read and written."],
    ],
  }),
  blank("javascript-storage-02", "// save\nlocalStorage.[[0]](\"username\", \"Rani\");\n// read\nconst name = localStorage.[[1]](\"username\");\nconsole.log(name); // Rani\n// delete\nlocalStorage.[[2]](\"username\");", [["setItem"], ["getItem"], ["removeItem"]], {
    title: "setItem, getItem, removeItem",
    prompt: "Simpan, baca, lalu hapus item dari localStorage.",
    hint: "setItem menyimpan, getItem membaca, removeItem menghapus.",
    explain: "Ketiga method adalah API utama localStorage dan sessionStorage.",
  }, {
    title: "setItem, getItem, removeItem",
    prompt: "Save, read, then delete an item from localStorage.",
    hint: "setItem saves, getItem reads, removeItem deletes.",
    explain: "These three methods are the main API for localStorage and sessionStorage.",
  }),
  challenge("javascript-storage-03", "js", {
    starter: "function parseOrDefault(json, defaultVal) {\n  // try to parse json, return defaultVal if it throws\n}",
    solution: "function parseOrDefault(json, defaultVal) {\n  try {\n    return JSON.parse(json);\n  } catch {\n    return defaultVal;\n  }\n}",
    checks: [
      { call: "parseOrDefault('[1,2,3]', [])", expect: [1, 2, 3] },
      { call: "parseOrDefault('invalid', [])", expect: [] },
      { call: "parseOrDefault('{\"a\":1}', null).a", expect: 1 },
    ],
  }, {
    title: "Parse aman",
    prompt: "parseOrDefault('[1,2,3]', []) = [1,2,3]. Kalau JSON tidak valid, kembalikan defaultVal.",
    hint: "try { return JSON.parse(json) } catch { return defaultVal }",
    tests: ["[1,2,3] berhasil diparse", "String invalid = default", "Object valid bisa diakses propertinya"],
  }, {
    title: "Safe parse",
    prompt: "parseOrDefault('[1,2,3]', []) = [1,2,3]. If JSON is invalid, return defaultVal.",
    hint: "try { return JSON.parse(json) } catch { return defaultVal }",
    tests: ["[1,2,3] is parsed", "Invalid string = default", "Valid object's property is accessible"],
  }),

  // 14 Error handling
  quiz("javascript-trycatch-01", 2, {
    title: "try/catch/finally",
    prompt: "Blok `finally` dijalankan kapan?",
    hint: "Finally itu 'selalu'.",
    options: [
      ["Hanya jika tidak ada error", "Itu blok try."],
      ["Hanya jika ada error", "Itu blok catch."],
      ["Selalu, baik ada error maupun tidak", "Betul. finally dijalankan selalu, cocok untuk membersihkan resource."],
      ["Hanya kalau catch tidak menangkap error", "finally tidak tergantung catch."],
    ],
  }, {
    title: "try/catch/finally",
    prompt: "When does the `finally` block run?",
    hint: "Finally means 'always'.",
    options: [
      ["Only if there is no error", "That's the try block."],
      ["Only if there is an error", "That's the catch block."],
      ["Always, whether there is an error or not", "Right. finally always runs, great for cleaning up resources."],
      ["Only if catch doesn't handle the error", "finally doesn't depend on catch."],
    ],
  }),
  blank("javascript-trycatch-02", "function bagi(a, b) {\n  [[0]] {\n    if (b === 0) [[1]] new Error(\"Pembagi nol!\");\n    return a / b;\n  } [[2]] (err) {\n    console.error(err.message);\n    return null;\n  }\n}", [["try"], ["throw"], ["catch"]], {
    title: "try/throw/catch",
    prompt: "Lempar error kalau b nol, tangkap dan log pesan errornya.",
    hint: "try buka blok, throw melempar, catch menangkap.",
    explain: "throw new Error() membuat dan melempar error. catch(err) menangkapnya dengan objek err.",
  }, {
    title: "try/throw/catch",
    prompt: "Throw an error if b is zero, catch it and log the message.",
    hint: "try opens the block, throw throws, catch catches.",
    explain: "throw new Error() creates and throws an error. catch(err) catches it with the err object.",
  }),
  challenge("javascript-trycatch-03", "js", {
    starter: "function safeGet(obj, key) {\n  // return obj[key], or null if obj is null/undefined\n}",
    solution: "function safeGet(obj, key) {\n  if (obj == null) return null;\n  return obj[key] ?? null;\n}",
    checks: [
      { call: "safeGet({a:1}, 'a')", expect: 1 },
      { call: "safeGet(null, 'a')", expect: null },
      { call: "safeGet({a:0}, 'b')", expect: null },
    ],
  }, {
    title: "Akses aman",
    prompt: "safeGet({a:1},'a') = 1, safeGet(null,'a') = null. Kembalikan null kalau obj null/undefined atau key tidak ada.",
    hint: "if (obj == null) return null; lalu obj[key] ?? null.",
    tests: ["Key ada = nilainya", "obj null = null", "Key tidak ada = null"],
  }, {
    title: "Safe access",
    prompt: "safeGet({a:1},'a') = 1, safeGet(null,'a') = null. Return null if obj is null/undefined or key is missing.",
    hint: "if (obj == null) return null; then obj[key] ?? null.",
    tests: ["Key exists = its value", "obj null = null", "Key missing = null"],
  }),

  // 14 Error types
  quiz("javascript-errortype-01", 0, {
    title: "Jenis error",
    prompt: "`undeclaredVar + 1` melempar error jenis apa?",
    hint: "Variabel yang belum dideklarasikan.",
    options: [
      ["ReferenceError", "Betul. ReferenceError terjadi saat variabel tidak ditemukan."],
      ["TypeError", "TypeError terjadi saat operasi pada tipe yang salah."],
      ["SyntaxError", "SyntaxError terjadi saat kode tidak bisa diparsing."],
      ["RangeError", "RangeError terjadi untuk nilai di luar jangkauan."],
    ],
  }, {
    title: "Error types",
    prompt: "`undeclaredVar + 1` throws which error type?",
    hint: "An undeclared variable.",
    options: [
      ["ReferenceError", "Right. ReferenceError occurs when a variable is not found."],
      ["TypeError", "TypeError occurs when an operation is on the wrong type."],
      ["SyntaxError", "SyntaxError occurs when code can't be parsed."],
      ["RangeError", "RangeError occurs for values outside an allowed range."],
    ],
  }),
  blank("javascript-errortype-02", "try {\n  null.[[0]]();\n} catch (err) {\n  console.log(err instanceof [[1]]Error); // true\n  console.log(err.[[2]]);                // Cannot read properties of null\n}", [["toString"], ["Type"], ["message"]], {
    title: "TypeError",
    prompt: "Panggil method pada null untuk mendapat TypeError, lalu cek tipe dan pesan error.",
    hint: "null.method() melempar TypeError. err.message berisi deskripsi.",
    explain: "null.toString() melempar TypeError. err instanceof TypeError true. err.message berisi pesan.",
  }, {
    title: "TypeError",
    prompt: "Call a method on null to get a TypeError, then check the type and message.",
    hint: "null.method() throws TypeError. err.message holds the description.",
    explain: "null.toString() throws TypeError. err instanceof TypeError is true. err.message has the description.",
  }),
  challenge("javascript-errortype-03", "js", {
    starter: "function divide(a, b) {\n  // throw a RangeError with message \"Pembagi nol\" if b is 0\n  // otherwise return a / b\n}",
    solution: "function divide(a, b) {\n  if (b === 0) throw new RangeError(\"Pembagi nol\");\n  return a / b;\n}",
    checks: [
      { call: "divide(10, 2)", expect: 5 },
      { call: "(() => { try { divide(1, 0); } catch(e) { return e instanceof RangeError; } })()", expect: true },
      { call: "(() => { try { divide(1, 0); } catch(e) { return e.message; } })()", expect: "Pembagi nol" },
    ],
  }, {
    title: "Lempar RangeError",
    prompt: "Lempar RangeError dengan pesan 'Pembagi nol' jika b = 0, kalau tidak kembalikan a/b.",
    hint: "if (b === 0) throw new RangeError('Pembagi nol');",
    tests: ["10/2 = 5", "b=0 melempar RangeError", "Pesan error 'Pembagi nol'"],
  }, {
    title: "Throw RangeError",
    prompt: "Throw a RangeError with message 'Pembagi nol' if b is 0, otherwise return a/b.",
    hint: "if (b === 0) throw new RangeError('Pembagi nol');",
    tests: ["10/2 = 5", "b=0 throws RangeError", "Error message is 'Pembagi nol'"],
  }),

  // 15 Async - callback
  quiz("javascript-timeout-01", 1, {
    title: "setTimeout vs setInterval",
    prompt: "`setInterval(fn, 1000)` menjalankan fn kapan?",
    hint: "Interval = berulang.",
    options: [
      ["Sekali setelah 1000ms", "Itu setTimeout."],
      ["Terus berulang setiap 1000ms", "Betul. setInterval memanggil fn setiap interval sampai di-clear."],
      ["Langsung tanpa jeda", "Jeda 1000ms tetap ada."],
      ["1000 kali berturut-turut", "Angka 1000 adalah milidetik, bukan jumlah panggilan."],
    ],
  }, {
    title: "setTimeout vs setInterval",
    prompt: "When does `setInterval(fn, 1000)` run fn?",
    hint: "Interval = repeating.",
    options: [
      ["Once after 1000ms", "That's setTimeout."],
      ["Repeatedly every 1000ms", "Right. setInterval calls fn every interval until cleared."],
      ["Immediately without delay", "There is still a 1000ms delay."],
      ["1000 times in a row", "1000 is milliseconds, not a call count."],
    ],
  }),
  blank("javascript-timeout-02", "// run once after 2 seconds\nconst id = [[0]](()=> console.log(\"Selesai!\"), [[1]]);\n\n// cancel if needed\n[[2]](id);", [["setTimeout"], ["2000"], ["clearTimeout"]], {
    title: "setTimeout dan clearTimeout",
    prompt: "Jadwalkan fungsi untuk berjalan sekali setelah 2 detik, lalu batalkan.",
    hint: "setTimeout mengembalikan id yang bisa dibatalkan dengan clearTimeout.",
    explain: "setTimeout(fn, ms) menjadwalkan. clearTimeout(id) membatalkan sebelum jalan.",
  }, {
    title: "setTimeout and clearTimeout",
    prompt: "Schedule a function to run once after 2 seconds, then cancel it.",
    hint: "setTimeout returns an id that can be cancelled with clearTimeout.",
    explain: "setTimeout(fn, ms) schedules it. clearTimeout(id) cancels before it fires.",
  }),
  challenge("javascript-timeout-03", "js", {
    starter: "function delay(ms) {\n  // return a Promise that resolves after ms milliseconds\n}",
    solution: "function delay(ms) {\n  return new Promise(resolve => setTimeout(resolve, ms));\n}",
    checks: [
      { call: "typeof delay(100)", expect: "object" },
      { call: "delay(100) instanceof Promise", expect: true },
      { call: "(() => { const events=[]; const p=delay(35); setTimeout(()=>events.push(1), 5); return p.then(()=>events.length) })()", expect: 1 },
    ],
  }, {
    title: "Promise delay",
    prompt: "delay(ms) harus mengembalikan Promise yang resolve setelah ms milidetik.",
    hint: "new Promise(resolve => setTimeout(resolve, ms))",
    tests: ["Hasilnya adalah object", "Merupakan Promise", "35 ms selesai setelah timer 5 ms"],
  }, {
    title: "Promise delay",
    prompt: "delay(ms) must return a Promise that resolves after ms milliseconds.",
    hint: "new Promise(resolve => setTimeout(resolve, ms))",
    tests: ["Result is an object", "Is a Promise", "35 ms finishes after a 5 ms timer"],
  }),

  // 15 Async - Promise
  quiz("javascript-promise-01", 2, {
    title: "Status Promise",
    prompt: "Promise yang sedang menunggu hasil async berada di status?",
    hint: "Ada tiga status Promise.",
    options: [
      ["fulfilled", "Fulfilled artinya sudah selesai berhasil."],
      ["rejected", "Rejected artinya selesai dengan error."],
      ["pending", "Betul. Pending artinya masih menunggu."],
      ["waiting", "Bukan nama status yang valid."],
    ],
  }, {
    title: "Promise status",
    prompt: "A Promise waiting for an async result is in which state?",
    hint: "There are three Promise states.",
    options: [
      ["fulfilled", "Fulfilled means it finished successfully."],
      ["rejected", "Rejected means it finished with an error."],
      ["pending", "Right. Pending means it's still waiting."],
      ["waiting", "Not a valid Promise state name."],
    ],
  }),
  blank("javascript-promise-02", "function fetchUser(id) {\n  return new Promise((resolve, [[0]]) => {\n    if (id > 0) {\n      resolve({ id, name: \"Rani\" });\n    } else {\n      [[1]](new Error(\"ID tidak valid\"));\n    }\n  });\n}\n\nfetchUser(1)\n  .[[2]](user => console.log(user.name))\n  .catch(err => console.error(err.message));", [["reject"], ["reject"], ["then"]], {
    title: "resolve dan reject",
    prompt: "Promise menerima resolve dan reject. Kalau id valid, resolve. Kalau tidak, reject.",
    hint: "new Promise((resolve, reject) => { ... }). .then untuk sukses.",
    explain: "resolve memanggil .then, reject memanggil .catch.",
  }, {
    title: "resolve and reject",
    prompt: "Promise takes resolve and reject. If id is valid, resolve. If not, reject.",
    hint: "new Promise((resolve, reject) => { ... }). .then for success.",
    explain: "resolve triggers .then, reject triggers .catch.",
  }),
  challenge("javascript-promise-03", "js", {
    starter: "function promiseAll(values) {\n  // return a Promise that resolves to an array of values\n  // if any value is a rejected Promise, the whole thing rejects\n  // hint: use Promise.all\n}",
    solution: "function promiseAll(values) {\n  return Promise.all(values);\n}",
    checks: [
      { call: "promiseAll([1,2,3]) instanceof Promise", expect: true },
      { call: "promiseAll([Promise.resolve(2),1])", expect: [2,1] },
      { call: "promiseAll([])", expect: [] },
      { call: "(() => {const p=Promise.reject(42); p.catch(()=>{}); return promiseAll([p]).then(()=>0, reason=>reason)})()", expect: 42 },
    ],
  }, {
    title: "Promise.all",
    prompt: "Bungkus array nilai/Promise dengan Promise.all.",
    hint: "return Promise.all(values);",
    tests: ["Hasilnya Promise", "Urutan hasil sama dengan masukan", "Array kosong pun valid", "Penolakan diteruskan"],
  }, {
    title: "Promise.all",
    prompt: "Wrap an array of values/Promises with Promise.all.",
    hint: "return Promise.all(values);",
    tests: ["Result is a Promise", "Results preserve input order", "Empty input", "Propagates rejection"],
  }),

  // 15 Async - async/await
  quiz("javascript-asyncawait-01", 0, {
    title: "async function",
    prompt: "Fungsi `async function f() { return 42; }` mengembalikan apa?",
    hint: "async selalu membungkus nilai dengan Promise.",
    options: [
      ["Promise yang resolve ke 42", "Betul. async function selalu mengembalikan Promise."],
      ["Angka 42 secara langsung", "async membungkus nilai dalam Promise."],
      ["undefined", "async mengembalikan Promise, bukan undefined."],
      ["Error", "Tidak ada error di sini."],
    ],
  }, {
    title: "async function",
    prompt: "What does `async function f() { return 42; }` return?",
    hint: "async always wraps values in a Promise.",
    options: [
      ["A Promise resolving to 42", "Right. async functions always return a Promise."],
      ["The number 42 directly", "async wraps values in a Promise."],
      ["undefined", "async returns a Promise, not undefined."],
      ["An error", "There is no error here."],
    ],
  }),
  blank("javascript-asyncawait-02", "async function getPrice(id) {\n  [[0]] {\n    const response = [[1]] fetch(`/api/item/$\\{id\\}`);\n    const data = await response.[[2]]();\n    return data.price;\n  } catch (err) {\n    console.error(err);\n  }\n}", [["try"], ["await"], ["json"]], {
    title: "async/await + fetch",
    prompt: "Gunakan try/catch, await fetch, lalu await response.json().",
    hint: "try { const res = await fetch(...); const data = await res.json(); }",
    explain: "await menunggu Promise selesai sebelum lanjut. try/catch menangkap error async.",
  }, {
    title: "async/await + fetch",
    prompt: "Use try/catch, await fetch, then await response.json().",
    hint: "try { const res = await fetch(...); const data = await res.json(); }",
    explain: "await waits for the Promise to settle. try/catch catches async errors.",
  }),
  challenge("javascript-asyncawait-03", "js", {
    starter: "async function doubleAsync(n) {\n  // Complete the async function\n}",
    solution: "async function doubleAsync(n) {\n  return n * 2;\n}",
    checks: [
      { call: "doubleAsync(5) instanceof Promise", expect: true },
      { call: "doubleAsync(3)", expect: 6 },
      { call: "doubleAsync(-2)", expect: -4 },
      { call: "(() => { let r; doubleAsync(4).then(v => { r = v; }); return typeof r; })()", expect: "undefined" },
    ],
  }, {
    title: "async sederhana",
    prompt: "doubleAsync(n) harus me-return n*2. Karena async, hasilnya adalah Promise.",
    hint: "Bedakan nilai yang dikembalikan dari nilai yang hanya dicetak.",
    tests: ["Hasilnya Promise", "3 menjadi 6", "−2 menjadi −4", "Nilai belum tersedia secara sinkron"],
  }, {
    title: "Simple async",
    prompt: "doubleAsync(n) must return n*2. Since it's async, the result is a Promise.",
    hint: "Distinguish returning a value from logging it.",
    tests: ["Result is a Promise", "3 becomes 6", "−2 becomes −4", "Value is deferred"],
  }),

  // 16 Fetch
  quiz("javascript-fetch-01", 3, {
    title: "Status HTTP",
    prompt: "Response fetch dengan status 404 artinya?",
    hint: "404 adalah kode status yang terkenal.",
    options: [
      ["Server error (5xx)", "5xx adalah server error."],
      ["Redirect (3xx)", "3xx adalah redirect."],
      ["Sukses (2xx)", "2xx adalah sukses, 200 paling umum."],
      ["Resource tidak ditemukan", "Betul. 404 Not Found artinya URL yang diminta tidak ada."],
    ],
  }, {
    title: "HTTP status",
    prompt: "A fetch response with status 404 means?",
    hint: "404 is the famous status code.",
    options: [
      ["Server error (5xx)", "5xx is server error."],
      ["Redirect (3xx)", "3xx is redirect."],
      ["Success (2xx)", "2xx is success, 200 is most common."],
      ["Resource not found", "Right. 404 Not Found means the requested URL doesn't exist."],
    ],
  }),
  blank("javascript-fetch-02", "async function getJoke() {\n  const res = await [[0]](\"https://icanhazdadjoke.com/\", {\n    headers: { Accept: \"application/json\" },\n  });\n  if (!res.[[1]]) throw new Error(\"HTTP \" + res.status);\n  const data = await res.[[2]]();\n  return data.joke;\n}", [["fetch"], ["ok"], ["json"]], {
    title: "Fetch GET",
    prompt: "Panggil fetch, periksa res.ok, lalu parse JSON.",
    hint: "fetch(url), res.ok untuk cek sukses, res.json() untuk parse.",
    explain: "res.ok adalah true untuk status 200-299. res.json() parse body sebagai JSON.",
  }, {
    title: "Fetch GET",
    prompt: "Call fetch, check res.ok, then parse JSON.",
    hint: "fetch(url), res.ok to check success, res.json() to parse.",
    explain: "res.ok is true for status 200-299. res.json() parses the body as JSON.",
  }),
  challenge("javascript-fetch-03", "js", {
    starter: "function buildUrl(base, params) {\n  // append params as query string: base + '?' + key=value joined by '&'\n}",
    solution: "function buildUrl(base, params) {\n  const qs = Object.entries(params).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');\n  return `${base}?${qs}`;\n}",
    checks: [
      { call: "buildUrl('https://api.example.com', {q:'kopi',page:'1'})", expect: "https://api.example.com?q=kopi&page=1" },
      { call: "buildUrl('https://api.example.com', {}).endsWith('?')", expect: true },
      { call: "buildUrl('x', {a:'hello world'}).includes('hello%20world')", expect: true },
    ],
  }, {
    title: "Bangun URL",
    prompt: "buildUrl('https://api.example.com', {q:'kopi',page:'1'}) = 'https://api.example.com?q=kopi&page=1'.",
    hint: "Object.entries lalu map ke 'key=value', join dengan '&', gabung dengan '?'.",
    tests: ["URL dengan query", "Tanpa params = akhiran ?", "Spasi di-encode"],
  }, {
    title: "Build URL",
    prompt: "buildUrl('https://api.example.com', {q:'kopi',page:'1'}) = 'https://api.example.com?q=kopi&page=1'.",
    hint: "Object.entries then map to 'key=value', join with '&', append with '?'.",
    tests: ["URL with query", "No params = ends with ?", "Spaces are encoded"],
  }),

  // 16 Fetch POST
  quiz("javascript-fetchpost-01", 1, {
    title: "Fetch POST",
    prompt: "Untuk mengirim data JSON dengan fetch POST, header yang wajib ditambahkan adalah?",
    hint: "Server perlu tahu format data yang dikirim.",
    options: [
      ["`Authorization: Bearer token`", "Itu untuk autentikasi, bukan tipe konten."],
      ["`Content-Type: application/json`", "Betul. Tanpa ini server tidak tahu data yang dikirim adalah JSON."],
      ["`Accept: application/json`", "Accept memberitahu server apa yang kita terima, bukan apa yang kita kirim."],
      ["`X-Requested-With: XMLHttpRequest`", "Ini header lama yang opsional."],
    ],
  }, {
    title: "Fetch POST",
    prompt: "To send JSON data with fetch POST, which header is required?",
    hint: "The server needs to know the format of the sent data.",
    options: [
      ["`Authorization: Bearer token`", "That's for authentication, not content type."],
      ["`Content-Type: application/json`", "Right. Without this the server doesn't know the data is JSON."],
      ["`Accept: application/json`", "Accept tells the server what we accept, not what we send."],
      ["`X-Requested-With: XMLHttpRequest`", "This is an old optional header."],
    ],
  }),
  blank("javascript-fetchpost-02", "async function postData(url, data) {\n  const res = await fetch(url, {\n    [[0]]: \"POST\",\n    headers: { \"Content-Type\": [[1]] },\n    [[2]]: JSON.stringify(data),\n  });\n  return res.json();\n}", [["method"], ["\"application/json\""], ["body"]], {
    title: "fetch POST",
    prompt: "Kirim data dengan method POST, header Content-Type JSON, dan body dari JSON.stringify.",
    hint: "method, headers, body adalah kunci opsi fetch.",
    explain: "JSON.stringify(data) mengubah objek JS menjadi string JSON untuk dikirim.",
  }, {
    title: "fetch POST",
    prompt: "Send data with method POST, Content-Type header, and body from JSON.stringify.",
    hint: "method, headers, body are the fetch option keys.",
    explain: "JSON.stringify(data) converts a JS object to a JSON string for sending.",
  }),
  challenge("javascript-fetchpost-03", "js", {
    starter: "function toQueryString(obj) {\n  // convert {a:1, b:'hi'} to 'a=1&b=hi'\n}",
    solution: "function toQueryString(obj) {\n  return Object.entries(obj).map(([k, v]) => `${k}=${v}`).join('&');\n}",
    checks: [
      { call: "toQueryString({a:1,b:'hi'})", expect: "a=1&b=hi" },
      { call: "toQueryString({x:'ok'})", expect: "x=ok" },
      { call: "toQueryString({}).length", expect: 0 },
    ],
  }, {
    title: "Query string",
    prompt: "toQueryString({a:1,b:'hi'}) = 'a=1&b=hi'. Pakai Object.entries dan join.",
    hint: "Object.entries(obj).map(([k,v]) => `${k}=${v}`).join('&')",
    tests: ["Dua pasang = dipisah &", "Satu pasang", "Objek kosong = string kosong"],
  }, {
    title: "Query string",
    prompt: "toQueryString({a:1,b:'hi'}) = 'a=1&b=hi'. Use Object.entries and join.",
    hint: "Object.entries(obj).map(([k,v]) => `${k}=${v}`).join('&')",
    tests: ["Two pairs joined by &", "One pair", "Empty object = empty string"],
  }),

  // 17 ES Modules
  quiz("javascript-module-01", 0, {
    title: "export default vs named",
    prompt: "Apa perbedaan antara `export default fn` dan `export function fn`?",
    hint: "Default hanya boleh satu.",
    options: [
      ["Hanya satu default per file, named bisa banyak", "Betul. File hanya bisa punya satu default export, tapi banyak named export."],
      ["Named export lebih cepat dijalankan", "Keduanya sama cepatnya."],
      ["Default export harus berupa fungsi", "Default export bisa apa saja: nilai, kelas, objek."],
      ["Named export tidak bisa di-import", "Named export memang dirancang untuk di-import."],
    ],
  }, {
    title: "export default vs named",
    prompt: "What is the difference between `export default fn` and `export function fn`?",
    hint: "Only one default is allowed.",
    options: [
      ["Only one default per file, named can be many", "Right. A file can only have one default export but many named ones."],
      ["Named exports run faster", "Both are the same speed."],
      ["Default export must be a function", "Default export can be anything: value, class, object."],
      ["Named exports can't be imported", "Named exports are designed to be imported."],
    ],
  }),
  blank("javascript-module-02", "// utils.js\nexport function add(a, b) { return a + b; }\nexport [[0]] PI = 3.14;\n\n// main.js\n[[1]] { add, PI } [[2]] \"./utils.js\";\nconsole.log(add(2, PI));", [["const"], ["import"], ["from"]], {
    title: "import/export",
    prompt: "Export konstanta PI, lalu import add dan PI di file lain.",
    hint: "export const PI, import { add, PI } from './utils.js'.",
    explain: "Named export mengekspor berdasarkan nama. import { ... } from mengambil berdasarkan nama yang sama.",
  }, {
    title: "import/export",
    prompt: "Export the constant PI, then import add and PI in another file.",
    hint: "export const PI, import { add, PI } from './utils.js'.",
    explain: "Named exports export by name. import { ... } from takes them by the same name.",
  }),
  challenge("javascript-module-03", "js", {
    starter: "function capitalize(str) {\n  // uppercase the first letter, lowercase the rest\n}",
    solution: "function capitalize(str) {\n  if (!str) return str;\n  return str[0].toUpperCase() + str.slice(1).toLowerCase();\n}",
    checks: [
      { call: "capitalize('halo')", expect: "Halo" },
      { call: "capitalize('DUNIA')", expect: "Dunia" },
      { call: "capitalize('')", expect: "" },
    ],
  }, {
    title: "Kapitalkan",
    prompt: "capitalize('halo') = 'Halo'. Huruf pertama kapital, sisanya kecil.",
    hint: "str[0].toUpperCase() + str.slice(1).toLowerCase()",
    tests: ["halo = Halo", "DUNIA = Dunia", "String kosong = string kosong"],
  }, {
    title: "Capitalize",
    prompt: "capitalize('halo') = 'Halo'. First letter uppercase, rest lowercase.",
    hint: "str[0].toUpperCase() + str.slice(1).toLowerCase()",
    tests: ["halo = Halo", "DUNIA = Dunia", "Empty string = empty string"],
  }),

  // 18 OOP class
  quiz("javascript-class-01", 2, {
    title: "constructor",
    prompt: "`class Produk { constructor(nama) { this.nama = nama; } }` — `new Produk('Kopi').nama` menghasilkan?",
    hint: "constructor menerima argumen dan menyimpannya.",
    options: [
      ["undefined", "constructor menyimpan nama dengan this.nama = nama."],
      ["Produk", "Produk adalah nama class-nya, bukan nilai nama."],
      ["Kopi", "Betul. constructor menyimpan 'Kopi' ke this.nama."],
      ["Error", "Tidak ada error."],
    ],
  }, {
    title: "constructor",
    prompt: "`class Produk { constructor(nama) { this.nama = nama; } }` — what does `new Produk('Kopi').nama` return?",
    hint: "The constructor receives arguments and stores them.",
    options: [
      ["undefined", "The constructor stores nama with this.nama = nama."],
      ["Produk", "Produk is the class name, not the value of nama."],
      ["Kopi", "Right. The constructor stores 'Kopi' in this.nama."],
      ["An error", "There is no error."],
    ],
  }),
  blank("javascript-class-02", "class Warung {\n  [[0]](nama, stok) {\n    this.nama = nama;\n    this.stok = stok;\n  }\n\n  jual(jumlah) {\n    [[1]].stok -= jumlah;\n  }\n\n  info() {\n    return `${[[2]].nama}: ${this.stok} pcs`;\n  }\n}", [["constructor"], ["this"], ["this"]], {
    title: "Class Warung",
    prompt: "Lengkapi constructor dan gunakan this untuk mengakses properti di method.",
    hint: "constructor untuk inisialisasi, this.properti di method.",
    explain: "constructor dijalankan saat new. this merujuk ke instance yang dibuat.",
  }, {
    title: "Warung class",
    prompt: "Complete the constructor and use this to access properties in methods.",
    hint: "constructor for init, this.property in methods.",
    explain: "constructor runs at new. this refers to the created instance.",
  }),
  challenge("javascript-class-03", "js", {
    starter: "class Stack {\n  constructor() {\n    this.items = [];\n  }\n  // push(item): add to top\n  // pop(): remove and return top item\n  // peek(): return top item without removing\n  // isEmpty(): return true if empty\n}",
    solution: "class Stack {\n  constructor() { this.items = []; }\n  push(item) { this.items.push(item); }\n  pop() { return this.items.pop(); }\n  peek() { return this.items[this.items.length - 1]; }\n  isEmpty() { return this.items.length === 0; }\n}",
    checks: [
      { call: "(() => { const s = new Stack(); s.push(1); s.push(2); return s.pop(); })()", expect: 2 },
      { call: "(() => { const s = new Stack(); s.push('a'); return s.peek(); })()", expect: "a" },
      { call: "new Stack().isEmpty()", expect: true },
    ],
  }, {
    title: "Class Stack",
    prompt: "Implementasikan Stack dengan push, pop, peek, dan isEmpty menggunakan array internal.",
    hint: "push/pop memanfaatkan Array.push/pop. peek mengambil item terakhir.",
    tests: ["push 1,2 lalu pop = 2", "push 'a' lalu peek = 'a'", "Stack baru isEmpty = true"],
  }, {
    title: "Stack class",
    prompt: "Implement Stack with push, pop, peek, and isEmpty using an internal array.",
    hint: "push/pop use Array.push/pop. peek reads the last item.",
    tests: ["push 1,2 then pop = 2", "push 'a' then peek = 'a'", "New stack isEmpty = true"],
  }),

  // 18 OOP getter/setter/static
  quiz("javascript-getter-01", 1, {
    title: "getter",
    prompt: "Mana yang mendefinisikan getter `nama` di dalam class?",
    hint: "Keyword khusus untuk getter.",
    options: [
      ["`get() { return this._nama; }`", "Ini method biasa bernama 'get'."],
      ["`get nama() { return this._nama; }`", "Betul. get diikuti nama properti."],
      ["`getter nama() { return this._nama; }`", "Kata kuncinya get, bukan getter."],
      ["`this.getNama = () => this._nama;`", "Ini membuat method getNama biasa, bukan properti getter."],
    ],
  }, {
    title: "getter",
    prompt: "Which defines a getter named `nama` inside a class?",
    hint: "There is a special keyword for getters.",
    options: [
      ["`get() { return this._nama; }`", "This is a regular method named 'get'."],
      ["`get nama() { return this._nama; }`", "Right. get followed by the property name."],
      ["`getter nama() { return this._nama; }`", "The keyword is get, not getter."],
      ["`this.getNama = () => this._nama;`", "This creates a regular getNama method, not a getter property."],
    ],
  }),
  blank("javascript-getter-02", "class Lingkaran {\n  constructor(r) { this._r = r; }\n\n  [[0]] luas() {\n    return Math.PI * this._r ** [[1]];\n  }\n\n  [[2]] jari(nilai) {\n    if (nilai > 0) this._r = nilai;\n  }\n}", [["get"], ["2"], ["set"]], {
    title: "Getter dan setter",
    prompt: "Buat getter luas yang menghitung luas lingkaran, dan setter jari yang memvalidasi nilai positif.",
    hint: "get luas() { return Math.PI * r^2; }, set jari(nilai) { if (nilai > 0) ... }",
    explain: "get membuat properti virtual. set memvalidasi sebelum mengubah nilai.",
  }, {
    title: "Getter and setter",
    prompt: "Create a getter luas that calculates the circle's area, and a setter jari that validates a positive value.",
    hint: "get luas() { return Math.PI * r^2; }, set jari(nilai) { if (nilai > 0) ... }",
    explain: "get creates a virtual property. set validates before changing the value.",
  }),
  challenge("javascript-getter-03", "js", {
    starter: "class Temperature {\n  constructor(celsius) {\n    this._c = celsius;\n  }\n  // add getter fahrenheit that converts celsius to fahrenheit\n  // formula: (celsius * 9/5) + 32\n}",
    solution: "class Temperature {\n  constructor(celsius) { this._c = celsius; }\n  get fahrenheit() { return (this._c * 9/5) + 32; }\n}",
    checks: [
      { call: "new Temperature(0).fahrenheit", expect: 32 },
      { call: "new Temperature(100).fahrenheit", expect: 212 },
      { call: "new Temperature(-40).fahrenheit", expect: -40 },
    ],
  }, {
    title: "Konversi suhu",
    prompt: "Tambahkan getter fahrenheit di class Temperature. Formula: (celsius * 9/5) + 32.",
    hint: "get fahrenheit() { return (this._c * 9/5) + 32; }",
    tests: ["0C = 32F", "100C = 212F", "-40C = -40F"],
  }, {
    title: "Temperature conversion",
    prompt: "Add a fahrenheit getter to Temperature. Formula: (celsius * 9/5) + 32.",
    hint: "get fahrenheit() { return (this._c * 9/5) + 32; }",
    tests: ["0C = 32F", "100C = 212F", "-40C = -40F"],
  }),

  // 18 OOP inheritance
  quiz("javascript-inherit-01", 2, {
    title: "extends dan super",
    prompt: "Di constructor subclass, mengapa `super()` harus dipanggil sebelum `this`?",
    hint: "Siapa yang membangun objek?",
    options: [
      ["Karena super() menginisialisasi variabel lokal", "super tidak ada hubungannya dengan variabel lokal."],
      ["Karena super() lebih cepat dari this", "Ini bukan soal kecepatan."],
      ["Karena parent perlu membangun bagian objek dulu sebelum child menambahkan miliknya", "Betul. Parent constructor harus selesai sebelum this bisa dipakai."],
      ["Karena ini aturan penulisan saja, tidak ada alasan teknis", "Ada alasan teknis: this belum ada sebelum super()."],
    ],
  }, {
    title: "extends and super",
    prompt: "In a subclass constructor, why must `super()` be called before `this`?",
    hint: "Who builds the object?",
    options: [
      ["Because super() initializes local variables", "super has nothing to do with local variables."],
      ["Because super() is faster than this", "It's not about speed."],
      ["Because the parent builds its part of the object before the child can add to it", "Right. The parent constructor must finish before this can be used."],
      ["It's just a style rule, no technical reason", "There is a technical reason: this doesn't exist before super()."],
    ],
  }),
  blank("javascript-inherit-02", "class Hewan {\n  constructor(nama) { this.nama = nama; }\n  suara() { return \"...\"; }\n}\n\nclass Kucing [[0]] Hewan {\n  constructor(nama) {\n    [[1]](nama);\n    this.kaki = 4;\n  }\n  suara() { return \"Meow\"; }\n}\n\nconst k = new Kucing(\"Mochi\");\nconsole.log(k.[[2]]);  // Mochi", [["extends"], ["super"], ["nama"]], {
    title: "Inheritance",
    prompt: "Buat Kucing yang meng-extends Hewan, panggil super, dan override method suara.",
    hint: "extends, lalu super(nama) di constructor, lalu override suara().",
    explain: "extends menetapkan pewarisan. super memanggil constructor parent. Override menulis ulang method.",
  }, {
    title: "Inheritance",
    prompt: "Create Kucing that extends Hewan, call super, and override the suara method.",
    hint: "extends, then super(nama) in the constructor, then override suara().",
    explain: "extends sets up inheritance. super calls the parent constructor. Override rewrites the method.",
  }),
  challenge("javascript-inherit-03", "js", {
    starter: "class Shape {\n  constructor(color) { this.color = color; }\n  describe() { return `A ${this.color} shape`; }\n}\n\nclass Circle extends Shape {\n  constructor(color, radius) {\n    // call super, then set this.radius\n  }\n  area() {\n    // return Math.PI * radius^2 (round to 2 decimal places)\n  }\n}",
    solution: "class Shape {\n  constructor(color) { this.color = color; }\n  describe() { return `A ${this.color} shape`; }\n}\nclass Circle extends Shape {\n  constructor(color, radius) {\n    super(color);\n    this.radius = radius;\n  }\n  area() { return Math.round(Math.PI * this.radius ** 2 * 100) / 100; }\n}",
    checks: [
      { call: "new Circle('red', 5).color", expect: "red" },
      { call: "new Circle('blue', 1).describe()", expect: "A blue shape" },
      { call: "new Circle('green', 1).area()", expect: 3.14 },
    ],
  }, {
    title: "Circle extends Shape",
    prompt: "Panggil super(color) di constructor Circle, set this.radius, lalu implementasikan area() = Math.PI * r^2 (2 desimal).",
    hint: "super(color); this.radius = radius; area: Math.round(Math.PI * r * r * 100)/100",
    tests: ["color dari parent", "describe() bekerja", "area circle r=1 = 3.14"],
  }, {
    title: "Circle extends Shape",
    prompt: "Call super(color) in Circle's constructor, set this.radius, then implement area() = Math.PI * r^2 (2 decimal places).",
    hint: "super(color); this.radius = radius; area: Math.round(Math.PI * r * r * 100)/100",
    tests: ["color from parent", "describe() works", "circle area r=1 = 3.14"],
  }),

  // 19 Advanced - closure
  quiz("javascript-closure-01", 3, {
    title: "Closure",
    prompt: "Apa yang dimaksud closure?",
    hint: "Closure = function + environment sekitarnya.",
    options: [
      ["Menutup file JavaScript setelah dipakai", "Closure bukan soal file."],
      ["Blok kode yang tidak bisa diakses dari luar", "Lebih dari sekadar akses."],
      ["Cara mendeklarasikan function anonim", "Function anonim bukan definisi closure."],
      ["Function yang mengingat variabel dari scope di mana ia dibuat", "Betul. Function membawa referensi ke scope luar meski scope itu sudah selesai."],
    ],
  }, {
    title: "Closure",
    prompt: "What is a closure?",
    hint: "Closure = function + its surrounding environment.",
    options: [
      ["Closing a JavaScript file after use", "Closure isn't about files."],
      ["A block of code unreachable from outside", "It's more than just access."],
      ["A way to declare anonymous functions", "Anonymous functions aren't the definition of closure."],
      ["A function that remembers variables from the scope where it was created", "Right. The function carries a reference to its outer scope even after that scope is gone."],
    ],
  }),
  blank("javascript-closure-02", "function buatSalam(sapaan) {\n  [[0]] function sapa(nama) {\n    return `${[[1]]}, ${nama}!`;\n  };\n  return [[2]];\n}\n\nconst haloBahasa = buatSalam(\"Halo\");\nconsole.log(haloBahasa(\"Rani\")); // Halo, Rani!", [["return"], ["sapaan"], ["sapa"]], {
    title: "Closure pabrik",
    prompt: "Return inner function yang masih ingat variabel sapaan dari outer function.",
    hint: "Return function (bukan hasil pemanggilan), gunakan sapaan di dalamnya.",
    explain: "sapa menutup (closes over) variabel sapaan. buatSalam me-return function itu.",
  }, {
    title: "Factory closure",
    prompt: "Return an inner function that still remembers sapaan from the outer function.",
    hint: "Return the function (not its call result), use sapaan inside it.",
    explain: "sapa closes over the sapaan variable. buatSalam returns that function.",
  }),
  challenge("javascript-closure-03", "js", {
    starter: "function multiplier(factor) {\n  // return a function that multiplies its argument by factor\n}",
    solution: "function multiplier(factor) {\n  return (n) => n * factor;\n}",
    checks: [
      { call: "multiplier(3)(5)", expect: 15 },
      { call: "multiplier(2)(0)", expect: 0 },
      { call: "multiplier(10)(10)", expect: 100 },
    ],
  }, {
    title: "Pengali",
    prompt: "multiplier(3)(5) = 15. Return function yang mengalikan argumennya dengan factor.",
    hint: "return (n) => n * factor;",
    tests: ["3 * 5 = 15", "2 * 0 = 0", "10 * 10 = 100"],
  }, {
    title: "Multiplier",
    prompt: "multiplier(3)(5) = 15. Return a function that multiplies its argument by factor.",
    hint: "return (n) => n * factor;",
    tests: ["3 * 5 = 15", "2 * 0 = 0", "10 * 10 = 100"],
  }),

  // 19 Advanced - HOF
  quiz("javascript-hof-01", 0, {
    title: "Higher-order function",
    prompt: "Fungsi disebut higher-order function (HOF) ketika?",
    hint: "HOF berkaitan dengan fungsi lain.",
    options: [
      ["Menerima fungsi sebagai argumen atau mengembalikan fungsi", "Betul. HOF beroperasi pada fungsi, bukan hanya data."],
      ["Fungsi yang sudah dioptimasi performa", "Ini bukan pengertian HOF."],
      ["Fungsi yang lebih dari 100 baris", "Panjang kode tidak ada hubungannya."],
      ["Fungsi yang dipanggil lebih dari sekali", "Jumlah panggilan bukan kriteria HOF."],
    ],
  }, {
    title: "Higher-order function",
    prompt: "A function is a higher-order function (HOF) when it?",
    hint: "HOF is about other functions.",
    options: [
      ["Takes a function as an argument or returns a function", "Right. HOF operates on functions, not just data."],
      ["Is a performance-optimized function", "That's not the meaning of HOF."],
      ["Is more than 100 lines long", "Length has nothing to do with it."],
      ["Is called more than once", "Call count isn't the HOF criterion."],
    ],
  }),
  blank("javascript-hof-02", "const nums = [1, 2, 3, 4, 5];\n\n// chain: filter even, then double\nconst result = nums\n  .[[0]](n => n [[1]] 2 === 0)\n  .map(n => n * 2);\n\nconsole.log(result); // [4, 8]", [["filter"], ["%"]], {
    title: "Chaining HOF",
    prompt: "Filter angka genap, lalu gandakan hasilnya dengan chain map.",
    hint: "filter(n => n % 2 === 0) lalu .map(n => n * 2).",
    explain: "Chaining memanfaatkan fakta bahwa filter dan map mengembalikan array baru.",
  }, {
    title: "HOF chaining",
    prompt: "Filter even numbers, then double the results with a chained map.",
    hint: "filter(n => n % 2 === 0) then .map(n => n * 2).",
    explain: "Chaining works because filter and map each return a new array.",
  }),
  challenge("javascript-hof-03", "js", {
    starter: "function pipe(...fns) {\n  // return a function that applies fns left to right to its argument\n}",
    solution: "function pipe(...fns) {\n  return (x) => fns.reduce((v, fn) => fn(v), x);\n}",
    checks: [
      { call: "pipe(x => x + 1, x => x * 2)(3)", expect: 8 },
      { call: "pipe(x => x * 3)(4)", expect: 12 },
      { call: "pipe()(5)", expect: 5 },
    ],
  }, {
    title: "Pipe",
    prompt: "pipe(x => x+1, x => x*2)(3) = 8. Return function yang menerapkan setiap fn berurutan.",
    hint: "return (x) => fns.reduce((v, fn) => fn(v), x);",
    tests: ["(3+1)*2 = 8", "4*3 = 12", "Tanpa fn = nilai asli"],
  }, {
    title: "Pipe",
    prompt: "pipe(x => x+1, x => x*2)(3) = 8. Return a function that applies each fn in order.",
    hint: "return (x) => fns.reduce((v, fn) => fn(v), x);",
    tests: ["(3+1)*2 = 8", "4*3 = 12", "No fns = original value"],
  }),

  // 19 Advanced - generator/regex
  quiz("javascript-generator-01", 1, {
    title: "Generator function",
    prompt: "`function* gen() { yield 1; yield 2; }` — memanggil `gen()` menghasilkan?",
    hint: "Generator tidak langsung dijalankan.",
    options: [
      ["Langsung menjalankan kode dan menghasilkan 1", "Generator tidak langsung berjalan saat dipanggil."],
      ["Sebuah iterator object", "Betul. Panggilan pertama membuat iterator, bukan langsung menjalankan kode."],
      ["Array [1, 2]", "Untuk array perlu [...gen()]."],
      ["undefined", "Hasilnya adalah iterator, bukan undefined."],
    ],
  }, {
    title: "Generator function",
    prompt: "`function* gen() { yield 1; yield 2; }` — calling `gen()` produces?",
    hint: "Generators don't run immediately.",
    options: [
      ["Runs the code immediately and gives 1", "Generators don't run when first called."],
      ["An iterator object", "Right. The first call creates an iterator, it doesn't run the code yet."],
      ["The array [1, 2]", "For an array you'd need [...gen()]."],
      ["undefined", "The result is an iterator, not undefined."],
    ],
  }),
  blank("javascript-generator-02", "function* range(start, end) {\n  for (let i = start; i <= end; [[0]]++) {\n    [[1]] i;\n  }\n}\n\nconsole.log([...range(1, [[2]])]); // [1, 2, 3, 4, 5]", [["i"], ["yield"], ["5"]], {
    title: "Generator range",
    prompt: "Buat generator range yang yield angka dari start sampai end.",
    hint: "yield i di dalam loop for.",
    explain: "yield menjeda generator dan mengirim nilai. Pemanggilan .next() melanjutkan.",
  }, {
    title: "Range generator",
    prompt: "Create a generator range that yields numbers from start to end.",
    hint: "yield i inside the for loop.",
    explain: "yield pauses the generator and sends a value. Calling .next() continues it.",
  }),
  challenge("javascript-generator-03", "js", {
    starter: "function countWords(text) {\n  // return the count of words in text\n  // words are separated by one or more spaces\n}",
    solution: "function countWords(text) {\n  if (!text.trim()) return 0;\n  return text.trim().split(/\\s+/).length;\n}",
    checks: [
      { call: "countWords('halo dunia')", expect: 2 },
      { call: "countWords('  banyak  spasi  ')", expect: 2 },
      { call: "countWords('')", expect: 0 },
    ],
  }, {
    title: "Hitung kata",
    prompt: "countWords('halo dunia') = 2. Pisahkan dengan regex spasi ganda.",
    hint: "text.trim().split(/\\s+/).length",
    tests: ["Dua kata = 2", "Spasi ganda = tetap 2", "String kosong = 0"],
  }, {
    title: "Count words",
    prompt: "countWords('halo dunia') = 2. Split on whitespace regex.",
    hint: "text.trim().split(/\\s+/).length",
    tests: ["Two words = 2", "Extra spaces = still 2", "Empty string = 0"],
  }),

  // 20 Mini projects
  quiz("javascript-calc-01", 1, {
    title: "eval vs parsing",
    prompt: "Mengapa sebaiknya tidak menggunakan `eval()` untuk memproses input kalkulator?",
    hint: "eval menjalankan kode apapun.",
    options: [
      ["eval terlalu lambat", "Kecepatan bukan alasan utamanya."],
      ["eval menjalankan string sebagai kode, membahayakan keamanan jika input berasal dari pengguna", "Betul. Pengguna bisa memasukkan kode berbahaya yang dijalankan oleh eval."],
      ["eval tidak bisa menghitung ekspresi matematika", "eval bisa menghitung, itulah bahayanya."],
      ["eval hanya bekerja di Node.js", "eval ada di semua JS environment."],
    ],
  }, {
    title: "eval vs parsing",
    prompt: "Why is it bad to use `eval()` to process calculator input?",
    hint: "eval runs any code.",
    options: [
      ["eval is too slow", "Speed isn't the main reason."],
      ["eval runs strings as code, which is dangerous if input comes from a user", "Right. Users could inject malicious code that eval would run."],
      ["eval can't compute math expressions", "eval can compute — that's exactly the danger."],
      ["eval only works in Node.js", "eval exists in all JS environments."],
    ],
  }),
  blank("javascript-calc-02", "function calculate(a, op, b) {\n  [[0]] (op) {\n    case '+': return a [[1]] b;\n    case '-': return a - b;\n    case '*': return a * b;\n    case '/': return b !== 0 ? a / b : [[2]];\n    default: return NaN;\n  }\n}", [["switch"], ["+"], ["NaN"]], {
    title: "Fungsi kalkulator",
    prompt: "Gunakan switch untuk 4 operasi. Hindari pembagian dengan nol.",
    hint: "switch(op), lalu case '+', '-', '*', '/' dengan return.",
    explain: "switch bersih untuk banyak case. Pembagian nol dihasilkan NaN bukan error.",
  }, {
    title: "Calculator function",
    prompt: "Use switch for 4 operations. Prevent division by zero.",
    hint: "switch(op) then case '+', '-', '*', '/' with return.",
    explain: "switch is clean for many cases. Division by zero returns NaN, not an error.",
  }),
  challenge("javascript-calc-03", "js", {
    starter: "function applyOp(a, op, b) {\n  // return a op b for +, -, *, /\n  // return NaN for unknown op or division by zero\n}",
    solution: "function applyOp(a, op, b) {\n  if (op === '+') return a + b;\n  if (op === '-') return a - b;\n  if (op === '*') return a * b;\n  if (op === '/' && b !== 0) return a / b;\n  return NaN;\n}",
    checks: [
      { call: "applyOp(10, '+', 5)", expect: 15 },
      { call: "applyOp(10, '/', 0)", expect: NaN },
      { call: "applyOp(3, '*', 4)", expect: 12 },
    ],
  }, {
    title: "applyOp",
    prompt: "applyOp(10, '+', 5) = 15. Tangani +, -, *, / dan kasus pembagian nol.",
    hint: "if (op === '/') return b !== 0 ? a / b : NaN;",
    tests: ["10 + 5 = 15", "10 / 0 = NaN", "3 * 4 = 12"],
  }, {
    title: "applyOp",
    prompt: "applyOp(10, '+', 5) = 15. Handle +, -, *, / and division by zero.",
    hint: "if (op === '/') return b !== 0 ? a / b : NaN;",
    tests: ["10 + 5 = 15", "10 / 0 = NaN", "3 * 4 = 12"],
  }),

  // 20 Mini projects - todo
  quiz("javascript-todo-01", 2, {
    title: "Simpan array di localStorage",
    prompt: "Untuk menyimpan `todos` (array objek) ke localStorage, kita perlu?",
    hint: "localStorage hanya menerima string.",
    options: [
      ["localStorage.setItem('todos', todos)", "Array tidak bisa disimpan langsung, harus diubah ke string dulu."],
      ["localStorage.saveArray('todos', todos)", "Method saveArray tidak ada."],
      ["localStorage.setItem('todos', JSON.stringify(todos))", "Betul. JSON.stringify mengubah array ke string JSON."],
      ["JSON.save('todos', todos)", "JSON tidak punya method save."],
    ],
  }, {
    title: "Save array to localStorage",
    prompt: "To save `todos` (an array of objects) to localStorage, we need to?",
    hint: "localStorage only accepts strings.",
    options: [
      ["localStorage.setItem('todos', todos)", "An array can't be stored directly — it must be converted to a string first."],
      ["localStorage.saveArray('todos', todos)", "saveArray doesn't exist."],
      ["localStorage.setItem('todos', JSON.stringify(todos))", "Right. JSON.stringify converts the array to a JSON string."],
      ["JSON.save('todos', todos)", "JSON has no save method."],
    ],
  }),
  blank("javascript-todo-02", "function loadTodos() {\n  const raw = localStorage.getItem(\"todos\");\n  return raw ? [[0]].[[1]](raw) : [];\n}\n\nfunction saveTodos(todos) {\n  localStorage.setItem(\"todos\", [[2]].[[3]](todos));\n}", [["JSON"], ["parse"], ["JSON"], ["stringify"]], {
    title: "Load dan save todos",
    prompt: "Muat todos dari localStorage (parse JSON), simpan kembali (stringify).",
    hint: "JSON.parse untuk baca, JSON.stringify untuk tulis.",
    explain: "JSON.parse mengubah string kembali ke array. JSON.stringify sebaliknya.",
  }, {
    title: "Load and save todos",
    prompt: "Load todos from localStorage (parse JSON), save them back (stringify).",
    hint: "JSON.parse to read, JSON.stringify to write.",
    explain: "JSON.parse converts the string back to an array. JSON.stringify does the reverse.",
  }),
  challenge("javascript-todo-03", "js", {
    starter: "function toggleDone(todos, id) {\n  // return a new array with the todo matching id having its done property toggled\n}",
    solution: "function toggleDone(todos, id) {\n  return todos.map(t => t.id === id ? { ...t, done: !t.done } : t);\n}",
    checks: [
      { call: "toggleDone([{id:1,done:false}], 1)[0].done", expect: true },
      { call: "toggleDone([{id:1,done:true}], 1)[0].done", expect: false },
      { call: "toggleDone([{id:1,done:false},{id:2,done:false}], 2)[0].done", expect: false },
    ],
  }, {
    title: "Toggle todo",
    prompt: "toggleDone menghasilkan array baru di mana todo dengan id yang cocok punya done yang dibalik.",
    hint: "todos.map(t => t.id === id ? { ...t, done: !t.done } : t)",
    tests: ["false jadi true", "true jadi false", "Todo lain tidak berubah"],
  }, {
    title: "Toggle todo",
    prompt: "toggleDone returns a new array where the todo matching id has its done flipped.",
    hint: "todos.map(t => t.id === id ? { ...t, done: !t.done } : t)",
    tests: ["false becomes true", "true becomes false", "Other todos unchanged"],
  }),

  // 21 Final project
  quiz("javascript-final-01", 0, {
    title: "Arsitektur proyek",
    prompt: "Praktik terbaik untuk proyek JavaScript kecil adalah?",
    hint: "Pemisahan tanggung jawab.",
    options: [
      ["Pisahkan logika data dari kode DOM/UI", "Betul. Fungsi data mudah di-test, fungsi UI menggunakan hasilnya."],
      ["Tulis semua di satu function besar", "Function besar sulit di-debug dan di-test."],
      ["Simpan semua state di variabel global", "State global sulit dilacak dan menimbulkan bug."],
      ["Jangan pakai function, tulis inline saja", "Ini mengurangi keterbacaan drastis."],
    ],
  }, {
    title: "Project architecture",
    prompt: "Best practice for a small JavaScript project is?",
    hint: "Separation of concerns.",
    options: [
      ["Separate data logic from DOM/UI code", "Right. Data functions are easy to test, UI functions use their results."],
      ["Write everything in one big function", "Big functions are hard to debug and test."],
      ["Store all state in global variables", "Global state is hard to trace and causes bugs."],
      ["No functions, write everything inline", "This destroys readability."],
    ],
  }),
  arrange("javascript-final-02", [
    "const transactions = JSON.parse(localStorage.getItem('tx') || '[]');",
    "function addTransaction(type, amount, note) {",
    "  const tx = { id: Date.now(), type, amount, note };",
    "  transactions.push(tx);",
    "  localStorage.setItem('tx', JSON.stringify(transactions));",
    "  renderList();",
    "}",
  ], {
    title: "Urutan addTransaction",
    prompt: "Urutkan langkah: muat data, buat object transaksi, tambah ke array, simpan, render ulang.",
    hint: "Muat dulu, lalu function, lalu langkah-langkah di dalam function.",
    explain: "Data harus dimuat sebelum diubah. render dipanggil setelah data baru tersimpan.",
  }, {
    title: "addTransaction order",
    prompt: "Order the steps: load data, create transaction object, push to array, save, re-render.",
    hint: "Load first, then the function, then the steps inside.",
    explain: "Data must be loaded before mutating it. render is called after the new data is saved.",
  }),
  challenge("javascript-final-03", "js", {
    starter: "function balance(transactions) {\n  // transactions is [{type:'income'|'expense', amount:number}]\n  // return total income minus total expense\n}",
    solution: "function balance(transactions) {\n  return transactions.reduce((acc, tx) => {\n    return acc + (tx.type === 'income' ? tx.amount : -tx.amount);\n  }, 0);\n}",
    checks: [
      { call: "balance([{type:'income',amount:100},{type:'expense',amount:40}])", expect: 60 },
      { call: "balance([])", expect: 0 },
      { call: "balance([{type:'expense',amount:50}])", expect: -50 },
    ],
  }, {
    title: "Hitung saldo",
    prompt: "balance([{type:'income',amount:100},{type:'expense',amount:40}]) = 60. Gunakan reduce.",
    hint: "income tambah, expense kurangi. reduce dengan nilai awal 0.",
    tests: ["income - expense = saldo", "Array kosong = 0", "Hanya expense = negatif"],
  }, {
    title: "Calculate balance",
    prompt: "balance([{type:'income',amount:100},{type:'expense',amount:40}]) = 60. Use reduce.",
    hint: "income adds, expense subtracts. reduce with initial 0.",
    tests: ["income - expense = balance", "Empty array = 0", "Only expense = negative"],
  }),
];
export default pack;

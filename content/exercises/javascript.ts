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
];
export default pack;

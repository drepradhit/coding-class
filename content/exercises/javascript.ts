import { arrange, blank, challenge, quiz } from "@/lib/exercise-pack";

// javascript course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("javascript-halo-01", 2, {
    title: "Di mana JavaScript jalan?",
    prompt: "Mana pernyataan yang benar tentang JavaScript?",
    hint: "Ingat dua tempat yang dibahas di materi.",
    options: [
      ["Hanya bisa jalan di server", "Justru JavaScript lahir di browser."],
      ["Sama dengan Java, hanya namanya disingkat", "Namanya mirip, bahasanya berbeda jauh."],
      ["Bisa jalan di browser dan, lewat Node.js, di server", "Betul. Satu bahasa untuk dua sisi."],
      ["Harus di-compile dulu sebelum dibuka browser", "Browser langsung menjalankan kode JavaScript."],
    ],
  }, {
    title: "Where does JavaScript run?",
    prompt: "Which statement about JavaScript is true?",
    hint: "Remember the two places from the lesson.",
    options: [
      ["It only runs on servers", "JavaScript was actually born in the browser."],
      ["It's Java with a shorter name", "The names are similar; the languages are very different."],
      ["It runs in the browser and, through Node.js, on servers", "Right. One language for both sides."],
      ["It must be compiled before a browser can open it", "Browsers run JavaScript code directly."],
    ],
  }),
  blank("javascript-halo-02", "[[0]] This line is a comment\nconsole.[[1]](\"Halo!\");", [["//"], ["log"]], {
    title: "Komentar dan console",
    prompt: "Jadikan baris pertama komentar, lalu tampilkan Halo! di console.",
    hint: "Komentar satu baris diawali dua garis miring.",
  }, {
    title: "Comment and console",
    prompt: "Turn the first line into a comment, then print Halo! to the console.",
    hint: "A one-line comment starts with two slashes.",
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
  blank("javascript-variabel-02", "console.log(typeof \"20\");   // [[0]]\nconsole.log(typeof 20);     // [[1]]\nconsole.log(typeof true);   // [[2]]", [["string"], ["number"], ["boolean"]], {
    title: "Tebak tipenya",
    prompt: "Isi komentar dengan hasil typeof setiap nilai.",
    hint: "Tanda kutip mengubah segalanya.",
  }, {
    title: "Guess the type",
    prompt: "Fill each comment with what typeof prints for that value.",
    hint: "Quotes change everything.",
  }),
  quiz("javascript-operator-01", 3, {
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
  challenge("javascript-operator-02", "js", {
    starter: "function greet(name) {\n  // return a greeting\n}",
    solution: "function greet(name) {\n  return `Halo, ${name}!`;\n}",
    checks: [
      { call: "greet(\"Rani\")", expect: "Halo, Rani!" },
      { call: "greet(\"Budi\")", expect: "Halo, Budi!" },
      { call: "greet(\"\")", expect: "Halo, !" },
    ],
  }, {
    title: "Sapaan",
    prompt: "Lengkapi greet(name) supaya mengembalikan teks `Halo, <name>!`. Contoh: greet(\"Rani\") menghasilkan \"Halo, Rani!\".",
    hint: "Template literal pakai backtick dan ${...}.",
    tests: ["greet(\"Rani\") = \"Halo, Rani!\"", "greet(\"Budi\") = \"Halo, Budi!\"", "Nama kosong tetap diberi sapaan"],
  }, {
    title: "Greeting",
    prompt: "Complete greet(name) so it returns the text `Halo, <name>!`. Example: greet(\"Rani\") gives \"Halo, Rani!\".",
    hint: "A template literal uses backticks and ${...}.",
    tests: ["greet(\"Rani\") = \"Halo, Rani!\"", "greet(\"Budi\") = \"Halo, Budi!\"", "An empty name still gets a greeting"],
  }),
  quiz("javascript-kondisi-01", 0, {
    title: "Truthy atau falsy",
    prompt: "Nilai mana yang dianggap **true** oleh if?",
    hint: "Hanya teks kosong yang falsy, bukan teks berisi spasi atau nol.",
    options: [
      ["\"0\"", "Betul. Teks berisi karakter apa pun itu truthy, walau isinya angka nol."],
      ["0", "Angka 0 itu falsy."],
      ["\"\"", "Teks kosong itu falsy."],
      ["null", "null itu falsy."],
    ],
  }, {
    title: "Truthy or falsy",
    prompt: "Which value does an if treat as **true**?",
    hint: "Only empty text is falsy, not text holding a zero.",
    options: [
      ["\"0\"", "Right. Text with any character is truthy, even a zero."],
      ["0", "The number 0 is falsy."],
      ["\"\"", "Empty text is falsy."],
      ["null", "null is falsy."],
    ],
  }),
  challenge("javascript-kondisi-02", "js", {
    starter: "function grade(score) {\n  // 85+ is A, 70+ is B, 55+ is C, otherwise D\n}",
    solution: "function grade(score) {\n  if (score >= 85) return \"A\";\n  if (score >= 70) return \"B\";\n  if (score >= 55) return \"C\";\n  return \"D\";\n}",
    checks: [
      { call: "grade(90)", expect: "A" },
      { call: "grade(85)", expect: "A" },
      { call: "grade(70)", expect: "B" },
      { call: "grade(60)", expect: "C" },
      { call: "grade(12)", expect: "D" },
    ],
  }, {
    title: "Nilai rapor",
    prompt: "Lengkapi grade(score): 85 ke atas \"A\", 70 ke atas \"B\", 55 ke atas \"C\", sisanya \"D\".",
    hint: "Cek dari nilai tertinggi dulu, lalu return begitu cocok.",
    tests: ["90 dapat A", "Tepat 85 dapat A", "Tepat 70 dapat B", "60 dapat C", "12 dapat D"],
  }, {
    title: "Report card",
    prompt: "Complete grade(score): 85 and up is \"A\", 70 and up \"B\", 55 and up \"C\", everything else \"D\".",
    hint: "Check the highest grade first and return as soon as one matches.",
    tests: ["90 gets A", "Exactly 85 gets A", "Exactly 70 gets B", "60 gets C", "12 gets D"],
  }),
  blank("javascript-loop-01", "const menu = [\"kopi\", \"teh\", \"susu\"];\nfor (const item [[0]] menu) {\n  console.log(item);\n}\nfor (let i = 0; i [[1]] 3; i++) {\n  console.log(i);\n}", [["of"], ["<"]], {
    title: "Dua cara mengulang",
    prompt: "Ulangi setiap isi array, lalu hitung 0 sampai 2.",
    hint: "for...of mengambil isinya; for biasa berhenti sebelum 3.",
  }, {
    title: "Two ways to loop",
    prompt: "Loop over each item in the array, then count 0 to 2.",
    hint: "for...of takes the items; the classic for stops before 3.",
  }),
  challenge("javascript-loop-02", "js", {
    starter: "function countVowels(text) {\n  // count a, i, u, e, o (upper or lower case)\n}",
    solution: "function countVowels(text) {\n  let count = 0;\n  for (const ch of text.toLowerCase()) {\n    if (\"aiueo\".includes(ch)) count++;\n  }\n  return count;\n}",
    checks: [
      { call: "countVowels(\"halo\")", expect: 2 },
      { call: "countVowels(\"JAVASCRIPT\")", expect: 3 },
      { call: "countVowels(\"\")", expect: 0 },
      { call: "countVowels(\"xyz\")", expect: 0 },
    ],
  }, {
    title: "Hitung huruf vokal",
    prompt: "Lengkapi countVowels(text) supaya mengembalikan jumlah huruf a, i, u, e, o, baik huruf besar maupun kecil.",
    hint: "Ubah ke huruf kecil dulu, lalu ulangi setiap karakter dengan for...of.",
    tests: ["\"halo\" punya 2 vokal", "Huruf besar ikut dihitung", "Teks kosong = 0", "Tanpa vokal = 0"],
  }, {
    title: "Count the vowels",
    prompt: "Complete countVowels(text) so it returns how many a, i, u, e, o letters it has, upper or lower case.",
    hint: "Lowercase the text first, then loop over each character with for...of.",
    tests: ["\"halo\" has 2 vowels", "Capital letters count too", "Empty text = 0", "No vowels = 0"],
  }),
  quiz("javascript-fungsi-01", 1, {
    title: "Lupa return",
    prompt: "`function double(n) { n * 2; }` lalu `double(4)` menghasilkan...",
    hint: "Fungsi hanya memberi nilai lewat return.",
    options: [
      ["8", "Hasilnya dihitung, tapi tidak dikembalikan."],
      ["undefined", "Betul. Tanpa return, fungsi mengembalikan undefined."],
      ["4", "n tidak dikembalikan juga."],
      ["Error", "Kodenya sah, hanya tidak mengembalikan apa-apa."],
    ],
  }, {
    title: "Forgot return",
    prompt: "`function double(n) { n * 2; }` then `double(4)` gives...",
    hint: "A function only hands back a value through return.",
    options: [
      ["8", "The value is computed but not returned."],
      ["undefined", "Right. Without return, a function returns undefined."],
      ["4", "n isn't returned either."],
      ["An error", "The code is valid; it just returns nothing."],
    ],
  }),
  challenge("javascript-fungsi-02", "js", {
    starter: "const discount = (price, percent) => {\n  // percent defaults to 10\n};",
    solution: "const discount = (price, percent = 10) => price - (price * percent) / 100;",
    checks: [
      { call: "discount(50000, 20)", expect: 40000 },
      { call: "discount(30000)", expect: 27000 },
      { call: "discount(10000, 0)", expect: 10000 },
    ],
  }, {
    title: "Harga diskon",
    prompt: "Lengkapi arrow function discount(price, percent) yang mengembalikan harga setelah diskon. Kalau percent tidak diisi, pakai 10.",
    hint: "Nilai default ditulis di parameter: percent = 10.",
    tests: ["Diskon 20% dari 50000 = 40000", "Tanpa percent memakai 10%", "Diskon 0% tidak mengubah harga"],
  }, {
    title: "Discounted price",
    prompt: "Complete the arrow function discount(price, percent) that returns the price after the discount. If percent is missing, use 10.",
    hint: "Write the default in the parameter: percent = 10.",
    tests: ["20% off 50000 = 40000", "Missing percent uses 10%", "0% leaves the price unchanged"],
  }),
  quiz("javascript-array-01", 2, {
    title: "Index terakhir",
    prompt: "`const days = [\"Sen\", \"Sel\", \"Rab\"];` Cara mengambil isi terakhir yang tetap benar walau array bertambah panjang adalah...",
    hint: "Index dimulai dari 0.",
    options: [
      ["`days[3]`", "Index 3 tidak ada; hasilnya undefined."],
      ["`days[2]`", "Benar untuk sekarang, tapi salah begitu array bertambah."],
      ["`days[days.length - 1]` atau `days.at(-1)`", "Betul. Keduanya selalu menunjuk isi terakhir."],
      ["`days.last`", "Array tidak punya properti last."],
    ],
  }, {
    title: "Last index",
    prompt: "`const days = [\"Mon\", \"Tue\", \"Wed\"];` The way to get the last item that stays right as the array grows is...",
    hint: "Indexes start at 0.",
    options: [
      ["`days[3]`", "Index 3 doesn't exist; you get undefined."],
      ["`days[2]`", "Right for now, wrong once the array grows."],
      ["`days[days.length - 1]` or `days.at(-1)`", "Right. Both always point at the last item."],
      ["`days.last`", "Arrays have no last property."],
    ],
  }),
  blank("javascript-object-01", "const user = { name: \"Rani\", city: \"Bandung\" };\nconsole.log(user[[0]]name);\nconsole.log(user[[[1]]]);\nconst { [[2]] } = user;", [["."], ["\"city\""], ["name"]], {
    title: "Ambil isinya",
    prompt: "Baca name dengan titik, city dengan kurung siku, lalu ambil name lewat destructuring.",
    hint: "Kurung siku butuh nama kunci dalam tanda kutip.",
  }, {
    title: "Read the values",
    prompt: "Read name with a dot, city with square brackets, then pull name out with destructuring.",
    hint: "Square brackets need the key name in quotes.",
  }),
  challenge("javascript-object-02", "js", {
    starter: "function fullName(user) {\n  // user looks like { first: \"Rani\", last: \"Putri\" }\n}",
    solution: "function fullName({ first, last }) {\n  return last ? `${first} ${last}` : first;\n}",
    checks: [
      { call: "fullName({ first: \"Rani\", last: \"Putri\" })", expect: "Rani Putri" },
      { call: "fullName({ first: \"Budi\", last: \"Santoso\" })", expect: "Budi Santoso" },
      { call: "fullName({ first: \"Ayu\" })", expect: "Ayu" },
    ],
  }, {
    title: "Nama lengkap",
    prompt: "Lengkapi fullName(user) yang menggabungkan first dan last dengan spasi. Kalau last tidak ada, kembalikan first saja.",
    hint: "Ambil keduanya dengan destructuring, lalu cek apakah last ada.",
    tests: ["Rani + Putri = \"Rani Putri\"", "Budi + Santoso = \"Budi Santoso\"", "Tanpa last, hanya \"Ayu\""],
  }, {
    title: "Full name",
    prompt: "Complete fullName(user) to join first and last with a space. If there's no last, return just first.",
    hint: "Pull both out with destructuring, then check whether last exists.",
    tests: ["Rani + Putri = \"Rani Putri\"", "Budi + Santoso = \"Budi Santoso\"", "Without last, just \"Ayu\""],
  }),
  quiz("javascript-hof-01", 3, {
    title: "Pilih method",
    prompt: "Kamu punya array harga dan ingin array baru berisi harga setelah pajak. Method yang tepat adalah...",
    hint: "Jumlah isinya tetap sama, hanya nilainya yang berubah.",
    options: [
      ["`filter`", "filter membuang sebagian isi, tidak mengubah nilai."],
      ["`find`", "find hanya mengambil satu isi."],
      ["`reduce`", "Bisa dipaksa, tapi reduce biasanya meringkas jadi satu nilai."],
      ["`map`", "Betul. map mengubah setiap isi dan menghasilkan array sepanjang aslinya."],
    ],
  }, {
    title: "Pick the method",
    prompt: "You have an array of prices and want a new array of prices with tax added. The right method is...",
    hint: "The number of items stays the same; only the values change.",
    options: [
      ["`filter`", "filter drops items; it doesn't change values."],
      ["`find`", "find picks just one item."],
      ["`reduce`", "Possible, but reduce usually boils down to one value."],
      ["`map`", "Right. map transforms every item into an array of the same length."],
    ],
  }),
  challenge("javascript-hof-02", "js", {
    starter: "function cheapNames(products, max) {\n  // names of products with price <= max\n}",
    solution: "function cheapNames(products, max) {\n  return products.filter((p) => p.price <= max).map((p) => p.name);\n}",
    checks: [
      { call: "cheapNames([{ name: \"kopi\", price: 18000 }, { name: \"teh\", price: 8000 }, { name: \"roti\", price: 15000 }], 15000)", expect: ["teh", "roti"] },
      { call: "cheapNames([{ name: \"kopi\", price: 18000 }], 5000)", expect: [] },
      { call: "cheapNames([], 10000)", expect: [] },
    ],
  }, {
    title: "Menu murah",
    prompt: "Lengkapi cheapNames(products, max) yang mengembalikan array nama produk dengan harga paling mahal max. Setiap produk berbentuk { name, price }.",
    hint: "filter dulu berdasarkan harga, lalu map ke nama.",
    tests: ["Batas 15000 dapat teh dan roti", "Tidak ada yang cukup murah = []", "Array kosong = []"],
  }, {
    title: "Cheap menu",
    prompt: "Complete cheapNames(products, max) to return an array of the names of products priced at most max. Each product looks like { name, price }.",
    hint: "filter by price first, then map to the name.",
    tests: ["A 15000 limit gives teh and roti", "Nothing cheap enough = []", "Empty array = []"],
  }),
  quiz("javascript-dom-01", 0, {
    title: "Teks atau HTML",
    prompt: "Kamu menampilkan nama yang diketik pengguna ke halaman. Properti yang aman adalah...",
    hint: "Satu properti memperlakukan isinya sebagai HTML.",
    options: [
      ["`textContent`", "Betul. Isinya selalu dianggap teks biasa, jadi tag tidak dijalankan."],
      ["`innerHTML`", "Ketikan berisi tag akan dijalankan sebagai HTML, celah keamanan."],
      ["`outerHTML`", "Mengganti elemennya sendiri dengan HTML, juga tidak aman."],
      ["`value`", "value milik elemen input, bukan untuk menampilkan teks."],
    ],
  }, {
    title: "Text or HTML",
    prompt: "You're showing a name the user typed on the page. The safe property is...",
    hint: "One property treats its content as HTML.",
    options: [
      ["`textContent`", "Right. Its content is always plain text, so tags never run."],
      ["`innerHTML`", "Typed tags would run as HTML, a security hole."],
      ["`outerHTML`", "Replaces the element itself with HTML, also unsafe."],
      ["`value`", "value belongs to input elements, not for showing text."],
    ],
  }),
  challenge("javascript-dom-02", "html", {
    starter: "<h1>Halo!</h1>\n<button>Simpan</button>\n<ul id=\"menu\"></ul>\n\n<script>\n  const items = [\"Kopi\", \"Teh\", \"Roti\"];\n  // 1. change the h1 text\n  // 2. add the class \"active\" to the button\n  // 3. add one li to #menu for each item\n</script>",
    solution: "<h1>Halo!</h1>\n<button>Simpan</button>\n<ul id=\"menu\"></ul>\n\n<script>\n  const items = [\"Kopi\", \"Teh\", \"Roti\"];\n  document.querySelector(\"h1\").textContent = \"Halo, Rani!\";\n  document.querySelector(\"button\").classList.add(\"active\");\n  const menu = document.querySelector(\"#menu\");\n  for (const item of items) {\n    const li = document.createElement(\"li\");\n    li.textContent = item;\n    menu.append(li);\n  }\n</script>",
    checks: [
      { dom: { selector: "h1", text: "Halo, Rani!" } },
      { dom: { selector: "button.active", exists: true } },
      { dom: { selector: "#menu li", count: 3 } },
      { dom: { selector: "#menu li:first-child", text: "Kopi" } },
    ],
  }, {
    title: "Ubah halaman lewat kode",
    prompt: "Lewat script: ubah teks h1 menjadi \"Halo, Rani!\", tambahkan class active ke tombol, dan buat satu li di #menu untuk setiap isi array items.",
    hint: "querySelector untuk mencari, textContent untuk teks, classList.add untuk class, createElement + append untuk elemen baru.",
    tests: ["Judul berbunyi \"Halo, Rani!\"", "Tombol punya class active", "#menu berisi 3 li", "li pertama berisi Kopi"],
  }, {
    title: "Change the page with code",
    prompt: "From the script: change the h1 text to \"Halo, Rani!\", add the class active to the button, and create one li in #menu for each item in the items array.",
    hint: "querySelector to find, textContent for text, classList.add for classes, createElement + append for new elements.",
    tests: ["The heading reads \"Halo, Rani!\"", "The button has the class active", "#menu has 3 li", "The first li says Kopi"],
  }),
  blank("javascript-event-01", "const form = document.querySelector(\"form\");\nform.[[0]](\"submit\", (event) => {\n  event.[[1]]();\n  console.log(\"Terkirim tanpa reload\");\n});", [["addEventListener"], ["preventDefault"]], {
    title: "Tangkap submit",
    prompt: "Dengarkan event submit, lalu cegah halaman reload.",
    hint: "Satu method untuk mendengarkan, satu untuk mencegah perilaku bawaan.",
  }, {
    title: "Catch the submit",
    prompt: "Listen for the submit event, then stop the page from reloading.",
    hint: "One method to listen, one to prevent the default behavior.",
  }),
  quiz("javascript-event-02", 2, {
    title: "Seratus tombol",
    prompt: "Daftar berisi 100 tombol hapus, dan isinya bisa bertambah. Cara paling hemat untuk menangani klik adalah...",
    hint: "Event dari anak naik (bubble) ke induknya.",
    options: [
      ["Memasang 100 listener, satu per tombol", "Bisa, tapi boros dan tombol baru tidak ikut terpasang."],
      ["Memakai atribut onclick di setiap tombol", "Mencampur JavaScript ke HTML dan sama borosnya."],
      ["Satu listener di induknya, lalu cek `event.target`", "Betul. Ini disebut event delegation, dan tombol baru otomatis ikut."],
      ["setInterval yang mengecek tombol setiap detik", "Boros dan tidak tahu kapan tombol diklik."],
    ],
  }, {
    title: "A hundred buttons",
    prompt: "A list has 100 delete buttons and can grow. The leanest way to handle clicks is...",
    hint: "Events from children bubble up to their parent.",
    options: [
      ["100 listeners, one per button", "Works, but wasteful, and new buttons miss out."],
      ["An onclick attribute on every button", "Mixes JavaScript into HTML and is just as wasteful."],
      ["One listener on the parent, then check `event.target`", "Right. That's event delegation, and new buttons are covered automatically."],
      ["A setInterval that checks the buttons every second", "Wasteful, and it can't tell when a click happened."],
    ],
  }),
  quiz("javascript-async-01", 1, {
    title: "Urutan cetak",
    prompt: "Apa urutan yang muncul di console?\n\n```js\nconsole.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nconsole.log(\"C\");\n```",
    hint: "setTimeout selalu menunggu kode yang sedang berjalan selesai dulu, walau 0 ms.",
    options: [
      ["A B C", "B dijadwalkan, bukan dijalankan saat itu juga."],
      ["A C B", "Betul. B baru jalan setelah semua kode sinkron selesai."],
      ["B A C", "B tidak bisa mendahului A."],
      ["A C", "B tetap muncul, hanya belakangan."],
    ],
  }, {
    title: "Print order",
    prompt: "In what order does the console show the output?\n\n```js\nconsole.log(\"A\");\nsetTimeout(() => console.log(\"B\"), 0);\nconsole.log(\"C\");\n```",
    hint: "setTimeout always waits for the running code to finish, even at 0 ms.",
    options: [
      ["A B C", "B is scheduled, not run right away."],
      ["A C B", "Right. B runs only after all the synchronous code finishes."],
      ["B A C", "B can't jump ahead of A."],
      ["A C", "B still shows up, just later."],
    ],
  }),
  blank("javascript-async-02", "[[0]] function loadUser() {\n  const res = [[1]] fetch(\"/api/user\");\n  return res.json();\n}", [["async"], ["await"]], {
    title: "Tunggu dulu",
    prompt: "Jadikan fungsi ini async dan tunggu hasil fetch sebelum membaca JSON-nya.",
    hint: "Pasangan kata kunci: satu di depan function, satu di depan Promise.",
  }, {
    title: "Wait for it",
    prompt: "Make this function async and wait for fetch before reading its JSON.",
    hint: "A keyword pair: one before function, one before the Promise.",
  }),
  challenge("javascript-json-01", "js", {
    starter: "function safeParse(text) {\n  // return the parsed value, or null if text is not valid JSON\n}",
    solution: "function safeParse(text) {\n  try {\n    return JSON.parse(text);\n  } catch {\n    return null;\n  }\n}",
    checks: [
      { call: "safeParse('{\"name\":\"Rani\"}')", expect: { name: "Rani" } },
      { call: "safeParse(\"[1,2,3]\")", expect: [1, 2, 3] },
      { call: "safeParse(\"{rusak\")", expect: null },
      { call: "safeParse(\"\")", expect: null },
    ],
  }, {
    title: "Parse yang aman",
    prompt: "Lengkapi safeParse(text) supaya mengembalikan hasil JSON.parse, atau null kalau teksnya bukan JSON yang sah.",
    hint: "Bungkus JSON.parse dengan try...catch.",
    tests: ["Object JSON terbaca", "Array JSON terbaca", "JSON rusak = null", "Teks kosong = null"],
  }, {
    title: "Safe parse",
    prompt: "Complete safeParse(text) to return what JSON.parse gives, or null if the text isn't valid JSON.",
    hint: "Wrap JSON.parse in try...catch.",
    tests: ["A JSON object is read", "A JSON array is read", "Broken JSON = null", "Empty text = null"],
  }),
  quiz("javascript-json-02", 3, {
    title: "Tugas finally",
    prompt: "Kapan blok `finally` dijalankan?",
    hint: "Namanya sudah memberi petunjuk.",
    options: [
      ["Hanya kalau terjadi error", "Itu tugas catch."],
      ["Hanya kalau tidak ada error", "Itu bagian akhir blok try."],
      ["Tidak pernah, kecuali dipanggil manual", "finally tidak dipanggil seperti fungsi."],
      ["Selalu, baik ada error maupun tidak", "Betul. Cocok untuk beres-beres seperti menyembunyikan loading."],
    ],
  }, {
    title: "The job of finally",
    prompt: "When does a `finally` block run?",
    hint: "The name is a clue.",
    options: [
      ["Only when an error happens", "That's catch's job."],
      ["Only when there's no error", "That's the end of the try block."],
      ["Never, unless called by hand", "finally isn't called like a function."],
      ["Always, error or not", "Right. Handy for cleanup like hiding a loading spinner."],
    ],
  }),
  challenge("javascript-class-01", "js", {
    starter: "class Counter {\n  // value starts at 0\n  // up() adds 1, reset() goes back to 0\n}",
    solution: "class Counter {\n  value = 0;\n  up() {\n    this.value++;\n    return this;\n  }\n  reset() {\n    this.value = 0;\n    return this;\n  }\n}",
    checks: [
      { call: "new Counter().value", expect: 0 },
      { call: "(() => { const c = new Counter(); c.up(); c.up(); return c.value; })()", expect: 2 },
      { call: "(() => { const c = new Counter(); c.up(); c.reset(); return c.value; })()", expect: 0 },
      { call: "(() => { const a = new Counter(); const b = new Counter(); a.up(); return b.value; })()", expect: 0 },
    ],
  }, {
    title: "Penghitung",
    prompt: "Buat class Counter dengan properti value yang mulai dari 0, method up() yang menambah 1, dan reset() yang mengembalikannya ke 0.",
    hint: "Ubah properti object lewat this.value.",
    tests: ["value awal 0", "Dua kali up() = 2", "reset() kembali ke 0", "Setiap object punya hitungan sendiri"],
  }, {
    title: "Counter",
    prompt: "Build a class Counter with a value property that starts at 0, an up() method that adds 1, and reset() that sets it back to 0.",
    hint: "Change the object's property through this.value.",
    tests: ["value starts at 0", "Two up() calls = 2", "reset() goes back to 0", "Each object counts on its own"],
  }),
  quiz("javascript-class-02", 0, {
    title: "Export dan import",
    prompt: "File `price.js` berisi `export function rupiah(n) {...}`. Cara memakainya di file lain adalah...",
    hint: "Export bernama diimpor dengan kurung kurawal.",
    options: [
      ["`import { rupiah } from \"./price.js\";`", "Betul. Nama di dalam kurung kurawal harus sama dengan yang diekspor."],
      ["`import rupiah from \"./price.js\";`", "Itu untuk export default."],
      ["`require rupiah from \"./price.js\";`", "Tidak ada sintaks seperti ini."],
      ["Tidak perlu apa-apa, fungsi langsung tersedia", "Setiap module punya ruang sendiri; harus diimpor."],
    ],
  }, {
    title: "Export and import",
    prompt: "The file `price.js` has `export function rupiah(n) {...}`. The way to use it in another file is...",
    hint: "Named exports are imported with curly braces.",
    options: [
      ["`import { rupiah } from \"./price.js\";`", "Right. The name in braces must match the export."],
      ["`import rupiah from \"./price.js\";`", "That's for a default export."],
      ["`require rupiah from \"./price.js\";`", "No such syntax exists."],
      ["Nothing, the function is just available", "Each module has its own scope; you must import."],
    ],
  }),
  arrange("javascript-loop-03", [
    "let cups = 0;",
    "for (const order of orders) {",
    "  if (order === \"habis\") break;",
    "  cups++;",
    "}",
    "console.log(cups);",
  ], {
    title: "Hitung sampai habis",
    prompt: "Susun program yang menghitung pesanan di array orders, tapi berhenti total begitu bertemu \"habis\".",
    hint: "Penghitung dibuat sebelum loop. Di dalam loop, cek dulu lalu break; kalau tidak, tambah. Cetak setelah loop selesai.",
    explain: "Penghitung harus ada sebelum loop, pengecekan break harus sebelum cups++ supaya \"habis\" tidak ikut dihitung, dan console.log di luar loop supaya hanya mencetak hasil akhir.",
  }, {
    title: "Count until sold out",
    prompt: "Arrange a program that counts orders in the orders array but stops completely once it meets \"habis\" (sold out).",
    hint: "The counter is created before the loop. Inside, check and break first; otherwise add. Print after the loop ends.",
    explain: "The counter must exist before the loop, the break check must come before cups++ so \"habis\" isn't counted, and console.log sits outside the loop so it prints only the final result.",
  }),
  arrange("javascript-async-03", [
    "async function loadMenu() {",
    "  try {",
    "    const res = await fetch(\"/api/menu\");",
    "    const menu = await res.json();",
    "    console.log(menu);",
    "  } catch (err) {",
    "    console.log(\"Gagal:\", err.message);",
    "  }",
    "}",
  ], {
    title: "Ambil menu dengan aman",
    prompt: "Susun fungsi async yang mengambil menu dari server, membaca JSON-nya, dan menangkap error kalau gagal.",
    hint: "async function di luar, try membungkus kedua await, catch menangkap error, lalu tutup kurung kurawal dari dalam ke luar.",
    explain: "fetch harus ditunggu dulu sebelum res.json() bisa dibaca, dan keduanya ada di dalam try supaya kegagalan jaringan atau JSON rusak sama-sama ditangkap catch.",
  }, {
    title: "Load the menu safely",
    prompt: "Arrange an async function that fetches the menu from the server, reads its JSON, and catches errors if it fails.",
    hint: "async function outside, try wraps both awaits, catch handles the error, then close the braces from inside out.",
    explain: "fetch must be awaited before res.json() can be read, and both sit inside try so a network failure or broken JSON is caught by catch either way.",
  }),
];
export default pack;

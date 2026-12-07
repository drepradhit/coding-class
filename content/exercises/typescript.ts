import { arrange, blank, challenge, quiz } from "@/lib/exercise-pack";

// typescript course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  // ── Module 1: Getting Started ──
  quiz("typescript-kenalan-03", 0, {
    title: "Kapan ketahuan?",
    prompt: "`function total(price: number, qty: number) { return price * qty; }` lalu kamu menulis `total(5000);`. Kapan kesalahan ini ketahuan?",
    hint: "TypeScript bekerja sebelum program dijalankan.",
    options: [
      ["Saat kamu mengetik, di editor, sebelum program dijalankan", "Betul. Editor langsung menandai `Expected 2 arguments, but got 1`."],
      ["Saat program berjalan di browser", "Itu cara JavaScript biasa, dan hasilnya hanya NaN tanpa pesan."],
      ["Tidak pernah, TypeScript hanya memeriksa tipe string", "TypeScript memeriksa jumlah dan tipe semua argumen."],
      ["Saat pengguna menekan tombol bayar", "Itu sudah terlambat. TypeScript bekerja jauh sebelumnya."],
    ],
  }, {
    title: "When is it caught?",
    prompt: "`function total(price: number, qty: number) { return price * qty; }` and then you write `total(5000);`. When is this mistake caught?",
    hint: "TypeScript works before the program runs.",
    options: [
      ["As you type, in the editor, before the program runs", "Right. The editor flags `Expected 2 arguments, but got 1` straight away."],
      ["When the program runs in the browser", "That's how plain JavaScript behaves, and you only get NaN with no message."],
      ["Never, TypeScript only checks strings", "TypeScript checks the count and type of every argument."],
      ["When a user taps the pay button", "That's far too late. TypeScript works long before."],
    ],
  }),
  quiz("typescript-setup-01", 3, {
    title: "Hanya memeriksa",
    prompt: "Proyekmu memakai Vite yang sudah menerjemahkan TypeScript sendiri. Kamu hanya ingin tsc mencari kesalahan tipe tanpa menulis file. Perintah mana?",
    hint: "Ada opsi yang artinya \"jangan keluarkan file\".",
    options: [
      ["`npx tsc --init`", "Itu membuat tsconfig.json, bukan memeriksa."],
      ["`npx tsc --watch`", "Itu tetap menulis file .js, hanya otomatis setiap disimpan."],
      ["`npx tsx app.ts`", "tsx menjalankan kode tanpa memeriksa tipe."],
      ["`npx tsc --noEmit`", "Betul. tsc memeriksa semua tipe, tapi tidak menulis file .js apa pun."],
    ],
  }, {
    title: "Check only",
    prompt: "Your project uses Vite, which already translates TypeScript. You only want tsc to find type errors without writing files. Which command?",
    hint: "There's an option meaning \"don't output files\".",
    options: [
      ["`npx tsc --init`", "That creates tsconfig.json; it doesn't check."],
      ["`npx tsc --watch`", "That still writes .js files, just automatically on save."],
      ["`npx tsx app.ts`", "tsx runs code without checking types."],
      ["`npx tsc --noEmit`", "Right. tsc checks every type but writes no .js files."],
    ],
  }),
  blank("typescript-setup-02", "{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"rootDir\": \"src\",\n    \"[[0]]\": \"dist\",\n    \"[[1]]\": true\n  }\n}", [["outDir"], ["strict"]], {
    title: "Atur tsconfig",
    prompt: "Tulis opsi untuk folder hasil kompilasi, lalu opsi yang menyalakan semua pemeriksaan ketat.",
    hint: "Kebalikan dari rootDir, lalu satu kata yang berarti \"ketat\".",
    explain: "`outDir` menentukan ke mana file .js ditulis. `strict: true` menyalakan pemeriksaan seperti null dan any tersembunyi, wajib untuk proyek baru.",
  }, {
    title: "Configure tsconfig",
    prompt: "Write the option for the compiled output folder, then the option that turns on every strict check.",
    hint: "The opposite of rootDir, then one word meaning \"strict\".",
    explain: "`outDir` decides where .js files are written. `strict: true` turns on checks such as null and hidden any, a must for new projects.",
  }),
  arrange("typescript-setup-03", [
    "mkdir kasir-warung",
    "cd kasir-warung",
    "npm init -y",
    "npm install --save-dev typescript",
    "npx tsc --init",
    "npx tsc",
    "node dist/app.js",
  ], {
    title: "Proyek dari nol",
    prompt: "Susun perintah terminal untuk membuat proyek TypeScript baru, mengompilasinya, lalu menjalankan hasilnya. Anggap `src/app.ts` sudah ditulis sebelum kompilasi.",
    hint: "Folder dulu, masuk ke folder, package.json, pasang TypeScript, tsconfig, kompilasi, jalankan.",
    explain: "npm init membuat package.json sebelum ada paket yang dipasang. tsc --init membutuhkan TypeScript yang sudah terpasang. Hasil kompilasi ada di dist, jadi yang dijalankan Node adalah dist/app.js.",
  }, {
    title: "A project from scratch",
    prompt: "Arrange the terminal commands to create a new TypeScript project, compile it, and run the result. Assume `src/app.ts` is written before compiling.",
    hint: "Folder first, enter it, package.json, install TypeScript, tsconfig, compile, run.",
    explain: "npm init creates package.json before any package is installed. tsc --init needs TypeScript installed. The compiled output lives in dist, so Node runs dist/app.js.",
  }),
  quiz("typescript-inferensi-01", 2, {
    title: "Tebakan untuk const",
    prompt: "`const cup = \"M\";` Tipe apa yang ditebak TypeScript untuk `cup`?",
    hint: "const tidak bisa diganti, jadi TypeScript memilih tipe paling sempit.",
    options: [
      ["`string`", "Itu tebakan untuk `let cup = \"M\"`, yang masih bisa diganti."],
      ["`any`", "TypeScript tahu persis isinya, jadi tidak perlu any."],
      ["`\"M\"`", "Betul. const tidak pernah berubah, jadi tipenya literal type \"M\"."],
      ["`char`", "TypeScript tidak punya tipe char. Satu huruf tetap string."],
    ],
  }, {
    title: "Inferring a const",
    prompt: "`const cup = \"M\";` What type does TypeScript infer for `cup`?",
    hint: "A const can't be reassigned, so TypeScript picks the narrowest type.",
    options: [
      ["`string`", "That's the inference for `let cup = \"M\"`, which can still change."],
      ["`any`", "TypeScript knows exactly what's in it, so no need for any."],
      ["`\"M\"`", "Right. A const never changes, so its type is the literal type \"M\"."],
      ["`char`", "TypeScript has no char type. One letter is still a string."],
    ],
  }),
  blank("typescript-inferensi-02", "function addToCart(item[[0]]) {\n  cart.push(item);\n}\n\nconst cart: [[1]] = [];", [[": string"], ["string[]", "Array<string>"]], {
    title: "Anotasi di tempat yang perlu",
    prompt: "Beri tipe string pada parameter `item`, lalu beri tipe array string pada `cart` yang masih kosong.",
    hint: "Parameter ditulis `nama: tipe`. Array string ditulis dengan tipe elemen lalu kurung siku.",
    explain: "Parameter fungsi dan array kosong tidak bisa ditebak, jadi butuh anotasi. Tanpa `: string`, strict mode menolak dengan TS7006.",
  }, {
    title: "Annotate where needed",
    prompt: "Give the `item` parameter the type string, then give the still-empty `cart` a string-array type.",
    hint: "Parameters are written `name: type`. A string array is the element type followed by square brackets.",
    explain: "Function parameters and empty arrays can't be inferred, so they need annotations. Without `: string`, strict mode rejects it with TS7006.",
  }),
  arrange("typescript-inferensi-03", [
    "const prices: number[] = [];",
    "prices.push(12000);",
    "prices.push(8000);",
    "function sum(list: number[]): number {",
    "  return list.reduce((acc, p) => acc + p, 0);",
    "}",
    "const total = sum(prices);",
    "console.log(`Total: Rp${total}`);",
  ], {
    title: "Total belanja bertipe",
    prompt: "Susun kode dengan urutan ini: buat array harga kosong bertipe, isi dua harga, tulis fungsi `sum`, lalu hitung dan cetak totalnya.",
    hint: "Array harus ada sebelum diisi. Fungsi harus selesai ditulis sebelum dipanggil di `const total`.",
    explain: "Array kosong dan parameter fungsi diberi anotasi, sedangkan `total` cukup ditebak sebagai number dari hasil `sum`.",
  }, {
    title: "A typed shopping total",
    prompt: "Arrange the code in this order: create an empty typed price array, add two prices, write a `sum` function, then compute and print the total.",
    hint: "The array must exist before it's filled. The function must be fully written before `const total` calls it.",
    explain: "The empty array and the function parameter are annotated, while `total` is simply inferred as number from `sum`'s result.",
  }),

  // ── Module 2: Basic Types ──
  blank("typescript-tipe-02", "const shop: [[0]] = \"Warung Bu Sari\";\nconst isOpen: [[1]] = true;\nlet promo: string | [[2]] = null;", [["string"], ["boolean"], ["null"]], {
    title: "Tipe primitif",
    prompt: "Tulis tipe untuk nama warung dan status buka, lalu lengkapi tipe promo yang boleh kosong.",
    hint: "Teks, benar/salah, lalu tipe untuk nilai kosong yang disengaja. Semua huruf kecil.",
    explain: "`string` dan `boolean` ditulis huruf kecil. Di strict mode, `null` tidak boleh masuk ke string, jadi promo yang boleh kosong ditulis `string | null`.",
  }, {
    title: "Primitive types",
    prompt: "Write the types for the shop name and the open status, then complete the type of a promo that may be empty.",
    hint: "Text, true/false, then the type for a deliberately empty value. All lowercase.",
    explain: "`string` and `boolean` are lowercase. In strict mode `null` can't go into a string, so a promo that may be empty is `string | null`.",
  }),
  quiz("typescript-tipe-03", 0, {
    title: "Bahaya any",
    prompt: "`let data: any = 5;` lalu `data.toUpperCase();`. Apa yang terjadi?",
    hint: "any mematikan semua pemeriksaan.",
    options: [
      ["Lolos pemeriksaan, lalu error saat program berjalan", "Betul. TypeScript diam, lalu JavaScript melempar TypeError karena angka tidak punya toUpperCase."],
      ["Ditolak TypeScript dengan TS2339", "Itu terjadi kalau tipenya number. Dengan any, tidak ada pemeriksaan."],
      ["Menghasilkan \"5\"", "Angka tidak punya method toUpperCase."],
      ["TypeScript otomatis mengubah 5 menjadi string", "TypeScript tidak pernah mengubah nilai."],
    ],
  }, {
    title: "The danger of any",
    prompt: "`let data: any = 5;` then `data.toUpperCase();`. What happens?",
    hint: "any turns every check off.",
    options: [
      ["It passes the check, then errors while the program runs", "Right. TypeScript stays quiet, then JavaScript throws a TypeError because numbers have no toUpperCase."],
      ["TypeScript rejects it with TS2339", "That happens when the type is number. With any there's no checking."],
      ["It gives \"5\"", "Numbers don't have a toUpperCase method."],
      ["TypeScript converts 5 to a string automatically", "TypeScript never changes values."],
    ],
  }),
  quiz("typescript-array-02", 2, {
    title: "Rak yang dikunci",
    prompt: "`const sizes: readonly string[] = [\"S\", \"M\", \"L\"];`. Baris mana yang ditolak TypeScript?",
    hint: "readonly menghapus method yang mengubah isi array itu sendiri.",
    options: [
      ["`sizes.map((s) => s.toLowerCase())`", "Boleh. map membuat array baru, tidak mengubah sizes."],
      ["`sizes.includes(\"M\")`", "Boleh. includes hanya membaca."],
      ["`sizes.push(\"XL\")`", "Betul, ditolak. push mengubah isi array, jadi tidak ada di tipe readonly."],
      ["`sizes.slice(0, 2)`", "Boleh. slice membuat salinan."],
    ],
  }, {
    title: "A locked shelf",
    prompt: "`const sizes: readonly string[] = [\"S\", \"M\", \"L\"];`. Which line does TypeScript reject?",
    hint: "readonly removes the methods that change the array itself.",
    options: [
      ["`sizes.map((s) => s.toLowerCase())`", "Allowed. map makes a new array; sizes is unchanged."],
      ["`sizes.includes(\"M\")`", "Allowed. includes only reads."],
      ["`sizes.push(\"XL\")`", "Right, rejected. push changes the array, so it's missing from the readonly type."],
      ["`sizes.slice(0, 2)`", "Allowed. slice makes a copy."],
    ],
  }),
  quiz("typescript-array-03", 1, {
    title: "Kurung yang penting",
    prompt: "Kamu ingin satu array yang isinya boleh string atau number, seperti `[\"Rani\", 17]`. Tipe mana yang benar?",
    hint: "Tanpa kurung, `[]` hanya menempel ke tipe terakhir.",
    options: [
      ["`string | number[]`", "Itu berarti sebuah string, atau array angka. Bukan array campuran."],
      ["`(string | number)[]`", "Betul. Kurung membuat `[]` berlaku untuk seluruh union."],
      ["`[string, number][]`", "Itu array berisi banyak tuple, seperti `[[\"Rani\", 17]]`."],
      ["`string[] | number[]`", "Itu array string saja atau array angka saja, tidak boleh campur."],
    ],
  }, {
    title: "Parentheses matter",
    prompt: "You want one array whose items may be strings or numbers, like `[\"Rani\", 17]`. Which type is right?",
    hint: "Without parentheses, `[]` only sticks to the last type.",
    options: [
      ["`string | number[]`", "That means a string, or an array of numbers. Not a mixed array."],
      ["`(string | number)[]`", "Right. The parentheses make `[]` apply to the whole union."],
      ["`[string, number][]`", "That's an array of many tuples, like `[[\"Rani\", 17]]`."],
      ["`string[] | number[]`", "That's all strings or all numbers; no mixing."],
    ],
  }),
  quiz("typescript-objek-01", 3, {
    title: "Objek yang lolos",
    prompt: "`type MenuItem = { name: string; price: number; note?: string }`. Objek mana yang diterima sebagai `MenuItem`?",
    hint: "Properti wajib harus ada dengan tipe yang benar, dan tidak boleh ada properti asing.",
    options: [
      ["`{ name: \"Kopi\" }`", "`price` wajib dan belum ada."],
      ["`{ name: \"Kopi\", price: \"8000\" }`", "`price` harus number, bukan string."],
      ["`{ name: \"Kopi\", price: 8000, stok: 5 }`", "`stok` tidak dikenal di MenuItem, jadi ditolak (TS2353)."],
      ["`{ name: \"Kopi\", price: 8000 }`", "Betul. `note` opsional, dua properti wajib sudah ada dengan tipe yang benar."],
    ],
  }, {
    title: "The object that passes",
    prompt: "`type MenuItem = { name: string; price: number; note?: string }`. Which object is accepted as a `MenuItem`?",
    hint: "Required properties must be present with the right type, and no unknown properties are allowed.",
    options: [
      ["`{ name: \"Kopi\" }`", "`price` is required and missing."],
      ["`{ name: \"Kopi\", price: \"8000\" }`", "`price` must be a number, not a string."],
      ["`{ name: \"Kopi\", price: 8000, stok: 5 }`", "`stok` isn't known in MenuItem, so it's rejected (TS2353)."],
      ["`{ name: \"Kopi\", price: 8000 }`", "Right. `note` is optional and both required properties are present with the right types."],
    ],
  }),
  blank("typescript-objek-02", "[[0]] Order = {\n  readonly id: number;\n  total: number;\n  note[[1]]: string;\n};", [["type"], ["?"]], {
    title: "Beri nama bentuknya",
    prompt: "Jadikan bentuk ini sebuah type alias bernama `Order`, lalu buat `note` opsional.",
    hint: "Kata kunci untuk alias tipe, lalu tanda yang berarti \"boleh tidak ada\".",
    explain: "`type Order = { ... }` memberi nama pada bentuk objek. `note?: string` membuat note boleh dilewati, dan tipenya menjadi `string | undefined`.",
  }, {
    title: "Name the shape",
    prompt: "Turn this shape into a type alias named `Order`, then make `note` optional.",
    hint: "The keyword for a type alias, then the mark meaning \"may be missing\".",
    explain: "`type Order = { ... }` names an object shape. `note?: string` lets note be skipped, and its type becomes `string | undefined`.",
  }),
  quiz("typescript-objek-03", 1, {
    title: "readonly saat berjalan",
    prompt: "`type Order = { readonly id: number }`. Kode JavaScript hasil kompilasi menjalankan `order.id = 99`. Apa yang terjadi saat program berjalan?",
    hint: "Semua tipe dihapus saat kompilasi, termasuk readonly.",
    options: [
      ["Program melempar error \"read-only property\"", "Pesan itu hanya muncul saat pemeriksaan TypeScript, bukan saat berjalan."],
      ["id berubah menjadi 99", "Betul. readonly hanya dicek TypeScript. Untuk kunci saat berjalan, pakai Object.freeze."],
      ["id tetap nilai lama tanpa pesan", "Tanpa Object.freeze, JavaScript tidak mencegah perubahan."],
      ["Kompilasi gagal total", "tsc tetap menulis file .js walau ada error tipe, kecuali noEmitOnError dinyalakan."],
    ],
  }, {
    title: "readonly at runtime",
    prompt: "`type Order = { readonly id: number }`. The compiled JavaScript runs `order.id = 99`. What happens while the program runs?",
    hint: "Every type is erased at compile time, readonly included.",
    options: [
      ["The program throws a \"read-only property\" error", "That message only appears during TypeScript's check, not at runtime."],
      ["id becomes 99", "Right. readonly is only checked by TypeScript. For a runtime lock, use Object.freeze."],
      ["id silently keeps the old value", "Without Object.freeze, JavaScript doesn't block the change."],
      ["Compilation fails completely", "tsc still writes .js even with type errors, unless noEmitOnError is on."],
    ],
  }),
  arrange("typescript-interface-03", [
    "interface Product {",
    "  id: number;",
    "  name: string;",
    "  price: number;",
    "}",
    "interface Drink extends Product {",
    "  size: \"S\" | \"M\" | \"L\";",
    "}",
    "const kopiSusu: Drink = { id: 1, name: \"Kopi Susu\", price: 18000, size: \"M\" };",
  ], {
    title: "Menu kedai kopi",
    prompt: "Susun interface `Product`, interface `Drink` yang mewarisinya, lalu objek `kopiSusu` bertipe `Drink`.",
    hint: "Interface induk ditulis lengkap dulu, lalu turunannya, terakhir objeknya.",
    explain: "`Drink extends Product` mewarisi id, name, dan price, lalu menambah size. Objek kopiSusu wajib punya keempatnya.",
  }, {
    title: "Coffee shop menu",
    prompt: "Arrange the `Product` interface, a `Drink` interface that inherits it, then a `kopiSusu` object typed as `Drink`.",
    hint: "Write the parent interface in full first, then the child, and the object last.",
    explain: "`Drink extends Product` inherits id, name and price, then adds size. The kopiSusu object must have all four.",
  }),

  // ── Module 3: Unions and Narrowing ──
  quiz("typescript-pilihan-01", 1, {
    title: "Salah ketik status",
    prompt: "`type OrderStatus = \"baru\" | \"dimasak\" | \"selesai\";` lalu `let s: OrderStatus = \"seleseai\";`. Apa kata TypeScript?",
    hint: "Literal union hanya menerima nilai yang persis ada di daftar.",
    options: [
      ["Lolos, karena \"seleseai\" tetap string", "OrderStatus bukan string biasa, hanya tiga teks itu yang sah."],
      ["Error: Type '\"seleseai\"' is not assignable to type 'OrderStatus'", "Betul. Satu huruf salah pun langsung ditolak, sebelum program berjalan."],
      ["TypeScript memperbaikinya otomatis menjadi \"selesai\"", "TypeScript tidak pernah mengubah kodemu."],
      ["Error hanya muncul saat status dibandingkan", "Kesalahannya sudah ketahuan saat nilai dimasukkan."],
    ],
  }, {
    title: "A status typo",
    prompt: "`type OrderStatus = \"baru\" | \"dimasak\" | \"selesai\";` then `let s: OrderStatus = \"seleseai\";`. What does TypeScript say?",
    hint: "A literal union only accepts values that are exactly in the list.",
    options: [
      ["It passes, since \"seleseai\" is still a string", "OrderStatus isn't a plain string; only those three texts are valid."],
      ["Error: Type '\"seleseai\"' is not assignable to type 'OrderStatus'", "Right. Even a one-letter mistake is rejected before the program runs."],
      ["TypeScript fixes it to \"selesai\" automatically", "TypeScript never changes your code."],
      ["The error only appears when the status is compared", "The mistake is caught as soon as the value is assigned."],
    ],
  }),
  blank("typescript-pilihan-02", "type Size = \"S\" [[0]] \"M\" [[1]] \"L\";\n\nfunction sizePrice(size: [[2]]): number {\n  if (size === \"S\") return 15000;\n  if (size === \"M\") return 18000;\n  return 22000;\n}", [["|"], ["|"], ["Size"]], {
    title: "Ukuran gelas",
    prompt: "Gabungkan tiga ukuran menjadi satu tipe, lalu pakai tipe itu untuk parameter `size`.",
    hint: "Tanda yang berarti \"atau\" di antara tipe, lalu nama tipe yang baru dibuat.",
    explain: "`\"S\" | \"M\" | \"L\"` adalah literal union. Dengan `size: Size`, panggilan `sizePrice(\"XL\")` langsung ditolak.",
  }, {
    title: "Cup sizes",
    prompt: "Join the three sizes into one type, then use that type for the `size` parameter.",
    hint: "The sign meaning \"or\" between types, then the name of the type you just made.",
    explain: "`\"S\" | \"M\" | \"L\"` is a literal union. With `size: Size`, the call `sizePrice(\"XL\")` is rejected at once.",
  }),
  quiz("typescript-pilihan-03", 3, {
    title: "Yang dimiliki semua",
    prompt: "`function show(v: string | number) { ... }`. Tanpa pengecekan apa pun, baris mana yang diterima TypeScript?",
    hint: "Pada union, kamu hanya boleh memakai yang dimiliki setiap anggotanya.",
    options: [
      ["`v.toUpperCase()`", "number tidak punya toUpperCase."],
      ["`v.toFixed(2)`", "string tidak punya toFixed."],
      ["`v.length`", "number tidak punya length."],
      ["`v.toString()`", "Betul. string dan number sama-sama punya toString, jadi aman untuk kedua kemungkinan."],
    ],
  }, {
    title: "What they all share",
    prompt: "`function show(v: string | number) { ... }`. Without any checks, which line does TypeScript accept?",
    hint: "On a union, you may only use what every member has.",
    options: [
      ["`v.toUpperCase()`", "number has no toUpperCase."],
      ["`v.toFixed(2)`", "string has no toFixed."],
      ["`v.length`", "number has no length."],
      ["`v.toString()`", "Right. string and number both have toString, so it's safe for either case."],
    ],
  }),
  blank("typescript-narrow-02", "type Cash = { paid: number };\ntype Qris = { code: string };\n\nfunction receipt(p: Cash | Qris, at: Date | string) {\n  if (\"paid\" [[0]] p) console.log(\"Tunai \" + p.paid);\n  if (at [[1]] Date) console.log(at.toLocaleDateString(\"id-ID\"));\n}", [["in"], ["instanceof"]], {
    title: "Dua alat narrowing",
    prompt: "Periksa apakah objek `p` punya properti `paid`, lalu periksa apakah `at` dibuat dari class `Date`.",
    hint: "Operator untuk mengecek keberadaan properti, lalu operator untuk mengecek asal class.",
    explain: "`\"paid\" in p` mempersempit p menjadi Cash. `at instanceof Date` mempersempit at menjadi Date. Keduanya JavaScript biasa yang tetap ada saat program berjalan.",
  }, {
    title: "Two narrowing tools",
    prompt: "Check whether object `p` has a `paid` property, then check whether `at` was made from the `Date` class.",
    hint: "The operator that checks a property exists, then the operator that checks a class.",
    explain: "`\"paid\" in p` narrows p to Cash. `at instanceof Date` narrows at to Date. Both are plain JavaScript that remains at runtime.",
  }),
  challenge("typescript-narrow-03", "js", {
    starter: "// value may be a number, a string, a boolean, or null\nfunction label(value) {\n  // narrow with typeof and return the right text\n}",
    solution: "function label(value) {\n  if (typeof value === \"number\") return \"angka: \" + value;\n  if (typeof value === \"string\") return \"teks: \" + value;\n  if (typeof value === \"boolean\") return value ? \"ya\" : \"tidak\";\n  return \"kosong\";\n}",
    checks: [
      { call: "label(5)", expect: "angka: 5" },
      { call: "label(\"kopi\")", expect: "teks: kopi" },
      { call: "label(true)", expect: "ya" },
      { call: "label(false)", expect: "tidak" },
      { call: "label(null)", expect: "kosong" },
    ],
  }, {
    title: "Label untuk setiap tipe",
    prompt: "Di TypeScript, parameternya bertipe `number | string | boolean | null`. Tulis versi JavaScript-nya: label(value) mengembalikan \"angka: 5\" untuk angka, \"teks: kopi\" untuk string, \"ya\" atau \"tidak\" untuk boolean, dan \"kosong\" untuk null.",
    hint: "Cek `typeof value` untuk number, string, dan boolean satu per satu. Yang tersisa pasti null.",
    tests: ["label(5) = \"angka: 5\"", "label(\"kopi\") = \"teks: kopi\"", "label(true) = \"ya\"", "label(false) = \"tidak\"", "label(null) = \"kosong\""],
  }, {
    title: "A label for each type",
    prompt: "In TypeScript the parameter is `number | string | boolean | null`. Write the JavaScript version: label(value) returns \"angka: 5\" for numbers, \"teks: kopi\" for strings, \"ya\" or \"tidak\" for booleans, and \"kosong\" for null.",
    hint: "Check `typeof value` for number, string and boolean one at a time. What's left must be null.",
    tests: ["label(5) = \"angka: 5\"", "label(\"kopi\") = \"teks: kopi\"", "label(true) = \"ya\"", "label(false) = \"tidak\"", "label(null) = \"kosong\""],
  }),
  quiz("typescript-enum-01", 2, {
    title: "Enum saat berjalan",
    prompt: "Apa yang membedakan `enum Status { Baru = \"baru\" }` dari `type Status = \"baru\"`?",
    hint: "Pikirkan apa yang tersisa setelah kompilasi.",
    options: [
      ["Tidak ada bedanya, keduanya dihapus saat kompilasi", "type memang dihapus, tapi enum tidak."],
      ["enum hanya boleh berisi angka", "enum boleh berisi string, seperti contoh ini."],
      ["enum menghasilkan objek JavaScript sungguhan, type dihapus seluruhnya", "Betul. Karena itu enum bisa di-loop saat program berjalan, tapi juga menambah kode hasil kompilasi."],
      ["type tidak bisa dipakai untuk parameter fungsi", "type bisa dipakai di mana saja tipe dibutuhkan."],
    ],
  }, {
    title: "Enums at runtime",
    prompt: "What sets `enum Status { Baru = \"baru\" }` apart from `type Status = \"baru\"`?",
    hint: "Think about what's left after compiling.",
    options: [
      ["Nothing, both are erased when compiling", "The type is erased, but the enum isn't."],
      ["An enum may only hold numbers", "Enums can hold strings, as in this example."],
      ["The enum produces a real JavaScript object; the type is erased entirely", "Right. That's why an enum can be looped over at runtime, but it also adds compiled code."],
      ["A type can't be used for function parameters", "A type can be used anywhere a type is needed."],
    ],
  }),
  quiz("typescript-never-01", 0, {
    title: "Kasus yang terlupa",
    prompt: "Union `Payment` punya tiga method: tunai, qris, transfer. `switch` hanya menangani tunai dan qris, lalu `default: const x: never = p.method;`. Apa yang terjadi?",
    hint: "Setelah dua case, sisa tipe di default belum kosong.",
    options: [
      ["Error: Type '\"transfer\"' is not assignable to type 'never'", "Betul. Sisa tipenya \"transfer\", bukan never, jadi TypeScript menunjuk kasus yang lupa ditangani."],
      ["Lolos, default menangkap semuanya", "Justru baris never itu yang memaksa semua kasus ditangani."],
      ["Error saat program berjalan ketika transfer dipakai", "Kesalahannya ketahuan sebelum program berjalan."],
      ["TypeScript menambahkan case transfer otomatis", "TypeScript tidak pernah menulis kode untukmu."],
    ],
  }, {
    title: "A forgotten case",
    prompt: "The `Payment` union has three methods: tunai, qris, transfer. A `switch` handles only tunai and qris, then `default: const x: never = p.method;`. What happens?",
    hint: "After two cases, the type left in default isn't empty yet.",
    options: [
      ["Error: Type '\"transfer\"' is not assignable to type 'never'", "Right. The leftover type is \"transfer\", not never, so TypeScript points at the unhandled case."],
      ["It passes, default catches everything", "That never line is exactly what forces every case to be handled."],
      ["A runtime error when transfer is used", "The mistake is caught before the program runs."],
      ["TypeScript adds the transfer case automatically", "TypeScript never writes code for you."],
    ],
  }),

  // ── Module 4: Functions ──
  blank("typescript-fungsi-03", "type PriceRule = ([[0]]: number) => [[1]];\n\nconst halfPrice: PriceRule = (p) => p / 2;\nconst plusPacking: PriceRule = (p) => p + 2000;", [["price", "p", "amount"], ["number"]], {
    title: "Tipe untuk aturan harga",
    prompt: "Lengkapi tipe fungsi `PriceRule`: menerima satu harga bertipe number dan mengembalikan harga baru.",
    hint: "Tipe fungsi ditulis seperti arrow function. Beri nama parameternya, lalu tipe hasilnya setelah `=>`.",
    explain: "`(price: number) => number` adalah tipe fungsi. Karena halfPrice diberi tipe PriceRule, parameter `p` otomatis bertipe number tanpa ditulis.",
  }, {
    title: "A type for price rules",
    prompt: "Complete the function type `PriceRule`: it takes one price of type number and returns a new price.",
    hint: "A function type looks like an arrow function. Name the parameter, then put the return type after `=>`.",
    explain: "`(price: number) => number` is a function type. Because halfPrice is typed PriceRule, its parameter `p` is a number without writing it.",
  }),
  quiz("typescript-fungsi-04", 2, {
    title: "Hasil fungsi async",
    prompt: "`async function getStock(item: string) { return 12; }`. Apa tipe hasil fungsi ini?",
    hint: "Fungsi async selalu membungkus hasilnya.",
    options: [
      ["`number`", "Itu tipe nilai setelah di-await, bukan tipe hasil fungsinya."],
      ["`void`", "Fungsi ini mengembalikan 12, jadi bukan void."],
      ["`Promise<number>`", "Betul. Fungsi async selalu mengembalikan Promise. `await getStock(\"kopi\")` baru menghasilkan number."],
      ["`async number`", "Itu bukan tipe yang sah di TypeScript."],
    ],
  }, {
    title: "An async result",
    prompt: "`async function getStock(item: string) { return 12; }`. What is this function's return type?",
    hint: "An async function always wraps its result.",
    options: [
      ["`number`", "That's the type after awaiting, not the function's return type."],
      ["`void`", "It returns 12, so it isn't void."],
      ["`Promise<number>`", "Right. Async functions always return a Promise. Only `await getStock(\"kopi\")` gives a number."],
      ["`async number`", "That's not a valid type in TypeScript."],
    ],
  }),
  blank("typescript-param-02", "function order(item: string, qty [[0]] 1): string {\n  return `${qty}x ${item}`;\n}\n\nfunction sum([[1]]prices: number[]): number {\n  return prices.reduce((t, p) => t + p, 0);\n}", [["="], ["..."]], {
    title: "Default dan rest",
    prompt: "Beri `qty` nilai bawaan 1, lalu jadikan `prices` rest parameter yang menampung harga sebanyak apa pun.",
    hint: "Tanda untuk memberi nilai, lalu tiga titik.",
    explain: "`qty = 1` membuat qty boleh dilewati dan tipenya ditebak number. `...prices: number[]` mengumpulkan semua argumen menjadi array, jadi `sum(5000, 12000, 3500)` sah.",
  }, {
    title: "Default and rest",
    prompt: "Give `qty` a default value of 1, then make `prices` a rest parameter that holds any number of prices.",
    hint: "The sign for assigning a value, then three dots.",
    explain: "`qty = 1` lets qty be skipped and infers it as number. `...prices: number[]` gathers every argument into an array, so `sum(5000, 12000, 3500)` is valid.",
  }),
  challenge("typescript-param-03", "js", {
    starter: "// TypeScript: function orderTotal(price: number, qty = 1, discount = 0): number\nfunction orderTotal(price, qty, discount) {\n  // give qty and discount default values\n}",
    solution: "function orderTotal(price, qty = 1, discount = 0) {\n  return price * qty - discount;\n}",
    checks: [
      { call: "orderTotal(18000)", expect: 18000 },
      { call: "orderTotal(18000, 3)", expect: 54000 },
      { call: "orderTotal(18000, 2, 6000)", expect: 30000 },
      { call: "orderTotal(5000, undefined, 1000)", expect: 4000 },
    ],
  }, {
    title: "Total pesanan",
    prompt: "Tulis orderTotal(price, qty, discount) yang mengembalikan price × qty dikurangi discount. qty bawaannya 1 dan discount bawaannya 0.",
    hint: "Tulis nilai default langsung di daftar parameter: `qty = 1`.",
    tests: ["orderTotal(18000) = 18000", "orderTotal(18000, 3) = 54000", "orderTotal(18000, 2, 6000) = 30000", "undefined memakai default qty"],
  }, {
    title: "Order total",
    prompt: "Write orderTotal(price, qty, discount) that returns price × qty minus discount. qty defaults to 1 and discount defaults to 0.",
    hint: "Write the default values right in the parameter list: `qty = 1`.",
    tests: ["orderTotal(18000) = 18000", "orderTotal(18000, 3) = 54000", "orderTotal(18000, 2, 6000) = 30000", "undefined uses the default qty"],
  }),

  quiz("typescript-kenalan-01", 2, {
    title: "Ke mana tipe-tipenya?",
    prompt: "Kamu menulis `const price: number = 18000;` lalu menjalankan `tsc`. Seperti apa baris itu di file `.js` hasilnya?",
    hint: "Browser dan Node hanya mengerti JavaScript biasa.",
    options: [
      ["`const price: number = 18000;`", "Browser tidak mengerti `: number`, jadi tidak mungkin dibiarkan."],
      ["`const price = Number(18000);`", "TypeScript tidak menambah pengecekan saat program berjalan."],
      ["`const price = 18000;`", "Betul. Tipe hanya dipakai saat pengecekan, lalu dihapus. Hasilnya JavaScript biasa."],
      ["Baris itu dihapus", "Nilainya tetap dibutuhkan, hanya tipenya yang hilang."],
    ],
  }, {
    title: "Where do the types go?",
    prompt: "You write `const price: number = 18000;` and run `tsc`. What does that line look like in the output `.js` file?",
    hint: "Browsers and Node only understand plain JavaScript.",
    options: [
      ["`const price: number = 18000;`", "Browsers don't understand `: number`, so it can't stay."],
      ["`const price = Number(18000);`", "TypeScript doesn't add runtime checks."],
      ["`const price = 18000;`", "Right. Types are used for checking, then erased. The output is plain JavaScript."],
      ["The line is removed", "The value is still needed; only the type disappears."],
    ],
  }),
  blank("typescript-kenalan-02", "let username[[0]] string = \"rani\";\nlet level: [[1]] = 3;\nlet isOnline: boolean = true;", [[":"], ["number"]], {
    title: "Tulis anotasi tipe",
    prompt: "Beri tipe pada `username`, lalu tulis tipe yang tepat untuk `level`.",
    hint: "Tanda pemisah antara nama dan tipe, lalu tipe angka di TypeScript.",
    explain: "Anotasi tipe ditulis `nama: tipe`. TypeScript hanya punya satu tipe angka, `number`, untuk bilangan bulat maupun pecahan.",
  }, {
    title: "Write type annotations",
    prompt: "Give `username` a type, then write the right type for `level`.",
    hint: "The separator between a name and its type, then TypeScript's number type.",
    explain: "Annotations are written `name: type`. TypeScript has one number type, `number`, for whole numbers and decimals alike.",
  }),

  quiz("typescript-tipe-01", 1, {
    title: "any atau unknown?",
    prompt: "`const data: unknown = JSON.parse(text);` lalu `data.name.toUpperCase();`. Apa kata TypeScript?",
    hint: "unknown adalah versi aman dari any.",
    options: [
      ["Lolos, unknown sama dengan any", "Bedanya justru di sini: unknown tidak boleh dipakai sebelum dicek."],
      ["Error: 'data' is of type 'unknown'", "Betul. Kamu harus memeriksa bentuk datanya dulu (narrowing) sebelum mengakses propertinya."],
      ["Error hanya saat program berjalan", "Pengecekan tipe terjadi sebelum program berjalan."],
      ["TypeScript otomatis menebak ada properti name", "TypeScript tidak tahu isi JSON dari luar."],
    ],
  }, {
    title: "any or unknown?",
    prompt: "`const data: unknown = JSON.parse(text);` then `data.name.toUpperCase();`. What does TypeScript say?",
    hint: "unknown is the safe version of any.",
    options: [
      ["It passes; unknown equals any", "That's exactly the difference: unknown can't be used before it's checked."],
      ["Error: 'data' is of type 'unknown'", "Right. You must check the data's shape first (narrowing) before reading properties."],
      ["An error only at runtime", "Type checking happens before the program runs."],
      ["TypeScript guesses there's a name property", "TypeScript can't know what outside JSON holds."],
    ],
  }),
  blank("typescript-array-01", "const scores: [[0]][] = [90, 75, 82];\nconst player: [string, [[1]]] = [\"Rani\", 3];", [["number"], ["number"]], {
    title: "Array dan tuple",
    prompt: "Beri tipe array angka untuk `scores`, lalu lengkapi tuple berisi nama dan level.",
    hint: "Tipe elemen ditulis sebelum `[]`. Tuple menulis tipe setiap posisi.",
    explain: "`number[]` berarti array berisi angka, panjangnya bebas. Tuple `[string, number]` panjangnya pasti dan tipe setiap posisinya tetap.",
  }, {
    title: "Arrays and tuples",
    prompt: "Type `scores` as an array of numbers, then complete the tuple holding a name and a level.",
    hint: "The element type goes before `[]`. A tuple lists the type of each position.",
    explain: "`number[]` is an array of numbers of any length. The tuple `[string, number]` has a fixed length and a fixed type per position.",
  }),

  quiz("typescript-fungsi-01", 3, {
    title: "Parameter opsional",
    prompt: "`function greet(name: string, title?: string) {...}`. Panggilan mana yang ditolak TypeScript?",
    hint: "Tanda `?` membuat parameter boleh dilewati, tapi tipenya tetap dijaga.",
    options: [
      ["`greet(\"Rani\")`", "Boleh. `title` opsional."],
      ["`greet(\"Rani\", \"Bu\")`", "Boleh. Keduanya string."],
      ["`greet(\"Rani\", undefined)`", "Boleh. Parameter opsional bertipe `string | undefined`."],
      ["`greet(\"Rani\", 2)`", "Betul, ini ditolak. 2 bukan string, jadi tidak cocok dengan `title`."],
    ],
  }, {
    title: "Optional parameters",
    prompt: "`function greet(name: string, title?: string) {...}`. Which call does TypeScript reject?",
    hint: "`?` lets a parameter be skipped, but its type is still guarded.",
    options: [
      ["`greet(\"Rani\")`", "Allowed. `title` is optional."],
      ["`greet(\"Rani\", \"Ms\")`", "Allowed. Both are strings."],
      ["`greet(\"Rani\", undefined)`", "Allowed. An optional parameter is `string | undefined`."],
      ["`greet(\"Rani\", 2)`", "Right, this is rejected. 2 isn't a string, so it doesn't fit `title`."],
    ],
  }),
  blank("typescript-fungsi-02", "function total(prices: number[]): [[0]] {\n  return prices.reduce((sum, p) => sum + p, 0);\n}\n\nfunction log(message: string): [[1]] {\n  console.log(message);\n}", [["number"], ["void"]], {
    title: "Tipe hasil fungsi",
    prompt: "Tulis tipe hasil untuk fungsi yang mengembalikan jumlah, dan untuk fungsi yang tidak mengembalikan apa-apa.",
    hint: "Jumlah harga adalah angka. Fungsi tanpa return memakai tipe \"kosong\".",
    explain: "Menulis tipe hasil membuat TypeScript memeriksa setiap `return`. `void` artinya pemanggil tidak boleh mengandalkan nilai dari fungsi itu.",
  }, {
    title: "Return types",
    prompt: "Write the return type for the function that returns a sum, and for the one that returns nothing.",
    hint: "A sum of prices is a number. A function with no return uses the \"empty\" type.",
    explain: "Writing return types makes TypeScript check every `return`. `void` means callers shouldn't rely on a value from that function.",
  }),

  quiz("typescript-interface-01", 0, {
    title: "Properti yang kurang",
    prompt: "`interface User { name: string; email: string; age?: number }`. Objek mana yang lolos sebagai `User`?",
    hint: "Properti tanpa `?` wajib ada; yang pakai `?` boleh tidak ada.",
    options: [
      ["`{ name: \"Rani\", email: \"r@mail.id\" }`", "Betul. `age` opsional, dan dua properti wajib sudah ada."],
      ["`{ name: \"Rani\" }`", "`email` wajib dan belum ada."],
      ["`{ name: \"Rani\", email: \"r@mail.id\", age: \"17\" }`", "`age` harus number, bukan string."],
      ["`{ email: \"r@mail.id\", age: 17 }`", "`name` wajib dan belum ada."],
    ],
  }, {
    title: "A missing property",
    prompt: "`interface User { name: string; email: string; age?: number }`. Which object passes as a `User`?",
    hint: "Properties without `?` are required; those with `?` may be missing.",
    options: [
      ["`{ name: \"Rani\", email: \"r@mail.id\" }`", "Right. `age` is optional and both required properties are there."],
      ["`{ name: \"Rani\" }`", "`email` is required and missing."],
      ["`{ name: \"Rani\", email: \"r@mail.id\", age: \"17\" }`", "`age` must be a number, not a string."],
      ["`{ email: \"r@mail.id\", age: 17 }`", "`name` is required and missing."],
    ],
  }),
  blank("typescript-interface-02", "interface Product {\n  [[0]] id: number;\n  name: string;\n  price: number;\n}\n\ninterface Drink [[1]] Product {\n  size: \"S\" | \"M\" | \"L\";\n}", [["readonly"], ["extends"]], {
    title: "Kunci dan turunkan",
    prompt: "Buat `id` tidak bisa diubah setelah dibuat, lalu buat `Drink` yang mewarisi semua properti `Product`.",
    hint: "Kata kunci \"hanya baca\", lalu kata kunci pewarisan interface.",
    explain: "`readonly` membuat TypeScript menolak `product.id = 5`. `extends` membuat `Drink` punya id, name, price, ditambah size.",
  }, {
    title: "Lock and extend",
    prompt: "Make `id` unchangeable after creation, then make `Drink` inherit every `Product` property.",
    hint: "The \"read only\" keyword, then the interface inheritance keyword.",
    explain: "`readonly` makes TypeScript reject `product.id = 5`. `extends` gives `Drink` id, name, price, plus size.",
  }),

  quiz("typescript-union-01", 2, {
    title: "Menyempitkan tipe",
    prompt: "`function format(v: string | number) { ... }`. Di dalam `if (typeof v === \"number\") { ... }`, tipe `v` adalah...",
    hint: "TypeScript membaca pengecekan `typeof` dan mempersempit tipenya.",
    options: [
      ["`string | number`", "Di dalam if itu, kemungkinan string sudah tersingkir."],
      ["`string`", "Kebalikannya: blok ini hanya untuk angka."],
      ["`number`", "Betul. Pengecekan `typeof` mempersempit union, jadi di blok itu kamu bisa memakai `v.toFixed()`."],
      ["`unknown`", "TypeScript justru jadi lebih yakin, bukan kurang."],
    ],
  }, {
    title: "Narrowing a type",
    prompt: "`function format(v: string | number) { ... }`. Inside `if (typeof v === \"number\") { ... }`, the type of `v` is...",
    hint: "TypeScript reads the `typeof` check and narrows the type.",
    options: [
      ["`string | number`", "Inside that if, the string case is already ruled out."],
      ["`string`", "The opposite: this block is only for numbers."],
      ["`number`", "Right. The `typeof` check narrows the union, so you can call `v.toFixed()` in that block."],
      ["`unknown`", "TypeScript becomes more certain, not less."],
    ],
  }),
  blank("typescript-union-02", "type Result =\n  | { status: \"ok\"; data: string[] }\n  | { status: \"error\"; message: string };\n\nfunction show(r: Result) {\n  if (r.[[0]] === \"ok\") {\n    console.log(r.[[1]].length);\n  } else {\n    console.log(r.message);\n  }\n}", [["status"], ["data"]], {
    title: "Union dengan penanda",
    prompt: "Periksa properti penanda, lalu baca daftar data di cabang yang berhasil.",
    hint: "Properti yang nilainya berbeda di setiap anggota union, lalu properti yang hanya ada saat berhasil.",
    explain: "Ini disebut discriminated union. Setelah `r.status === \"ok\"` dicek, TypeScript tahu `r` pasti punya `data`; di `else`, hanya `message` yang tersedia.",
  }, {
    title: "A tagged union",
    prompt: "Check the tag property, then read the data list in the success branch.",
    hint: "The property whose value differs in each union member, then the property that only exists on success.",
    explain: "This is a discriminated union. Once `r.status === \"ok\"` is checked, TypeScript knows `r` has `data`; in `else`, only `message` is available.",
  }),
  arrange("typescript-union-03", [
    "type Shape =",
    "  | { kind: \"circle\"; radius: number }",
    "  | { kind: \"square\"; side: number };",
    "function area(s: Shape): number {",
    "  switch (s.kind) {",
    "    case \"circle\": return Math.PI * s.radius ** 2;",
    "    case \"square\": return s.side ** 2;",
    "  }",
    "}",
  ], {
    title: "Luas bangun",
    prompt: "Susun tipe `Shape` (lingkaran atau persegi) dan fungsi `area` yang menghitung luasnya berdasarkan `kind`.",
    hint: "Tipe dideklarasikan dulu, lengkap dengan dua anggotanya. Fungsi berisi `switch` pada `s.kind` dengan satu `case` per bentuk.",
    explain: "Di setiap `case`, TypeScript mempersempit `s` ke anggota yang cocok, jadi `s.radius` hanya bisa dipakai di cabang lingkaran. Karena semua `kind` tertangani, fungsi dijamin selalu mengembalikan number.",
  }, {
    title: "Shape area",
    prompt: "Arrange the `Shape` type (a circle or a square) and an `area` function that computes the area based on `kind`.",
    hint: "Declare the type first with both members. The function holds a `switch` on `s.kind` with one `case` per shape.",
    explain: "In each `case`, TypeScript narrows `s` to the matching member, so `s.radius` only works in the circle branch. Because every `kind` is handled, the function always returns a number.",
  }),

  quiz("typescript-literal-01", 1, {
    title: "as const",
    prompt: "`const sizes = [\"S\", \"M\", \"L\"] as const;`. Apa tipe `sizes[0]`?",
    hint: "`as const` membuat nilai tidak bisa diubah dan tipenya sesempit mungkin.",
    options: [
      ["`string`", "Tanpa `as const`, tipenya memang string. Di sini lebih sempit."],
      ["`\"S\"`", "Betul. `as const` menjadikan array readonly tuple `readonly [\"S\", \"M\", \"L\"]`, jadi elemen pertama bertipe literal \"S\"."],
      ["`\"S\" | \"M\" | \"L\"`", "Itu tipe `sizes[number]`, untuk elemen mana pun."],
      ["`any`", "TypeScript tahu persis isinya."],
    ],
  }, {
    title: "as const",
    prompt: "`const sizes = [\"S\", \"M\", \"L\"] as const;`. What's the type of `sizes[0]`?",
    hint: "`as const` makes values immutable and their types as narrow as possible.",
    options: [
      ["`string`", "Without `as const` it would be string. Here it's narrower."],
      ["`\"S\"`", "Right. `as const` makes a readonly tuple `readonly [\"S\", \"M\", \"L\"]`, so the first element has the literal type \"S\"."],
      ["`\"S\" | \"M\" | \"L\"`", "That's the type of `sizes[number]`, for any element."],
      ["`any`", "TypeScript knows exactly what's inside."],
    ],
  }),
  blank("typescript-literal-02", "type Theme = \"light\" | \"dark\";\n\nconst config = {\n  theme: \"dark\",\n  fontSize: 16,\n} [[0]] { theme: [[1]]; fontSize: number };", [["satisfies"], ["Theme"]], {
    title: "Cek tanpa kehilangan detail",
    prompt: "Pastikan `config` cocok dengan bentuk yang diminta, tanpa membuat tipe `theme` melebar.",
    hint: "Operator TypeScript yang memeriksa kecocokan tapi tetap mempertahankan tipe aslinya, lalu nama tipe tema.",
    explain: "`satisfies` memeriksa bahwa `config` sesuai bentuknya (salah ketik seperti \"drak\" langsung ketahuan), tapi `config.theme` tetap bertipe sempit \"dark\".",
  }, {
    title: "Check without losing detail",
    prompt: "Make sure `config` fits the required shape without widening the type of `theme`.",
    hint: "The TypeScript operator that checks a fit while keeping the original type, then the theme type's name.",
    explain: "`satisfies` checks that `config` fits the shape (a typo like \"drak\" is caught at once), yet `config.theme` keeps its narrow type \"dark\".",
  }),

  quiz("typescript-generic-01", 3, {
    title: "Generic menebak sendiri",
    prompt: "`function first<T>(items: T[]): T | undefined { return items[0]; }` lalu `const x = first([\"a\", \"b\"]);`. Tipe `x` adalah...",
    hint: "TypeScript menyimpulkan T dari argumen yang kamu kirim.",
    options: [
      ["`any`", "Generic tidak membuang informasi tipe."],
      ["`T`", "T hanya nama sementara; saat dipanggil, T diganti tipe sungguhan."],
      ["`string[]`", "Fungsi mengembalikan satu elemen, bukan array."],
      ["`string | undefined`", "Betul. T disimpulkan sebagai string, dan array kosong bisa menghasilkan undefined."],
    ],
  }, {
    title: "Generics infer for you",
    prompt: "`function first<T>(items: T[]): T | undefined { return items[0]; }` then `const x = first([\"a\", \"b\"]);`. The type of `x` is...",
    hint: "TypeScript infers T from the argument you pass.",
    options: [
      ["`any`", "Generics don't throw type information away."],
      ["`T`", "T is just a placeholder; on each call it becomes a real type."],
      ["`string[]`", "The function returns one element, not an array."],
      ["`string | undefined`", "Right. T is inferred as string, and an empty array could yield undefined."],
    ],
  }),
  blank("typescript-generic-02", "function findById<T [[0]] { id: number }>(items: T[], id: number): T | undefined {\n  return items.find((item) => item.id === id);\n}\n\nasync function getJson<T>(url: string): [[1]]<T> {\n  const res = await fetch(url);\n  return res.json();\n}", [["extends"], ["Promise"]], {
    title: "Batasi dan bungkus",
    prompt: "Wajibkan T punya properti `id`, lalu tulis tipe hasil fungsi async yang menghasilkan T.",
    hint: "Kata kunci pembatas generic, lalu tipe bawaan untuk hasil fungsi async.",
    explain: "`T extends { id: number }` membuat `item.id` aman dipakai, tapi T tetap bisa berupa User, Product, dan lainnya. Fungsi async selalu mengembalikan `Promise<T>`.",
  }, {
    title: "Constrain and wrap",
    prompt: "Require T to have an `id` property, then write the return type of an async function that yields T.",
    hint: "The keyword that constrains a generic, then the built-in type for async results.",
    explain: "`T extends { id: number }` makes `item.id` safe to use while T can still be User, Product, and so on. Async functions always return `Promise<T>`.",
  }),

  quiz("typescript-utility-01", 0, {
    title: "Form edit sebagian",
    prompt: "Form edit profil boleh mengirim hanya sebagian field dari `interface User { name: string; email: string; bio: string }`. Tipe mana yang paling pas?",
    hint: "Ada utility type yang membuat semua properti jadi opsional.",
    options: [
      ["`Partial<User>`", "Betul. Semua properti jadi opsional, jadi `{ bio: \"...\" }` saja sudah sah."],
      ["`Required<User>`", "Kebalikannya: semua properti jadi wajib."],
      ["`Readonly<User>`", "Itu membuat properti tidak bisa diubah, bukan opsional."],
      ["`User[]`", "Itu array berisi banyak user."],
    ],
  }, {
    title: "A partial edit form",
    prompt: "A profile edit form may send only some fields of `interface User { name: string; email: string; bio: string }`. Which type fits best?",
    hint: "There's a utility type that makes every property optional.",
    options: [
      ["`Partial<User>`", "Right. Every property becomes optional, so `{ bio: \"...\" }` alone is valid."],
      ["`Required<User>`", "The opposite: every property becomes required."],
      ["`Readonly<User>`", "That makes properties unchangeable, not optional."],
      ["`User[]`", "That's an array of many users."],
    ],
  }),
  blank("typescript-utility-02", "interface User {\n  id: number;\n  name: string;\n  password: string;\n}\n\ntype PublicUser = [[0]]<User, \"password\">;\ntype Stock = [[1]]<string, number>; // { kopi: 5, teh: 0 }", [["Omit"], ["Record"]], {
    title: "Buang dan petakan",
    prompt: "Buat tipe user tanpa `password`, lalu tipe objek yang kuncinya string dan nilainya angka.",
    hint: "Utility untuk menghilangkan properti, lalu utility untuk objek kunci → nilai.",
    explain: "`Omit<User, \"password\">` menyalin User tanpa password, aman untuk dikirim ke browser. `Record<string, number>` menggambarkan objek seperti kamus stok.",
  }, {
    title: "Drop and map",
    prompt: "Make a user type without `password`, then an object type with string keys and number values.",
    hint: "The utility that removes properties, then the utility for key → value objects.",
    explain: "`Omit<User, \"password\">` copies User minus password, safe to send to a browser. `Record<string, number>` describes a dictionary-like object such as stock counts.",
  }),

  quiz("typescript-class-01", 1, {
    title: "private di TypeScript",
    prompt: "`class Account { constructor(private balance: number) {} }` lalu `new Account(5000).balance`. Apa yang terjadi?",
    hint: "Penanda akses TypeScript dicek sebelum program berjalan.",
    options: [
      ["Mencetak 5000 tanpa masalah", "TypeScript menolaknya saat pengecekan."],
      ["Error tipe: 'balance' is private", "Betul. Parameter `private` di constructor membuat properti yang hanya bisa dipakai di dalam class."],
      ["Error: Account tidak punya properti balance", "Properti itu ada; hanya aksesnya yang dibatasi."],
      ["undefined", "Constructor sudah mengisi balance."],
    ],
  }, {
    title: "private in TypeScript",
    prompt: "`class Account { constructor(private balance: number) {} }` then `new Account(5000).balance`. What happens?",
    hint: "TypeScript access modifiers are checked before the program runs.",
    options: [
      ["It prints 5000 just fine", "TypeScript rejects it during checking."],
      ["Type error: 'balance' is private", "Right. A `private` constructor parameter creates a property usable only inside the class."],
      ["Error: Account has no balance property", "The property exists; only access to it is limited."],
      ["undefined", "The constructor already set balance."],
    ],
  }),
  blank("typescript-class-02", "interface Payable {\n  pay(amount: number): string;\n}\n\nclass Ewallet [[0]] Payable {\n  constructor(private owner: string) {}\n  pay(amount: number): string {\n    return `${[[1]].owner} paid ${amount}`;\n  }\n}", [["implements"], ["this"]], {
    title: "Penuhi kontrak",
    prompt: "Buat class `Ewallet` memenuhi interface `Payable`, lalu baca properti owner milik objek ini.",
    hint: "Kata kunci untuk class yang memenuhi interface (bukan extends), lalu kata yang menunjuk objek saat ini.",
    explain: "`implements` membuat TypeScript memeriksa bahwa class punya semua method interface dengan tipe yang benar. Di dalam method, properti diakses lewat `this`.",
  }, {
    title: "Fulfil the contract",
    prompt: "Make the `Ewallet` class fulfil the `Payable` interface, then read this object's owner property.",
    hint: "The keyword for a class that fulfils an interface (not extends), then the word for the current object.",
    explain: "`implements` makes TypeScript check that the class has every interface method with the right types. Inside a method, properties are reached through `this`.",
  }),

  quiz("typescript-config-01", 2, {
    title: "Kemungkinan null",
    prompt: "Dengan `\"strict\": true`, `const input = document.querySelector(\"input\"); input.value = \"\";` ditolak. Kenapa?",
    hint: "Apa yang dikembalikan querySelector kalau elemennya tidak ditemukan?",
    options: [
      ["input bertipe any", "querySelector(\"input\") malah memberi tipe yang spesifik."],
      ["value hanya bisa dibaca", "value boleh diisi; masalahnya di hal lain."],
      ["input bisa null, jadi harus dicek dulu", "Betul. Tipenya `HTMLInputElement | null`. Cek dengan `if (input)` atau pakai `input?.value` untuk membaca."],
      ["querySelector tidak ada di TypeScript", "Semua API DOM punya tipe di TypeScript."],
    ],
  }, {
    title: "Maybe null",
    prompt: "With `\"strict\": true`, `const input = document.querySelector(\"input\"); input.value = \"\";` is rejected. Why?",
    hint: "What does querySelector return when nothing matches?",
    options: [
      ["input is typed any", "querySelector(\"input\") actually gives a specific type."],
      ["value is read-only", "value can be set; the problem is elsewhere."],
      ["input may be null, so it must be checked first", "Right. Its type is `HTMLInputElement | null`. Check with `if (input)` or use `input?.value` to read."],
      ["querySelector doesn't exist in TypeScript", "Every DOM API has types in TypeScript."],
    ],
  }),
  blank("typescript-config-02", "import [[0]] { User } from \"./types\";\n\nfunction isUser(value: unknown): value [[1]] User {\n  return typeof value === \"object\" && value !== null && \"name\" in value;\n}", [["type"], ["is"]], {
    title: "Import tipe dan type guard",
    prompt: "Impor `User` sebagai tipe saja, lalu jadikan `isUser` fungsi pengecek yang mempersempit tipe.",
    hint: "Kata yang menandai import khusus tipe, lalu kata kunci predikat tipe pada return.",
    explain: "`import type` dihapus seluruhnya saat kompilasi. `value is User` memberi tahu TypeScript: kalau fungsi ini mengembalikan true, `value` boleh diperlakukan sebagai User.",
  }, {
    title: "Type imports and type guards",
    prompt: "Import `User` as a type only, then make `isUser` a check function that narrows the type.",
    hint: "The word marking a type-only import, then the type predicate keyword in the return type.",
    explain: "`import type` is erased entirely during compilation. `value is User` tells TypeScript: if this function returns true, `value` can be treated as a User.",
  }),
  // ── Added: generics gaps ──
  blank("typescript-gen-02", "function identity<[[0]]>(value: T): T {\n  return value;\n}\n\nconst x = identity<[[1]]>(5);", [["T"], ["number"]], {
    title: "Isi parameter tipe",
    prompt: "Deklarasikan parameter tipe bernama T, lalu panggil fungsi dengan T diisi tipe angka.",
    hint: "Parameter tipe ditulis di dalam kurung siku setelah nama fungsi.",
    explain: "`<T>` mendeklarasikan parameter tipe. Saat memanggil, kamu boleh mengisinya sendiri: `identity<number>(5)`.",
  }, {
    title: "Fill the type parameter",
    prompt: "Declare a type parameter named T, then call the function with T filled in as the number type.",
    hint: "A type parameter goes in angle brackets after the function name.",
    explain: "`<T>` declares a type parameter. When calling, you may fill it yourself: `identity<number>(5)`.",
  }),
  arrange("typescript-gen-03", [
    "function last<T>(items: T[]): T | undefined {",
    "  return items[items.length - 1];",
    "}",
    "const a = last([1, 2, 3]);",
    "const b = last(['kopi', 'teh']);",
  ], {
    title: "Elemen terakhir",
    prompt: "Susun fungsi generic `last` dan dua pemanggilannya.",
    hint: "Fungsi dulu, baru dipakai.",
    explain: "T disimpulkan dari argumen: `a` bertipe `number | undefined`, `b` bertipe `string | undefined`.",
  }, {
    title: "The last item",
    prompt: "Arrange the generic function `last` and its two calls.",
    hint: "Define the function first, then use it.",
    explain: "T is inferred from the argument: `a` is `number | undefined`, `b` is `string | undefined`.",
  }),
  quiz("typescript-batas-01", 1, {
    title: "Untuk apa extends?",
    prompt: "Pada `function f<T extends { id: number }>(x: T)`, apa fungsi `extends`?",
    hint: "Ia memasang syarat pada T.",
    options: [
      ["Membuat T mewarisi class", "Ini bukan pewarisan class, hanya syarat tipe."],
      ["Mewajibkan T punya properti id bertipe number", "Betul. Tipe apa pun boleh asal punya `id: number`."],
      ["Mengubah T menjadi objek kosong", "T tetap tipe asli yang kamu berikan."],
      ["Membuat T opsional", "T tetap wajib terisi."],
    ],
  }, {
    title: "What does extends do?",
    prompt: "In `function f<T extends { id: number }>(x: T)`, what does `extends` do?",
    hint: "It puts a requirement on T.",
    options: [
      ["Makes T inherit a class", "It is not class inheritance, only a type requirement."],
      ["Requires T to have an id property of type number", "Right. Any type works as long as it has `id: number`."],
      ["Turns T into an empty object", "T stays the real type you pass in."],
      ["Makes T optional", "T must still be filled."],
    ],
  }),
  blank("typescript-batas-02", "function getProp<T, K [[0]] [[1]] T>(obj: T, key: K): T[K] {\n  return obj[key];\n}", [["extends"], ["keyof"]], {
    title: "Kunci yang sah",
    prompt: "Batasi K supaya hanya boleh berupa nama properti milik T.",
    hint: "Kata pembatas, lalu operator yang menghasilkan daftar nama properti.",
    explain: "`K extends keyof T` berarti K harus salah satu nama properti T, jadi `obj[key]` selalu aman.",
  }, {
    title: "A valid key",
    prompt: "Constrain K so it can only be a property name of T.",
    hint: "The constraint keyword, then the operator that lists property names.",
    explain: "`K extends keyof T` means K must be one of T's property names, so `obj[key]` is always safe.",
  }),
  quiz("typescript-batas-03", 2, {
    title: "Hasil keyof",
    prompt: "`type Menu = { id: number; name: string; price: number }`. Apa tipe `keyof Menu`?",
    hint: "keyof menghasilkan nama-nama properti, bukan nilainya.",
    options: [
      ["`string`", "Ia lebih sempit dari string biasa."],
      ["`number | string`", "Itu tipe nilainya, bukan nama propertinya."],
      ["`'id' | 'name' | 'price'`", "Betul. Gabungan literal dari semua nama properti."],
      ["`Menu[]`", "keyof tidak membuat array."],
    ],
  }, {
    title: "The result of keyof",
    prompt: "`type Menu = { id: number; name: string; price: number }`. What is the type of `keyof Menu`?",
    hint: "keyof produces property names, not their values.",
    options: [
      ["`string`", "It is narrower than plain string."],
      ["`number | string`", "That is the value types, not the property names."],
      ["`'id' | 'name' | 'price'`", "Right. A union of literals for every property name."],
      ["`Menu[]`", "keyof does not create an array."],
    ],
  }),
  quiz("typescript-praktis-02", 3, {
    title: "Isi data",
    prompt: "`type ApiResponse<T> = { ok: boolean; data: T }`. Apa tipe `data` pada `ApiResponse<string[]>`?",
    hint: "Ganti T dengan tipe di dalam kurung siku.",
    options: [
      ["`T`", "T sudah diganti saat dipakai."],
      ["`string`", "Isinya array, bukan satu string."],
      ["`ApiResponse`", "Itu tipe pembungkusnya."],
      ["`string[]`", "Betul. T diganti `string[]`."],
    ],
  }, {
    title: "What is data?",
    prompt: "`type ApiResponse<T> = { ok: boolean; data: T }`. What is the type of `data` in `ApiResponse<string[]>`?",
    hint: "Replace T with the type in angle brackets.",
    options: [
      ["`T`", "T has been replaced where it is used."],
      ["`string`", "It holds an array, not one string."],
      ["`ApiResponse`", "That is the wrapper type."],
      ["`string[]`", "Right. T becomes `string[]`."],
    ],
  }),
  arrange("typescript-praktis-03", [
    "type ApiResponse<T> = {",
    "  ok: boolean;",
    "  data: T;",
    "};",
    "async function getMenu(): Promise<ApiResponse<string[]>> {",
    "  return { ok: true, data: ['kopi', 'teh'] };",
    "}",
  ], {
    title: "Respons bertipe",
    prompt: "Susun tipe `ApiResponse<T>` dan fungsi async yang mengembalikannya.",
    hint: "Tipe dulu, lalu fungsi.",
    explain: "Fungsi async mengembalikan `Promise<...>`; di dalamnya kita membungkus `ApiResponse<string[]>`.",
  }, {
    title: "A typed response",
    prompt: "Arrange the `ApiResponse<T>` type and the async function that returns it.",
    hint: "Type first, then the function.",
    explain: "An async function returns `Promise<...>`; inside it we wrap `ApiResponse<string[]>`.",
  }),

  // ── Added: functions, utility, class, project ──
  quiz("typescript-fn-01", 0, {
    title: "Callback bertipe",
    prompt: "Parameter `onDone` harus berupa fungsi yang menerima `string` dan tidak mengembalikan apa-apa. Tipe mana yang tepat?",
    hint: "Tipe fungsi ditulis seperti arrow function tanpa badan.",
    options: [
      ["`(message: string) => void`", "Betul. Parameter string, hasil void."],
      ["`string => void`", "Parameter harus punya nama dan kurung."],
      ["`Function<string>`", "Bukan cara menulis tipe fungsi."],
      ["`(message: string): void`", "Titik dua dipakai pada deklarasi, bukan tipe fungsi; di sini pakai panah."],
    ],
  }, {
    title: "A typed callback",
    prompt: "The parameter `onDone` must be a function that takes a `string` and returns nothing. Which type fits?",
    hint: "A function type looks like an arrow function without a body.",
    options: [
      ["`(message: string) => void`", "Right. A string parameter and a void result."],
      ["`string => void`", "The parameter needs a name and parentheses."],
      ["`Function<string>`", "Not how a function type is written."],
      ["`(message: string): void`", "The colon is for declarations; a function type uses an arrow."],
    ],
  }),
  blank("typescript-fn-02", "type Formatter = (price: number) => [[0]];\n\nconst rupiah: Formatter = (price) => 'Rp' + price;\n\nfunction logPrice(price: number): [[1]] {\n  console.log(rupiah(price));\n}", [["string"], ["void"]], {
    title: "Tipe hasil",
    prompt: "Lengkapi tipe hasil `Formatter` dan tipe hasil `logPrice` yang hanya mencetak.",
    hint: "Satu menghasilkan teks, satu tidak mengembalikan apa-apa.",
    explain: "`rupiah` mengembalikan teks, jadi `string`. `logPrice` hanya mencetak, jadi hasilnya `void`.",
  }, {
    title: "Result types",
    prompt: "Complete the result type of `Formatter` and of `logPrice`, which only prints.",
    hint: "One returns text, the other returns nothing.",
    explain: "`rupiah` returns text, so `string`. `logPrice` only prints, so its result is `void`.",
  }),
  arrange("typescript-fn-03", [
    "type Discount = (price: number) => number;",
    "const tenPercent: Discount = (price) => price * 0.9;",
    "function applyDiscount(price: number, rule: Discount): number {",
    "  return rule(price);",
    "}",
    "console.log(applyDiscount(20000, tenPercent));",
  ], {
    title: "Aturan diskon",
    prompt: "Susun kode yang memakai fungsi sebagai parameter.",
    hint: "Tipe, lalu fungsi aturan, lalu fungsi yang memakainya.",
    explain: "`applyDiscount` menerima fungsi `rule`, lalu memanggilnya dengan harga.",
  }, {
    title: "A discount rule",
    prompt: "Arrange the code that passes a function as a parameter.",
    hint: "Type, then the rule, then the function that uses it.",
    explain: "`applyDiscount` takes a `rule` function and calls it with the price.",
  }),
  quiz("typescript-utility-03", 2, {
    title: "Pilih sebagian",
    prompt: "Kamu hanya butuh `id` dan `name` dari tipe `User` yang punya banyak properti. Utility type mana?",
    hint: "Ambil beberapa properti saja.",
    options: [
      ["`Partial<User>`", "Partial membuat semua properti opsional, tidak membuang apa pun."],
      ["`Omit<User, 'id' | 'name'>`", "Ini justru membuang id dan name."],
      ["`Pick<User, 'id' | 'name'>`", "Betul. Pick mengambil properti yang disebut."],
      ["`Required<User>`", "Required mewajibkan semua properti."],
    ],
  }, {
    title: "Pick a few",
    prompt: "You only need `id` and `name` from a `User` type with many properties. Which utility type?",
    hint: "Keep only a few properties.",
    options: [
      ["`Partial<User>`", "Partial makes every property optional, it removes nothing."],
      ["`Omit<User, 'id' | 'name'>`", "That removes id and name instead."],
      ["`Pick<User, 'id' | 'name'>`", "Right. Pick keeps the properties you name."],
      ["`Required<User>`", "Required makes every property mandatory."],
    ],
  }),
  quiz("typescript-record-01", 1, {
    title: "Kamus bertipe",
    prompt: "Stok warung: kunci berupa nama menu (string), nilainya jumlah (number). Tipe yang paling pas?",
    hint: "Utility untuk pasangan kunci dan nilai.",
    options: [
      ["`Partial<string, number>`", "Partial hanya menerima satu tipe."],
      ["`Record<string, number>`", "Betul. Kunci string, nilai number."],
      ["`Pick<string, number>`", "Pick memilih properti dari tipe objek."],
      ["`Readonly<number>`", "Readonly membungkus satu tipe objek."],
    ],
  }, {
    title: "A typed dictionary",
    prompt: "A shop's stock: keys are menu names (string), values are counts (number). Which type fits best?",
    hint: "The utility for key and value pairs.",
    options: [
      ["`Partial<string, number>`", "Partial only takes one type."],
      ["`Record<string, number>`", "Right. String keys, number values."],
      ["`Pick<string, number>`", "Pick selects properties from an object type."],
      ["`Readonly<number>`", "Readonly wraps one object type."],
    ],
  }),
  blank("typescript-record-02", "type Menu = { name: string; price: number };\n\nconst base: [[0]]<Menu> = { name: 'Kopi', price: 8000 };\nbase.price = 9000; // error: read-only\n\ntype Price = [[1]]<Menu, 'price'>;", [["Readonly"], ["Pick"]], {
    title: "Kunci dan ambil",
    prompt: "Buat `base` tidak bisa diubah, lalu ambil hanya properti `price`.",
    hint: "Satu utility mengunci, satu lagi memilih.",
    explain: "`Readonly<Menu>` melarang penetapan ulang. `Pick<Menu, 'price'>` menghasilkan `{ price: number }`.",
  }, {
    title: "Lock and pick",
    prompt: "Make `base` impossible to change, then pick only the `price` property.",
    hint: "One utility locks, another selects.",
    explain: "`Readonly<Menu>` forbids reassignment. `Pick<Menu, 'price'>` gives `{ price: number }`.",
  }),
  quiz("typescript-record-03", 3, {
    title: "ReturnType",
    prompt: "`function makeOrder() { return { id: 1, total: 5000 }; }`. Apa hasil `ReturnType<typeof makeOrder>`?",
    hint: "ReturnType mengambil tipe yang dikembalikan fungsi.",
    options: [
      ["`() => void`", "Itu tipe fungsinya, bukan hasilnya."],
      ["`typeof makeOrder`", "Itu tipe fungsi itu sendiri."],
      ["`any`", "TypeScript tahu bentuk hasilnya."],
      ["`{ id: number; total: number }`", "Betul. Bentuk objek yang dikembalikan."],
    ],
  }, {
    title: "ReturnType",
    prompt: "`function makeOrder() { return { id: 1, total: 5000 }; }`. What is `ReturnType<typeof makeOrder>`?",
    hint: "ReturnType takes the type a function returns.",
    options: [
      ["`() => void`", "That is the function's own type, not its result."],
      ["`typeof makeOrder`", "That is the function type itself."],
      ["`any`", "TypeScript knows the shape of the result."],
      ["`{ id: number; total: number }`", "Right. The shape of the returned object."],
    ],
  }),
  quiz("typescript-class-03", 0, {
    title: "Properti lewat constructor",
    prompt: "`class Item { constructor(public name: string, private price: number) {} }`. Apa efek kata `public` dan `private` di constructor?",
    hint: "Ini jalan pintas untuk membuat properti.",
    options: [
      ["Langsung membuat properti kelas dan mengisinya dari argumen", "Betul. Tidak perlu menulis `this.name = name` lagi."],
      ["Hanya mengubah nama parameter", "Efeknya lebih besar dari itu."],
      ["Membuat parameter opsional", "Opsional memakai tanda tanya."],
      ["Menjalankan constructor dua kali", "Constructor tetap berjalan sekali."],
    ],
  }, {
    title: "Properties via the constructor",
    prompt: "`class Item { constructor(public name: string, private price: number) {} }`. What do `public` and `private` do in the constructor?",
    hint: "It is a shortcut for creating properties.",
    options: [
      ["Create class properties and fill them from the arguments", "Right. No more `this.name = name`."],
      ["Only rename the parameter", "The effect is bigger than that."],
      ["Make the parameter optional", "Optional uses a question mark."],
      ["Run the constructor twice", "The constructor still runs once."],
    ],
  }),
  quiz("typescript-oop-01", 1, {
    title: "Abstract class",
    prompt: "Apa yang terjadi pada `new Shape()` jika `Shape` adalah `abstract class`?",
    hint: "Kelas abstrak hanya kerangka.",
    options: [
      ["Berjalan normal", "Kelas abstrak tidak bisa dibuat langsung."],
      ["Error saat compile: tidak bisa membuat instance kelas abstrak", "Betul. Harus lewat kelas turunan."],
      ["Menghasilkan objek kosong", "Objek tidak dibuat sama sekali."],
      ["Berjalan, tetapi memberi peringatan", "Ini error, bukan peringatan."],
    ],
  }, {
    title: "Abstract class",
    prompt: "What happens with `new Shape()` if `Shape` is an `abstract class`?",
    hint: "An abstract class is only a skeleton.",
    options: [
      ["Runs normally", "An abstract class cannot be created directly."],
      ["Compile error: cannot create an instance of an abstract class", "Right. You must go through a subclass."],
      ["Produces an empty object", "No object is created at all."],
      ["Runs but shows a warning", "It is an error, not a warning."],
    ],
  }),
  blank("typescript-oop-02", "class Counter {\n  [[0]] total = 0;\n  [[1]] create(): Counter {\n    return new Counter();\n  }\n}\nconsole.log(Counter.total);", [["static"], ["static"]], {
    title: "Milik kelas",
    prompt: "Jadikan `total` dan `create` milik kelasnya, bukan milik tiap objek.",
    hint: "Satu kata kunci yang sama untuk keduanya.",
    explain: "`static` membuat anggota diakses lewat nama kelas: `Counter.total`, bukan lewat objek.",
  }, {
    title: "Belongs to the class",
    prompt: "Make `total` and `create` belong to the class itself, not to each object.",
    hint: "The same keyword for both.",
    explain: "`static` makes a member reached through the class name: `Counter.total`, not through an object.",
  }),
  arrange("typescript-oop-03", [
    "interface Payable {",
    "  pay(amount: number): string;",
    "}",
    "class Cash implements Payable {",
    "  pay(amount: number): string {",
    "    return 'Cash ' + amount;",
    "  }",
    "}",
    "const method: Payable = new Cash();",
  ], {
    title: "Kontrak pembayaran",
    prompt: "Susun interface, kelas yang mengimplementasikannya, lalu pemakaiannya.",
    hint: "Kontrak dulu, kelas, baru objek.",
    explain: "`implements` memaksa kelas memenuhi interface. Variabel bertipe interface boleh menyimpan objek kelasnya.",
  }, {
    title: "A payment contract",
    prompt: "Arrange the interface, the class that implements it, then the usage.",
    hint: "Contract, class, then the object.",
    explain: "`implements` forces the class to satisfy the interface. A variable typed as the interface may hold the class instance.",
  }),
  quiz("typescript-config-03", 2, {
    title: "File .d.ts",
    prompt: "Apa isi file `.d.ts`?",
    hint: "d singkatan dari declaration.",
    options: [
      ["Kode program yang dijalankan browser", "File ini tidak berisi logika."],
      ["Hasil kompilasi tsc", "Hasil kompilasi adalah file .js."],
      ["Hanya deklarasi tipe untuk kode JavaScript", "Betul. Ia menjelaskan bentuk kode tanpa menjalankannya."],
      ["Pengaturan proyek", "Itu tugas tsconfig.json."],
    ],
  }, {
    title: "A .d.ts file",
    prompt: "What does a `.d.ts` file contain?",
    hint: "The d stands for declaration.",
    options: [
      ["Program code the browser runs", "This file has no logic."],
      ["tsc compile output", "Compile output is a .js file."],
      ["Only type declarations for JavaScript code", "Right. It describes the shape of code without running it."],
      ["Project settings", "That is tsconfig.json's job."],
    ],
  }),
  quiz("typescript-dom-01", 1, {
    title: "Elemen mungkin null",
    prompt: "`const btn = document.querySelector('#buy');` lalu `btn.disabled = true;` memberi error. Kenapa?",
    hint: "Bagaimana kalau elemennya tidak ada?",
    options: [
      ["`disabled` bukan properti HTML", "Properti itu ada pada tombol."],
      ["Hasilnya bisa `null`, dan juga bertipe `Element` yang umum", "Betul. Perlu cek null dan tipe yang lebih spesifik."],
      ["querySelector hanya untuk class", "Ia menerima selector apa pun."],
      ["TypeScript tidak mengenal document", "document dikenal lewat tipe bawaan DOM."],
    ],
  }, {
    title: "The element may be null",
    prompt: "`const btn = document.querySelector('#buy');` then `btn.disabled = true;` gives an error. Why?",
    hint: "What if the element does not exist?",
    options: [
      ["`disabled` is not an HTML property", "Buttons do have it."],
      ["The result may be `null`, and is the generic `Element` type", "Right. You need a null check and a more specific type."],
      ["querySelector is for classes only", "It accepts any selector."],
      ["TypeScript does not know document", "document comes from the built-in DOM types."],
    ],
  }),
  blank("typescript-dom-02", "const input = document.querySelector<[[0]]>('#qty');\nif (input [[1]] null) {\n  console.log(input.value);\n}", [["HTMLInputElement"], ["!=="]], {
    title: "Tipe input",
    prompt: "Beri tahu TypeScript bahwa elemennya input, lalu pastikan bukan null sebelum dipakai.",
    hint: "Nama tipe elemen input, lalu operator tidak sama dengan.",
    explain: "`querySelector<HTMLInputElement>` memberi akses ke `value`. Cek `!== null` mengamankan akses.",
  }, {
    title: "Input type",
    prompt: "Tell TypeScript the element is an input, then make sure it is not null before using it.",
    hint: "The input element type name, then the not-equal operator.",
    explain: "`querySelector<HTMLInputElement>` unlocks `value`. The `!== null` check makes the access safe.",
  }),
  quiz("typescript-dom-03", 0, {
    title: "Tipe event",
    prompt: "Pada `form.addEventListener('submit', (e) => ...)`, apa tipe `e`?",
    hint: "TypeScript menebak dari nama event.",
    options: [
      ["`SubmitEvent`", "Betul. Tipenya disimpulkan dari kata 'submit'."],
      ["`any`", "Parameter event tidak jatuh ke any."],
      ["`string`", "Event adalah objek, bukan teks."],
      ["`void`", "Itu bukan tipe event."],
    ],
  }, {
    title: "Event type",
    prompt: "In `form.addEventListener('submit', (e) => ...)`, what is the type of `e`?",
    hint: "TypeScript guesses from the event name.",
    options: [
      ["`SubmitEvent`", "Right. It is inferred from the word 'submit'."],
      ["`any`", "The event parameter does not fall back to any."],
      ["`string`", "An event is an object, not text."],
      ["`void`", "That is not an event type."],
    ],
  }),
  quiz("typescript-strict-01", 3, {
    title: "Opsi strict",
    prompt: "Apa yang dilakukan `\"strict\": true` di tsconfig.json?",
    hint: "Ia menyalakan banyak pemeriksaan sekaligus.",
    options: [
      ["Mempercepat kompilasi", "Efeknya pada kecepatan tidak utama."],
      ["Mengubah TypeScript menjadi JavaScript", "Itu tugas kompilasi biasa."],
      ["Menghapus semua komentar", "Itu opsi lain."],
      ["Menyalakan sekelompok pemeriksaan ketat, termasuk null dan any implisit", "Betul."],
    ],
  }, {
    title: "The strict option",
    prompt: "What does `\"strict\": true` do in tsconfig.json?",
    hint: "It switches on many checks at once.",
    options: [
      ["Speeds up compiling", "Speed is not its main effect."],
      ["Turns TypeScript into JavaScript", "That is ordinary compiling."],
      ["Removes all comments", "That is a different option."],
      ["Enables a group of strict checks, including null and implicit any", "Right."],
    ],
  }),
  quiz("typescript-strict-02", 0, {
    title: "Baca pesan error",
    prompt: "`Type 'string' is not assignable to type 'number'.` Apa artinya?",
    hint: "Perhatikan dua tipe yang disebut.",
    options: [
      ["Kamu menaruh teks di tempat yang menuntut angka", "Betul. Nilai string diberikan ke tempat bertipe number."],
      ["Angka tidak boleh dipakai", "Justru angka yang diharapkan."],
      ["Variabel belum dideklarasikan", "Itu pesan yang berbeda."],
      ["File tidak ditemukan", "Itu error modul."],
    ],
  }, {
    title: "Reading an error",
    prompt: "`Type 'string' is not assignable to type 'number'.` What does it mean?",
    hint: "Look at the two types it names.",
    options: [
      ["You put text where a number is required", "Right. A string value was given to a number slot."],
      ["Numbers may not be used", "A number is exactly what is expected."],
      ["The variable is not declared", "That is a different message."],
      ["The file was not found", "That is a module error."],
    ],
  }),
  blank("typescript-strict-03", "function len(text: string | [[0]]): number {\n  return text [[1]] 0;\n}\n// tip: use ?. and ?? to handle null safely", [["null"], ["?.length ??"]], {
    title: "Tangani null",
    prompt: "Terima `string` atau `null`, lalu kembalikan panjangnya atau 0.",
    hint: "Tipe kosong, lalu rangkaian optional chaining dan nullish coalescing.",
    explain: "`text?.length ?? 0` aman: kalau text null, hasilnya 0.",
  }, {
    title: "Handle null",
    prompt: "Accept a `string` or `null`, then return its length or 0.",
    hint: "The empty type, then optional chaining plus nullish coalescing.",
    explain: "`text?.length ?? 0` is safe: if text is null, the result is 0.",
  }),
  quiz("typescript-react-01", 2, {
    title: "Props bertipe",
    prompt: "Komponen `function Badge({ label }: { label: string })`. Apa yang terjadi pada `<Badge label={5} />`?",
    hint: "Props diperiksa seperti argumen fungsi.",
    options: [
      ["Berjalan, angka diubah jadi teks", "TypeScript tidak mengubah tipe diam-diam."],
      ["Ditampilkan kosong", "Kesalahan sudah ketahuan sebelumnya."],
      ["Error tipe: number tidak cocok dengan string", "Betul."],
      ["Komponen diabaikan", "Komponen tetap dirender oleh JavaScript, tapi tipenya salah."],
    ],
  }, {
    title: "Typed props",
    prompt: "The component `function Badge({ label }: { label: string })`. What happens with `<Badge label={5} />`?",
    hint: "Props are checked like function arguments.",
    options: [
      ["Runs, the number becomes text", "TypeScript does not silently convert types."],
      ["Shows empty", "The mistake is caught earlier."],
      ["Type error: number does not match string", "Right."],
      ["The component is ignored", "JavaScript would still render it, but the type is wrong."],
    ],
  }),
  blank("typescript-react-02", "import { [[0]] } from 'react';\n\nconst [count, setCount] = useState<[[1]]>(0);", [["useState"], ["number"]], {
    title: "State bertipe",
    prompt: "Impor hook state, lalu beri tipe angka pada state `count`.",
    hint: "Hook-nya sudah dipakai di baris bawah.",
    explain: "`useState<number>(0)` menetapkan state sebagai angka. Biasanya tipe bisa ditebak dari nilai awal.",
  }, {
    title: "Typed state",
    prompt: "Import the state hook, then give the `count` state the number type.",
    hint: "The hook is already used on the line below.",
    explain: "`useState<number>(0)` makes the state a number. Usually the type can be inferred from the initial value.",
  }),
  quiz("typescript-react-03", 1, {
    title: "TS di Node",
    prompt: "Kenapa proyek Node.js dengan TypeScript biasanya memasang `@types/node`?",
    hint: "Node punya objek bawaan seperti process dan Buffer.",
    options: [
      ["Supaya Node berjalan lebih cepat", "Ini hanya berisi tipe."],
      ["Supaya TypeScript tahu tipe API bawaan Node", "Betul. Tanpanya, `process` atau `fs` tidak dikenal."],
      ["Supaya file .ts bisa dibuka", "Itu tidak berkaitan."],
      ["Untuk menggantikan tsconfig", "Keduanya punya tugas berbeda."],
    ],
  }, {
    title: "TS in Node",
    prompt: "Why does a Node.js project with TypeScript usually install `@types/node`?",
    hint: "Node has built-ins like process and Buffer.",
    options: [
      ["To make Node faster", "It contains only types."],
      ["So TypeScript knows the types of Node's built-in APIs", "Right. Without it, `process` or `fs` are unknown."],
      ["So .ts files can be opened", "Unrelated."],
      ["To replace tsconfig", "They have different jobs."],
    ],
  }),
  quiz("typescript-proyek-01", 0, {
    title: "Mulai dari tipe",
    prompt: "Saat membuat aplikasi kasir kecil, apa langkah pertama yang baik dengan TypeScript?",
    hint: "Tipe menggambarkan data.",
    options: [
      ["Mendefinisikan tipe data (Menu, OrderItem) lebih dulu", "Betul. Tipe jadi pegangan untuk semua fungsi."],
      ["Menulis semuanya dengan any", "Itu membuang manfaat TypeScript."],
      ["Menulis tampilan dulu", "Boleh, tetapi tipe data sebaiknya dulu."],
      ["Mematikan strict", "Strict justru membantu."],
    ],
  }, {
    title: "Start with types",
    prompt: "When building a small cashier app, what is a good first step with TypeScript?",
    hint: "Types describe the data.",
    options: [
      ["Define the data types (Menu, OrderItem) first", "Right. Types become the anchor for every function."],
      ["Write everything with any", "That throws away TypeScript's benefit."],
      ["Write the UI first", "Allowed, but data types should come first."],
      ["Turn strict off", "Strict actually helps."],
    ],
  }),
  blank("typescript-proyek-02", "type OrderItem = { name: string; price: number; qty: number };\n\nfunction total(items: [[0]][]): number {\n  return items.[[1]]((sum, i) => sum + i.price * i.qty, 0);\n}", [["OrderItem"], ["reduce"]], {
    title: "Total pesanan",
    prompt: "Beri tipe array item pesanan, lalu jumlahkan harga kali jumlah dengan metode array.",
    hint: "Nama tipe di atas, lalu metode yang menggabungkan array jadi satu nilai.",
    explain: "`reduce` mengakumulasi total dari tiap item. Tipe `OrderItem[]` menjamin `price` dan `qty` ada.",
  }, {
    title: "Order total",
    prompt: "Type the array of order items, then sum price times quantity with an array method.",
    hint: "The type name above, then the method that folds an array into one value.",
    explain: "`reduce` accumulates the total from each item. The `OrderItem[]` type guarantees `price` and `qty` exist.",
  }),
  arrange("typescript-proyek-03", [
    "type OrderItem = { name: string; price: number; qty: number };",
    "function total(items: OrderItem[]): number {",
    "  return items.reduce((sum, i) => sum + i.price * i.qty, 0);",
    "}",
    "const cart: OrderItem[] = [{ name: 'Kopi', price: 8000, qty: 2 }];",
    "console.log(total(cart));",
  ], {
    title: "Kasir mini",
    prompt: "Susun program kasir kecil: tipe, fungsi total, data, lalu cetak.",
    hint: "Tipe, fungsi, data, pemakaian.",
    explain: "Urutan dari tipe sampai pemakaian mengikuti cara kita membangun program berlapis.",
  }, {
    title: "Mini cashier",
    prompt: "Arrange a small cashier program: type, total function, data, then print.",
    hint: "Type, function, data, usage.",
    explain: "The order from type to usage follows how we build a program in layers.",
  }),
  quiz("typescript-modul-01", 2, {
    title: "export dan import",
    prompt: "File `price.ts` berisi `export function rupiah(n: number) { ... }`. Bagaimana file lain memakainya?",
    hint: "Ada export, maka ada import.",
    options: [
      ["`require rupiah`", "Itu bukan sintaks yang valid."],
      ["`use rupiah from './price'`", "Kata kunci use tidak ada."],
      ["`import { rupiah } from './price';`", "Betul. Nama dalam kurung kurawal harus sama dengan yang diekspor."],
      ["Tidak perlu apa-apa, otomatis tersedia", "Setiap file punya cakupan sendiri."],
    ],
  }, {
    title: "export and import",
    prompt: "The file `price.ts` contains `export function rupiah(n: number) { ... }`. How does another file use it?",
    hint: "Where there is an export, there is an import.",
    options: [
      ["`require rupiah`", "That is not valid syntax."],
      ["`use rupiah from './price'`", "There is no use keyword."],
      ["`import { rupiah } from './price';`", "Right. The name in braces must match what was exported."],
      ["Nothing, it is automatically available", "Every file has its own scope."],
    ],
  }),
];

export default pack;

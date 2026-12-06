import { arrange, blank, quiz } from "@/lib/exercise-pack";

// typescript course. Each exercise: Indonesian first, then English in the same order.
const pack = [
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
  blank("typescript-tipe-02", "const scores: [[0]][] = [90, 75, 82];\nconst player: [string, [[1]]] = [\"Rani\", 3];", [["number"], ["number"]], {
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
];

export default pack;

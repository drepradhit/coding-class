import { blank, quiz } from "@/lib/exercise-pack";

// dart course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("dart-halo-01", 0, {
    title: "Hitungan di teks",
    prompt: "`var n = 4;` Baris mana yang menampilkan `Total: 8`?",
    hint: "Hitungan butuh kurung kurawal setelah $.",
    options: [
      ["`print('Total: ${n * 2}');`", "Betul. `${...}` menyisipkan hasil hitungan."],
      ["`print('Total: $n * 2');`", "Ini menampilkan `Total: 4 * 2`."],
      ["`print('Total: \\(n * 2)');`", "Itu gaya Swift."],
      ["`print('Total: ' + n * 2);`", "String tidak bisa langsung ditambah int."],
    ],
  }, {
    title: "Math inside text",
    prompt: "`var n = 4;` Which line prints `Total: 8`?",
    hint: "A calculation needs braces after the $.",
    options: [
      ["`print('Total: ${n * 2}');`", "Right. `${...}` drops in the result of a calculation."],
      ["`print('Total: $n * 2');`", "That prints `Total: 4 * 2`."],
      ["`print('Total: \\(n * 2)');`", "That's Swift style."],
      ["`print('Total: ' + n * 2);`", "A String can't be added to an int directly."],
    ],
  }),
  blank("dart-halo-02", "[[0]] main() {\n  print('Siap ngoding Flutter')[[1]]\n}", [["void"], [";"]], {
    title: "Program pertama",
    prompt: "Lengkapi tipe hasil main dan akhir perintahnya.",
    hint: "main tidak mengembalikan apa-apa, dan setiap perintah Dart diakhiri satu tanda.",
  }, {
    title: "First program",
    prompt: "Fill in main's return type and the end of the statement.",
    hint: "main returns nothing, and every Dart statement ends with one symbol.",
  }),
  quiz("dart-variabel-01", 2, {
    title: "final atau const",
    prompt: "`___ now = DateTime.now();` Kata kunci mana yang cocok supaya nilainya tetap setelah diisi?",
    hint: "Waktu sekarang baru diketahui saat program berjalan.",
    options: [
      ["`const`", "const harus sudah diketahui saat compile, padahal waktu sekarang belum."],
      ["`var`", "var boleh diganti lagi."],
      ["`final`", "Betul. final diisi sekali saat program berjalan."],
      ["`static`", "static bukan untuk ini."],
    ],
  }, {
    title: "final or const",
    prompt: "`___ now = DateTime.now();` Which keyword keeps the value fixed once it's set?",
    hint: "The current time is only known while the program runs.",
    options: [
      ["`const`", "const must be known at compile time, and the current time isn't."],
      ["`var`", "var can be replaced again."],
      ["`final`", "Right. final is set once while the program runs."],
      ["`static`", "static isn't for this."],
    ],
  }),
  blank("dart-variabel-02", "var qty = int.[[0]](input) [[1]] 1;", [["tryParse"], ["??"]], {
    title: "Input aman",
    prompt: "Ubah input jadi angka tanpa risiko error, dan pakai 1 kalau gagal.",
    hint: "Versi \"coba\" dari parse, lalu operator cadangan null.",
  }, {
    title: "Safe input",
    prompt: "Turn the input into a number with no risk of crashing, and use 1 on failure.",
    hint: "The \"try\" version of parse, then the null fallback operator.",
  }),
  quiz("dart-alur-01", 1, {
    title: "Ternary",
    prompt: "`var hp = 10; var s = hp > 50 ? 'aman' : 'bahaya';` Isi s adalah...",
    hint: "Syaratnya salah.",
    options: [
      ["`aman`", "Itu kalau hp lebih dari 50."],
      ["`bahaya`", "Betul. Syarat salah, jadi nilai setelah titik dua yang dipakai."],
      ["`true`", "Ternary menghasilkan salah satu nilai, bukan bool syaratnya."],
      ["Error", "Kodenya sah."],
    ],
  }, {
    title: "Ternary",
    prompt: "`var hp = 10; var s = hp > 50 ? 'safe' : 'danger';` What is s?",
    hint: "The condition is false.",
    options: [
      ["`safe`", "That's when hp is more than 50."],
      ["`danger`", "Right. The condition is false, so the value after the colon is used."],
      ["`true`", "A ternary gives one of the values, not the condition's bool."],
      ["An error", "The code is valid."],
    ],
  }),
  blank("dart-alur-02", "var menu = ['soto', 'rawon'];\nfor (var item [[0]] menu) {\n  print(item);\n}", [["in"]], {
    title: "Telusuri menu",
    prompt: "Tampilkan setiap menu tanpa memakai indeks.",
    hint: "Kata yang berarti \"di dalam\".",
  }, {
    title: "Walk the menu",
    prompt: "Print every menu item without using an index.",
    hint: "The word meaning \"inside\".",
  }),
  quiz("dart-fungsi-01", 3, {
    title: "Parameter bernama",
    prompt: "`void spawn({required String type, int count = 1})` Panggilan mana yang sah?",
    hint: "Parameter bernama dipanggil dengan namanya, dan type wajib.",
    options: [
      ["`spawn('slime', 3);`", "Parameter bernama harus ditulis dengan nama."],
      ["`spawn(count: 3);`", "type wajib diisi."],
      ["`spawn(type = 'slime');`", "Sintaksnya `nama: nilai`."],
      ["`spawn(count: 3, type: 'slime');`", "Betul. Pakai nama, urutan bebas."],
    ],
  }, {
    title: "Named parameters",
    prompt: "`void spawn({required String type, int count = 1})` Which call is valid?",
    hint: "Named parameters are passed by name, and type is required.",
    options: [
      ["`spawn('slime', 3);`", "Named parameters must be written with their names."],
      ["`spawn(count: 3);`", "type is required."],
      ["`spawn(type = 'slime');`", "The syntax is `name: value`."],
      ["`spawn(count: 3, type: 'slime');`", "Right. Use names, in any order."],
    ],
  }),
  blank("dart-fungsi-02", "int triple(int x) [[0]] x * 3;\nvoid greet({[[1]] String name}) => print('Hai $name');", [["=>"], ["required"]], {
    title: "Panah dan wajib",
    prompt: "Tulis triple dalam bentuk panah, dan jadikan name parameter bernama yang wajib.",
    hint: "Tanda panah, lalu kata kunci \"wajib\".",
  }, {
    title: "Arrow and required",
    prompt: "Write triple in arrow form, and make name a required named parameter.",
    hint: "The arrow sign, then the \"required\" keyword.",
  }),
  quiz("dart-null-01", 2, {
    title: "Isi kalau kosong",
    prompt: "`String? city; city ??= 'Bandung'; city ??= 'Solo';` Isi city sekarang...",
    hint: "??= hanya mengisi kalau masih null.",
    options: [
      ["`Solo`", "Saat baris ketiga jalan, city sudah tidak null."],
      ["`null`", "Baris kedua sudah mengisinya."],
      ["`Bandung`", "Betul. Pengisian kedua dilewati karena city sudah berisi."],
      ["Error", "Kodenya sah."],
    ],
  }, {
    title: "Fill if empty",
    prompt: "`String? city; city ??= 'Bandung'; city ??= 'Solo';` What is city now?",
    hint: "??= only assigns when the value is still null.",
    options: [
      ["`Solo`", "By the third line, city isn't null anymore."],
      ["`null`", "The second line already filled it."],
      ["`Bandung`", "Right. The second assignment is skipped because city has a value."],
      ["An error", "The code is valid."],
    ],
  }),
  blank("dart-null-02", "String[[0]] email;\nprint(email[[1]]length ?? 0);", [["?"], ["?."]], {
    title: "Email opsional",
    prompt: "Jadikan email boleh null, lalu baca panjangnya dengan aman.",
    hint: "Tanda tanya di tipe, lalu tanda tanya dan titik.",
  }, {
    title: "Optional email",
    prompt: "Make email nullable, then read its length safely.",
    hint: "A question mark on the type, then a question mark and a dot.",
  }),
  quiz("dart-koleksi-01", 0, {
    title: "Spread",
    prompt: "`var a = [1, 2]; var b = [0, ...a, 3];` Isi b adalah...",
    hint: "Tiga titik menyebarkan isi list.",
    options: [
      ["`[0, 1, 2, 3]`", "Betul. Isi a disisipkan satu per satu."],
      ["`[0, [1, 2], 3]`", "Tanpa spread, list akan masuk sebagai satu isi."],
      ["`[1, 2, 0, 3]`", "Urutannya mengikuti posisi di dalam kurung."],
      ["Error", "Spread sah di Dart."],
    ],
  }, {
    title: "Spread",
    prompt: "`var a = [1, 2]; var b = [0, ...a, 3];` What is b?",
    hint: "Three dots spread a list's items.",
    options: [
      ["`[0, 1, 2, 3]`", "Right. a's items are inserted one by one."],
      ["`[0, [1, 2], 3]`", "Without spread, the list would go in as a single item."],
      ["`[1, 2, 0, 3]`", "The order follows the positions inside the brackets."],
      ["An error", "Spread is valid in Dart."],
    ],
  }),
  blank("dart-koleksi-02", "var adults = ages.[[0]]((a) => a >= 18).[[1]]();", [["where"], ["toList"]], {
    title: "Saring umur",
    prompt: "Ambil umur 18 ke atas, lalu jadikan List.",
    hint: "Versi Dart untuk filter, lalu pengubah ke List.",
  }, {
    title: "Filter ages",
    prompt: "Keep ages 18 and up, then turn them into a List.",
    hint: "Dart's version of filter, then the converter to a List.",
  }),
  quiz("dart-class-01", 1, {
    title: "Constructor singkat",
    prompt: "Apa arti `Hero(this.name);` di dalam class Hero?",
    hint: "this menunjuk ke field objek.",
    options: [
      ["Membuat method bernama this", "Ini constructor, bukan method."],
      ["Parameter langsung mengisi field name", "Betul. Singkatan dari menulis `this.name = name` di badan constructor."],
      ["Menyalin objek Hero lain", "Tidak ada penyalinan objek di sini."],
      ["Membuat field baru bernama this", "this adalah kata kunci, bukan nama field."],
    ],
  }, {
    title: "Shorthand constructor",
    prompt: "What does `Hero(this.name);` mean inside class Hero?",
    hint: "this refers to the object's field.",
    options: [
      ["It makes a method called this", "It's a constructor, not a method."],
      ["The parameter fills the name field directly", "Right. Short for writing `this.name = name` in the constructor body."],
      ["It copies another Hero", "No object is copied here."],
      ["It makes a new field called this", "this is a keyword, not a field name."],
    ],
  }),
  blank("dart-class-02", "class Dog [[0]] Animal {\n  Dog(super.name);\n  [[1]]\n  String sound() => 'guk';\n}", [["extends"], ["@override"]], {
    title: "Anjing",
    prompt: "Turunkan Dog dari Animal, lalu tandai sound sebagai pengganti versi induk.",
    hint: "Kata pewarisan, lalu anotasi penimpa (dengan @).",
  }, {
    title: "Dog",
    prompt: "Derive Dog from Animal, then mark sound as replacing the parent's version.",
    hint: "The inheritance word, then the overriding annotation (with @).",
  }),
  quiz("dart-async-01", 3, {
    title: "Lupa await",
    prompt: "`var name = fetchUser();` tanpa await, padahal fetchUser mengembalikan `Future<String>`. Apa isi name?",
    hint: "Tanpa await, kamu memegang janjinya, bukan hasilnya.",
    options: [
      ["Teks nama pengguna", "Hasilnya belum ditunggu."],
      ["null", "Isinya bukan null."],
      ["Program error", "Kodenya sah, hanya hasilnya bukan yang kamu kira."],
      ["Sebuah Future<String>", "Betul. Pakai `await fetchUser()` untuk mendapatkan teksnya."],
    ],
  }, {
    title: "Forgot await",
    prompt: "`var name = fetchUser();` with no await, and fetchUser returns a `Future<String>`. What is name?",
    hint: "Without await, you hold the promise, not the result.",
    options: [
      ["The user's name as text", "The result hasn't been awaited."],
      ["null", "It isn't null."],
      ["A program error", "The code is valid; the value just isn't what you expect."],
      ["A Future<String>", "Right. Use `await fetchUser()` to get the text."],
    ],
  }),
  blank("dart-async-02", "Future<void> load() [[0]] {\n  var data = [[1]] fetchData();\n  print(data);\n}", [["async"], ["await"]], {
    title: "Muat data",
    prompt: "Tandai fungsi sebagai async, lalu tunggu hasil fetchData.",
    hint: "Dua kata kunci pasangan.",
  }, {
    title: "Load data",
    prompt: "Mark the function async, then wait for fetchData's result.",
    hint: "Two keywords that go together.",
  }),
];
export default pack;

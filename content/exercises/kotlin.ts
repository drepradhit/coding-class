import { blank, quiz } from "@/lib/exercise-pack";

// kotlin course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("kotlin-halo-01", 1, {
    title: "String template",
    prompt: "`val n = 3` Baris mana yang menampilkan `Nyawa: 6`?",
    hint: "Hitungan di dalam teks butuh kurung kurawal.",
    options: [
      ["`println(\"Nyawa: $n * 2\")`", "Ini menampilkan `Nyawa: 3 * 2`."],
      ["`println(\"Nyawa: ${n * 2}\")`", "Betul. `${...}` menyisipkan hasil hitungan."],
      ["`println(\"Nyawa: \" n * 2)`", "Kurang tanda + di antara teks dan hitungan."],
      ["`println(Nyawa: n * 2)`", "Teks harus di dalam tanda kutip."],
    ],
  }, {
    title: "String templates",
    prompt: "`val n = 3` Which line prints `Lives: 6`?",
    hint: "A calculation inside text needs curly braces.",
    options: [
      ["`println(\"Lives: $n * 2\")`", "That prints `Lives: 3 * 2`."],
      ["`println(\"Lives: ${n * 2}\")`", "Right. `${...}` drops in the result of a calculation."],
      ["`println(\"Lives: \" n * 2)`", "Missing a + between the text and the calculation."],
      ["`println(Lives: n * 2)`", "Text has to be inside quotes."],
    ],
  }),
  blank("kotlin-halo-02", "[[0]] main() {\n    val city = readln()\n    println(\"Halo dari [[1]]city\")\n}", [["fun"], ["$"]], {
    title: "Halo kota",
    prompt: "Lengkapi kata kunci fungsi, lalu sisipkan variabel city ke dalam teks.",
    hint: "Kata kunci tiga huruf, lalu tanda di depan nama variabel.",
  }, {
    title: "Hello, city",
    prompt: "Fill in the function keyword, then drop the city variable into the text.",
    hint: "A three-letter keyword, then the sign before a variable name.",
  }),
  quiz("kotlin-variabel-01", 0, {
    title: "val atau var",
    prompt: "Tanggal lahir pengguna tidak pernah berubah setelah diisi. Kamu sebaiknya memakai...",
    hint: "Nilai yang diisi sekali.",
    options: [
      ["`val`", "Betul. val tidak bisa diganti, cocok untuk nilai tetap."],
      ["`var`", "var boleh diganti, padahal nilainya tidak pernah berubah."],
      ["`const var`", "Kombinasi ini tidak ada."],
      ["`let`", "Kotlin tidak memakai let untuk variabel."],
    ],
  }, {
    title: "val or var",
    prompt: "A user's birth date never changes once it's set. You should use...",
    hint: "A value set once.",
    options: [
      ["`val`", "Right. val can't be replaced, perfect for fixed values."],
      ["`var`", "var can be replaced, but this value never changes."],
      ["`const var`", "That combination doesn't exist."],
      ["`let`", "Kotlin doesn't use let for variables."],
    ],
  }),
  blank("kotlin-variabel-02", "[[0]] lives = 3\nlives -= 1\nval age = input.[[1]]() ?: 0", [["var"], ["toIntOrNull"]], {
    title: "Ubah dan konversi",
    prompt: "Buat lives bisa diubah, lalu ubah input jadi angka dengan aman (null kalau gagal).",
    hint: "Kata kunci variabel yang bisa berubah, lalu \"ke Int atau null\".",
  }, {
    title: "Change and convert",
    prompt: "Make lives changeable, then convert the input to a number safely (null on failure).",
    hint: "The changeable-variable keyword, then \"to Int or null\".",
  }),
  quiz("kotlin-alur-01", 3, {
    title: "until",
    prompt: "Angka apa saja yang dihasilkan `for (i in 0 until 4)`?",
    hint: "until tidak termasuk angka akhir.",
    options: [
      ["0, 1, 2, 3, 4", "Itu kalau memakai `0..4`."],
      ["1, 2, 3, 4", "Mulainya dari 0."],
      ["4, 3, 2, 1, 0", "Itu `4 downTo 0`."],
      ["0, 1, 2, 3", "Betul. until berhenti sebelum 4."],
    ],
  }, {
    title: "until",
    prompt: "Which numbers does `for (i in 0 until 4)` produce?",
    hint: "until doesn't include the end number.",
    options: [
      ["0, 1, 2, 3, 4", "That's `0..4`."],
      ["1, 2, 3, 4", "It starts at 0."],
      ["4, 3, 2, 1, 0", "That's `4 downTo 0`."],
      ["0, 1, 2, 3", "Right. until stops before 4."],
    ],
  }),
  blank("kotlin-alur-02", "val label = [[0]] (score) {\n    in 90..100 -> \"A\"\n    in 75..89 -> \"B\"\n    [[1]] -> \"C\"\n}", [["when"], ["else"]], {
    title: "Nilai huruf",
    prompt: "Ubah skor jadi huruf dengan ekspresi pilihan Kotlin, dan tangani sisanya.",
    hint: "Pengganti switch di Kotlin, lalu cabang \"selain itu\".",
  }, {
    title: "Letter grades",
    prompt: "Turn a score into a letter with Kotlin's choice expression, and handle the rest.",
    hint: "Kotlin's switch replacement, then the \"anything else\" branch.",
  }),
  quiz("kotlin-fungsi-01", 2, {
    title: "Nama it",
    prompt: "`listOf(1, 2, 3).map { it * 10 }` Apa itu `it`?",
    hint: "Lambda dengan satu parameter.",
    options: [
      ["Kata kunci untuk indeks", "it berisi nilainya, bukan indeks."],
      ["Seluruh list", "it hanya satu isi per putaran."],
      ["Nama otomatis untuk satu-satunya parameter lambda", "Betul. Hasilnya [10, 20, 30]."],
      ["Variabel yang harus dideklarasikan dulu", "Kotlin menyediakannya otomatis."],
    ],
  }, {
    title: "The name it",
    prompt: "`listOf(1, 2, 3).map { it * 10 }` What is `it`?",
    hint: "A lambda with one parameter.",
    options: [
      ["A keyword for the index", "it holds the value, not the index."],
      ["The whole list", "it is one item per round."],
      ["The automatic name for a lambda's only parameter", "Right. The result is [10, 20, 30]."],
      ["A variable you must declare first", "Kotlin provides it automatically."],
    ],
  }),
  blank("kotlin-fungsi-02", "fun greet(name: String, mark: String [[0]] \"!\") [[1]] \"Halo $name$mark\"", [["="], ["="]], {
    title: "Default dan satu baris",
    prompt: "Beri mark nilai default, lalu tulis fungsi dalam bentuk satu baris.",
    hint: "Tanda yang sama dipakai dua kali.",
  }, {
    title: "Default and one line",
    prompt: "Give mark a default value, then write the function in one-line form.",
    hint: "The same sign is used twice.",
  }),
  quiz("kotlin-null-01", 1, {
    title: "Elvis",
    prompt: "`val nick: String? = null` Apa hasil `nick?.length ?: -1`?",
    hint: "Safe call menghasilkan null, lalu elvis memberi cadangan.",
    options: [
      ["null", "Elvis mengganti null dengan nilai cadangan."],
      ["-1", "Betul. nick?.length bernilai null, jadi ?: memakai -1."],
      ["0", "Cadangannya -1, bukan 0."],
      ["Program crash", "Safe call mencegah crash."],
    ],
  }, {
    title: "Elvis",
    prompt: "`val nick: String? = null` What is `nick?.length ?: -1`?",
    hint: "The safe call gives null, then Elvis supplies a fallback.",
    options: [
      ["null", "Elvis replaces null with the fallback."],
      ["-1", "Right. nick?.length is null, so ?: uses -1."],
      ["0", "The fallback is -1, not 0."],
      ["The program crashes", "The safe call prevents a crash."],
    ],
  }),
  blank("kotlin-null-02", "var email: String[[0]] = null\nprintln(email[[1]]length)", [["?"], ["?."]], {
    title: "Boleh kosong",
    prompt: "Jadikan email boleh null, lalu baca panjangnya dengan aman.",
    hint: "Tanda tanya di tipe, lalu tanda tanya dan titik.",
  }, {
    title: "May be empty",
    prompt: "Make email nullable, then read its length safely.",
    hint: "A question mark on the type, then a question mark and a dot.",
  }),
  quiz("kotlin-koleksi-01", 3, {
    title: "Tidak bisa add",
    prompt: "`val xs = listOf(1, 2); xs.add(3)` gagal compile. Perbaikannya...",
    hint: "listOf membuat list baca-saja.",
    options: [
      ["Ganti val dengan var", "var hanya soal mengganti variabel, list-nya tetap baca-saja."],
      ["Pakai `xs.push(3)`", "Kotlin tidak punya push."],
      ["Pakai `xs[2] = 3`", "List baca-saja juga tidak bisa diubah lewat indeks."],
      ["Pakai `mutableListOf(1, 2)`", "Betul. List versi mutable punya add."],
    ],
  }, {
    title: "No add",
    prompt: "`val xs = listOf(1, 2); xs.add(3)` fails to compile. The fix is...",
    hint: "listOf makes a read-only list.",
    options: [
      ["Swap val for var", "var is about replacing the variable; the list is still read-only."],
      ["Use `xs.push(3)`", "Kotlin has no push."],
      ["Use `xs[2] = 3`", "A read-only list can't be changed by index either."],
      ["Use `mutableListOf(1, 2)`", "Right. The mutable list has add."],
    ],
  }),
  blank("kotlin-koleksi-02", "val names = players\n    .[[0]] { it.level >= 10 }\n    .[[1]] { it.name }", [["filter"], ["map"]], {
    title: "Nama pemain senior",
    prompt: "Ambil pemain level 10 ke atas, lalu ubah jadi daftar nama.",
    hint: "Langkah saring, lalu langkah ubah.",
  }, {
    title: "Senior player names",
    prompt: "Keep players at level 10 and up, then turn them into a list of names.",
    hint: "The filter step, then the transform step.",
  }),
  quiz("kotlin-class-01", 0, {
    title: "Data class",
    prompt: "Apa yang kamu dapat otomatis dengan menulis `data class` daripada `class`?",
    hint: "Hal-hal yang berguna untuk menyimpan data.",
    options: [
      ["toString yang rapi, == berdasarkan isi, dan copy()", "Betul. Semua dibuat otomatis dari property di constructor."],
      ["Penyimpanan ke database", "data class tidak berhubungan dengan database."],
      ["Property yang bisa null", "Nullability ditentukan oleh tanda ?, bukan data class."],
      ["Pewarisan dari banyak class", "Kotlin tetap hanya mengizinkan satu induk class."],
    ],
  }, {
    title: "Data classes",
    prompt: "What do you get automatically by writing `data class` instead of `class`?",
    hint: "Things that help when holding data.",
    options: [
      ["A neat toString, == by contents, and copy()", "Right. All generated from the constructor's properties."],
      ["Saving to a database", "data classes have nothing to do with databases."],
      ["Nullable properties", "Nullability comes from ?, not data class."],
      ["Inheriting from many classes", "Kotlin still allows only one parent class."],
    ],
  }),
  blank("kotlin-class-02", "class Hero([[0]] name: String) {\n    var hp = 100\n        [[1]] set\n}", [["val"], ["private"]], {
    title: "Hero",
    prompt: "Jadikan name property yang tidak bisa diganti, dan hp hanya bisa diubah dari dalam class.",
    hint: "Kata untuk nilai tetap, lalu kata yang menyembunyikan setter.",
  }, {
    title: "Hero",
    prompt: "Make name a property that can't be replaced, and let hp change only from inside the class.",
    hint: "The fixed-value word, then the word that hides the setter.",
  }),
  quiz("kotlin-warisan-01", 2, {
    title: "Tidak bisa diwarisi",
    prompt: "`class Animal` lalu `class Cat : Animal()` error. Kenapa?",
    hint: "Class Kotlin tertutup secara default.",
    options: [
      ["Cat harus memakai extends", "Kotlin memakai titik dua, bukan extends."],
      ["Animal harus interface", "Class juga bisa diwarisi, kalau dibuka."],
      ["Animal harus ditandai open", "Betul. Tulis `open class Animal`."],
      ["Kotlin tidak mendukung pewarisan", "Kotlin mendukungnya."],
    ],
  }, {
    title: "Can't inherit",
    prompt: "`class Animal` then `class Cat : Animal()` fails. Why?",
    hint: "Kotlin classes are closed by default.",
    options: [
      ["Cat must use extends", "Kotlin uses a colon, not extends."],
      ["Animal must be an interface", "Classes can be inherited too, once opened."],
      ["Animal must be marked open", "Right. Write `open class Animal`."],
      ["Kotlin doesn't support inheritance", "It does."],
    ],
  }),
  blank("kotlin-warisan-02", "open class Shape {\n    [[0]] fun area() = 0.0\n}\n\nclass Square(val s: Double) : Shape() {\n    [[1]] fun area() = s * s\n}", [["open"], ["override"]], {
    title: "Luas persegi",
    prompt: "Izinkan area ditimpa di Shape, lalu timpa di Square.",
    hint: "Kata pembuka, lalu kata penimpa.",
  }, {
    title: "Square area",
    prompt: "Allow area to be overridden in Shape, then override it in Square.",
    hint: "The opening word, then the overriding word.",
  }),
];
export default pack;

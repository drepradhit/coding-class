import { blank, quiz } from "@/lib/exercise-pack";

// swift course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("swift-halo-01", 3, {
    title: "Sisipkan nilai",
    prompt: "`let lives = 3` Baris mana yang menampilkan `Nyawa: 3`?",
    hint: "Garis miring terbalik lalu kurung.",
    options: [
      ["`print(\"Nyawa: $lives\")`", "Itu gaya Kotlin; Swift menampilkan `$lives` apa adanya."],
      ["`print(\"Nyawa: {lives}\")`", "Kurung kurawal tidak dipakai untuk interpolation di Swift."],
      ["`print(\"Nyawa: \" + lives)`", "String tidak bisa langsung ditambah Int."],
      ["`print(\"Nyawa: \\(lives)\")`", "Betul. `\\(...)` adalah string interpolation Swift."],
    ],
  }, {
    title: "Drop in a value",
    prompt: "`let lives = 3` Which line prints `Lives: 3`?",
    hint: "A backslash, then parentheses.",
    options: [
      ["`print(\"Lives: $lives\")`", "That's Kotlin style; Swift prints `$lives` literally."],
      ["`print(\"Lives: {lives}\")`", "Swift doesn't use braces for interpolation."],
      ["`print(\"Lives: \" + lives)`", "A String can't be added to an Int directly."],
      ["`print(\"Lives: \\(lives)\")`", "Right. `\\(...)` is Swift's string interpolation."],
    ],
  }),
  blank("swift-halo-02", "let name = \"Rani\"\n[[0]](\"Halo, \\(name)!\")", [["print"]], {
    title: "Tampilkan sapaan",
    prompt: "Tampilkan sapaan ke layar.",
    hint: "Fungsi cetak bawaan Swift.",
  }, {
    title: "Print a greeting",
    prompt: "Show the greeting on screen.",
    hint: "Swift's built-in print function.",
  }),
  quiz("swift-variabel-01", 1, {
    title: "Campur tipe",
    prompt: "`let a = 3` dan `let b = 1.5`. Kenapa `a * b` ditolak?",
    hint: "Swift tidak mengubah tipe diam-diam.",
    options: [
      ["let tidak bisa dihitung", "Konstanta bisa dipakai dalam hitungan."],
      ["a bertipe Int dan b bertipe Double", "Betul. Tulis `Double(a) * b`."],
      ["Perkalian harus memakai fungsi multiply", "Swift memakai operator * biasa."],
      ["b harus ditulis 1,5", "Desimal di kode memakai titik."],
    ],
  }, {
    title: "Mixed types",
    prompt: "`let a = 3` and `let b = 1.5`. Why is `a * b` rejected?",
    hint: "Swift doesn't change types silently.",
    options: [
      ["Constants can't be used in math", "Constants work fine in calculations."],
      ["a is an Int and b is a Double", "Right. Write `Double(a) * b`."],
      ["Multiplication needs a multiply function", "Swift uses the regular * operator."],
      ["b should be written 1,5", "Decimals in code use a dot."],
    ],
  }),
  blank("swift-variabel-02", "[[0]] maxLevel = 50\n[[1]] coins = 0\ncoins += 10", [["let"], ["var"]], {
    title: "Tetap dan berubah",
    prompt: "maxLevel tidak pernah berubah, coins bertambah terus.",
    hint: "Konstanta, lalu variabel.",
  }, {
    title: "Fixed and changing",
    prompt: "maxLevel never changes; coins keeps growing.",
    hint: "A constant, then a variable.",
  }),
  quiz("swift-alur-01", 2, {
    title: "Rentang setengah terbuka",
    prompt: "Angka apa saja yang dilalui `for i in 0..<3`?",
    hint: "`..<` tidak termasuk angka akhir.",
    options: [
      ["0, 1, 2, 3", "Itu `0...3`."],
      ["1, 2, 3", "Mulainya dari 0."],
      ["0, 1, 2", "Betul. Berhenti sebelum 3."],
      ["3, 2, 1", "Itu urutan mundur."],
    ],
  }, {
    title: "Half-open ranges",
    prompt: "Which numbers does `for i in 0..<3` go through?",
    hint: "`..<` excludes the end number.",
    options: [
      ["0, 1, 2, 3", "That's `0...3`."],
      ["1, 2, 3", "It starts at 0."],
      ["0, 1, 2", "Right. It stops before 3."],
      ["3, 2, 1", "That's counting down."],
    ],
  }),
  blank("swift-alur-02", "switch temp {\ncase ..<20:\n    print(\"dingin\")\ncase 20...30:\n    print(\"sejuk\")\n[[0]]:\n    print(\"panas\")\n}", [["default"]], {
    title: "Switch lengkap",
    prompt: "Tambahkan cabang untuk semua suhu lainnya supaya switch lengkap.",
    hint: "Kata untuk \"selain itu\" di switch.",
  }, {
    title: "A complete switch",
    prompt: "Add a branch for every other temperature so the switch is complete.",
    hint: "The \"anything else\" word in a switch.",
  }),
  quiz("swift-fungsi-01", 0, {
    title: "Label argumen",
    prompt: "`func send(to user: String)` Cara memanggilnya adalah...",
    hint: "Label dipakai saat memanggil, nama dipakai di dalam fungsi.",
    options: [
      ["`send(to: \"Rani\")`", "Betul. `to` adalah label untuk pemanggil."],
      ["`send(user: \"Rani\")`", "user adalah nama di dalam fungsi, bukan label."],
      ["`send(\"Rani\")`", "Tanpa `_`, label wajib ditulis."],
      ["`send(to user: \"Rani\")`", "Saat memanggil, hanya label yang ditulis."],
    ],
  }, {
    title: "Argument labels",
    prompt: "`func send(to user: String)` How do you call it?",
    hint: "The label is used when calling, the name inside the function.",
    options: [
      ["`send(to: \"Rani\")`", "Right. `to` is the caller's label."],
      ["`send(user: \"Rani\")`", "user is the name inside the function, not the label."],
      ["`send(\"Rani\")`", "Without `_`, the label is required."],
      ["`send(to user: \"Rani\")`", "When calling, only the label is written."],
    ],
  }),
  blank("swift-fungsi-02", "func cube([[0]] x: Int) [[1]] Int {\n    x * x * x\n}\nprint(cube(3))", [["_"], ["->"]], {
    title: "Pangkat tiga",
    prompt: "Buat cube bisa dipanggil tanpa label, dan tulis tanda tipe hasil.",
    hint: "Garis bawah untuk tanpa label, lalu panah.",
  }, {
    title: "Cubed",
    prompt: "Let cube be called without a label, and write the result-type sign.",
    hint: "An underscore for no label, then an arrow.",
  }),
  quiz("swift-optional-01", 3, {
    title: "Membuka optional",
    prompt: "Cara paling aman memakai `let n: Int? = Int(input)` adalah...",
    hint: "Jangan sampai aplikasi crash kalau isinya nil.",
    options: [
      ["`print(n! + 1)`", "! membuat crash kalau n bernilai nil."],
      ["`print(n + 1)`", "Optional tidak bisa langsung dihitung."],
      ["`print(n.value + 1)`", "Optional tidak punya property value."],
      ["`if let n { print(n + 1) }`", "Betul. Blok hanya jalan kalau ada isinya."],
    ],
  }, {
    title: "Opening an optional",
    prompt: "The safest way to use `let n: Int? = Int(input)` is...",
    hint: "Don't let the app crash when it's nil.",
    options: [
      ["`print(n! + 1)`", "! crashes when n is nil."],
      ["`print(n + 1)`", "An optional can't be used in math directly."],
      ["`print(n.value + 1)`", "Optionals have no value property."],
      ["`if let n { print(n + 1) }`", "Right. The block runs only when there's a value."],
    ],
  }),
  blank("swift-optional-02", "let nickname: String[[0]] = nil\nprint(nickname [[1]] \"tamu\")", [["?"], ["??"]], {
    title: "Nama cadangan",
    prompt: "Jadikan nickname optional, lalu tampilkan \"tamu\" kalau kosong.",
    hint: "Satu tanda tanya, lalu dua tanda tanya.",
  }, {
    title: "A fallback name",
    prompt: "Make nickname optional, then print \"tamu\" when it's empty.",
    hint: "One question mark, then two.",
  }),
  quiz("swift-koleksi-01", 1, {
    title: "Baca dictionary",
    prompt: "`let hp = [\"Bit\": 100]` Apa tipe `hp[\"Rani\"]`?",
    hint: "Kuncinya bisa saja tidak ada.",
    options: [
      ["`Int`", "Kunci yang tidak ada tidak bisa menghasilkan Int biasa."],
      ["`Int?`", "Betul. Hasil membaca dictionary selalu optional."],
      ["`String`", "Nilai dictionary ini bertipe Int."],
      ["Error compile", "Membaca kunci yang tidak ada itu sah; hasilnya nil."],
    ],
  }, {
    title: "Reading a dictionary",
    prompt: "`let hp = [\"Bit\": 100]` What's the type of `hp[\"Rani\"]`?",
    hint: "The key might not exist.",
    options: [
      ["`Int`", "A missing key can't produce a plain Int."],
      ["`Int?`", "Right. Reading a dictionary always gives an optional."],
      ["`String`", "This dictionary's values are Ints."],
      ["Compile error", "Reading a missing key is valid; the result is nil."],
    ],
  }),
  blank("swift-koleksi-02", "let evens = nums.[[0]] { $0 % 2 == 0 }\nlet total = nums.[[1]](0, +)", [["filter"], ["reduce"]], {
    title: "Genap dan total",
    prompt: "Ambil angka genap, lalu jumlahkan semua angka jadi satu nilai.",
    hint: "Saring, lalu gabungkan.",
  }, {
    title: "Evens and total",
    prompt: "Keep the even numbers, then add every number into one value.",
    hint: "Filter, then combine.",
  }),
  quiz("swift-struct-01", 0, {
    title: "Salinan atau berbagi",
    prompt: "`struct P { var x = 0 }; var a = P(); var b = a; b.x = 5` Berapa `a.x`?",
    hint: "struct adalah value type.",
    options: [
      ["0", "Betul. b adalah salinan, jadi a tidak berubah."],
      ["5", "Itu yang terjadi kalau P adalah class."],
      ["nil", "x punya nilai awal 0, bukan optional."],
      ["Error compile", "Kodenya sah."],
    ],
  }, {
    title: "Copy or share",
    prompt: "`struct P { var x = 0 }; var a = P(); var b = a; b.x = 5` What is `a.x`?",
    hint: "A struct is a value type.",
    options: [
      ["0", "Right. b is a copy, so a doesn't change."],
      ["5", "That's what happens if P is a class."],
      ["nil", "x starts at 0; it isn't optional."],
      ["Compile error", "The code is valid."],
    ],
  }),
  blank("swift-struct-02", "struct Counter {\n    var count = 0\n    [[0]] func bump() {\n        count += 1\n    }\n}", [["mutating"]], {
    title: "Method pengubah",
    prompt: "Method struct ini mengubah count. Tambahkan kata kunci yang dibutuhkan.",
    hint: "Kata yang berarti \"mengubah\".",
  }, {
    title: "A changing method",
    prompt: "This struct method changes count. Add the keyword it needs.",
    hint: "The word meaning \"changing\".",
  }),
  quiz("swift-protocol-01", 2, {
    title: "Siapa yang bisa",
    prompt: "Di Swift, tipe apa saja yang bisa memenuhi sebuah protocol?",
    hint: "Lebih luas daripada interface di Java.",
    options: [
      ["Hanya class", "Swift juga mengizinkan tipe lain."],
      ["Hanya struct", "Class juga bisa."],
      ["struct, class, dan enum", "Betul. Semuanya bisa memenuhi protocol."],
      ["Hanya tipe bawaan Swift", "Tipe buatanmu sendiri juga bisa."],
    ],
  }, {
    title: "Who can adopt it",
    prompt: "In Swift, which types can adopt a protocol?",
    hint: "Broader than interfaces in Java.",
    options: [
      ["Only classes", "Swift allows other types too."],
      ["Only structs", "Classes can too."],
      ["Structs, classes, and enums", "Right. They can all adopt protocols."],
      ["Only Swift's built-in types", "Your own types can too."],
    ],
  }),
  blank("swift-protocol-02", "[[0]] String {\n    var shout: String { self.uppercased() + \"!\" }\n}\nlet sorted = names.sorted { [[1]] < $1 }", [["extension"], ["$0"]], {
    title: "Tambah fitur",
    prompt: "Tambahkan property baru ke String, lalu urutkan nama dengan closure singkat.",
    hint: "Kata kunci penambah fitur, lalu nama singkat parameter pertama.",
  }, {
    title: "Add a feature",
    prompt: "Add a new property to String, then sort names with a shorthand closure.",
    hint: "The feature-adding keyword, then the short name of the first parameter.",
  }),
];
export default pack;

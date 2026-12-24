import type { Exercise } from "@/lib/exercise";
import { ask, gap, order } from "@/lib/exercise-pack";

export const swift: Exercise[] = [
  gap(
    "swift-halo-03",
    [
      ["Sisipkan hasil hitungan", "Put a result in the text"],
      ["Lengkapi supaya tampil `Rp7000`.", "Complete it so that it shows `Rp7000`."],
      ["Penyisipan diawali garis miring terbalik.", "Putting a value in starts with a backslash."],
      ["Tanpa tanda itu, yang tampil adalah tulisan hitungannya.", "Without that sign you see the calculation as text."],
    ],
    '[[0]]("Rp[[1]](3500 * 2)")',
    [["print"], ["\\"]],
  ),
  ask(
    "swift-halo-04",
    ["Kutip yang salah", "The wrong quotes"],
    ["`print('Halo')` ditolak: `single-quoted string literal found, use '\"'`. Apa yang diubah?", "`print('Hello')` is refused: `single-quoted string literal found, use '\"'`. What do you change?"],
    ["Pesannya sudah menyebut penggantinya.", "The message names the replacement."],
    [
      [["Kutip satu menjadi kutip dua", "Single quotes to double quotes"], ["Teks di Swift selalu memakai kutip dua.", "Text in Swift always uses double quotes."]],
      [["Tambahkan titik koma", "Add a semicolon"], ["Swift tidak membutuhkannya.", "Swift does not need one."]],
      [["Hapus kedua kutipnya", "Delete both quotes"], ["Lalu Swift mencari variabel dengan nama itu.", "Then Swift looks for a variable with that name."]],
      [["Ganti `print` menjadi `echo`", "Change `print` to `echo`"], ["`print` sudah benar.", "`print` was right."]],
    ],
  ),
  order(
    "swift-halo-05",
    [
      ["Program yang bisa dijalankan berkali-kali", "A program you can run many times"],
      ["Susun dari menulis kode sampai menjalankan programnya dua kali.", "Arrange the steps from writing the code to running the program twice."],
      ["`swiftc` membuat program, dan itu cukup sekali.", "`swiftc` makes the program, and once is enough."],
      ["Setelah kode diubah, jalankan `swiftc` lagi.", "After you change the code, use `swiftc` again."],
    ],
    ["Tulis kodenya", "Simpan sebagai hello.swift", "swiftc hello.swift -o hello", "./hello", "Tekan panah atas, lalu Enter"],
    ["Write the code", "Save it as hello.swift", "swiftc hello.swift -o hello", "./hello", "Press the up arrow, then Enter"],
  ),

  gap(
    "swift-variabel-03",
    [
      ["let atau var?", "let or var?"],
      ["Harga tetap, jumlahnya berubah. Isi kata yang tepat.", "The price is fixed and the quantity changes. Fill in the right words."],
      ["Lihat mana yang diubah di baris ketiga.", "Look at which one the third line changes."],
      ["Mulai dari `let`, ganti kalau memang harus berubah.", "Start with `let`, and switch only when it has to change."],
    ],
    "[[0]] price = 7000\n[[1]] quantity = 3\nquantity += 1\nprint(price * quantity) // [[2]]",
    [["let"], ["var"], ["28000"]],
  ),
  ask(
    "swift-variabel-04",
    ["Dua tipe berbeda", "Two different types"],
    ["`total` adalah `Int` dan `discount` adalah `Double`. Cara mengalikannya?", "`total` is an `Int` and `discount` is a `Double`. How do you multiply them?"],
    ["Keduanya harus bertipe sama, dan komanya tidak boleh hilang.", "Both have to be of the same type, and the decimals must not get lost."],
    [
      [["`Double(total) * discount`", "`Double(total) * discount`"], ["Keduanya sekarang `Double`.", "Now both are a `Double`."]],
      [["`total * discount`", "`total * discount`"], ["Swift tidak mencampur tipe.", "Swift does not mix types."]],
      [["`total * Int(discount)`", "`total * Int(discount)`"], ["`Int(0.1)` menjadi 0.", "`Int(0.1)` becomes 0."]],
      [["`\"total\" * discount`", "`\"total\" * discount`"], ["Itu teks.", "That is text."]],
    ],
  ),
  ask(
    "swift-variabel-05",
    ["Ketikan pengguna", "What the user typed"],
    ["`let quantity = readLine()` lalu `quantity * 7000` ditolak. Kenapa?", "`let quantity = readLine()` and then `quantity * 7000` is refused. Why?"],
    ["Tipe apa yang diberikan `readLine()`?", "What type does `readLine()` give?"],
    [
      [["Itu teks yang mungkin kosong, jadi harus diubah dulu dengan `Int(...)`", "It is text that may be missing, so convert it with `Int(...)` first"], ["Dan periksa apakah berhasil.", "And check that it worked."]],
      [["`7000` terlalu besar", "`7000` is too large"], ["`Int` jauh lebih besar dari itu.", "An `Int` can hold far more."]],
      [["Harus `var`", "It has to be a `var`"], ["`quantity` tidak diubah.", "`quantity` does not change."]],
      [["`*` hanya untuk `Double`", "`*` is only for `Double`"], ["`Int` juga boleh.", "`Int` works too."]],
    ],
  ),

  gap(
    "swift-alur-03",
    [
      ["Sampai atau sebelum?", "Up to or before?"],
      ["Isi yang tampil.", "Fill in what shows."],
      ["Satu bentuk mengikutkan angka terakhir, satu lagi tidak.", "One form includes the last number, the other does not."],
      ["`..<` cocok untuk nomor di array, karena nomornya berhenti sebelum `count`.", "`..<` suits array numbers, because those stop before `count`."],
    ],
    'var a = 0\nfor _ in 1...4 { a += 1 }\nprint(a) // [[0]]\n\nvar b = 0\nfor _ in 1..<4 { b += 1 }\nprint(b) // [[1]]',
    [["4"], ["3"]],
  ),
  ask(
    "swift-alur-04",
    ["Belum lengkap", "Not complete"],
    ["`switch hour { case 8..<17: ... }` ditolak: `switch must be exhaustive`. Apa yang ditambahkan?", "`switch hour { case 8..<17: ... }` is refused: `switch must be exhaustive`. What do you add?"],
    ["Apa yang terjadi pada jam 20?", "What happens at 20:00?"],
    [
      [["`default:`", "`default:`"], ["Menangani semua jam yang lain.", "It handles every other hour."]],
      [["`break`", "`break`"], ["`case` di Swift sudah berhenti sendiri.", "A `case` in Swift stops by itself."]],
      [["Titik koma di akhir", "A semicolon at the end"], ["Tidak berhubungan dengan kelengkapan.", "That has nothing to do with it."]],
      [["`if` di dalam `case`", "An `if` inside the `case`"], ["Jam lainnya tetap tidak ditangani.", "The other hours are still not handled."]],
    ],
  ),
  gap(
    "swift-alur-05",
    [
      ["Keluar dari menu", "Leave the menu"],
      ["Baca ketikan. Keluar kalau tidak ada ketikan, atau kalau `x`.", "Read what is typed. Leave when there is nothing, or when it is `x`."],
      ["Satu kata berarti \"ini harus benar, kalau tidak...\".", "One word means \"this has to be true, or else...\"."],
      ["Setelah `guard`, `choice` pasti berisi teks.", "After the `guard`, `choice` is sure to hold text."],
    ],
    'while true {\n    [[0]] let choice = readLine(), choice != "x" [[1]] { [[2]] }\n    print(choice)\n}',
    [["guard"], ["else"], ["break"]],
  ),

  gap(
    "swift-fungsi-03",
    [
      ["Fungsi dengan nilai bawaan", "A function with a default"],
      ["`total(price: 7000)` harus memberi 7000.", "`total(price: 7000)` has to give 7000."],
      ["Tipe hasilnya ditulis setelah sebuah panah.", "The result's type comes after an arrow."],
      ["Isi satu baris boleh ditulis tanpa `return`.", "A one-line body needs no `return`."],
    ],
    "[[0]] total(price: Int, quantity: Int = [[1]]) [[2]] Int {\n    price * quantity\n}",
    [["func"], ["1"], ["->"]],
  ),
  ask(
    "swift-fungsi-04",
    ["Label di pemanggilan", "Labels in the call"],
    ["`func sell(_ quantity: Int, to customer: String)`. Pemanggilan mana yang benar?", "`func sell(_ quantity: Int, to customer: String)`. Which call is right?"],
    ["`_` menghilangkan label. Kata pertama dari dua kata dipakai di luar.", "`_` removes the label. Of two words, the first is used outside."],
    [
      [["`sell(2, to: \"Sari\")`", "`sell(2, to: \"Sari\")`"], ["Terbaca seperti kalimat.", "It reads like a sentence."]],
      [["`sell(quantity: 2, to: \"Sari\")`", "`sell(quantity: 2, to: \"Sari\")`"], ["`_` berarti tanpa label.", "The `_` means no label."]],
      [["`sell(2, customer: \"Sari\")`", "`sell(2, customer: \"Sari\")`"], ["`customer` hanya dipakai di dalam fungsi.", "`customer` is only used inside the function."]],
      [["`sell(2, \"Sari\")`", "`sell(2, \"Sari\")`"], ["Label `to:` wajib.", "The label `to:` is required."]],
    ],
  ),
  ask(
    "swift-fungsi-05",
    ["Tanda &", "The & sign"],
    ["Kenapa pemanggilannya ditulis `sell(2, from: &stock)`, dengan `&`?", "Why is the call written `sell(2, from: &stock)`, with an `&`?"],
    ["Parameternya ditulis `inout`.", "The parameter is marked `inout`."],
    [
      [["Fungsinya boleh mengubah `stock` yang asli", "The function may change the original `stock`"], ["Tandanya memperingatkan siapa pun yang membaca.", "The sign warns anyone who reads it."]],
      [["`stock` dikirim ke internet", "`stock` is sent over the internet"], ["Semuanya tetap di programmu.", "It all stays in your program."]],
      [["`stock` disalin dua kali", "`stock` is copied twice"], ["Justru yang aslinya yang dipakai.", "The original itself is used."]],
      [["`&` berarti \"dan\"", "`&` means \"and\""], ["\"Dan\" di Swift adalah `&&`.", "\"And\" is `&&` in Swift."]],
    ],
  ),

  gap(
    "swift-optional-03",
    [
      ["Buka kotaknya", "Open the box"],
      ["Tampilkan harga kalau ada. Kalau tidak, pakai 0 di baris terakhir.", "Show the price if there is one. If not, use 0 on the last line."],
      ["Dua kata membuka kotak untuk dipakai di dalam `{ }`.", "Two words open the box for use inside the `{ }`."],
      ["`??` memberi pengganti tanpa `if`.", "`??` gives a replacement without an `if`."],
    ],
    'let prices = ["donut": 7000]\n\n[[0]] [[1]] price = prices["donut"] {\n    print(price)\n}\nprint(prices["pie"] [[2]] 0)',
    [["if"], ["let"], ["??"]],
  ),
  ask(
    "swift-optional-04",
    ["Berhenti di tengah jalan", "It stops halfway"],
    ["`Fatal error: Unexpectedly found nil while unwrapping an Optional value`. Apa yang kamu cari di baris itu?", "`Fatal error: Unexpectedly found nil while unwrapping an Optional value`. What do you look for on that line?"],
    ["Tanda apa yang membuka paksa?", "Which sign forces a box open?"],
    [
      [["Tanda `!` setelah sebuah nilai", "A `!` after a value"], ["Ganti dengan `if let`, `guard let`, atau `??`.", "Replace it with `if let`, `guard let` or `??`."]],
      [["Tanda `?` setelah sebuah tipe", "A `?` after a type"], ["Itu hanya memberi tahu bahwa nilainya boleh kosong.", "That only says it may be missing."]],
      [["Kurung kurawal yang kurang", "A missing brace"], ["Itu ditolak sebelum program jalan.", "That is refused before the program runs."]],
      [["`print` yang salah tulis", "A misspelled `print`"], ["Itu juga ditolak sebelum jalan.", "That is refused before it runs as well."]],
    ],
  ),
  ask(
    "swift-optional-05",
    ["Yang tampil: Optional(7000)", "It shows Optional(7000)"],
    ["`print(prices[\"donut\"])` menampilkan `Optional(7000)`. Apa artinya?", "`print(prices[\"donut\"])` shows `Optional(7000)`. What does it mean?"],
    ["Yang kamu cetak kotaknya atau isinya?", "Did you print the box or what is in it?"],
    [
      [["Nilainya ada, tapi masih di dalam kotak", "The value is there, but still in its box"], ["Buka dulu sebelum ditampilkan.", "Open it before you show it."]],
      [["Harganya tidak ada", "There is no price"], ["Kalau tidak ada, yang tampil `nil`.", "If there were none, it would show `nil`."]],
      [["Harganya boleh ditawar", "The price is negotiable"], ["Ini tentang tipe, bukan tentang harga.", "This is about types, not prices."]],
      [["Ada 7000 pilihan", "There are 7000 options"], ["7000 adalah harganya.", "7000 is the price."]],
    ],
  ),

  gap(
    "swift-koleksi-03",
    [
      ["Saring, lalu jumlahkan", "Filter, then add up"],
      ["Jumlahkan harga yang paling banyak 12000.", "Add up the prices up to 12000."],
      ["Isi yang sedang dilihat punya nama pendek dengan tanda dolar.", "The item you are looking at has a short name with a dollar sign."],
      ["7000 + 12000 = 19000.", "7000 + 12000 = 19000."],
    ],
    "let prices = [15000, 7000, 12000]\nlet cheap = prices.[[0]] { [[1]] <= 12000 }\nprint(cheap.[[2]](0, +)) // 19000",
    [["filter"], ["$0"], ["reduce"]],
  ),
  ask(
    "swift-koleksi-04",
    ["Daftar kosong", "An empty list"],
    ["`cakes` bisa saja kosong. Cara aman mengambil kue pertama?", "`cakes` may be empty. What is a safe way to take the first cake?"],
    ["Yang aman memberi optional.", "The safe one gives an optional."],
    [
      [["`cakes.first`", "`cakes.first`"], ["Memberi `nil` kalau kosong.", "It gives `nil` when empty."]],
      [["`cakes[0]`", "`cakes[0]`"], ["Program berhenti dengan `Index out of range`.", "The program stops with `Index out of range`."]],
      [["`cakes[1]`", "`cakes[1]`"], ["Itu yang kedua, dan juga menghentikan program.", "That is the second one, and it stops the program too."]],
      [["`cakes.count`", "`cakes.count`"], ["Itu jumlahnya.", "That is how many there are."]],
    ],
  ),
  ask(
    "swift-koleksi-05",
    ["Urutan yang berubah", "The order that changes"],
    ["Daftar harga dari dictionary tampil dengan urutan berbeda setiap kali program jalan. Apa solusinya?", "Prices from a dictionary show in another order on every run. What is the solution?"],
    ["Dictionary dibuat untuk mencari, bukan untuk urutan.", "A dictionary is made for looking up, not for order."],
    [
      [["Urutkan dengan `sorted(by:)` sebelum ditampilkan", "Sort it with `sorted(by:)` before showing it"], ["Urutannya sekarang selalu sama.", "Now the order is always the same."]],
      [["Jadikan `let`", "Make it a `let`"], ["Isinya tetap, urutannya tetap acak.", "The contents are fixed, the order stays random."]],
      [["Tambahkan kuncinya dua kali", "Add the keys twice"], ["Kunci hanya bisa ada sekali.", "A key exists only once."]],
      [["Jalankan ulang sampai benar", "Run it again until it is right"], ["Besok urutannya berubah lagi.", "Tomorrow it changes again."]],
    ],
  ),

  gap(
    "swift-struct-03",
    [
      ["Struct yang bisa berubah", "A struct that can change"],
      ["Stok boleh dibaca siapa pun, tapi hanya `sell` yang mengubahnya.", "Anyone may read the stock, but only `sell` changes it."],
      ["Fungsi yang mengubah struct diberi satu kata khusus.", "A function that changes a struct gets a special word."],
      ["`private(set)` hanya menutup pengisiannya, bukan pembacaannya.", "`private(set)` only closes off setting it, not reading it."],
    ],
    "[[0]] Cake {\n    [[1]](set) var stock: Int\n\n    [[2]] func sell(_ quantity: Int) {\n        stock -= quantity\n    }\n}",
    [["struct"], ["private"], ["mutating"]],
  ),
  gap(
    "swift-struct-04",
    [
      ["Disalin atau dipakai bersama?", "Copied or shared?"],
      ["`Note` adalah **struct**, `Board` adalah **class**. Isi yang tampil.", "`Note` is a **struct**, `Board` is a **class**. Fill in what shows."],
      ["Struct disalin saat disimpan ke variabel lain.", "A struct is copied when you store it in another variable."],
      ["Dua nama untuk class yang sama melihat perubahan yang sama.", "Two names for one class object see the same change."],
    ],
    "var a = Note(number: 1)\nvar b = a\nb.number = 2\nprint(a.number) // [[0]]\n\nlet c = Board(number: 1)\nlet d = c\nd.number = 2\nprint(c.number) // [[1]]",
    [["1"], ["2"]],
  ),
  ask(
    "swift-struct-05",
    ["Kue yang tidak bisa dijual", "A cake you cannot sell"],
    ["`let donut = Cake(...)` lalu `donut.sell(2)` ditolak: `'donut' is a 'let' constant`. `Cake` adalah struct. Apa yang diubah?", "`let donut = Cake(...)` and then `donut.sell(2)` is refused: `'donut' is a 'let' constant`. `Cake` is a struct. What do you change?"],
    ["Menjual mengubah isi struct-nya.", "Selling changes the struct."],
    [
      [["`let donut` menjadi `var donut`", "`let donut` to `var donut`"], ["Struct dengan `let` tidak bisa berubah sama sekali.", "A struct in a `let` cannot change at all."]],
      [["Hapus `mutating` dari `sell`", "Remove `mutating` from `sell`"], ["Lalu `sell` sendiri yang ditolak.", "Then `sell` itself is refused."]],
      [["Ganti `2` menjadi `1`", "Change `2` to `1`"], ["Jumlahnya bukan masalah.", "The quantity is not the problem."]],
      [["Panggil `Cake.sell(2)`", "Call `Cake.sell(2)`"], ["Yang dijual adalah satu kue, bukan cetakannya.", "You sell one cake, not the mould."]],
    ],
  ),

  gap(
    "swift-protocol-03",
    [
      ["Janji dan isinya", "The promise and its body"],
      ["Setiap `Product` berjanji punya harga. Penuhi untuk `Candle`.", "Every `Product` promises a price. Keep that promise for `Candle`."],
      ["Janji ditulis dengan satu kata khusus, dan dipenuhi dengan titik dua.", "A promise has its own word, and you take it on with a colon."],
      ["`{ get }` berarti harganya harus bisa dibaca.", "`{ get }` means the price must be readable."],
    ],
    "[[0]] Product {\n    var price: Int { get }\n}\n\nstruct Candle[[1]] Product {\n    let [[2]] = 2000\n}",
    [["protocol"], [":"], ["price"]],
  ),
  ask(
    "swift-protocol-04",
    ["Bentuk pendek", "The short form"],
    ["Mana yang sama artinya dengan `names.sorted(by: { a, b in a.count < b.count })`?", "Which one means the same as `names.sorted(by: { a, b in a.count < b.count })`?"],
    ["`$0` adalah masukan pertama, `$1` yang kedua.", "`$0` is the first input, `$1` the second."],
    [
      [["`names.sorted { $0.count < $1.count }`", "`names.sorted { $0.count < $1.count }`"], ["Closure terakhir boleh di luar kurung.", "The last closure may go outside the brackets."]],
      [["`names.sorted { $1.count < $0.count }`", "`names.sorted { $1.count < $0.count }`"], ["Itu urutan terbalik.", "That is the reverse order."]],
      [["`names.sorted()`", "`names.sorted()`"], ["Itu urut abjad.", "That sorts by letter."]],
      [["`names.count < names.count`", "`names.count < names.count`"], ["Itu selalu `false`.", "That is always `false`."]],
    ],
  ),
  ask(
    "swift-protocol-05",
    ["Pilihan baru", "A new choice"],
    ["Kamu menambah `case qris` ke enum `Payment`. Sekarang `switch` di `describe` ditolak compiler. Ini baik atau buruk?", "You add `case qris` to the enum `Payment`. Now the compiler refuses the `switch` in `describe`. Is that good or bad?"],
    ["Apa yang terjadi kalau compiler diam saja?", "What would happen if the compiler stayed silent?"],
    [
      [["Baik, compiler menunjukkan tempat yang harus kamu lengkapi", "Good, the compiler shows you where to add it"], ["Tidak ada pembayaran QRIS yang terlupa.", "No QRIS payment is forgotten."]],
      [["Buruk, enum tidak boleh ditambah", "Bad, you may not add to an enum"], ["Boleh. Lengkapi saja `switch`-nya.", "You may. Just complete the `switch`."]],
      [["Baik, dan boleh diabaikan", "Good, and you may ignore it"], ["Programnya tidak akan jalan.", "The program will not run."]],
      [["Buruk, `switch` harus dihapus", "Bad, the `switch` has to go"], ["Cukup tambah satu `case`.", "One more `case` is enough."]],
    ],
  ),

  ask(
    "swift-proyek-01",
    ["Nama file yang penting", "A file name that matters"],
    ["Menu kamu tulis di `menu.swift`. `swiftc Shop.swift menu.swift` memberi `expressions are not allowed at the top level`. Kenapa?", "You wrote the menu in `menu.swift`. `swiftc Shop.swift menu.swift` gives `expressions are not allowed at the top level`. Why?"],
    ["Swift harus tahu file mana yang dimulai.", "Swift needs to know which file starts."],
    [
      [["File yang jalan lebih dulu harus bernama `main.swift`", "The file that runs first has to be called `main.swift`"], ["Ganti nama file-nya.", "Rename the file."]],
      [["`Shop.swift` harus ditulis terakhir", "`Shop.swift` has to come last"], ["Urutannya tidak berpengaruh.", "The order does not matter."]],
      [["Menu butuh titik koma", "The menu needs semicolons"], ["Swift tidak membutuhkannya.", "Swift does not need them."]],
      [["Hanya satu file yang boleh dipakai", "You may only use one file"], ["Boleh beberapa.", "Several are fine."]],
    ],
  ),
  gap(
    "swift-proyek-02",
    [
      ["Penolakan yang rapi", "A tidy refusal"],
      ["Panggil `sell`, dan tampilkan alasan kalau ditolak.", "Call `sell`, and show the reason when it is refused."],
      ["Fungsi yang bisa gagal dipanggil dengan satu kata di depannya.", "A function that can fail is called with one word in front."],
      ["Hanya `Refused` yang ditangkap di sini.", "Only `Refused` is caught here."],
    ],
    '[[0]] {\n    let total = [[1]] shop.sell(number: 1, quantity: 99)\n    print(total)\n} [[2]] let refused as Refused {\n    print(refused.message)\n}',
    [["do"], ["try"], ["catch"]],
  ),
  order(
    "swift-proyek-03",
    [
      ["Pesanan yang ditolak", "An order that is refused"],
      ["Pembeli minta 5 tart, padahal stoknya 2. Susun yang terjadi.", "A customer asks for 5 tarts, but there are only 2. Arrange what happens."],
      ["Pemeriksaan terjadi sebelum stok disentuh.", "The check comes before the stock is touched."],
      ["Stok dan pemasukan tidak pernah berubah.", "The stock and the income never change."],
    ],
    ["Menu memanggil shop.sell", "guard memeriksa nomor kue", "guard memeriksa jumlahnya", "sell melempar Refused.badQuantity", "catch menampilkan pesannya"],
    ["The menu calls shop.sell", "A guard checks the cake number", "A guard checks the quantity", "sell throws Refused.badQuantity", "The catch shows the message"],
  ),
];

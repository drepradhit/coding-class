import type { Exercise } from "@/lib/exercise";
import { ask, gap, order } from "@/lib/exercise-pack";

export const kotlin: Exercise[] = [
  gap(
    "kotlin-halo-03",
    [
      ["Program terkecil", "The smallest program"],
      ["Lengkapi supaya tampil `Rp7000`.", "Complete it so that it shows `Rp7000`."],
      ["Fungsi ditulis dengan tiga huruf. Program mulai dari fungsi yang selalu sama namanya.", "A function starts with three letters. A program begins in a function that always has the same name."],
      ["`${...}` menyisipkan hasil hitungan ke dalam teks.", "`${...}` puts the result of a calculation into text."],
    ],
    '[[0]] [[1]]() {\n    [[2]]("Rp${3500 * 2}")\n}',
    [["fun"], ["main"], ["println"]],
  ),
  order(
    "kotlin-halo-04",
    [
      ["Setelah kode diubah", "After changing the code"],
      ["Kamu mengubah satu baris di `hello.kt`. Susun sampai perubahannya terlihat.", "You change a line in `hello.kt`. Arrange the steps until the change shows."],
      ["`java` hanya menjalankan yang sudah dibuat `kotlinc`.", "`java` only runs what `kotlinc` made."],
      ["Kalau `kotlinc` dilewati, yang jalan masih versi lama.", "Skip `kotlinc` and the old version still runs."],
    ],
    ["Ubah hello.kt", "Simpan file", "kotlinc hello.kt -include-runtime -d hello.jar", "java -jar hello.jar"],
    ["Change hello.kt", "Save the file", "kotlinc hello.kt -include-runtime -d hello.jar", "java -jar hello.jar"],
  ),
  ask(
    "kotlin-halo-05",
    ["Perintah yang tidak dikenal", "An unknown command"],
    ["Kamu baru menambahkan `C:\\kotlinc\\bin` ke Path, tapi terminal masih bilang `kotlinc is not recognized`. Apa yang dicoba lebih dulu?", "You just added `C:\\kotlinc\\bin` to Path, but the terminal still says `kotlinc is not recognized`. What do you try first?"],
    ["Terminal membaca Path hanya sekali.", "A terminal reads Path only once."],
    [
      [["Tutup terminal, lalu buka yang baru", "Close the terminal and open a new one"], ["Path dibaca saat terminal dibuka.", "Path is read when a terminal opens."]],
      [["Unduh Kotlin lagi", "Download Kotlin again"], ["Filenya sudah ada di laptopmu.", "The files are already on your laptop."]],
      [["Ganti nama `hello.kt`", "Rename `hello.kt`"], ["Terminal belum menemukan `kotlinc` sama sekali.", "The terminal has not even found `kotlinc`."]],
      [["Hapus JDK", "Remove the JDK"], ["Kotlin justru membutuhkannya.", "Kotlin needs it."]],
    ],
  ),

  gap(
    "kotlin-variabel-03",
    [
      ["val atau var?", "val or var?"],
      ["Harga tetap, jumlahnya berubah.", "The price is fixed and the quantity changes."],
      ["Lihat mana yang diubah di baris ketiga.", "Look at which one the third line changes."],
      ["Mulai dari `val`, ganti kalau memang harus berubah.", "Start with `val`, and switch only when it has to change."],
    ],
    "[[0]] price = 7000\n[[1]] quantity = 3\nquantity += 1\nprintln(price * quantity) // [[2]]",
    [["val"], ["var"], ["28000"]],
  ),
  ask(
    "kotlin-variabel-04",
    ["Ketikan yang salah", "The wrong thing typed"],
    ["Pengguna mengetik `tiga` saat diminta jumlah. Program harus tetap jalan. Mana yang dipakai?", "The user types `three` when asked for a quantity. The program has to keep going. What do you use?"],
    ["Akhiran namanya menjelaskan apa yang diberikan kalau gagal.", "The end of the name tells you what you get when it fails."],
    [
      [["`readln().toIntOrNull()`", "`readln().toIntOrNull()`"], ["Hasilnya `null`, dan kamu bisa memeriksanya.", "It gives `null`, and you can check for that."]],
      [["`readln().toInt()`", "`readln().toInt()`"], ["Berhenti dengan `NumberFormatException`.", "It stops with a `NumberFormatException`."]],
      [["`readln().length`", "`readln().length`"], ["Itu jumlah hurufnya.", "That is the number of letters."]],
      [["`readln() * 1`", "`readln() * 1`"], ["Teks tidak bisa dikalikan.", "You cannot multiply text."]],
    ],
  ),
  gap(
    "kotlin-variabel-05",
    [
      ["Dengan atau tanpa koma", "With or without decimals"],
      ["Tebak hasilnya, lalu jalankan.", "Guess the results, then run it."],
      ["Dua `Int` memberi `Int`.", "Two `Int`s give an `Int`."],
      ["Cukup satu `Double` supaya komanya tidak hilang.", "One `Double` is enough to keep the decimals."],
    ],
    "println(9 / 2)   // [[0]]\nprintln(9 / 2.0) // [[1]]\nprintln(9 % 2)   // [[2]]",
    [["4"], ["4.5"], ["1"]],
  ),

  gap(
    "kotlin-alur-03",
    [
      ["Sapaan menurut jam", "A greeting by the hour"],
      ["Lengkapi supaya jam 9 memberi `Morning`.", "Complete it so that 9 o'clock gives `Morning`."],
      ["Rentang diperiksa dengan satu kata pendek. Sisanya punya kata sendiri.", "A short word checks a range. The rest has its own word."],
      ["Tanpa `else`, Kotlin menolak karena belum semua jam ditangani.", "Without `else`, Kotlin refuses because not every hour is covered."],
    ],
    'val greeting = [[0]] (hour) {\n    [[1]] 8..11 -> "Morning"\n    [[2]] -> "Closed"\n}',
    [["when"], ["in"], ["else"]],
  ),
  ask(
    "kotlin-alur-04",
    ["Berapa putaran?", "How many rounds?"],
    ["`for (i in 0..<cakes.size)`, dan `cakes` berisi 3 kue. Berapa kali jalan, dan nomor terakhirnya berapa?", "`for (i in 0..<cakes.size)`, and `cakes` holds 3 cakes. How many rounds, and what is the last number?"],
    ["`..<` berhenti sebelum angka terakhir.", "`..<` stops before the last number."],
    [
      [["3 kali, terakhir 2", "3 times, the last is 2"], ["Cocok dengan nomor di daftar: 0, 1, 2.", "That matches the numbers in the list: 0, 1, 2."]],
      [["4 kali, terakhir 3", "4 times, the last is 3"], ["Itu `0..3`, dan nomor 3 tidak ada.", "That is `0..3`, and there is no number 3."]],
      [["3 kali, terakhir 3", "3 times, the last is 3"], ["Dimulai dari 0, bukan 1.", "It starts at 0, not 1."]],
      [["2 kali, terakhir 2", "2 times, the last is 2"], ["0 juga dihitung.", "0 counts too."]],
    ],
  ),
  ask(
    "kotlin-alur-05",
    ["if tanpa else", "An if without else"],
    ["`val label = if (stock == 0) \"Sold out\"` ditolak. Kenapa?", "`val label = if (stock == 0) \"Sold out\"` is refused. Why?"],
    ["Apa isi `label` kalau stoknya 5?", "What does `label` hold when the stock is 5?"],
    [
      [["Tidak ada nilai untuk keadaan lainnya", "There is no value for the other case"], ["Tambahkan `else`.", "Add an `else`."]],
      [["`if` tidak boleh memberi nilai", "An `if` may not give a value"], ["Di Kotlin boleh, asal lengkap.", "In Kotlin it may, as long as it is complete."]],
      [["Harus memakai `===`", "You have to use `===`"], ["`==` sudah benar.", "`==` is right."]],
      [["`label` harus `var`", "`label` has to be a `var`"], ["`val` boleh, nilainya hanya diisi sekali.", "A `val` is fine, it is set only once."]],
    ],
  ),

  gap(
    "kotlin-fungsi-03",
    [
      ["Fungsi satu baris", "A one-line function"],
      ["`total(7000)` harus memberi 7000.", "`total(7000)` has to give 7000."],
      ["Nilai bawaan ditulis setelah `=`. Isi fungsinya juga.", "A default comes after an `=`. So does the body of the function."],
      ["Tipe hasil ditulis setelah titik dua.", "The result's type comes after a colon."],
    ],
    "[[0]] total(price: Int, quantity: Int = [[1]]): Int [[2]] price * quantity",
    [["fun"], ["1"], ["="]],
  ),
  ask(
    "kotlin-fungsi-04",
    ["Lewati yang di tengah", "Skip the middle one"],
    ["`fun order(customer: String, cake: String = \"donut\", quantity: Int = 1)`. Kamu mau 3 donat untuk Sari. Pemanggilan mana yang benar?", "`fun order(customer: String, cake: String = \"donut\", quantity: Int = 1)`. You want 3 donuts for Sari. Which call is right?"],
    ["Sebut nama masukan yang kamu isi.", "Name the input you are filling in."],
    [
      [["`order(\"Sari\", quantity = 3)`", "`order(\"Sari\", quantity = 3)`"], ["`cake` memakai nilai bawaannya.", "`cake` uses its default."]],
      [["`order(\"Sari\", 3)`", "`order(\"Sari\", 3)`"], ["3 masuk ke `cake`, yang harus teks.", "The 3 goes to `cake`, which has to be text."]],
      [["`order(\"Sari\", , 3)`", "`order(\"Sari\", , 3)`"], ["Tidak bisa dikosongkan seperti itu.", "You cannot leave a gap like that."]],
      [["`order(quantity = 3)`", "`order(quantity = 3)`"], ["`customer` wajib diisi.", "`customer` is required."]],
    ],
  ),
  ask(
    "kotlin-fungsi-05",
    ["Apa itu `it`?", "What is `it`?"],
    ["Di `prices.filter { it > 9000 }`, apa isi `it`?", "In `prices.filter { it > 9000 }`, what does `it` hold?"],
    ["Lambda ini dijalankan sekali untuk setiap isi.", "This lambda runs once for every item."],
    [
      [["Satu harga, yang sedang diperiksa", "One price, the one being checked"], ["`it` adalah satu-satunya masukan lambda.", "`it` is the lambda's only input."]],
      [["Seluruh daftar", "The whole list"], ["Itu `prices`.", "That is `prices`."]],
      [["Nomor urutnya", "Its position"], ["Untuk itu ada `filterIndexed`.", "For that there is `filterIndexed`."]],
      [["Hasil `filter`", "The result of `filter`"], ["Hasilnya baru ada setelah semuanya diperiksa.", "The result only exists after all are checked."]],
    ],
  ),

  gap(
    "kotlin-null-03",
    [
      ["Tanda yang tepat", "The right sign"],
      ["`note` boleh kosong. Tampilkan panjangnya dengan aman, lalu pakai teks pengganti.", "`note` may be missing. Show its length safely, then use a replacement text."],
      ["Yang satu melewati, yang lain mengganti. Keduanya memakai tanda tanya.", "One skips, the other replaces. Both use a question mark."],
      ["`?:` disebut Elvis operator, karena mirip rambutnya.", "`?:` is called the Elvis operator, because it looks like his hair."],
    ],
    'val note: String[[0]] = null\nprintln(note[[1]]length)     // null\nprintln(note [[2]] "no note") // no note',
    [["?"], ["?."], ["?:"]],
  ),
  ask(
    "kotlin-null-04",
    ["Dua tanda seru", "Two exclamation marks"],
    ["`prices[\"pie\"]!!` berhenti dengan `NullPointerException`. Pai tidak ada di map. Perbaikan terbaik?", "`prices[\"pie\"]!!` stops with a `NullPointerException`. There is no pie in the map. What is the best fix?"],
    ["Beri nilai untuk keadaan kosong.", "Give a value for when it is missing."],
    [
      [["`prices[\"pie\"] ?: 0`", "`prices[\"pie\"] ?: 0`"], ["Program lanjut dengan 0.", "The program goes on with 0."]],
      [["`prices[\"pie\"]!!!!`", "`prices[\"pie\"]!!!!`"], ["Nilainya tetap kosong.", "It is still missing."]],
      [["`prices!![\"pie\"]`", "`prices!![\"pie\"]`"], ["Map-nya ada. Yang kosong isinya.", "The map is there. What is missing is the pie."]],
      [["Jadikan `prices` sebuah `var`", "Make `prices` a `var`"], ["Itu tidak menambah pai.", "That adds no pie."]],
    ],
  ),
  ask(
    "kotlin-null-05",
    ["Jalan kalau ada", "Run it if it is there"],
    ["`price?.let { println(it) }`. Apa yang terjadi kalau `price` kosong?", "`price?.let { println(it) }`. What happens when `price` is missing?"],
    ["Perhatikan tanda sebelum titiknya.", "Look at the sign before the dot."],
    [
      [["Tidak ada yang tampil, dan program lanjut", "Nothing shows, and the program goes on"], ["`?.` melewati semuanya.", "`?.` skips it all."]],
      [["Yang tampil `null`", "It shows `null`"], ["Isi `{ }` tidak pernah dijalankan.", "The `{ }` never runs."]],
      [["Program berhenti", "The program stops"], ["Itu terjadi dengan `!!`.", "That happens with `!!`."]],
      [["Yang tampil `0`", "It shows `0`"], ["Tidak ada pengganti di sini.", "There is no replacement here."]],
    ],
  ),

  gap(
    "kotlin-koleksi-03",
    [
      ["Kue yang murah", "Cheap cakes"],
      ["Ambil nama kue yang harganya paling banyak 12000.", "Take the names of cakes up to 12000."],
      ["Saring dulu, lalu ubah setiap isinya.", "Filter first, then change every item."],
      ["Daftar `menu` sendiri tidak berubah.", "The list `menu` itself does not change."],
    ],
    "val cheap = menu\n    .[[0]] { it.price <= 12000 }\n    .[[1]] { [[2]].name }",
    [["filter"], ["map"], ["it"]],
  ),
  ask(
    "kotlin-koleksi-04",
    ["Tidak bisa ditambah", "You cannot add to it"],
    ["`val cakes = listOf(\"Donut\")` lalu `cakes.add(\"Pie\")` ditolak: `unresolved reference 'add'`. Apa yang diubah?", "`val cakes = listOf(\"Donut\")` and then `cakes.add(\"Pie\")` is refused: `unresolved reference 'add'`. What do you change?"],
    ["Cara membuat daftarnya yang menentukan.", "It depends on how the list was made."],
    [
      [["`listOf` menjadi `mutableListOf`", "`listOf` to `mutableListOf`"], ["Daftar ini bisa ditambah.", "This one can grow."]],
      [["`val` menjadi `var`", "`val` to `var`"], ["Lalu variabelnya bisa diganti, tapi daftarnya tetap tidak punya `add`.", "Then you can replace the variable, but the list still has no `add`."]],
      [["`add` menjadi `push`", "`add` to `push`"], ["`push` tidak ada di daftar Kotlin.", "Kotlin lists have no `push`."]],
      [["`\"Pie\"` menjadi `'Pie'`", "`\"Pie\"` to `'Pie'`"], ["Kutip satu hanya untuk satu huruf.", "Single quotes hold one letter only."]],
    ],
  ),
  ask(
    "kotlin-koleksi-05",
    ["Pembeli yang berbeda", "Different customers"],
    ["`setOf(\"Sari\", \"Budi\", \"Sari\").size` memberi berapa?", "What does `setOf(\"Sari\", \"Budi\", \"Sari\").size` give?"],
    ["Set membuang yang kembar.", "A set drops doubles."],
    [
      [["2", "2"], ["Sari dan Budi.", "Sari and Budi."]],
      [["3", "3"], ["Itu jawaban untuk `listOf`.", "That is the answer for `listOf`."]],
      [["1", "1"], ["Budi juga ada.", "Budi is there too."]],
      [["Error", "An error"], ["Isi yang kembar boleh ditulis, hanya disimpan sekali.", "You may write doubles, they are stored once."]],
    ],
  ),

  gap(
    "kotlin-class-03",
    [
      ["Jaga stoknya", "Guard the stock"],
      ["Stok boleh dibaca dari luar, tapi hanya class ini yang mengubahnya.", "Others may read the stock, but only this class changes it."],
      ["Yang ditutup hanya pengisiannya.", "Only setting it is closed off."],
      ["`val name` di constructor langsung menjadi isi objek.", "`val name` in the constructor becomes part of the object right away."],
    ],
    "[[0]] Cake([[1]] name: String, stock: Int) {\n    var stock = stock\n        [[2]] set\n}",
    [["class"], ["val"], ["private"]],
  ),
  ask(
    "kotlin-class-04",
    ["Dua struk yang sama", "Two equal receipts"],
    ["`Line(\"Donut\", 2) == Line(\"Donut\", 2)` memberi `false`. Kamu mau `true`. Apa yang diubah?", "`Line(\"Donut\", 2) == Line(\"Donut\", 2)` gives `false`. You want `true`. What do you change?"],
    ["`Line` hanya menyimpan data.", "`Line` only holds data."],
    [
      [["`class Line` menjadi `data class Line`", "`class Line` to `data class Line`"], ["Sekarang `==` membandingkan isinya.", "Now `==` compares the contents."]],
      [["`==` menjadi `===`", "`==` to `===`"], ["`===` bertanya apakah objeknya sama. Tetap `false`.", "`===` asks whether it is the same object. Still `false`."]],
      [["`==` menjadi `=`", "`==` to `=`"], ["Itu mengisi, bukan membandingkan.", "That sets instead of comparing."]],
      [["`class Line` menjadi `open class Line`", "`class Line` to `open class Line`"], ["Itu untuk pewarisan.", "That is for inheritance."]],
    ],
  ),
  gap(
    "kotlin-class-05",
    [
      ["Salin dan ubah", "Copy and change"],
      ["`Line` adalah data class dengan `cake` dan `quantity`. Buat salinan dengan jumlah 5, lalu pecah isinya.", "`Line` is a data class with `cake` and `quantity`. Make a copy with quantity 5, then unpack it."],
      ["Salinan dibuat dengan fungsi yang namanya sama dengan artinya dalam bahasa Inggris.", "The function that makes one is named after what it does."],
      ["Yang asli tidak berubah.", "The original does not change."],
    ],
    'val line = Line("Donut", 2)\nval bigger = line.[[0]]([[1]] = 5)\nval (cake, quantity) = bigger\nprintln("$quantity x $cake") // [[2]] x Donut',
    [["copy"], ["quantity"], ["5"]],
  ),

  gap(
    "kotlin-warisan-03",
    [
      ["Boleh diwarisi", "Open to inheritance"],
      ["`BirthdayCake` mewarisi `PlainCake`, dan mengganti harganya.", "`BirthdayCake` inherits from `PlainCake` and changes the price."],
      ["Class dan isinya harus dibuka dulu. Yang mengganti diberi tanda.", "The class and what is in it have to be opened first. The replacement is marked."],
      ["Tanpa kata pertama, Kotlin bilang `This type is final`.", "Without the first word, Kotlin says `This type is final`."],
    ],
    "[[0]] class PlainCake {\n    open val price = 7000\n}\n\nclass BirthdayCake : PlainCake[[1]] {\n    [[2]] val price = 70000\n}",
    [["open"], ["()"], ["override"]],
  ),
  ask(
    "kotlin-warisan-04",
    ["Kenapa tanpa else?", "Why no else?"],
    ["`Payment` adalah `sealed interface` dengan tiga jenis. `when` di `describe` tidak punya `else`. Kenapa boleh?", "`Payment` is a `sealed interface` with three kinds. The `when` in `describe` has no `else`. Why is that fine?"],
    ["Siapa yang bisa menambah jenis baru?", "Who can add a new kind?"],
    [
      [["Compiler tahu semua jenisnya, dan ketiganya sudah ditangani", "The compiler knows every kind, and all three are handled"], ["Jenis baru akan membuat kode ini ditolak.", "A new kind would make it refuse this code."]],
      [["`else` tidak ada di Kotlin", "Kotlin has no `else`"], ["Ada, dan sering dipakai.", "It does, and it is common."]],
      [["Karena `when` ada di dalam fungsi", "Because the `when` is in a function"], ["Tempatnya tidak berpengaruh.", "The place does not matter."]],
      [["Karena `Cash` ditulis pertama", "Because `Cash` comes first"], ["Urutannya tidak berpengaruh.", "The order does not matter."]],
    ],
  ),
  ask(
    "kotlin-warisan-05",
    ["Label dari mana?", "Where does the label come from?"],
    ["`GiftBox` tidak menulis `label()`, tapi `GiftBox(4).label()` memberi `Product`. Dari mana?", "`GiftBox` has no `label()` of its own, but `GiftBox(4).label()` gives `Product`. Where does it come from?"],
    ["Interface di Kotlin boleh berisi lebih dari sekadar janji.", "An interface in Kotlin may hold more than promises."],
    [
      [["Dari isi bawaan di interface `Product`", "From the default in the interface `Product`"], ["Class boleh menggantinya dengan `override`.", "A class may replace it with `override`."]],
      [["Dari `PlainCake`", "From `PlainCake`"], ["`GiftBox` tidak mewarisi `PlainCake`.", "`GiftBox` does not inherit from `PlainCake`."]],
      [["Dari nama class-nya", "From the class's name"], ["Lalu hasilnya `GiftBox`.", "Then it would give `GiftBox`."]],
      [["Dari `main`", "From `main`"], ["`main` hanya memanggilnya.", "`main` only calls it."]],
    ],
  ),

  gap(
    "kotlin-proyek-01",
    [
      ["Tolak nomor yang salah", "Refuse a wrong number"],
      ["Ambil kue menurut nomornya. Kalau tidak ada, tolak.", "Take a cake by its number. If there is none, refuse."],
      ["Yang pertama memberi `null` untuk nomor di luar daftar. Yang terakhir melempar error.", "The first gives `null` for a number outside the list. The last one throws an error."],
      ["Pembeli menghitung dari 1, daftar menghitung dari 0.", "Customers count from 1, lists count from 0."],
    ],
    'val cake = cakes.[[0]](number - 1)\n    [[1]] [[2]] Refused("There is no cake number $number")',
    [["getOrNull"], ["?:"], ["throw"]],
  ),
  ask(
    "kotlin-proyek-02",
    ["Dua main", "Two mains"],
    ["`kotlinc Shop.kt ShopTest.kt Main.kt ...` ditolak: `conflicting overloads: fun main()`. Apa yang dilakukan?", "`kotlinc Shop.kt ShopTest.kt Main.kt ...` is refused: `conflicting overloads: fun main()`. What do you do?"],
    ["Tes dan menu adalah dua program yang memakai aturan yang sama.", "The test and the menu are two programs that share the rules."],
    [
      [["Compile dua kali: `Shop.kt` dengan tes, lalu `Shop.kt` dengan menu", "Compile twice: `Shop.kt` with the test, then `Shop.kt` with the menu"], ["Setiap program punya satu `main`.", "Each program has one `main`."]],
      [["Hapus `ShopTest.kt`", "Delete `ShopTest.kt`"], ["Lalu tidak ada yang memeriksa aturannya.", "Then nothing checks the rules."]],
      [["Salin `Shop.kt` ke `Main.kt`", "Copy `Shop.kt` into `Main.kt`"], ["Lalu tes memeriksa kode yang berbeda dari programnya.", "Then the tests check other code than the program runs."]],
      [["Tulis `main` dengan huruf besar", "Write `main` with a capital"], ["Lalu programnya tidak bisa dimulai.", "Then the program cannot start."]],
    ],
  ),
  order(
    "kotlin-proyek-03",
    [
      ["Pesanan yang ditolak", "An order that is refused"],
      ["Pembeli minta 5 tart, padahal stoknya 2. Susun yang terjadi.", "A customer asks for 5 tarts, but there are only 2. Arrange what happens."],
      ["Dari menu ke toko, ke kue, lalu kembali.", "From the menu to the shop, to the cake, and back."],
      ["Pemasukan ditambah setelah `take`, jadi tidak berubah kalau ditolak.", "The income is added after `take`, so a refusal never changes it."],
    ],
    ["Menu memanggil shop.sell(3, 5)", "Shop menemukan kue nomor 3", "Cake.take(5) melempar Refused", "catch menampilkan pesannya", "Menu tampil lagi"],
    ["The menu calls shop.sell(3, 5)", "Shop finds cake number 3", "Cake.take(5) throws Refused", "The catch shows the message", "The menu shows again"],
  ),
];

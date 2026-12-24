import type { Exercise } from "@/lib/exercise";
import { ask, gap, order } from "@/lib/exercise-pack";

export const rust: Exercise[] = [
  gap(
    "rust-halo-03",
    [
      ["Program pertama", "A first program"],
      ["Lengkapi supaya tampil `Rp7000`.", "Complete it so that it shows `Rp7000`."],
      ["Nama fungsi tempat program mulai, lalu tanda yang mudah terlupa.", "The function where a program starts, then a sign that is easy to forget."],
      ["Tanpa `!`, Rust mencari fungsi biasa bernama `println` dan tidak menemukannya.", "Without the `!`, Rust looks for an ordinary function `println` and finds none."],
    ],
    'fn [[0]]() {\n    println[[1]]("Rp[[2]]", 3500 * 2);\n}',
    [["main"], ["!"], ["{}"]],
  ),
  ask(
    "rust-halo-04",
    ["Pesan dari Cargo", "A message from Cargo"],
    ["`cargo run` menjawab `could not find Cargo.toml`. Apa yang terjadi?", "`cargo run` answers `could not find Cargo.toml`. What happened?"],
    ["Cargo mencari proyek di folder tempat terminal berada.", "Cargo looks for a project in the folder the terminal is in."],
    [
      [["Terminal tidak berada di folder proyek", "The terminal is not in the project folder"], ["Masuk dulu dengan `cd`.", "Go there first with `cd`."]],
      [["Rust belum terpasang", "Rust is not installed"], ["Kalau begitu `cargo` sendiri tidak dikenal.", "Then `cargo` itself would be unknown."]],
      [["`main.rs` berisi kesalahan", "`main.rs` holds a mistake"], ["Cargo belum sampai membaca kodemu.", "Cargo has not read your code yet."]],
      [["Kamu harus membuat `Cargo.toml` sendiri", "You have to write `Cargo.toml` yourself"], ["`cargo new` sudah membuatnya.", "`cargo new` already made it."]],
    ],
  ),
  order(
    "rust-halo-05",
    [
      ["Proyek baru", "A new project"],
      ["Susun dari terminal kosong sampai programmu tampil.", "Arrange the steps from an empty terminal to your program on screen."],
      ["Masuk ke folder proyek sebelum menjalankan apa pun.", "Go into the project folder before you run anything."],
      ["`cargo run` meng-compile sendiri kalau kodenya berubah.", "`cargo run` compiles by itself when the code changed."],
    ],
    ["cargo new learn", "cd learn", "Ubah src/main.rs", "Simpan file", "cargo run"],
    ["cargo new learn", "cd learn", "Change src/main.rs", "Save the file", "cargo run"],
  ),

  gap(
    "rust-variabel-03",
    [
      ["Yang boleh berubah", "What may change"],
      ["Jumlahnya bertambah, namanya tidak.", "The quantity grows, the name does not."],
      ["Variabel biasa tidak bisa berubah. Satu kata tambahan mengizinkannya.", "A plain variable cannot change. One extra word allows it."],
      ["Tanpa `mut`: `E0384: cannot assign twice to immutable variable`.", "Without `mut`: `E0384: cannot assign twice to immutable variable`."],
    ],
    '[[0]] name = "Sari";\nlet [[1]] quantity = 3;\nquantity += 1;\nprintln!("{[[2]]}: {quantity}"); // Sari: 4',
    [["let"], ["mut"], ["name"]],
  ),
  ask(
    "rust-variabel-04",
    ["Tipe yang berbeda", "Different types"],
    ["`let weight = 0.25; let quantity = 4;` lalu `weight * quantity` ditolak. Apa yang benar?", "`let weight = 0.25; let quantity = 4;` and then `weight * quantity` is refused. What is right?"],
    ["Rust tidak pernah mengubah tipe sendiri.", "Rust never converts types by itself."],
    [
      [["`weight * quantity as f64`", "`weight * quantity as f64`"], ["Sekarang keduanya `f64`.", "Now both are `f64`."]],
      [["`weight * \"quantity\"`", "`weight * \"quantity\"`"], ["Itu teks.", "That is text."]],
      [["`weight as u32 * quantity`", "`weight as u32 * quantity`"], ["0.25 menjadi 0, jadi hasilnya 0.", "0.25 becomes 0, so the result is 0."]],
      [["`mut weight * quantity`", "`mut weight * quantity`"], ["`mut` hanya mengizinkan perubahan.", "`mut` only allows changes."]],
    ],
  ),
  ask(
    "rust-variabel-05",
    ["parse selalu gagal", "parse always fails"],
    ["Kamu membaca `3` dengan `read_line`, tapi `text.parse::<u32>()` selalu memberi `Err`. Kenapa?", "You read `3` with `read_line`, but `text.parse::<u32>()` always gives an `Err`. Why?"],
    ["Tombol apa yang ditekan setelah angkanya?", "Which key did you press after the number?"],
    [
      [["Enter ikut terbaca, jadi perlu `trim()`", "The Enter is read too, so you need `trim()`"], ["Teksnya `\"3\\n\"`, bukan `\"3\"`.", "The text is `\"3\\n\"`, not `\"3\"`."]],
      [["`u32` tidak bisa menyimpan 3", "A `u32` cannot hold 3"], ["Bisa, sampai lebih dari 4 miliar.", "It can, up to more than 4 billion."]],
      [["`parse` hanya untuk `f64`", "`parse` only works for `f64`"], ["Untuk banyak tipe.", "It works for many types."]],
      [["Kurang `println!`", "A missing `println!`"], ["Itu hanya menampilkan.", "That only shows things."]],
    ],
  ),

  gap(
    "rust-alur-03",
    [
      ["Jam buka", "Opening hours"],
      ["Lengkapi `match` yang memberi hasil.", "Complete a `match` that gives a result."],
      ["Dua pilihan digabung dengan garis tegak. \"Selain itu\" adalah garis bawah.", "A vertical bar joins two options. \"Anything else\" is an underscore."],
      ["Tanpa `_`, Rust menolak karena masih ada hari lain.", "Without the `_`, Rust refuses, because there are other days."],
    ],
    'let hours = [[0]] day {\n    "Saturday" | "Sunday" [[1]] "10-15",\n    [[2]] => "8-17",\n};',
    [["match"], ["=>"], ["_"]],
  ),
  ask(
    "rust-alur-04",
    ["Berapa kali?", "How many times?"],
    ["Berapa kali isi `for n in 1..5 { ... }` dijalankan?", "How often does the body of `for n in 1..5 { ... }` run?"],
    ["Tanpa `=`, angka terakhir tidak ikut.", "Without `=`, the last number is left out."],
    [
      [["4 kali", "4 times"], ["1, 2, 3, 4.", "1, 2, 3, 4."]],
      [["5 kali", "5 times"], ["Itu `1..=5`.", "That is `1..=5`."]],
      [["6 kali", "6 times"], ["Itu `0..=5`.", "That is `0..=5`."]],
      [["Terus-menerus", "Forever"], ["Itu `loop`.", "That is a `loop`."]],
    ],
  ),
  gap(
    "rust-alur-05",
    [
      ["Berhenti di waktu yang tepat", "Stop at the right time"],
      ["Jual 2 donat per putaran sampai stok habis. Berapa putaran?", "Sell 2 donuts each round until the stock is gone. How many rounds?"],
      ["6, 4, 2, 0.", "6, 4, 2, 0."],
      ["Setelah putaran ke-3 stoknya 0, lalu `break`.", "After round 3 the stock is 0, then `break`."],
    ],
    'let mut stock = 6;\nlet mut rounds = 0;\n[[0]] {\n    if stock == 0 {\n        [[1]];\n    }\n    stock -= 2;\n    rounds += 1;\n}\nprintln!("{rounds}"); // [[2]]',
    [["loop"], ["break"], ["3"]],
  ),

  gap(
    "rust-fungsi-03",
    [
      ["Harga total", "The total price"],
      ["Fungsi ini menerima dua `u32` dan memberi `u32`.", "This function takes two `u32`s and gives a `u32`."],
      ["Tipe hasil ditulis setelah tanda panah.", "The type of the result comes after an arrow."],
      ["Baris terakhir tanpa `;` menjadi hasilnya.", "The last line without a `;` is the result."],
    ],
    "[[0]] total(price: u32, quantity: [[1]]) [[2]] u32 {\n    price * quantity\n}",
    [["fn"], ["u32"], ["->"]],
  ),
  ask(
    "rust-fungsi-04",
    ["Satu titik koma", "One semicolon"],
    ["`fn total(price: u32) -> u32 { price * 2; }` ditolak: `expected u32, found ()`. Kenapa?", "`fn total(price: u32) -> u32 { price * 2; }` is refused: `expected u32, found ()`. Why?"],
    ["Baca lagi akhir baris terakhir.", "Look again at the end of the last line."],
    [
      [["`;` membuang hasilnya", "The `;` throws the result away"], ["Hapus `;`, atau tulis `return price * 2;`.", "Remove the `;`, or write `return price * 2;`."]],
      [["`u32` tidak bisa dikali", "You cannot multiply a `u32`"], ["Bisa.", "You can."]],
      [["`return` selalu wajib", "`return` is always required"], ["Tidak, baris terakhir tanpa `;` sudah menjadi hasil.", "No, a last line without `;` is the result."]],
      [["`price` harus `mut`", "`price` has to be `mut`"], ["Nilainya tidak diubah.", "It is not changed."]],
    ],
  ),
  ask(
    "rust-fungsi-05",
    ["Mungkin tidak ada", "It may not be there"],
    ["`try_sell(stock: u32, quantity: u32) -> Option<u32>` memberi sisa stok. Apa hasil `try_sell(1, 2)`?", "`try_sell(stock: u32, quantity: u32) -> Option<u32>` gives the stock that is left. What does `try_sell(1, 2)` give?"],
    ["Sisanya akan menjadi minus, dan `u32` tidak bisa minus.", "The rest would be below zero, and a `u32` cannot be."],
    [
      [["`None`", "`None`"], ["Penjualannya tidak bisa, dan pemanggil harus menanganinya.", "The sale is not possible, and the caller has to handle that."]],
      [["`Some(-1)`", "`Some(-1)`"], ["`u32` tidak pernah minus.", "A `u32` is never below zero."]],
      [["`Some(0)`", "`Some(0)`"], ["Itu hasil `try_sell(2, 2)`.", "That is `try_sell(2, 2)`."]],
      [["`null`", "`null`"], ["Rust tidak punya `null`.", "Rust has no `null`."]],
    ],
  ),

  ask(
    "rust-ownership-03",
    ["Milik siapa?", "Who owns it?"],
    ["`let donut = String::from(\"Donut\"); let gift = donut;` Siapa yang memiliki teksnya sekarang?", "`let donut = String::from(\"Donut\"); let gift = donut;` Who owns the text now?"],
    ["Setiap nilai punya tepat satu pemilik.", "Every value has exactly one owner."],
    [
      [["`gift`", "`gift`"], ["`donut` tidak bisa dipakai lagi.", "You can no longer use `donut`."]],
      [["`donut`", "`donut`"], ["Teksnya sudah pindah.", "The text has moved."]],
      [["Keduanya", "Both"], ["Pemilik selalu satu.", "There is always one owner."]],
      [["Tidak ada", "Nobody"], ["Nilai tanpa pemilik langsung dibersihkan.", "A value without an owner is cleaned up at once."]],
    ],
  ),
  gap(
    "rust-ownership-04",
    [
      ["Dua kue sungguhan", "Two real cakes"],
      ["`wrap` mengambil kuenya. Kamu masih mau memakai yang asli sesudahnya.", "`wrap` takes the cake. You still want to use the original afterwards."],
      ["Minta salinan penuh, dengan sengaja.", "Ask for a full copy, on purpose."],
      ["Yang berpindah ke `wrap` hanya salinannya.", "Only the copy moves into `wrap`."],
    ],
    'let donut = [[0]]::from("Donut");\nlet packed = wrap(donut.[[1]]());\nprintln!("{packed} {donut}");',
    [["String"], ["clone"]],
  ),
  ask(
    "rust-ownership-05",
    ["Kenapa angka boleh?", "Why are numbers fine?"],
    ["`let price = 7000; let same = price; println!(\"{price}\");` jalan, tapi dengan `String` tidak. Kenapa?", "`let price = 7000; let same = price; println!(\"{price}\");` works, but not with a `String`. Why?"],
    ["Seberapa mahal menyalinnya?", "How expensive is copying it?"],
    [
      [["Angka kecil dan tetap ukurannya, jadi disalin otomatis", "A number is small with a fixed size, so it is copied by itself"], ["`String` bisa sangat besar. Salinannya harus kamu minta.", "A `String` can be huge. You have to ask for a copy."]],
      [["Angka tidak punya pemilik", "Numbers have no owner"], ["Punya juga. `same` memiliki salinannya.", "They do. `same` owns the copy."]],
      [["`println!` hanya menerima angka", "`println!` only takes numbers"], ["Teks juga.", "It takes text too."]],
      [["`price` otomatis `mut`", "`price` is `mut` by itself"], ["Tidak, dan tidak ada yang berubah di sini.", "It is not, and nothing changes here."]],
    ],
  ),

  gap(
    "rust-borrow-03",
    [
      ["Pinjamkan untuk diubah", "Lend it to be changed"],
      ["`add_sugar` menambah teks pada kue yang asli.", "`add_sugar` adds text to the original cake."],
      ["Izin mengubah ditulis di tiga tempat.", "Permission to change it is written in three places."],
      ["Setelah pemanggilan, `cake` tetap milikmu.", "After the call, `cake` is still yours."],
    ],
    'fn add_sugar(cake: [[0]] String) {\n    cake.push_str(" sugar");\n}\n\nlet [[1]] cake = String::from("Donut");\nadd_sugar([[2]] cake);',
    [["&mut"], ["mut"], ["&mut"]],
  ),
  ask(
    "rust-borrow-04",
    ["Tolak atau terima?", "Refused or fine?"],
    ["`let first = &prices[0]; prices.push(15000); println!(\"{first}\");` Kenapa Rust menolaknya?", "`let first = &prices[0]; prices.push(15000); println!(\"{first}\");` Why does Rust refuse it?"],
    ["Apa yang bisa terjadi pada daftar yang bertambah panjang?", "What can happen to a list that grows?"],
    [
      [["`push` bisa memindahkan daftarnya, dan `first` menunjuk ke tempat lama", "`push` may move the list, and `first` would point to the old place"], ["Pakai `first` sebelum `push`, atau salin angkanya.", "Use `first` before the `push`, or copy the number."]],
      [["15000 terlalu besar", "15000 is too large"], ["Cukup untuk `i32` dan `u32`.", "It fits in an `i32` and a `u32`."]],
      [["`prices[0]` tidak ada", "`prices[0]` does not exist"], ["Compiler tidak memeriksa itu di sini.", "That is not what the compiler checks here."]],
      [["Hanya boleh ada satu `&` di seluruh program", "A program may only have one `&`"], ["Pembaca boleh banyak, selama tidak ada yang mengubah.", "There can be many readers, as long as nobody changes it."]],
    ],
  ),
  ask(
    "rust-borrow-05",
    ["Fungsi yang hanya membaca", "A function that only reads"],
    ["`count_letters` hanya menghitung huruf. Tipe masukan mana yang paling berguna?", "`count_letters` only counts letters. Which input type is the most useful?"],
    ["Pemanggil harus tetap memiliki teksnya, dan `\"teks\"` langsung juga harus bisa.", "The caller has to keep the text, and a plain `\"text\"` should work too."],
    [
      [["`text: &str`", "`text: &str`"], ["Menerima `\"teks\"` dan `&String`.", "It takes a `\"text\"` and a `&String`."]],
      [["`text: String`", "`text: String`"], ["Mengambil teksnya dari pemanggil.", "It takes the text away from the caller."]],
      [["`text: &mut String`", "`text: &mut String`"], ["Meminta izin mengubah yang tidak dibutuhkan.", "It asks for permission to change, which it does not need."]],
      [["`text: usize`", "`text: usize`"], ["Itu angka.", "That is a number."]],
    ],
  ),

  gap(
    "rust-struct-03",
    [
      ["Method untuk kue", "A method for a cake"],
      ["`sell` mengurangi stok, jadi kuenya berubah.", "`sell` lowers the stock, so the cake changes."],
      ["Method ditulis di blok sendiri, terpisah dari datanya.", "Methods go in a block of their own, apart from the data."],
      ["Dengan `&self` saja, Rust menolak: `E0594`.", "With only `&self`, Rust refuses: `E0594`."],
    ],
    "[[0]] Cake {\n    stock: u32,\n}\n\n[[1]] Cake {\n    fn sell(&[[2]] self, quantity: u32) {\n        self.stock -= quantity;\n    }\n}",
    [["struct"], ["impl"], ["mut"]],
  ),
  ask(
    "rust-struct-04",
    ["Tampilkan untuk memeriksa", "Show it to check"],
    ["`println!(\"{donut:?}\");` ditolak: `Cake doesn't implement Debug`. Apa yang ditambahkan?", "`println!(\"{donut:?}\");` is refused: `Cake doesn't implement Debug`. What do you add?"],
    ["Rust bisa menulis kemampuan ini untukmu.", "Rust can write this ability for you."],
    [
      [["`#[derive(Debug)]` di atas `struct Cake`", "`#[derive(Debug)]` above `struct Cake`"], ["Tampil sebagai `Cake { stock: 3 }`.", "It shows as `Cake { stock: 3 }`."]],
      [["`mut` di depan `donut`", "`mut` before `donut`"], ["Itu untuk mengubah.", "That is for changing it."]],
      [["`use Debug;` di atas file", "`use Debug;` at the top"], ["Itu tidak memberi kemampuan ke `Cake`.", "That does not give `Cake` the ability."]],
      [["`donut.clone()`", "`donut.clone()`"], ["Salinannya punya masalah yang sama.", "The copy has the same problem."]],
    ],
  ),
  ask(
    "rust-struct-05",
    ["Titik atau dua titik dua?", "A dot or two colons?"],
    ["Kenapa `Cake::new(...)` memakai `::`, tapi `donut.sell(2)` memakai titik?", "Why does `Cake::new(...)` use `::`, while `donut.sell(2)` uses a dot?"],
    ["Apakah sudah ada kuenya?", "Is there a cake yet?"],
    [
      [["`new` tidak punya `self`, karena kuenya belum ada", "`new` has no `self`, because there is no cake yet"], ["`sell` bekerja pada satu kue yang sudah ada.", "`sell` works on one cake that exists."]],
      [["`::` lebih cepat", "`::` is faster"], ["Tidak ada bedanya.", "There is no difference."]],
      [["`new` adalah kata kunci Rust", "`new` is a Rust keyword"], ["Hanya kebiasaan nama.", "It is only a customary name."]],
      [["`sell` ada di file lain", "`sell` is in another file"], ["Letaknya tidak berpengaruh.", "Its place does not matter."]],
    ],
  ),

  gap(
    "rust-enum-03",
    [
      ["Kembalian", "Change"],
      ["Keluarkan uang yang dibayar dari pilihan `Cash`.", "Take the money paid out of the `Cash` choice."],
      ["Sebut nama enum, lalu pilihannya.", "Name the enum, then the choice."],
      ["`paid` menjadi variabel yang bisa dipakai di kanan `=>`.", "`paid` becomes a variable you can use to the right of `=>`."],
    ],
    'match payment {\n    [[0]]::Cash { [[1]] } => format!("Change {}", paid - total),\n    Payment::Transfer(bank) => format!("Transfer {[[2]]}"),\n}',
    [["Payment"], ["paid"], ["bank"]],
  ),
  ask(
    "rust-enum-04",
    ["Cara bayar baru", "A new way to pay"],
    ["Kamu menambah `Payment::Voucher`, dan sekarang programnya ditolak dengan `E0004: non-exhaustive patterns`. Apa artinya?", "You add `Payment::Voucher`, and now the program is refused with `E0004: non-exhaustive patterns`. What does it mean?"],
    ["Rust menunjuk ke sebuah `match`.", "Rust points at a `match`."],
    [
      [["Ada `match` yang belum menangani voucher", "Some `match` does not handle vouchers yet"], ["Rust menemukan semua tempat yang harus diperbarui.", "Rust finds every place you have to update."]],
      [["Enum hanya boleh punya tiga pilihan", "An enum may only have three choices"], ["Tidak ada batasnya.", "There is no limit."]],
      [["Nama `Voucher` sudah dipakai", "The name `Voucher` is taken"], ["Pesannya akan berbeda.", "The message would be different."]],
      [["Enum harus dihapus dan dibuat ulang", "You have to delete the enum and start again"], ["Cukup tambahkan satu baris di `match`.", "One more line in the `match` is enough."]],
    ],
  ),
  ask(
    "rust-enum-05",
    ["Keluarkan isinya", "Take out what is inside"],
    ["`find_price(\"pie\")` memberi `Option<u32>`. Kamu mau memakai 0 kalau painya tidak ada. Mana yang tepat?", "`find_price(\"pie\")` gives an `Option<u32>`. You want 0 when there is no pie. What fits?"],
    ["Ada method yang menerima nilai pengganti.", "There is a method that takes a value to fall back on."],
    [
      [["`find_price(\"pie\").unwrap_or(0)`", "`find_price(\"pie\").unwrap_or(0)`"], ["Harganya, atau 0.", "The price, or 0."]],
      [["`find_price(\"pie\").unwrap()`", "`find_price(\"pie\").unwrap()`"], ["Program berhenti kalau `None`.", "The program stops on a `None`."]],
      [["`find_price(\"pie\") + 0`", "`find_price(\"pie\") + 0`"], ["`Option` tidak bisa dijumlahkan.", "You cannot add to an `Option`."]],
      [["`find_price(\"pie\") == 0`", "`find_price(\"pie\") == 0`"], ["Itu membandingkan, dan tipenya berbeda.", "That compares, and the types differ."]],
    ],
  ),

  gap(
    "rust-koleksi-03",
    [
      ["Kue yang murah", "Cheap cakes"],
      ["`prices` berisi `u32`. Kumpulkan yang di bawah 10000.", "`prices` holds `u32`s. Collect the ones below 10000."],
      ["Mulai membaca, saring, lalu kumpulkan.", "Start reading, filter, then collect."],
      ["Tipe `Vec<&u32>` memberi tahu `collect` apa yang harus dibuat.", "The type `Vec<&u32>` tells `collect` what to make."],
    ],
    "let cheap: [[0]]<&u32> = prices\n    .iter()\n    .[[1]](|price| **price < 10000)\n    .[[2]]();",
    [["Vec"], ["filter"], ["collect"]],
  ),
  ask(
    "rust-koleksi-04",
    ["Nomor yang tidak ada", "A number that is not there"],
    ["`cakes` berisi 2 kue. Apa bedanya `cakes[9]` dan `cakes.get(9)`?", "`cakes` holds 2 cakes. What is the difference between `cakes[9]` and `cakes.get(9)`?"],
    ["Yang satu memberi `Option`.", "One of them gives an `Option`."],
    [
      [["`cakes[9]` menghentikan program, `get(9)` memberi `None`", "`cakes[9]` stops the program, `get(9)` gives `None`"], ["Untuk nomor dari pengguna, pakai `get`.", "For a number from a user, use `get`."]],
      [["Tidak ada bedanya", "There is no difference"], ["Hasilnya sangat berbeda.", "They behave very differently."]],
      [["`cakes[9]` menambah tujuh kue kosong", "`cakes[9]` adds seven empty cakes"], ["Membaca tidak pernah menambah.", "Reading never adds."]],
      [["`get(9)` memberi kue terakhir", "`get(9)` gives the last cake"], ["Itu `last()`.", "That is `last()`."]],
    ],
  ),
  gap(
    "rust-koleksi-05",
    [
      ["Hitung penjualan", "Count the sales"],
      ["Hitung berapa kali setiap kue terjual.", "Count how often each cake was sold."],
      ["Kalau kuenya belum ada, mulai dari 0.", "When the cake is not there yet, start at 0."],
      ["`or_insert` memberi pinjaman ke angkanya, jadi `*` dipakai untuk mengubahnya.", "`or_insert` lends you the number, so you change it with a `*`."],
    ],
    'let mut sold: HashMap<&str, u32> = HashMap::[[0]]();\nfor cake in ["Donut", "Tart", "Donut"] {\n    *sold.[[1]](cake).or_insert([[2]]) += 1;\n}',
    [["new"], ["entry"], ["0"]],
  ),

  ask(
    "rust-result-03",
    ["Tanda tanya", "The question mark"],
    ["Apa yang dilakukan `?` di `let price: u32 = line.parse()?;` kalau `line` berisi `three`?", "What does the `?` in `let price: u32 = line.parse()?;` do when `line` holds `three`?"],
    ["Siapa yang akan menerima errornya?", "Who gets the error?"],
    [
      [["Fungsi ini selesai dan memberi `Err` ke pemanggil", "This function ends and gives the `Err` to its caller"], ["Pemanggil yang memutuskan.", "The caller decides."]],
      [["`price` menjadi 0", "`price` becomes 0"], ["Itu `unwrap_or(0)`.", "That is `unwrap_or(0)`."]],
      [["Seluruh program berhenti", "The whole program stops"], ["Itu `unwrap()`.", "That is `unwrap()`."]],
      [["Pengguna ditanya lagi", "The user is asked again"], ["Itu harus kamu tulis sendiri.", "You would have to write that yourself."]],
    ],
  ),
  gap(
    "rust-result-04",
    [
      ["Berhasil atau gagal", "It works or it fails"],
      ["Tangani kedua kemungkinan.", "Handle both cases."],
      ["Dua pilihan dari `Result` masing-masing dua dan tiga huruf.", "The two choices of a `Result` have two and three letters."],
      ["Lupa salah satunya: `E0004`.", "Forget one of them: `E0004`."],
    ],
    '[[0]] total("7000\\nthree") {\n    [[1]](sum) => println!("{sum}"),\n    [[2]](error) => println!("Refused: {error}"),\n}',
    [["match"], ["Ok"], ["Err"]],
  ),
  ask(
    "rust-result-05",
    ["Kapan expect?", "When to use expect?"],
    ["Di mana `expect(\"...\")` **tidak** cocok?", "Where does `expect(\"...\")` **not** fit?"],
    ["`expect` menghentikan program. Siapa yang salah di setiap keadaan?", "`expect` stops the program. Whose mistake is it in each case?"],
    [
      [["Pembeli mengetik `abc` saat diminta jumlah", "A customer types `abc` when asked for a quantity"], ["Salah ketik itu biasa. Tanya lagi.", "Typos are normal. Ask again."]],
      [["Harga tetap yang kamu tulis sendiri di kode", "A fixed price you wrote in the code"], ["Kalau itu gagal, ada bug.", "If that fails, there is a bug."]],
      [["Persiapan di dalam sebuah tes", "The setup inside a test"], ["Tes memang harus gagal dengan jelas.", "A test should fail clearly."]],
      [["Contoh kecil untuk belajar", "A small example for learning"], ["Di sana tidak masalah.", "It is fine there."]],
    ],
  ),

  ask(
    "rust-proyek-01",
    ["Kenapa tidak pub?", "Why not pub?"],
    ["`stock` di `Cake` tidak `pub`. Apa yang dicegah?", "`stock` in `Cake` is not `pub`. What does that prevent?"],
    ["Siapa yang boleh mengubah stok?", "Who may change the stock?"],
    [
      [["`main.rs` mengubah stok tanpa lewat `sell`", "`main.rs` changing the stock without going through `sell`"], ["Semua perubahan tetap diperiksa.", "Every change is still checked."]],
      [["`shop.rs` mengubah stok", "`shop.rs` changing the stock"], ["Di file yang sama tetap boleh.", "In the same file it still may."]],
      [["Pembeli melihat stok", "Customers seeing the stock"], ["`cake.stock()` tetap `pub`.", "`cake.stock()` is still `pub`."]],
      [["Stok menjadi terlalu besar", "The stock getting too large"], ["Itu urusan tipe `u32`.", "That is up to the `u32` type."]],
    ],
  ),
  gap(
    "rust-proyek-02",
    [
      ["Sebuah tes", "A test"],
      ["Dua donat seharga 7000 harus memberi 14000.", "Two donuts of 7000 have to give 14000."],
      ["Tandai fungsinya, lalu bandingkan dua nilai.", "Mark the function, then compare two values."],
      ["`cargo test` menemukan semua fungsi yang ditandai seperti ini.", "`cargo test` finds every function marked like this."],
    ],
    '#[[[0]]]\nfn sells_two() {\n    let mut shop = Shop::new(vec![Cake::new("Donut", 7000, 3)]);\n    [[1]]!(shop.sell(1, 2), [[2]](14000));\n}',
    [["test"], ["assert_eq"], ["Ok"]],
  ),
  order(
    "rust-proyek-03",
    [
      ["Pesanan yang ditolak", "An order that is refused"],
      ["Pembeli minta 5 tart, padahal stoknya 2. Susun yang terjadi.", "A customer asks for 5 tarts, but there are only 2. Arrange what happens."],
      ["Dari menu ke toko, lalu kembali ke `match`.", "From the menu to the shop, and back to the `match`."],
      ["Stok dan pemasukan baru diubah setelah semua pemeriksaan lolos.", "The stock and the income only change once every check has passed."],
    ],
    ["main memanggil shop.sell(3, 5)", "sell menemukan kue nomor 3", "sell memberi Err(BadQuantity)", "match menampilkan alasannya", "Menu tampil lagi"],
    ["main calls shop.sell(3, 5)", "sell finds cake number 3", "sell gives Err(BadQuantity)", "The match shows the reason", "The menu shows again"],
  ),
];

import type { Exercise } from "@/lib/exercise";
import { ask, gap, order } from "@/lib/exercise-pack";

export const go: Exercise[] = [
  gap(
    "go-halo-03",
    [
      ["Program terkecil", "The smallest program"],
      ["Lengkapi program yang menampilkan `Hello`.", "Complete the program that shows `Hello`."],
      ["Paket untuk sebuah program, dan fungsi tempat mulai, punya nama yang sama.", "The package of a program and the function it starts in share a name."],
      ["`Println` diawali huruf besar karena datang dari paket lain.", "`Println` has a capital because it comes from another package."],
    ],
    'package [[0]]\n\n[[1]] "fmt"\n\nfunc [[2]]() {\n\tfmt.Println("Hello")\n}',
    [["main"], ["import"], ["main"]],
  ),
  ask(
    "go-halo-04",
    ["Tidak dipakai", "Not used"],
    ["`hello/main.go:5:2: \"os\" imported and not used`. Programnya tidak jalan. Apa yang dilakukan?", "`hello/main.go:5:2: \"os\" imported and not used`. The program does not run. What do you do?"],
    ["Bagi Go ini error, bukan peringatan.", "To Go this is an error, not a warning."],
    [
      [["Hapus `\"os\"` dari `import`", "Delete `\"os\"` from `import`"], ["Tambahkan lagi kalau nanti dibutuhkan.", "Add it again when you need it."]],
      [["Pasang paket `os`", "Install the package `os`"], ["Paket itu sudah ada di dalam Go.", "It already comes with Go."]],
      [["Abaikan, dan jalankan lagi", "Ignore it and run again"], ["Hasilnya akan sama.", "You get the same result."]],
      [["Hapus baris 5 di `go.mod`", "Delete line 5 of `go.mod`"], ["Pesannya menyebut `hello/main.go`.", "The message names `hello/main.go`."]],
    ],
  ),
  order(
    "go-halo-05",
    [
      ["Proyek baru", "A new project"],
      ["Susun dari folder kosong sampai programmu jalan.", "Arrange the steps from an empty folder to a running program."],
      ["Folder harus menjadi proyek Go sebelum programnya dijalankan.", "The folder has to be a Go project before you run anything."],
      ["`go mod init` hanya sekali untuk setiap proyek.", "`go mod init` is needed only once per project."],
    ],
    ["Buat folder dan buka di VS Code", "go mod init learn", "Buat file hello/main.go", "Tulis kodenya, lalu simpan", "go run ./hello"],
    ["Create a folder and open it in VS Code", "go mod init learn", "Create the file hello/main.go", "Write the code and save it", "go run ./hello"],
  ),

  gap(
    "go-variabel-03",
    [
      ["Buat, lalu ubah", "Create, then change"],
      ["Buat `quantity`, ubah isinya, lalu tebak hasilnya.", "Create `quantity`, change it, then guess the result."],
      ["Membuat dan mengubah memakai tanda yang berbeda.", "Creating and changing use different signs."],
      ["`:=` hanya untuk pertama kali.", "`:=` is only for the first time."],
    ],
    "quantity [[0]] 3\nquantity [[1]] 4\nfmt.Println(quantity * 7000) // [[2]]",
    [[":="], ["="], ["28000"]],
  ),
  ask(
    "go-variabel-04",
    ["Belum diisi", "Not filled in yet"],
    ["`var stock int` dan `var name string`, tanpa isi. Apa nilainya?", "`var stock int` and `var name string`, without a value. What do they hold?"],
    ["Go tidak pernah membiarkan variabel tanpa isi.", "Go never leaves a variable without a value."],
    [
      [["`0` dan teks kosong", "`0` and empty text"], ["Itu zero value untuk kedua tipe.", "Those are the zero values of the two types."]],
      [["`nil` dan `nil`", "`nil` and `nil`"], ["`int` dan `string` tidak pernah `nil`.", "An `int` or `string` is never `nil`."]],
      [["Angka acak dan teks acak", "A random number and random text"], ["Itu terjadi di C, bukan di Go.", "That happens in C, not in Go."]],
      [["Error saat dibaca", "An error when you read them"], ["Boleh dibaca, isinya zero value.", "You may read them, they hold the zero value."]],
    ],
  ),
  ask(
    "go-variabel-05",
    ["Dua hasil", "Two results"],
    ["`quantity := strconv.Atoi(\"3\")` ditolak: `assignment mismatch: 1 variable but strconv.Atoi returns 2 values`. Apa yang ditulis?", "`quantity := strconv.Atoi(\"3\")` is refused: `assignment mismatch: 1 variable but strconv.Atoi returns 2 values`. What do you write?"],
    ["Hasil kedua memberi tahu apakah berhasil.", "The second result tells you whether it worked."],
    [
      [["`quantity, err := strconv.Atoi(\"3\")`", "`quantity, err := strconv.Atoi(\"3\")`"], ["Lalu periksa `err`.", "Then check `err`."]],
      [["`quantity = strconv.Atoi(\"3\")`", "`quantity = strconv.Atoi(\"3\")`"], ["Masih satu tempat untuk dua hasil.", "Still one place for two results."]],
      [["`int quantity = strconv.Atoi(\"3\")`", "`int quantity = strconv.Atoi(\"3\")`"], ["Itu gaya Java, dan tetap satu tempat.", "That is Java style, and still one place."]],
      [["`quantity := \"3\"`", "`quantity := \"3\"`"], ["Itu tetap teks.", "That is still text."]],
    ],
  ),

  gap(
    "go-alur-03",
    [
      ["Setiap kue", "Every cake"],
      ["Tampilkan setiap nama kue, tanpa nomornya.", "Show the name of every cake, without its number."],
      ["`range` memberi dua hal. Yang tidak dipakai diganti satu garis.", "`range` gives two things. A single line character replaces the one you do not use."],
      ["Dengan satu variabel saja, yang kamu dapat adalah nomornya.", "With only one variable you get the number."],
    ],
    "[[0]] [[1]], cake := [[2]] cakes {\n\tfmt.Println(cake)\n}",
    [["for"], ["_"], ["range"]],
  ),
  ask(
    "go-alur-04",
    ["Tidak ada while", "There is no while"],
    ["Bagaimana menulis \"selama stok masih ada\" di Go?", "How do you write \"while there is stock\" in Go?"],
    ["Go hanya punya satu kata untuk semua perulangan.", "Go has one word for every loop."],
    [
      [["`for stock > 0 { ... }`", "`for stock > 0 { ... }`"], ["`for` dengan syarat saja.", "A `for` with only a condition."]],
      [["`while stock > 0 { ... }`", "`while stock > 0 { ... }`"], ["Kata `while` tidak ada di Go.", "Go has no word `while`."]],
      [["`if stock > 0 { ... }`", "`if stock > 0 { ... }`"], ["Itu hanya sekali.", "That runs only once."]],
      [["`range stock > 0 { ... }`", "`range stock > 0 { ... }`"], ["`range` dipakai bersama `for`.", "`range` goes together with `for`."]],
    ],
  ),
  gap(
    "go-alur-05",
    [
      ["Ikuti perulangannya", "Follow the loop"],
      ["Berapa `sum` di akhir?", "What is `sum` at the end?"],
      ["`i` mulai dari 0, dan berhenti sebelum 5. Satu di antaranya dilewati.", "`i` starts at 0 and stops before 5. One of them is skipped."],
      ["0 + 1 + 2 + 4 = 7.", "0 + 1 + 2 + 4 = 7."],
    ],
    "sum := 0\nfor i := 0; i < 5; i++ {\n\tif i == 3 {\n\t\tcontinue\n\t}\n\tsum += i\n}\nfmt.Println(sum) // [[0]]",
    [["7"]],
  ),

  gap(
    "go-fungsi-03",
    [
      ["Berhasil atau gagal", "Success or failure"],
      ["Fungsi ini memberi harga dan error. Lengkapi.", "This function gives a price and an error. Complete it."],
      ["Kalau berhasil, errornya kosong. Go punya kata sendiri untuk kosong.", "When it works, the error is empty. Go has its own word for that."],
      ["Error selalu ditulis sebagai hasil terakhir.", "The error is always the last result."],
    ],
    'func price(name string) (int, [[0]]) {\n\tif name == "" {\n\t\treturn 0, errors.[[1]]("no name")\n\t}\n\treturn 7000, [[2]]\n}',
    [["error"], ["New"], ["nil"]],
  ),
  order(
    "go-fungsi-04",
    [
      ["Pola yang selalu sama", "Always the same pattern"],
      ["Susun baris-baris ini: panggil, periksa, lalu pakai.", "Arrange these lines: call, check, then use."],
      ["Hasilnya baru boleh dipakai setelah errornya diperiksa.", "You may use the result only after checking the error."],
      ["Kalau `err` tidak kosong, `left` belum tentu benar.", "When `err` is not empty, `left` may be wrong."],
    ],
    ["left, err := sell(5, 2)", "if err != nil {", "    return err", "}", "fmt.Println(left)"],
  ),
  ask(
    "go-fungsi-05",
    ["Error yang dibuang", "The error thrown away"],
    ["`quantity, _ := strconv.Atoi(text)`. Pengguna mengetik `tiga`. Apa yang terjadi?", "`quantity, _ := strconv.Atoi(text)`. The user types `three`. What happens?"],
    ["`_` berarti \"tidak kupakai\".", "`_` means \"I do not use this\"."],
    [
      [["`quantity` menjadi 0, dan tidak ada yang tahu ada masalah", "`quantity` becomes 0, and nobody knows something is wrong"], ["Karena itu `err` harus diperiksa.", "That is why you have to check `err`."]],
      [["Program berhenti dengan pesan", "The program stops with a message"], ["Go hanya memberi error, tidak menghentikan program.", "Go only gives you an error, it does not stop."]],
      [["`quantity` menjadi 3", "`quantity` becomes 3"], ["Go tidak membaca kata sebagai angka.", "Go does not read words as numbers."]],
      [["Kodenya ditolak compiler", "The compiler refuses the code"], ["`_` boleh, dan itulah bahayanya.", "`_` is allowed, and that is the danger."]],
    ],
  ),

  gap(
    "go-slice-03",
    [
      ["Tambah kue", "Add a cake"],
      ["Tambahkan tart ke daftar, lalu tampilkan jumlahnya.", "Add a tart to the list, then show how many there are."],
      ["Hasil penambahan harus disimpan ke variabel yang sama.", "Store the result in the same variable."],
      ["Tanpa `cakes =` di depan, Go menolak.", "Without `cakes =` in front, Go refuses."],
    ],
    'cakes := []string{"donut", "pie"}\n[[0]] = [[1]](cakes, "tart")\nfmt.Println([[2]](cakes)) // 3',
    [["cakes"], ["append"], ["len"]],
  ),
  ask(
    "go-slice-04",
    ["Gratis atau tidak ada?", "Free, or not there?"],
    ["`prices[\"sponge\"]` memberi 0. Bagaimana tahu apakah bolu gratis atau tidak dijual?", "`prices[\"sponge\"]` gives 0. How do you know whether sponge cake is free or not sold?"],
    ["Map bisa memberi dua hal.", "A map can give two things."],
    [
      [["`price, ok := prices[\"sponge\"]`", "`price, ok := prices[\"sponge\"]`"], ["`ok` bernilai `false` kalau kuncinya tidak ada.", "`ok` is `false` when the key is not there."]],
      [["`prices[\"sponge\"] == nil`", "`prices[\"sponge\"] == nil`"], ["Angka tidak pernah `nil`.", "A number is never `nil`."]],
      [["`len(prices[\"sponge\"])`", "`len(prices[\"sponge\"])`"], ["Angka tidak punya panjang.", "A number has no length."]],
      [["Bisa dilihat dari angka 0", "You can tell from the 0"], ["Harga 0 juga mungkin sengaja.", "A price of 0 may also be on purpose."]],
    ],
  ),
  ask(
    "go-slice-05",
    ["Daftar kemarin ikut berubah", "Yesterday's list changed too"],
    ["`today := yesterday`, lalu `today[0] = \"tart\"`. Sekarang `yesterday[0]` juga `tart`. Bagaimana menyalin sungguhan?", "`today := yesterday`, then `today[0] = \"tart\"`. Now `yesterday[0]` is a `tart` too. How do you make a real copy?"],
    ["Paket `slices` punya fungsinya.", "The package `slices` has a function for it."],
    [
      [["`today := slices.Clone(yesterday)`", "`today := slices.Clone(yesterday)`"], ["Isinya disalin ke daftar baru.", "The contents go into a new list."]],
      [["`var today = yesterday`", "`var today = yesterday`"], ["Sama saja dengan `:=`.", "That is the same as `:=`."]],
      [["`today := yesterday[:]`", "`today := yesterday[:]`"], ["Tetap melihat daftar yang sama.", "It still looks at the same list."]],
      [["`today := len(yesterday)`", "`today := len(yesterday)`"], ["Itu jumlahnya.", "That is how many there are."]],
    ],
  ),

  gap(
    "go-struct-03",
    [
      ["Method yang mengubah", "A method that changes"],
      ["Tambahkan stok ke kue, dan pastikan perubahannya tersimpan.", "Add stock to a cake, and make sure the change is kept."],
      ["Satu tanda membedakan salinan dan yang asli.", "One sign separates a copy from the original."],
      ["Penerima method ditulis sebelum namanya.", "What the method belongs to comes before its name."],
    ],
    "type Cake [[0]] {\n\tStock int\n}\n\nfunc (c [[1]]Cake) Restock(amount int) {\n\t[[2]].Stock += amount\n}",
    [["struct"], ["*"], ["c"]],
  ),
  ask(
    "go-struct-04",
    ["Tidak pernah berkurang", "It never goes down"],
    ["`func (c Cake) Sell() { c.Stock-- }`. Setelah `donut.Sell()` stoknya tetap 5. Kenapa?", "`func (c Cake) Sell() { c.Stock-- }`. After `donut.Sell()` the stock is still 5. Why?"],
    ["Apa yang diterima method tanpa bintang?", "What does a method without a star receive?"],
    [
      [["`c` adalah salinan, yang asli tidak disentuh", "`c` is a copy, the original is untouched"], ["Tulis `(c *Cake)`.", "Write `(c *Cake)`."]],
      [["`--` tidak ada di Go", "Go has no `--`"], ["Ada, dan sudah benar.", "It does, and it is right."]],
      [["`Stock` harus huruf kecil", "`Stock` needs a small letter"], ["Itu hanya mengatur siapa yang boleh melihat.", "That only decides who can see it."]],
      [["`Sell` harus memberi hasil", "`Sell` has to return something"], ["Method boleh tanpa hasil.", "A method may return nothing."]],
    ],
  ),
  ask(
    "go-struct-05",
    ["Huruf besar", "A capital letter"],
    ["`main.go` memakai `cake.stock` dari paket `shop`, dan ditolak: `cannot refer to unexported field stock`. Kenapa pembuat paketnya menulis huruf kecil?", "`main.go` uses `cake.stock` from the package `shop` and is refused: `cannot refer to unexported field stock`. Why did the package's author use a small letter?"],
    ["Siapa yang boleh mengubah stok?", "Who may change the stock?"],
    [
      [["Supaya stok hanya berubah lewat method yang memeriksanya", "So the stock only changes through a method that checks it"], ["Untuk membacanya, sediakan `Stock()`.", "To read it, offer a `Stock()`."]],
      [["Karena stok adalah angka", "Because the stock is a number"], ["Tipe tidak menentukan huruf besar.", "The type does not decide on capitals."]],
      [["Karena huruf besar lebih lambat", "Because capitals are slower"], ["Tidak ada bedanya.", "There is no difference."]],
      [["Itu salah ketik", "It is a typo"], ["Itu cara Go menutup data.", "It is how Go closes data off."]],
    ],
  ),

  gap(
    "go-interface-03",
    [
      ["Siapa pun yang punya harga", "Anyone with a price"],
      ["Buat interface, lalu penuhi untuk `Candle`.", "Create an interface, then fulfil it for `Candle`."],
      ["Yang harus sama persis: nama dan tipe hasilnya.", "The name and the type of the result have to match exactly."],
      ["Tidak ada kata `implements`. Punya method-nya sudah cukup.", "There is no word `implements`. Having the method is enough."],
    ],
    "type Product [[0]] {\n\tPrice() int\n}\n\ntype Candle struct{}\n\nfunc (Candle) [[1]]() [[2]] { return 2000 }",
    [["interface"], ["Price"], ["int"]],
  ),
  ask(
    "go-interface-04",
    ["Baca bagian terakhir", "Read the last part"],
    ["`Candle does not implement Product (wrong type for method Price)`, `have Price() string`, `want Price() int`. Apa yang diubah?", "`Candle does not implement Product (wrong type for method Price)`, `have Price() string`, `want Price() int`. What do you change?"],
    ["`have` adalah yang kamu tulis, `want` yang diminta.", "`have` is what you wrote, `want` is what it needs."],
    [
      [["`Price` di `Candle` harus memberi `int`", "`Price` in `Candle` has to give an `int`"], ["Nama dan tipenya harus sama persis.", "The name and types have to match exactly."]],
      [["`Product` harus dihapus", "`Product` has to go"], ["Yang lain masih memakainya.", "Others still use it."]],
      [["`Price` harus diganti namanya", "`Price` needs another name"], ["Namanya sudah benar.", "The name is right."]],
      [["`Candle` harus diberi `implements`", "`Candle` needs `implements`"], ["Kata itu tidak ada di Go.", "Go has no such word."]],
    ],
  ),
  ask(
    "go-interface-05",
    ["Tipe baru", "A new type"],
    ["Kamu menambah `Tea` dengan `Price() int`. Apa yang harus diubah di `func total(order []Product) int`?", "You add `Tea` with a `Price() int`. What has to change in `func total(order []Product) int`?"],
    ["Apa yang dibutuhkan `total` dari setiap isi?", "What does `total` need from every item?"],
    [
      [["Tidak ada", "Nothing"], ["`Tea` sudah punya kemampuan yang diminta.", "`Tea` already has the ability it asks for."]],
      [["Tambahkan `case Tea`", "Add a `case Tea`"], ["`total` tidak memeriksa jenis.", "`total` does not check kinds."]],
      [["Ganti `[]Product` menjadi `[]Tea`", "Change `[]Product` to `[]Tea`"], ["Lalu kue tidak bisa ikut dihitung.", "Then cakes no longer count."]],
      [["Daftarkan `Tea` di `Product`", "Sign `Tea` up in `Product`"], ["Go mengenalinya sendiri.", "Go recognises it by itself."]],
    ],
  ),

  gap(
    "go-goroutine-03",
    [
      ["Kirim dan terima", "Send and receive"],
      ["Hitung di goroutine, lalu kirim hasilnya ke `main`.", "Work it out in a goroutine, then send the result to `main`."],
      ["Panahnya selalu menunjuk ke kiri, ke arah data mengalir.", "The arrow always points left, the way the data flows."],
      ["Menerima menunggu sampai ada yang mengirim.", "Receiving waits until someone sends."],
    ],
    "results := make([[0]] int)\n\n[[1]] func() {\n\tresults [[2]] 7000 * 3\n}()\n\nfmt.Println(<-results) // 21000",
    [["chan"], ["go"], ["<-"]],
  ),
  ask(
    "go-goroutine-04",
    ["Selesai sebelum mulai", "Done before it starts"],
    ["`func main() { go bake(\"tart\") }` tidak menampilkan apa pun. Kenapa?", "`func main() { go bake(\"tart\") }` shows nothing. Why?"],
    ["Apa yang terjadi kalau `main` selesai?", "What happens when `main` ends?"],
    [
      [["`main` selesai lebih dulu, dan program berhenti", "`main` ends first, and the program stops"], ["Tunggu dengan `WaitGroup` atau channel.", "Wait with a `WaitGroup` or a channel."]],
      [["`go` hanya bekerja di server", "`go` only works on a server"], ["Bekerja di mana saja.", "It works anywhere."]],
      [["`bake` harus dipanggil dua kali", "You have to call `bake` twice"], ["Lalu keduanya tidak sempat selesai.", "Then neither gets to finish."]],
      [["Goroutine tidak boleh menampilkan teks", "A goroutine may not show text"], ["Boleh.", "It may."]],
    ],
  ),
  ask(
    "go-goroutine-05",
    ["Seribu penjualan", "A thousand sales"],
    ["1000 goroutine menjalankan `sold++`. Hasilnya 968, lalu 991, lalu 974. Apa yang terjadi?", "1000 goroutines run `sold++`. The result is 968, then 991, then 974. What is going on?"],
    ["`sold++` berarti baca, tambah, lalu simpan.", "`sold++` means read, add, then store."],
    [
      [["Dua goroutine membaca angka yang sama, dan satu tambahan hilang", "Two goroutines read the same number, and one addition is lost"], ["Kunci dengan `sync.Mutex`.", "Lock it with a `sync.Mutex`."]],
      [["Go hanya menjalankan sebagian goroutine", "Go runs only some of the goroutines"], ["Semuanya jalan.", "They all run."]],
      [["`sold` terlalu kecil", "`sold` is too small"], ["`int` jauh lebih besar dari 1000.", "An `int` holds far more than 1000."]],
      [["Komputernya terlalu lambat", "The computer is too slow"], ["Komputer cepat pun mengalaminya.", "It happens on a fast one too."]],
    ],
  ),

  gap(
    "go-proyek-01",
    [
      ["Tolak nomor yang salah", "Refuse a wrong number"],
      ["Tolak nomor kue di luar daftar, sebelum kuenya diambil.", "Refuse a cake number outside the list, before taking the cake."],
      ["Pembeli menghitung dari 1. Nomor terakhir sama dengan jumlahnya.", "Customers count from 1. The last number equals how many there are."],
      ["Error dibuat dengan nomor yang salah di dalam pesannya.", "The error's message includes the wrong number."],
    ],
    'if number < [[0]] || number > [[1]](s.Cakes) {\n\treturn 0, fmt.[[2]]("there is no cake number %d", number)\n}',
    [["1"], ["len"], ["Errorf"]],
  ),
  ask(
    "go-proyek-02",
    ["Tes satu baris", "A one-line test"],
    ["Kamu mau menguji bahwa jumlah 0 juga ditolak. Apa cara termudah di `TestSellRefuses`?", "You want to test that a quantity of 0 is refused as well. What is the easiest way in `TestSellRefuses`?"],
    ["Lihat daftar `cases`.", "Look at the list `cases`."],
    [
      [["Tambahkan `{\"zero\", 1, 0},` ke `cases`", "Add `{\"zero\", 1, 0},` to `cases`"], ["Sisanya sudah dikerjakan perulangannya.", "The loop does the rest."]],
      [["Salin seluruh fungsi tesnya", "Copy the whole test function"], ["Bisa, tapi 15 baris untuk satu angka.", "It works, but 15 lines for one number."]],
      [["Coba sekali lewat menu", "Try it once in the menu"], ["Minggu depan tidak ada yang mencobanya lagi.", "Next week nobody tries it again."]],
      [["Hapus tes yang lain", "Delete the other tests"], ["Yang lain masih berguna.", "The others are still useful."]],
    ],
  ),
  order(
    "go-proyek-03",
    [
      ["Pesanan yang ditolak", "An order that is refused"],
      ["Pembeli minta 5 tart, padahal stoknya 2. Susun yang terjadi.", "A customer asks for 5 tarts, but there are only 2. Arrange what happens."],
      ["Dari menu ke toko, lalu kembali membawa error.", "From the menu to the shop, and back with an error."],
      ["Stok dan pemasukan baru berubah setelah semua pemeriksaan.", "The stock and income only change after every check."],
    ],
    ["main memanggil rani.Sell(3, 5)", "Sell memeriksa nomor kue", "Sell memeriksa jumlah dan memberi error", "main melihat err tidak nil", "Pesan tampil, dan menu diulang"],
    ["main calls rani.Sell(3, 5)", "Sell checks the cake number", "Sell checks the quantity and gives an error", "main sees that err is not nil", "The message shows, and the menu repeats"],
  ),
];

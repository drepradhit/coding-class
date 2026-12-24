import type { Exercise } from "@/lib/exercise";
import { ask, gap, order } from "@/lib/exercise-pack";

export const cpp: Exercise[] = [
  gap(
    "cpp-halo-03",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["Salin ke file baru, compile, lalu jalankan. Apa isi baris kedua?", "Copy this into a new file, compile it and run it. What does the second line say?"],
      ["Cari di mana `\\n` berada.", "Look for the `\\n`."],
      ["Tanpa `\\n`, tulisan berikutnya menempel di baris yang sama.", "Without a `\\n`, the next text stays on the same line."],
    ],
    '#include <iostream>\n\nint main() {\n    std::cout << "A" << "B\\n";\n    std::cout << 2 + 3 << "C\\n";\n}\n\n// 1: AB\n// 2: [[0]]',
    [["5C"]],
  ),
  order(
    "cpp-halo-04",
    [
      ["Sampai perubahannya terlihat", "Until your change shows"],
      ["Kamu mengubah harga di `hello.cpp`. Urutkan langkahnya sampai harga baru tampil.", "You change the price in `hello.cpp`. Order the steps until the new price shows."],
      ["Compiler membaca file dari disk.", "The compiler reads the file from disk."],
      ["Lupa compile adalah alasan paling sering kenapa perubahan tidak terlihat.", "Forgetting to compile is the most common reason a change does not show."],
    ],
    ["Ubah harganya", "Simpan file", "g++ -std=c++20 -Wall hello.cpp -o hello", "./hello"],
    ["Change the price", "Save the file", "g++ -std=c++20 -Wall hello.cpp -o hello", "./hello"],
  ),
  ask(
    "cpp-halo-05",
    ["Apa yang kurang?", "What is missing?"],
    ["Compiler menulis `hello.cpp:4:5: error: use of undeclared identifier 'cout'`. Apa yang diperbaiki?", "The compiler prints `hello.cpp:4:5: error: use of undeclared identifier 'cout'`. What do you fix?"],
    ["Nama itu milik Standard Library.", "That name belongs to the Standard Library."],
    [
      [["Tulis `std::cout` di baris 4", "Write `std::cout` on line 4"], ["`std::` memberi tahu dari mana asalnya.", "`std::` says where it comes from."]],
      [["Tulis `cout` di baris 5", "Write `cout` on line 5"], ["5 adalah posisi hurufnya, bukan baris.", "5 is the position, not the line."]],
      [["Pasang ulang compiler", "Install the compiler again"], ["Compiler-nya jalan. Dialah yang memberi pesan ini.", "It works. It gave you this message."]],
      [["Ganti nama file menjadi `cout.cpp`", "Rename the file to `cout.cpp`"], ["Nama file tidak berpengaruh.", "The file's name does not matter."]],
    ],
  ),

  gap(
    "cpp-variabel-03",
    [
      ["Pilih tipenya", "Pick the type"],
      ["Isi tipe yang paling tepat untuk nama, jumlah, dan status anggota.", "Fill in the best type for the name, the quantity and the membership."],
      ["Teks, bilangan bulat, lalu benar atau salah.", "Text, a whole number, then true or false."],
      ["Tipe yang tepat membuat compiler bisa menolak nilai yang salah.", "With the right type, the compiler can refuse a wrong value."],
    ],
    '[[0]] name = "Sari";\n[[1]] quantity = 3;\n[[2]] member = true;',
    [["std::string"], ["int"], ["bool"]],
  ),
  ask(
    "cpp-variabel-04",
    ["Bagi rata", "Share evenly"],
    ["`int total = 7; int people = 2;` Bagaimana mendapat `3.5`?", "`int total = 7; int people = 2;` How do you get `3.5`?"],
    ["Ubah sebelum dibagi, bukan sesudahnya.", "Convert before you divide, not after."],
    [
      [["`static_cast<double>(total) / people`", "`static_cast<double>(total) / people`"], ["Salah satu sudah `double`, jadi komanya terjaga.", "One of them is a `double`, so the decimals stay."]],
      [["`static_cast<double>(total / people)`", "`static_cast<double>(total / people)`"], ["Komanya sudah hilang sebelum diubah. Hasilnya 3.", "The decimals are gone before you convert. You get 3."]],
      [["`double result = total / people;`", "`double result = total / people;`"], ["Pembagiannya tetap `int` dengan `int`.", "It still divides an `int` by an `int`."]],
      [["`total % people`", "`total % people`"], ["Itu sisa bagi: 1.", "That is the remainder: 1."]],
    ],
  ),
  ask(
    "cpp-variabel-05",
    ["Nama yang terpotong", "A name cut short"],
    ["Pengguna mengetik `Sari Dewi`, tapi programmu hanya menyapa `Sari`. Kode mana yang memperbaikinya?", "The user types `Sari Dewi`, but your program only greets `Sari`. Which code fixes it?"],
    ["Satu cara berhenti di spasi, satunya di Enter.", "One way stops at a space, the other at Enter."],
    [
      [["`std::getline(std::cin, name);`", "`std::getline(std::cin, name);`"], ["Membaca satu baris penuh.", "It reads the whole line."]],
      [["`std::cin >> name;`", "`std::cin >> name;`"], ["Itu yang berhenti di spasi.", "That is the one that stops at a space."]],
      [["`std::cout << name;`", "`std::cout << name;`"], ["Itu menampilkan, bukan membaca.", "That shows it, it does not read."]],
      [["`auto name = std::cin;`", "`auto name = std::cin;`"], ["`std::cin` adalah alirannya, dan tidak bisa disalin.", "`std::cin` is the stream itself and cannot be copied."]],
    ],
  ),

  gap(
    "cpp-alur-03",
    [
      ["Hitung sendiri dulu", "Work it out first"],
      ["Berapa nilai `sum` di akhir? Tebak, lalu jalankan untuk memeriksa.", "What is `sum` at the end? Guess first, then run it to check."],
      ["`i` bernilai 1, 2, 3, 4. Hanya yang genap yang dijumlahkan.", "`i` is 1, 2, 3, 4. Only the even ones are added."],
      ["`i % 2 == 0` berarti sisa baginya nol, jadi genap.", "`i % 2 == 0` means nothing is left over, so it is even."],
    ],
    'int sum = 0;\nfor (int i = 1; i < 5; i++) {\n    if (i % 2 == 0) sum += i;\n}\nstd::cout << sum; // [[0]]',
    [["6"]],
  ),
  ask(
    "cpp-alur-04",
    ["Dua pesan sekaligus", "Two messages at once"],
    ["Pengguna mengetik 1. Yang tampil: `Pesanan dicatat` **dan** `Sampai jumpa`. Apa yang kurang di `switch`-nya?", "The user types 1. It shows `Order noted` **and** `See you`. What is missing in the `switch`?"],
    ["`case` tidak berhenti sendiri.", "A `case` does not stop by itself."],
    [
      [["`break;` di akhir `case 1`", "`break;` at the end of `case 1`"], ["Tanpa itu, `case` berikutnya ikut jalan.", "Without it, the next `case` runs too."]],
      [["`default:`", "`default:`"], ["Itu untuk pilihan yang tidak ada di daftar.", "That is for a choice that is not listed."]],
      [["`return 0;` di akhir `main`", "`return 0;` at the end of `main`"], ["Itu tidak memisahkan kedua `case`.", "That does not separate the two `case`s."]],
      [["Satu `case 1` lagi", "Another `case 1`"], ["Compiler menolak `case` yang kembar.", "The compiler refuses the same `case` twice."]],
    ],
  ),
  ask(
    "cpp-alur-05",
    ["Berputar tanpa henti", "It spins forever"],
    ["Menunya jalan, sampai seseorang mengetik `abc`. Setelah itu tulisannya berulang tanpa henti. Kenapa?", "The menu works until someone types `abc`. Then its text repeats forever. Why?"],
    ["Apa yang terjadi pada `std::cin` setelah gagal membaca angka?", "What happens to `std::cin` after it fails to read a number?"],
    [
      [["`std::cin` rusak setelah gagal, jadi setiap pembacaan berikutnya langsung gagal", "`std::cin` stays broken after a failure, so every next read fails at once"], ["Periksa hasil bacanya, lalu keluar atau panggil `clear` dan `ignore`.", "Check the read, then leave or call `clear` and `ignore`."]],
      [["`abc` dianggap angka 0", "`abc` counts as the number 0"], ["Kalau begitu menunya justru berhenti.", "Then the menu would have stopped."]],
      [["`while` tidak bisa membaca teks", "A `while` cannot read text"], ["`while` hanya mengulang.", "A `while` only repeats."]],
      [["Programnya harus di-compile ulang", "You have to compile it again"], ["Hasilnya akan sama.", "The result would be the same."]],
    ],
  ),

  gap(
    "cpp-fungsi-03",
    [
      ["Hanya membaca", "Only reading"],
      ["Lengkapi fungsi yang membaca teks besar tanpa menyalinnya, dan berjanji tidak mengubahnya.", "Complete a function that reads a large text without copying it and promises not to change it."],
      ["Satu kata berjanji tidak mengubah, satu tanda memakai aslinya. Fungsi ini tidak mengembalikan apa-apa.", "One word promises not to change it, one sign uses the original. This function gives nothing back."],
      ["Ini bentuk yang paling sering kamu tulis untuk teks dan vector.", "You will write this form most for text and vectors."],
    ],
    '[[0]] print([[1]] std::string[[2]] text) {\n    std::cout << text << "\\n";\n}',
    [["void"], ["const"], ["&"]],
  ),
  ask(
    "cpp-fungsi-04",
    ["Stok tidak berkurang", "The stock stays the same"],
    ["`void sell(int stock) { stock--; }` Setelah `sell(stock);` stoknya tetap 10. Apa yang diubah?", "`void sell(int stock) { stock--; }` After `sell(stock);` the stock is still 10. What do you change?"],
    ["Fungsi ini menerima salinan atau aslinya?", "Does this function get a copy or the original?"],
    [
      [["Parameternya menjadi `int& stock`", "Make the parameter `int& stock`"], ["Sekarang fungsinya memakai variabel yang asli.", "Now it uses the original variable."]],
      [["Parameternya menjadi `const int& stock`", "Make the parameter `const int& stock`"], ["`const` justru melarang mengubahnya.", "`const` forbids changing it."]],
      [["Panggil dua kali", "Call it twice"], ["Dua salinan, dua kali tidak berpengaruh.", "Two copies, no effect twice."]],
      [["Ganti `--` menjadi `- 1`", "Change `--` to `- 1`"], ["Itu bahkan tidak menyimpan hasilnya.", "That does not even store the result."]],
    ],
  ),
  gap(
    "cpp-fungsi-05",
    [
      ["Nilai bawaan", "A default value"],
      ["Apa yang tampil? Tebak, lalu jalankan.", "What does it show? Guess, then run it."],
      ["Panggilan pertama hanya memberi harga.", "The first call only gives a price."],
      ["Parameter dengan nilai bawaan harus ada di akhir daftar.", "Parameters with a default have to come last."],
    ],
    'int total(int price, int quantity = 2) {\n    return price * quantity;\n}\n\nstd::cout << total(5) << "\\n";    // [[0]]\nstd::cout << total(5, 4) << "\\n"; // [[1]]',
    [["10"], ["20"]],
  ),

  gap(
    "cpp-vector-03",
    [
      ["Isi dan lewati", "Fill it and go through it"],
      ["Buat daftar angka, tambahkan satu, lalu tampilkan semuanya.", "Create a list of numbers, add one, then show them all."],
      ["Tipe isinya ada di antara `<` dan `>`. Menambah di akhir punya nama dua kata.", "The type of its contents goes between `<` and `>`. Adding at the end has a two-word name."],
      ["`const auto&` membaca tanpa menyalin.", "`const auto&` reads without copying."],
    ],
    'std::vector<[[0]]> prices = {7000, 12000};\nprices.[[1]](15000);\n\nfor (const auto& price [[2]] prices) {\n    std::cout << price << "\\n";\n}',
    [["int"], ["push_back"], [":"]],
  ),
  ask(
    "cpp-vector-04",
    ["Nomor dari pengguna", "A number from the user"],
    ["Pengguna mengetik nomor kue. Mana yang paling aman?", "The user types a cake's number. Which is safest?"],
    ["Satu cara memeriksa batas, satunya tidak.", "One way checks the bounds, the other does not."],
    [
      [["`cakes.at(number)`, dengan `try` dan `catch`", "`cakes.at(number)`, with `try` and `catch`"], ["Nomor yang salah memberi error yang bisa ditangani.", "A wrong number gives an error you can handle."]],
      [["`cakes[number]`", "`cakes[number]`"], ["Nomor yang salah membaca memori yang bukan miliknya.", "A wrong number reads memory that is not its own."]],
      [["`cakes[number]`, karena compiler memeriksanya", "`cakes[number]`, because the compiler checks it"], ["Compiler tidak tahu apa yang akan diketik.", "The compiler cannot know what someone will type."]],
      [["`cakes.back()`", "`cakes.back()`"], ["Itu selalu yang terakhir.", "That is always the last one."]],
    ],
  ),
  ask(
    "cpp-vector-05",
    ["Harga tidak naik", "The prices do not go up"],
    ["`for (auto price : prices) price += 1000;` Isi `prices` tidak berubah. Kenapa?", "`for (auto price : prices) price += 1000;` The contents of `prices` stay the same. Why?"],
    ["Ingat perbedaan salinan dan referensi.", "Remember the difference between a copy and a reference."],
    [
      [["`price` adalah salinan. Pakai `auto&`", "`price` is a copy. Use `auto&`"], ["Dengan `&`, kamu mengubah isi yang asli.", "With `&` you change the real contents."]],
      [["Vector tidak bisa diubah", "You cannot change a vector"], ["Bisa, kecuali `const`.", "You can, unless it is `const`."]],
      [["Harus memakai `push_back`", "You have to use `push_back`"], ["Itu menambah isi baru.", "That adds new items."]],
      [["`+=` tidak jalan di perulangan", "`+=` does not work in a loop"], ["Jalan, tapi pada salinannya.", "It does, but on the copy."]],
    ],
  ),

  ask(
    "cpp-stl-03",
    ["Pilih wadahnya", "Pick the container"],
    ["Kamu mau mencari harga lewat nama kue. Pakai apa?", "You want to look up a price by the cake's name. What do you use?"],
    ["Setiap nama punya satu nilai.", "Each name has one value."],
    [
      [["`std::map<std::string, int>`", "`std::map<std::string, int>`"], ["Kuncinya nama, nilainya harga.", "The key is the name, the value the price."]],
      [["`std::set<std::string>`", "`std::set<std::string>`"], ["Hanya menyimpan nama, tanpa harga.", "It only holds names, no prices."]],
      [["`std::vector<int>`", "`std::vector<int>`"], ["Mencarinya lewat nomor, bukan nama.", "You look things up by number, not by name."]],
      [["`std::map<int, std::string>`", "`std::map<int, std::string>`"], ["Terbalik: mencari nama lewat harga.", "The wrong way round: it finds a name by its price."]],
    ],
  ),
  gap(
    "cpp-stl-04",
    [
      ["Urutkan harga", "Sort the prices"],
      ["Urutkan dari yang terkecil, lalu tampilkan yang pertama.", "Sort from low to high, then show the first."],
      ["Fungsinya butuh awal dan akhir.", "The function needs a start and an end."],
      ["Butuh `#include <algorithm>`.", "This needs `#include <algorithm>`."],
    ],
    'std::vector<int> prices = {12000, 7000, 15000};\nstd::[[0]](prices.[[1]](), prices.[[2]]());\nstd::cout << prices.front(); // 7000',
    [["sort"], ["begin"], ["end"]],
  ),
  ask(
    "cpp-stl-05",
    ["Kue yang muncul sendiri", "A cake that appears by itself"],
    ["`if (prices[\"Bolu\"] == 0) ...` Setelah baris ini, `prices` berisi `Bolu` seharga 0. Kenapa?", "`if (prices[\"Sponge\"] == 0) ...` After this line, `prices` holds a `Sponge` that costs 0. Why?"],
    ["Apa yang dilakukan `[]` pada kunci yang belum ada?", "What does `[]` do with a key that is not there?"],
    [
      [["`[]` membuat kunci yang belum ada. Pakai `contains`", "`[]` creates a missing key. Use `contains`"], ["`contains` hanya bertanya.", "`contains` only asks."]],
      [["`==` seharusnya `=`", "`==` should be `=`"], ["`=` malah akan mengisinya.", "`=` would even set it."]],
      [["Map selalu berisi semua kue", "A map always holds every cake"], ["Map hanya berisi yang kamu masukkan.", "A map only holds what you put in."]],
      [["`Bolu` harus huruf kecil", "`Sponge` has to be in small letters"], ["Hasilnya tetap kunci baru.", "It would still be a new key."]],
    ],
  ),

  gap(
    "cpp-class-03",
    [
      ["Jaga stoknya", "Guard the stock"],
      ["Lengkapi class yang datanya tidak bisa diubah dari luar.", "Complete a class whose data cannot be changed from outside."],
      ["Dua kata mengatur siapa yang boleh. Fungsi yang hanya membaca punya satu kata di belakangnya.", "Two words say who may use it. A function that only reads has a word after it."],
      ["Titik koma setelah `}` wajib untuk class.", "A class needs the semicolon after its `}`."],
    ],
    'class Cake {\n[[0]]:\n    int stock() [[1]] { return stock_; }\n\n[[2]]:\n    int stock_ = 5;\n};',
    [["public"], ["const"], ["private"]],
  ),
  ask(
    "cpp-class-04",
    ["Kenapa ditolak?", "Why is it refused?"],
    ["`donut.stock_ = 999;` di `main` ditolak dengan `'stock_' is a private member of 'Cake'`. Apa langkah yang tepat?", "`donut.stock_ = 999;` in `main` is refused with `'stock_' is a private member of 'Cake'`. What is the right step?"],
    ["Aturannya ada untuk alasan tertentu.", "The rule is there for a reason."],
    [
      [["Buat fungsi seperti `restock(int amount)` yang memeriksa jumlahnya", "Write a function such as `restock(int amount)` that checks the amount"], ["Perubahannya tetap lewat pemeriksaan.", "Every change still goes through a check."]],
      [["Pindahkan `stock_` ke `public`", "Move `stock_` to `public`"], ["Siapa pun bisa mengisinya dengan -5.", "Then anyone can set it to -5."]],
      [["Tulis `private.donut.stock_`", "Write `private.donut.stock_`"], ["Bentuk itu tidak ada.", "There is no such form."]],
      [["Hapus `-Wall`", "Remove `-Wall`"], ["Ini error, bukan peringatan.", "This is an error, not a warning."]],
    ],
  ),
  order(
    "cpp-class-05",
    [
      ["Saat `Cake donut(\"Donat\", 7000, 5);` jalan", "When `Cake donut(\"Donut\", 7000, 5);` runs"],
      ["Susun yang terjadi, sampai satu donat terjual.", "Arrange what happens until one donut is sold."],
      ["Data diisi dulu, baru isi constructor.", "The data is filled first, then the constructor's body runs."],
      ["Objek sudah lengkap sebelum fungsi lain bisa dipanggil.", "The object is complete before you can call any other function."],
    ],
    ["Constructor dipanggil", "name_, price_, dan stock_ diisi", "Isi constructor jalan", "donut siap dipakai", "donut.sell(1) dipanggil"],
    ["The constructor is called", "name_, price_ and stock_ are filled", "The constructor's body runs", "donut is ready", "donut.sell(1) is called"],
  ),

  gap(
    "cpp-warisan-03",
    [
      ["Ganti fungsi dari atas", "Replace a function from above"],
      ["Lengkapi supaya `Cake` menghitung harganya sendiri.", "Complete it so `Cake` works out its own price."],
      ["Di atas: boleh diganti. Di bawah: aku menggantinya.", "Above: it may be replaced. Below: I am replacing it."],
      ["`= 0` membuat `Product` tidak bisa dibuat langsung.", "The `= 0` means you cannot create a plain `Product`."],
    ],
    'class Product {\npublic:\n    virtual ~Product() = default;\n    [[0]] int price() const = 0;\n};\n\nclass Cake : [[1]] Product {\npublic:\n    int price() const [[2]] { return 7000; }\n};',
    [["virtual"], ["public"], ["override"]],
  ),
  ask(
    "cpp-warisan-04",
    ["Adalah atau punya?", "Is a, or has a?"],
    ["Mana yang cocok memakai pewarisan?", "Which one suits inheritance?"],
    ["Baca kalimatnya: \"X adalah Y\".", "Read the sentence \"X is a Y\"."],
    [
      [["Kue ulang tahun dan kue", "A birthday cake and a cake"], ["Kue ulang tahun adalah kue.", "A birthday cake is a cake."]],
      [["Toko dan oven", "A shop and an oven"], ["Toko punya oven.", "A shop has an oven."]],
      [["Pesanan dan pembeli", "An order and a customer"], ["Pesanan punya pembeli.", "An order has a customer."]],
      [["Kue dan harga", "A cake and a price"], ["Kue punya harga.", "A cake has a price."]],
    ],
  ),
  ask(
    "cpp-warisan-05",
    ["Harganya selalu 0", "The price is always 0"],
    ["`Product` punya `virtual int price() const { return 0; }`. `Cake` punya `int prise() const { return 7000; }`. Compile lolos, tapi harganya 0. Apa yang akan menangkap ini?", "`Product` has `virtual int price() const { return 0; }`. `Cake` has `int prise() const { return 7000; }`. It compiles, but the price is 0. What would have caught this?"],
    ["Satu kata meminta compiler memeriksa apakah kamu benar-benar mengganti sesuatu.", "One word asks the compiler to check that you really replace something."],
    [
      [["`override` di belakang fungsi `Cake`", "`override` after the function in `Cake`"], ["Compiler akan berkata tidak ada yang diganti.", "The compiler would say there is nothing to replace."]],
      [["`const` di belakang `Cake`", "`const` after `Cake`"], ["Itu soal mengubah objek.", "That is about changing the object."]],
      [["`auto` alih-alih `int`", "`auto` instead of `int`"], ["Salah ketiknya tetap lolos.", "The typing mistake would still get through."]],
      [["Destructor `virtual`", "A `virtual` destructor"], ["Itu soal membereskan objek.", "That is about cleaning up."]],
    ],
  ),

  order(
    "cpp-smart-03",
    [
      ["Kapan ovennya mati?", "When does the oven go off?"],
      ["`{ Oven a(\"A\"); { Oven b(\"B\"); } cout << \"X\"; }` Susun yang tampil.", "`{ Oven a(\"A\"); { Oven b(\"B\"); } cout << \"X\"; }` Arrange what shows."],
      ["Objek dibereskan saat kotaknya ditutup.", "An object is cleaned up when its block closes."],
      ["`B` ada di kotak dalam, jadi pergi lebih dulu.", "`B` is in the inner block, so it leaves first."],
    ],
    ["A nyala", "B nyala", "B mati", "X", "A mati"],
    ["A on", "B on", "B off", "X", "A off"],
  ),
  ask(
    "cpp-smart-04",
    ["Dua pemilik", "Two owners"],
    ["`auto copy = recipe;` ditolak, padahal `recipe` adalah `std::unique_ptr`. Kamu mau **memindahkan** kepemilikannya. Apa yang kamu tulis?", "`auto copy = recipe;` is refused, because `recipe` is a `std::unique_ptr`. You want to **hand over** the ownership. What do you write?"],
    ["Hanya boleh ada satu pemilik pada satu waktu.", "There may only be one owner at a time."],
    [
      [["`auto owner = std::move(recipe);`", "`auto owner = std::move(recipe);`"], ["Setelah ini `recipe` kosong.", "After this, `recipe` is empty."]],
      [["`auto owner = new recipe;`", "`auto owner = new recipe;`"], ["`recipe` bukan sebuah tipe.", "`recipe` is not a type."]],
      [["`auto owner = &recipe;`", "`auto owner = &recipe;`"], ["Itu hanya menunjuk ke pointernya. Pemiliknya tetap.", "That only points at the pointer. The owner stays."]],
      [["`delete recipe;`", "`delete recipe;`"], ["`unique_ptr` membereskannya sendiri.", "A `unique_ptr` cleans up by itself."]],
    ],
  ),
  ask(
    "cpp-smart-05",
    ["Yang paling sederhana", "The simplest one"],
    ["Kamu butuh satu objek `Shop` selama `main` berjalan. Apa yang kamu tulis?", "You need one `Shop` object while `main` runs. What do you write?"],
    ["Apakah ini butuh pointer?", "Does this need a pointer?"],
    [
      [["`Shop shop;`", "`Shop shop;`"], ["Dibereskan sendiri di akhir `main`.", "It is cleaned up at the end of `main`."]],
      [["`Shop* shop = new Shop();`", "`Shop* shop = new Shop();`"], ["Kamu harus ingat `delete` sendiri.", "You would have to remember the `delete`."]],
      [["`auto shop = std::make_shared<Shop>();`", "`auto shop = std::make_shared<Shop>();`"], ["Pemiliknya hanya satu, jadi tidak perlu dibagi.", "There is one owner, so nothing is shared."]],
      [["`std::vector<Shop*> shops;`", "`std::vector<Shop*> shops;`"], ["Itu daftar kosong berisi pointer.", "That is an empty list of pointers."]],
    ],
  ),

  gap(
    "cpp-lambda-03",
    [
      ["Hitung yang terjangkau", "Count the affordable ones"],
      ["Lambda ini memakai `budget` dari luar. Lengkapi.", "This lambda uses `budget` from outside. Complete it."],
      ["Yang dibawa dari luar ditulis di kurung siku.", "What comes from outside goes in the square brackets."],
      ["Kurung siku yang kosong berarti tidak membawa apa-apa.", "Empty square brackets capture nothing."],
    ],
    'int budget = 12000;\nauto n = std::count_if(prices.begin(), prices.end(),\n    [ [[0]] ](int price) { [[1]] price <= budget; });',
    [["budget", "=", "&", "&budget"], ["return"]],
  ),
  ask(
    "cpp-lambda-04",
    ["Dari yang termahal", "Dearest first"],
    ["Mana yang mengurutkan harga dari yang **termahal**?", "Which one sorts prices with the **dearest** first?"],
    ["Aturannya menjawab: apakah `a` harus ada di depan `b`?", "The rule answers: should `a` come before `b`?"],
    [
      [["`[](int a, int b) { return a > b; }`", "`[](int a, int b) { return a > b; }`"], ["Yang lebih besar di depan.", "The larger one goes first."]],
      [["`[](int a, int b) { return a < b; }`", "`[](int a, int b) { return a < b; }`"], ["Itu dari yang termurah.", "That puts the cheapest first."]],
      [["`[](int a, int b) { return true; }`", "`[](int a, int b) { return true; }`"], ["Aturannya harus bisa menjawab \"tidak\".", "The rule has to be able to say \"no\"."]],
      [["`[a, b]() { return a > b; }`", "`[a, b]() { return a > b; }`"], ["`a` dan `b` adalah parameter, bukan bawaan dari luar.", "`a` and `b` are parameters, not something captured."]],
    ],
  ),
  gap(
    "cpp-lambda-05",
    [
      ["Untuk semua tipe", "For every type"],
      ["Buat fungsi yang memberi nilai terbesar dari dua, untuk tipe apa pun.", "Write a function that gives the larger of two values, for any type."],
      ["Baris di atas fungsi memperkenalkan nama tipenya.", "The line above the function introduces the type's name."],
      ["Compiler membuat satu versi untuk setiap tipe yang kamu pakai.", "The compiler makes one version for each type you use."],
    ],
    '[[0]] <typename T>\n[[1]] larger(T a, T b) {\n    return a > b ? a : b;\n}\n\nstd::cout << larger(3, 9); // [[2]]',
    [["template"], ["T"], ["9"]],
  ),

  ask(
    "cpp-proyek-01",
    ["Tidak ketemu saat digabung", "Not found when linking"],
    ["`g++ main.cpp -o cashier` memberi `undefined reference to Shop::sell`, padahal `shop.hpp` sudah di-`#include`. Kenapa?", "`g++ main.cpp -o cashier` gives `undefined reference to Shop::sell`, although you `#include` `shop.hpp`. Why?"],
    ["Header hanya berisi rencana. Di mana isinya?", "The header only holds the plan. Where are the contents?"],
    [
      [["`shop.cpp` tidak ikut di perintahnya", "`shop.cpp` is not in the command"], ["`g++ main.cpp shop.cpp -o cashier`", "`g++ main.cpp shop.cpp -o cashier`"]],
      [["`#pragma once` harus dihapus", "`#pragma once` has to go"], ["Itu mencegah header terbaca dua kali.", "It keeps the header from being read twice."]],
      [["`sell` harus `private`", "`sell` has to be `private`"], ["Kalau begitu `main` tidak boleh memanggilnya.", "Then `main` could not call it."]],
      [["`main.cpp` harus bernama `shop.cpp`", "`main.cpp` has to be called `shop.cpp`"], ["Namanya bebas.", "The name is up to you."]],
    ],
  ),
  ask(
    "cpp-proyek-02",
    ["Di mana pemeriksaannya?", "Where does the check go?"],
    ["Stok tidak boleh minus. Di mana pemeriksaan itu paling aman?", "The stock may not drop below zero. Where is that check safest?"],
    ["Bayangkan nanti ada menu kedua.", "Imagine there is a second menu later."],
    [
      [["Di `Shop::sell`", "In `Shop::sell`"], ["Semua yang menjual pasti lewat sana.", "Everyone who sells goes through it."]],
      [["Di `main`, sebelum memanggil `sell`", "In `main`, before you call `sell`"], ["Menu kedua bisa lupa memeriksanya.", "A second menu could forget it."]],
      [["Di `test.cpp`", "In `test.cpp`"], ["Tes membuktikan aturannya, bukan menjalankannya untuk pembeli.", "A test proves the rule, it does not run for customers."]],
      [["Di komentar", "In a comment"], ["Komentar tidak menghentikan apa pun.", "A comment stops nothing."]],
    ],
  ),
  order(
    "cpp-proyek-03",
    [
      ["Menambah diskon", "Adding a discount"],
      ["Susun cara yang aman untuk menambah aturan diskon.", "Arrange a safe way to add a discount rule."],
      ["Buktikan dulu bahwa tesnya bisa gagal.", "First prove that the test can fail."],
      ["Tes yang pernah gagal benar-benar memeriksa sesuatu.", "A test you have seen fail really checks something."],
    ],
    ["Tulis tes untuk diskon di test.cpp", "Jalankan tes dan lihat gagal", "Tulis aturannya di shop.cpp", "Compile lagi, jalankan tes sampai lulus", "Coba di programnya"],
    ["Write a test for the discount in test.cpp", "Run the test and see it fail", "Write the rule in shop.cpp", "Compile again and run the tests until they pass", "Try it in the program"],
  ),
];

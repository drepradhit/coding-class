import type { Exercise } from "@/lib/exercise";
import { ask, gap, order } from "@/lib/exercise-pack";

export const java: Exercise[] = [
  gap(
    "java-halo-03",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["Salin ke `Test.java`, lalu jalankan. Apa isi baris kedua?", "Copy this into `Test.java` and run it. What does the second line say?"],
      ["`print` dan `println` berbeda di akhir baris.", "`print` and `println` differ at the end of the line."],
      ["`print` tidak pindah baris, `println` pindah setelahnya.", "`print` stays on the line, `println` goes to a new one afterwards."],
    ],
    'public class Test {\n    public static void main(String[] args) {\n        System.out.print("A");\n        System.out.println("B");\n        System.out.println(2 + 3 + "C");\n    }\n}\n\n// 1: AB\n// 2: [[0]]',
    [["5C"]],
  ),
  ask(
    "java-halo-04",
    ["Nama yang tidak cocok", "Names that do not match"],
    ["`class Hello is public, should be declared in a file named Hello.java`. File-mu bernama `hello.java`. Apa yang dilakukan?", "`class Hello is public, should be declared in a file named Hello.java`. Your file is called `hello.java`. What do you do?"],
    ["Huruf besar dan kecil dianggap berbeda.", "Capitals and small letters count as different."],
    [
      [["Ganti nama file menjadi `Hello.java`", "Rename the file to `Hello.java`"], ["Sekarang sama persis dengan nama class-nya.", "Now it matches the class exactly."]],
      [["Hapus `main`", "Remove `main`"], ["Tanpa itu program tidak bisa dimulai.", "Without it the program cannot start."]],
      [["Pasang ulang JDK", "Install the JDK again"], ["Compiler-nya jalan, dan sudah menyebut masalahnya.", "The compiler works and has named the problem."]],
      [["Ganti `.java` menjadi `.class`", "Change `.java` to `.class`"], ["`.class` dibuat oleh `javac`, bukan ditulis sendiri.", "`javac` makes the `.class`, you do not write it."]],
    ],
  ),
  order(
    "java-halo-05",
    [
      ["Program dengan dua file", "A program with two files"],
      ["Kamu mengubah `Cake.java`, yang dipakai `Main.java`. Susun sampai perubahannya terlihat.", "You change `Cake.java`, which `Main.java` uses. Arrange the steps until the change shows."],
      ["`java Main` membaca file `.class`.", "`java Main` reads the `.class` files."],
      ["Kalau `javac` dilewati, yang jalan masih versi lama.", "Skip `javac` and the old version still runs."],
    ],
    ["Ubah Cake.java", "Simpan file", "javac Main.java Cake.java", "java Main"],
    ["Change Cake.java", "Save the file", "javac Main.java Cake.java", "java Main"],
  ),

  gap(
    "java-variabel-03",
    [
      ["Pilih tipenya", "Pick the type"],
      ["Isi tipe yang paling tepat.", "Fill in the best type."],
      ["Perhatikan huruf besar di salah satunya.", "Mind the capital letter in one of them."],
      ["`String` adalah class, karena itu diawali huruf besar.", "`String` is a class, which is why it has a capital."],
    ],
    '[[0]] name = "Sari";\n[[1]] quantity = 3;\n[[2]] member = true;',
    [["String"], ["int"], ["boolean"]],
  ),
  ask(
    "java-variabel-04",
    ["Teks bertemu angka", "Text meets numbers"],
    ["Apa yang tampil dari `System.out.println(\"Total: \" + 2 + 3);`?", "What does `System.out.println(\"Total: \" + 2 + 3);` show?"],
    ["Java mengerjakan `+` dari kiri.", "Java does each `+` from the left."],
    [
      [["`Total: 23`", "`Total: 23`"], ["Setelah bertemu teks, sisanya disambung. Pakai `(2 + 3)` untuk menghitung dulu.", "After text, the rest is joined. Use `(2 + 3)` to add first."]],
      [["`Total: 5`", "`Total: 5`"], ["Itu dengan kurung: `\"Total: \" + (2 + 3)`.", "That needs brackets: `\"Total: \" + (2 + 3)`."]],
      [["`Total: 2 3`", "`Total: 2 3`"], ["`+` tidak menambah spasi.", "`+` adds no space."]],
      [["Error", "An error"], ["Teks boleh ditambah angka.", "You may add a number to text."]],
    ],
  ),
  ask(
    "java-variabel-05",
    ["Koma yang hilang", "The missing decimals"],
    ["`double average = 7 / 2;` memberi `3.0`. Bagaimana mendapat `3.5`?", "`double average = 7 / 2;` gives `3.0`. How do you get `3.5`?"],
    ["Pembagiannya terjadi sebelum disimpan.", "The division happens before it is stored."],
    [
      [["`7 / 2.0`", "`7 / 2.0`"], ["Salah satu sudah `double`.", "One of them is a `double`."]],
      [["`(double) (7 / 2)`", "`(double) (7 / 2)`"], ["Komanya sudah hilang di dalam kurung.", "The decimals are gone inside the brackets."]],
      [["`int average = 7 / 2;`", "`int average = 7 / 2;`"], ["`int` tidak punya koma.", "An `int` has no decimals."]],
      [["`7 % 2`", "`7 % 2`"], ["Itu sisa bagi: 1.", "That is the remainder: 1."]],
    ],
  ),

  ask(
    "java-alur-03",
    ["Tidak pernah cocok", "It never matches"],
    ["Pengguna mengetik `x`, tapi `if (choice == \"x\")` tidak jalan. Apa gantinya?", "The user types `x`, but `if (choice == \"x\")` does not run. What do you use instead?"],
    ["`==` bertanya apakah objeknya sama.", "`==` asks whether it is the same object."],
    [
      [["`choice.equals(\"x\")`", "`choice.equals(\"x\")`"], ["Membandingkan huruf-hurufnya.", "It compares the letters."]],
      [["`choice = \"x\"`", "`choice = \"x\"`"], ["Itu mengisi, bukan membandingkan.", "That sets it instead of comparing."]],
      [["`choice === \"x\"`", "`choice === \"x\"`"], ["`===` tidak ada di Java.", "Java has no `===`."]],
      [["`choice.length() == 1`", "`choice.length() == 1`"], ["Huruf apa pun akan cocok.", "Any letter would match."]],
    ],
  ),
  gap(
    "java-alur-04",
    [
      ["Hitung sendiri dulu", "Work it out first"],
      ["Berapa nilai `sum` di akhir? Tebak, lalu jalankan.", "What is `sum` at the end? Guess, then run it."],
      ["`i` bernilai 1, 2, 3, 4. Satu di antaranya dilewati.", "`i` is 1, 2, 3, 4. One of them is skipped."],
      ["`continue` melompat ke putaran berikutnya.", "`continue` jumps to the next round."],
    ],
    'int sum = 0;\nfor (int i = 1; i <= 4; i++) {\n    if (i == 3) continue;\n    sum += i;\n}\nSystem.out.println(sum); // [[0]]',
    [["7"]],
  ),
  gap(
    "java-alur-05",
    [
      ["Jam buka", "Opening hours"],
      ["Lengkapi `switch` yang langsung memberi hasil.", "Complete a `switch` that gives a result right away."],
      ["Setiap pilihan memakai sebuah panah. Sisanya punya kata sendiri.", "Every option uses an arrow. The rest has its own word."],
      ["Bentuk panah tidak butuh `break`.", "The arrow form needs no `break`."],
    ],
    'String hours = [[0]] (day) {\n    case "Saturday", "Sunday" [[1]] "10-15";\n    [[2]] -> "8-17";\n};',
    [["switch"], ["->"], ["default"]],
  ),

  gap(
    "java-method-03",
    [
      ["Lengkapi method", "Complete the method"],
      ["Buat method yang menghitung total dan memberi hasilnya.", "Write a method that works out a total and gives it back."],
      ["Supaya bisa dipanggil dari `main` tanpa objek, ada satu kata di depan.", "To call it from `main` without an object, there is one word in front."],
      ["Tipe di depan nama harus cocok dengan yang dikembalikan.", "The type before the name has to match what it returns."],
    ],
    '[[0]] [[1]] total(int price, int quantity) {\n    [[2]] price * quantity;\n}',
    [["static"], ["int"], ["return"]],
  ),
  ask(
    "java-method-04",
    ["Stok tetap 10", "The stock stays 10"],
    ["`static void sell(int stock) { stock--; }` Setelah `sell(stock);` nilainya tetap 10. Cara yang benar?", "`static void sell(int stock) { stock--; }` After `sell(stock);` it is still 10. What is the right way?"],
    ["Yang dikurangi adalah salinannya.", "It lowers a copy."],
    [
      [["Kembalikan nilai baru, lalu `stock = sell(stock);`", "Return the new value, then `stock = sell(stock);`"], ["Hasilnya disimpan kembali di luar.", "The result is stored again outside."]],
      [["Tulis `sell(&stock);`", "Write `sell(&stock);`"], ["Java tidak punya tanda itu untuk parameter.", "Java has no such sign for parameters."]],
      [["Ganti `int` menjadi `final int`", "Change `int` to `final int`"], ["Itu justru melarang perubahan.", "That forbids changing it."]],
      [["Panggil `sell` di dalam `print`", "Call `sell` inside a `print`"], ["Method `void` tidak punya hasil untuk ditampilkan.", "A `void` method has no result to show."]],
    ],
  ),
  ask(
    "java-method-05",
    ["Yang mana yang jalan?", "Which one runs?"],
    ["Ada `total(int price)` dan `total(int price, int quantity)`. Apa yang terjadi dengan `total(7000, 3)`?", "There is `total(int price)` and `total(int price, int quantity)`. What happens with `total(7000, 3)`?"],
    ["Java melihat jumlah isiannya.", "Java looks at how many values there are."],
    [
      [["Yang punya dua masukan jalan", "The one with two inputs runs"], ["Itu overloading.", "That is overloading."]],
      [["Error, karena namanya sama", "An error, because the names are the same"], ["Boleh, asal masukannya berbeda.", "That is fine when the input differs."]],
      [["Keduanya jalan", "Both run"], ["Hanya satu yang cocok.", "Only one fits."]],
      [["Yang ditulis pertama jalan", "The first one in the file runs"], ["Urutan di file tidak berpengaruh.", "The order in the file does not matter."]],
    ],
  ),

  gap(
    "java-array-03",
    [
      ["Nomor dan panjang", "Numbers and length"],
      ["`int[] sales = {12, 7, 15};` Isi komentarnya.", "`int[] sales = {12, 7, 15};` Fill in the comments."],
      ["Nomor mulai dari 0.", "Counting starts at 0."],
      ["Yang terakhir selalu ada di `length - 1`.", "The last one is always at `length - 1`."],
    ],
    'System.out.println(sales[1]);                // [[0]]\nSystem.out.println(sales.length);            // [[1]]\nSystem.out.println(sales[sales.length - 1]); // [[2]]',
    [["7"], ["3"], ["15"]],
  ),
  ask(
    "java-array-04",
    ["Satu terlalu jauh", "One too far"],
    ["`for (int i = 0; i <= sales.length; i++)` berhenti dengan `Index 3 out of bounds for length 3`. Apa yang diubah?", "`for (int i = 0; i <= sales.length; i++)` stops with `Index 3 out of bounds for length 3`. What do you change?"],
    ["Nomor terakhir yang sah adalah 2.", "The last valid number is 2."],
    [
      [["`<=` menjadi `<`", "`<=` to `<`"], ["Berhenti sebelum 3.", "It stops before 3."]],
      [["`i = 0` menjadi `i = 1`", "`i = 0` to `i = 1`"], ["Yang pertama terlewat, dan nomor 3 tetap diminta.", "You miss the first one and still ask for number 3."]],
      [["`sales.length` menjadi `4`", "`sales.length` to `4`"], ["Semakin jauh dari batas.", "That goes even further."]],
      [["`i++` menjadi `i--`", "`i++` to `i--`"], ["Nomornya menjadi minus.", "The numbers go below zero."]],
    ],
  ),
  ask(
    "java-array-05",
    ["Tulisan yang aneh", "A strange text"],
    ["`System.out.println(sales);` menampilkan `[I@6d06d69c`. Bagaimana melihat isinya?", "`System.out.println(sales);` shows `[I@6d06d69c`. How do you see its contents?"],
    ["Array tidak tahu cara menampilkan dirinya.", "An array does not know how to show itself."],
    [
      [["`Arrays.toString(sales)`", "`Arrays.toString(sales)`"], ["Memberi `[12, 7, 15]`.", "It gives `[12, 7, 15]`."]],
      [["`sales.length`", "`sales.length`"], ["Itu hanya jumlahnya.", "That is only how many there are."]],
      [["`(String) sales`", "`(String) sales`"], ["Array tidak bisa diubah menjadi teks seperti itu.", "You cannot turn an array into text like that."]],
      [["`Arrays.sort(sales)`", "`Arrays.sort(sales)`"], ["Itu mengurutkan, dan tidak memberi hasil.", "That sorts it and gives nothing back."]],
    ],
  ),

  gap(
    "java-koleksi-03",
    [
      ["Daftar angka", "A list of numbers"],
      ["Buat daftar yang bisa bertambah, tambahkan satu, lalu lihat jumlahnya.", "Create a list that can grow, add one, then see how many there are."],
      ["Di antara `<` dan `>` tidak boleh `int`.", "You cannot write `int` between `<` and `>`."],
      ["`Integer` adalah versi `int` yang bisa disimpan di koleksi.", "`Integer` is the version of `int` that fits in a collection."],
    ],
    'List<[[0]]> prices = new ArrayList<>();\nprices.[[1]](7000);\nSystem.out.println(prices.[[2]]()); // 1',
    [["Integer"], ["add"], ["size"]],
  ),
  ask(
    "java-koleksi-04",
    ["Kue yang tidak ada", "A cake that is not there"],
    ["`int price = prices.get(\"Bolu\");` berhenti dengan `NullPointerException`. Apa gantinya?", "`int price = prices.get(\"Sponge\");` stops with a `NullPointerException`. What do you use instead?"],
    ["`get` memberi `null` untuk kunci yang tidak ada.", "`get` gives `null` for a key that is not there."],
    [
      [["`prices.getOrDefault(\"Bolu\", 0)`", "`prices.getOrDefault(\"Sponge\", 0)`"], ["Ada penggantinya kalau tidak ketemu.", "There is a replacement when it is not found."]],
      [["`prices.put(\"Bolu\")`", "`prices.put(\"Sponge\")`"], ["`put` butuh kunci dan nilai, dan mengubah isinya.", "`put` needs a key and a value, and changes the map."]],
      [["`prices[\"Bolu\"]`", "`prices[\"Sponge\"]`"], ["Java hanya memakai `[]` untuk array.", "Java only uses `[]` for arrays."]],
      [["`prices.size()`", "`prices.size()`"], ["Itu jumlah isinya.", "That is how many there are."]],
    ],
  ),
  ask(
    "java-koleksi-05",
    ["Tidak bisa ditambah", "You cannot add to it"],
    ["`List<String> cakes = List.of(\"Donat\");` lalu `cakes.add(\"Pai\");` berhenti dengan `UnsupportedOperationException`. Kenapa?", "`List<String> cakes = List.of(\"Donut\");` and then `cakes.add(\"Pie\");` stops with an `UnsupportedOperationException`. Why?"],
    ["Cara membuat daftarnya yang menentukan.", "It depends on how the list was made."],
    [
      [["`List.of` membuat daftar yang tidak bisa diubah. Bungkus dengan `new ArrayList<>(...)`", "`List.of` makes a list that cannot change. Wrap it in `new ArrayList<>(...)`"], ["Isinya disalin ke daftar yang bisa bertambah.", "Its contents are copied into a list that can grow."]],
      [["`add` hanya untuk angka", "`add` is only for numbers"], ["`add` menerima tipe yang ada di antara `<` dan `>`.", "`add` takes the type between `<` and `>`."]],
      [["Daftarnya sudah penuh", "The list is full"], ["`ArrayList` tidak punya batas seperti itu.", "An `ArrayList` has no such limit."]],
      [["Harus memakai `put`", "You have to use `put`"], ["Itu milik `Map`.", "That belongs to a `Map`."]],
    ],
  ),

  gap(
    "java-class-03",
    [
      ["Constructor", "The constructor"],
      ["Simpan masukan ke isi objek, dan jaga supaya tidak disentuh dari luar.", "Store the input in the object, and keep others from touching it."],
      ["Satu kata menutup akses. Satu kata lagi menunjuk objek ini sendiri.", "One word closes it off. Another points at this very object."],
      ["Tanpa `this.`, `name = name` mengisi masukan dengan dirinya sendiri.", "Without `this.`, `name = name` fills the input with itself."],
    ],
    'public class Cake {\n    [[0]] final String name;\n\n    public [[1]](String name) {\n        [[2]].name = name;\n    }\n}',
    [["private"], ["Cake"], ["this"]],
  ),
  ask(
    "java-class-04",
    ["Class atau record?", "A class or a record?"],
    ["Mana yang cocok menjadi `record`?", "Which one suits a `record`?"],
    ["Cari yang isinya tidak pernah berubah setelah dibuat.", "Look for the one that never changes once it exists."],
    [
      [["Satu baris struk: nama kue dan jumlah", "A line on a receipt: a cake's name and a quantity"], ["Struk yang sudah dicetak tidak berubah.", "A printed receipt does not change."]],
      [["Kue dengan stok yang berkurang", "A cake whose stock goes down"], ["Isinya berubah setiap ada penjualan.", "It changes with every sale."]],
      [["Toko dengan pemasukan yang bertambah", "A shop whose income grows"], ["Pemasukannya berubah.", "The income changes."]],
      [["Keranjang yang bisa diisi", "A basket you can fill"], ["Isinya berubah.", "Its contents change."]],
    ],
  ),
  ask(
    "java-class-05",
    ["Menambah stok", "Adding stock"],
    ["`stock` bersifat `private`, dan kamu perlu menambah stok dari `Main`. Cara terbaik?", "`stock` is `private`, and you need to add stock from `Main`. What is the best way?"],
    ["Perubahan harus tetap lewat pemeriksaan.", "Changes should still go through a check."],
    [
      [["Method `restock(int amount)` yang menolak jumlah minus", "A method `restock(int amount)` that refuses amounts below zero"], ["Aturannya tetap terjaga.", "The rule stays in place."]],
      [["Jadikan `stock` `public`", "Make `stock` `public`"], ["Siapa pun bisa mengisinya dengan -5.", "Then anyone can set it to -5."]],
      [["Buat objek `Cake` baru setiap kali", "Create a new `Cake` each time"], ["Yang lama masih dipakai di tempat lain.", "The old one is still in use elsewhere."]],
      [["Jadikan `stock` `static`", "Make `stock` `static`"], ["Semua kue akan berbagi satu stok.", "Then all cakes would share one stock."]],
    ],
  ),

  gap(
    "java-warisan-03",
    [
      ["Penuhi janjinya", "Keep the promise"],
      ["`Cake` memenuhi interface `Product`. Lengkapi.", "`Cake` keeps the promise of the interface `Product`. Complete it."],
      ["Interface dipenuhi, bukan diwarisi. Isinya harus bisa dipakai semua orang.", "You fulfil an interface, you do not inherit it. What it has must be open to all."],
      ["`@Override` meminta compiler memeriksa bahwa kamu benar-benar mengganti sesuatu.", "`@Override` asks the compiler to check that you really replace something."],
    ],
    'interface Product {\n    int price();\n}\n\nclass Cake [[0]] Product {\n    @[[1]]\n    [[2]] int price() { return 7000; }\n}',
    [["implements"], ["Override"], ["public"]],
  ),
  ask(
    "java-warisan-04",
    ["Versi yang mana?", "Which version?"],
    ["`Product product = new GiftBox(4);` lalu `product.price()`. `price()` milik siapa yang jalan?", "`Product product = new GiftBox(4);` and then `product.price()`. Whose `price()` runs?"],
    ["Yang penting objeknya, bukan tipe variabelnya.", "The object matters, not the variable's type."],
    [
      [["Milik `GiftBox`", "The one in `GiftBox`"], ["Itu polimorfisme.", "That is polymorphism."]],
      [["Milik `Product`", "The one in `Product`"], ["`Product` hanya berisi janji.", "`Product` only holds a promise."]],
      [["Keduanya", "Both"], ["Hanya satu yang jalan.", "Only one runs."]],
      [["Tidak ada, ini error", "None, this is an error"], ["`GiftBox` adalah sebuah `Product`, jadi boleh.", "A `GiftBox` is a `Product`, so it is fine."]],
    ],
  ),
  ask(
    "java-warisan-05",
    ["Kata yang mana?", "Which word?"],
    ["Class `BirthdayCake` mau memakai semua isi `PlainCake`, lalu mengganti harganya. Apa yang ditulis?", "The class `BirthdayCake` wants everything `PlainCake` has, with another price. What do you write?"],
    ["`PlainCake` adalah class, bukan interface.", "`PlainCake` is a class, not an interface."],
    [
      [["`class BirthdayCake extends PlainCake`", "`class BirthdayCake extends PlainCake`"], ["Semua isinya diwarisi, dan `price()` bisa diganti.", "It inherits everything and can replace `price()`."]],
      [["`class BirthdayCake implements PlainCake`", "`class BirthdayCake implements PlainCake`"], ["`implements` hanya untuk interface.", "`implements` is only for interfaces."]],
      [["`class PlainCake extends BirthdayCake`", "`class PlainCake extends BirthdayCake`"], ["Terbalik.", "The wrong way round."]],
      [["`class BirthdayCake super PlainCake`", "`class BirthdayCake super PlainCake`"], ["`super` dipakai di dalam class, untuk memanggil induknya.", "`super` goes inside the class, to call its parent."]],
    ],
  ),

  order(
    "java-exception-03",
    [
      ["Jalan yang dilewati", "The path it takes"],
      ["`try { log(\"A\"); parse(\"x\"); log(\"B\"); } catch (...) { log(\"C\"); } finally { log(\"D\"); } log(\"E\");` `parse` gagal. Susun yang tampil.", "`try { log(\"A\"); parse(\"x\"); log(\"B\"); } catch (...) { log(\"C\"); } finally { log(\"D\"); } log(\"E\");` `parse` fails. Arrange what shows."],
      ["Setelah gagal, sisa `try` dilewati. Itu sebabnya `B` tidak ada di daftar.", "After a failure the rest of the `try` is skipped. That is why `B` is not in the list."],
      ["Setelah ditangkap, program lanjut seperti biasa.", "Once caught, the program goes on as usual."],
    ],
    ["A", "C", "D", "E"],
  ),
  ask(
    "java-exception-04",
    ["Java memaksa", "Java insists"],
    ["`Files.readString(path)` ditolak: `unreported exception IOException; must be caught or declared to be thrown`. Apa dua pilihanmu?", "`Files.readString(path)` is refused: `unreported exception IOException; must be caught or declared to be thrown`. What are your two options?"],
    ["Baca pesannya. Keduanya sudah disebut.", "Read the message. It names both."],
    [
      [["`try` dengan `catch`, atau `throws IOException` di method-nya", "`try` with `catch`, or `throws IOException` on the method"], ["Tangani di sini, atau serahkan ke pemanggilnya.", "Handle it here, or leave it to the caller."]],
      [["Hapus file-nya, atau ganti namanya", "Delete the file, or rename it"], ["Java belum menjalankan apa-apa.", "Java has not run anything yet."]],
      [["`if` dan `else`", "`if` and `else`"], ["Itu tidak menangkap exception.", "Those do not catch an exception."]],
      [["Pakai `System.exit`, atau `finally` saja", "Use `System.exit`, or only a `finally`"], ["`finally` tanpa `catch` tidak menangani errornya.", "A `finally` without a `catch` does not handle it."]],
    ],
  ),
  gap(
    "java-exception-05",
    [
      ["Tolak pesanan", "Refuse an order"],
      ["Laporkan masalah kalau jumlahnya melebihi stok, lalu tampilkan pesannya.", "Report a problem when the quantity is above the stock, then show the message."],
      ["Satu kata melempar, satu kata menangkap.", "One word throws, one word catches."],
      ["Pesan yang jelas bisa langsung ditampilkan ke pembeli.", "A clear message can go straight to the customer."],
    ],
    'if (quantity > stock) {\n    [[0]] new IllegalArgumentException("Only " + stock);\n}\n\ntry {\n    sell(4, 10);\n} [[1]] (IllegalArgumentException e) {\n    System.out.println(e.[[2]]());\n}',
    [["throw"], ["catch"], ["getMessage"]],
  ),

  gap(
    "java-stream-03",
    [
      ["Nama kue yang murah", "Names of cheap cakes"],
      ["Simpan yang harganya paling banyak 12000, lalu ambil namanya saja.", "Keep those up to 12000, then take only their names."],
      ["Menyaring, mengubah, lalu mengumpulkan.", "Filter, change, then collect."],
      ["Daftar `menu` sendiri tidak berubah.", "The list `menu` itself does not change."],
    ],
    'List<String> cheap = menu.stream()\n    .[[0]](cake -> cake.price() <= 12000)\n    .[[1]](Cake::name)\n    .[[2]]();',
    [["filter"], ["map"], ["toList"]],
  ),
  ask(
    "java-stream-04",
    ["Tidak ada yang tampil", "Nothing shows"],
    ["`menu.stream().filter(cake -> cake.price() > 9000);` dijalankan, tapi tidak ada hasilnya. Kenapa?", "You run `menu.stream().filter(cake -> cake.price() > 9000);`, but get no result. Why?"],
    ["Stream baru bekerja kalau ada yang meminta hasilnya.", "A stream only works when something asks for the result."],
    [
      [["Tidak ada langkah penutup seperti `toList()`", "There is no closing step such as `toList()`"], ["Simpan juga hasilnya di variabel.", "Store the result in a variable too."]],
      [["`filter` hanya untuk teks", "`filter` is only for text"], ["`filter` untuk isi apa pun.", "`filter` works for anything."]],
      [["`>` seharusnya `<`", "`>` should be `<`"], ["Itu mengubah yang lolos, bukan apakah ada hasil.", "That changes what passes, not whether you get a result."]],
      [["Daftarnya harus diurutkan dulu", "The list has to be sorted first"], ["`filter` tidak butuh urutan.", "`filter` needs no order."]],
    ],
  ),
  ask(
    "java-stream-05",
    ["Singkatannya", "The short form"],
    ["`Cake::price` sama dengan yang mana?", "Which one is the same as `Cake::price`?"],
    ["Masukannya sebuah kue, hasilnya harganya.", "In goes a cake, out comes its price."],
    [
      [["`cake -> cake.price()`", "`cake -> cake.price()`"], ["Panggil `price()` pada setiap kue.", "Call `price()` on every cake."]],
      [["`price -> Cake`", "`price -> Cake`"], ["Terbalik, dan `Cake` bukan sebuah hasil.", "The wrong way round, and `Cake` is not a result."]],
      [["`() -> 7000`", "`() -> 7000`"], ["Itu selalu memberi angka yang sama.", "That always gives the same number."]],
      [["`new Cake(price)`", "`new Cake(price)`"], ["Itu membuat kue baru.", "That creates a new cake."]],
    ],
  ),

  ask(
    "java-proyek-01",
    ["Perubahan yang tidak terlihat", "The change that does not show"],
    ["Kamu mengubah harga di `Main.java`, lalu menjalankan `java Main`. Harganya masih yang lama. Kenapa?", "You change a price in `Main.java` and run `java Main`. The price is still the old one. Why?"],
    ["File mana yang dibaca `java Main`?", "Which file does `java Main` read?"],
    [
      [["Yang jalan `Main.class` lama, jadi `javac` dulu", "It runs the old `Main.class`, so use `javac` first"], ["`java Main` tidak melihat file `.java`.", "`java Main` does not look at the `.java` file."]],
      [["Harga `final` tidak bisa diubah", "A `final` price cannot change"], ["Kodenya boleh kamu ubah kapan saja.", "You can change the code any time."]],
      [["`income.txt` harus dihapus", "You have to delete `income.txt`"], ["File itu hanya berisi pemasukan.", "That file only holds the income."]],
      [["VS Code harus ditutup", "You have to close VS Code"], ["Cukup simpan, lalu compile.", "Saving and compiling is enough."]],
    ],
  ),
  ask(
    "java-proyek-02",
    ["Tes yang selalu lulus", "A test that always passes"],
    ["Kamu menulis tes baru, dan langsung lulus. Bagaimana memastikan tesnya benar-benar memeriksa sesuatu?", "You write a new test and it passes at once. How do you make sure it really checks something?"],
    ["Tes yang baik bisa gagal.", "A good test can fail."],
    [
      [["Rusak kodenya sebentar, dan lihat tesnya gagal", "Break the code for a moment and see the test fail"], ["Setelah itu kembalikan.", "Then change it back."]],
      [["Jalankan sepuluh kali", "Run it ten times"], ["Hasilnya akan sama sepuluh kali.", "You would get the same result ten times."]],
      [["Hapus tesnya", "Delete the test"], ["Lalu tidak ada yang memeriksa.", "Then nothing checks it."]],
      [["Ganti namanya", "Rename it"], ["Nama tidak mengubah isinya.", "A name does not change what it does."]],
    ],
  ),
  order(
    "java-proyek-03",
    [
      ["Pesanan yang ditolak", "An order that is refused"],
      ["Pembeli minta 5 tart, padahal stoknya 2. Susun yang terjadi.", "A customer asks for 5 tarts, but there are only 2. Arrange what happens."],
      ["Mulai dari menu, masuk ke toko, lalu ke kue, lalu kembali.", "From the menu to the shop, to the cake, and back."],
      ["Pemasukan ditambah setelah `take`, jadi tidak pernah berubah kalau pesanannya ditolak.", "The income is added after `take`, so it never changes when an order is refused."],
    ],
    ["Main memanggil shop.sell(3, 5)", "Shop menemukan kue nomor 3", "Cake.take(5) melempar exception", "catch di Main menampilkan pesannya", "Menu tampil lagi"],
    ["Main calls shop.sell(3, 5)", "Shop finds cake number 3", "Cake.take(5) throws an exception", "The catch in Main shows the message", "The menu shows again"],
  ),
];

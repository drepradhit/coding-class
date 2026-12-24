import type { Exercise } from "@/lib/exercise";
import { ask, gap, order } from "@/lib/exercise-pack";

export const dart: Exercise[] = [
  gap(
    "dart-halo-03",
    [
      ["Program terkecil", "The smallest program"],
      ["Lengkapi supaya tampil `Rp7000`.", "Complete it so that it shows `Rp7000`."],
      ["Program selalu mulai dari fungsi yang sama. Untuk menampilkan, ada satu perintah pendek.", "A program always starts in the same function. One short command shows text."],
      ["`${...}` menyisipkan hasil hitungan ke dalam teks.", "`${...}` puts the result of a calculation into text."],
    ],
    "void [[0]]() {\n  [[1]]('Rp${3500 * 2}')[[2]]\n}",
    [["main"], ["print"], [";"]],
  ),
  ask(
    "dart-halo-04",
    ["Satu tanda yang kurang", "One missing sign"],
    ["`hello.dart:2:15: Error: Expected ';' after this.` Di mana kamu mencari?", "`hello.dart:2:15: Error: Expected ';' after this.` Where do you look?"],
    ["Angka setelah nama file adalah baris, lalu kolom.", "The numbers after the file name are the line, then the column."],
    [
      [["Baris 2, sekitar huruf ke-15", "Line 2, around character 15"], ["Di sana titik komanya kurang.", "That is where the semicolon is missing."]],
      [["Baris 15, huruf ke-2", "Line 15, character 2"], ["Terbalik: baris dulu, baru kolom.", "The other way round: the line comes first."]],
      [["Di pengaturan VS Code", "In the VS Code settings"], ["Pesannya menunjuk kodemu.", "The message points at your code."]],
      [["Di baris terakhir file", "On the last line of the file"], ["Barisnya sudah disebut.", "It already names the line."]],
    ],
  ),
  order(
    "dart-halo-05",
    [
      ["Dari kode ke layar", "From code to screen"],
      ["Susun langkah dari folder kosong sampai programmu tampil.", "Arrange the steps from an empty folder to your program on screen."],
      ["Terminal menjalankan file yang sudah disimpan.", "The terminal runs the file as you saved it."],
      ["Perubahan yang belum disimpan tidak ikut jalan.", "Changes you have not saved do not run."],
    ],
    ["Buka folder di VS Code", "Buat file hello.dart", "Tulis kodenya", "Simpan file", "Jalankan: dart run hello.dart"],
    ["Open the folder in VS Code", "Create the file hello.dart", "Write the code", "Save the file", "Run: dart run hello.dart"],
  ),

  gap(
    "dart-variabel-03",
    [
      ["Dua cara membagi", "Two ways to divide"],
      ["Tebak hasilnya, lalu jalankan.", "Guess the results, then run it."],
      ["`/` selalu memberi bilangan dengan koma. `~/` membuang komanya.", "`/` always gives decimals. `~/` drops them."],
      ["`%` memberi sisa bagi.", "`%` gives the remainder."],
    ],
    "void main() {\n  print(9 / 2);  // [[0]]\n  print(9 ~/ 2); // [[1]]\n  print(9 % 2);  // [[2]]\n}",
    [["4.5"], ["4"], ["1"]],
  ),
  ask(
    "dart-variabel-04",
    ["final atau const?", "final or const?"],
    ["Kamu menyimpan jam saat program dibuka: `DateTime.now()`. Nilainya tidak akan berubah lagi. Kata mana yang dipakai?", "You store the time the program opened: `DateTime.now()`. It never changes after that. Which word do you use?"],
    ["Apakah nilainya sudah diketahui saat kamu menulis kode?", "Is the value known while you write the code?"],
    [
      [["`final`", "`final`"], ["Diketahui saat program jalan, lalu tetap.", "Known while the program runs, and fixed after that."]],
      [["`const`", "`const`"], ["Hanya untuk nilai yang sudah pasti sebelum program jalan.", "Only for values that are fixed before the program runs."]],
      [["`var`", "`var`"], ["Bisa, tapi siapa pun boleh mengubahnya.", "It works, but anyone may change it."]],
      [["`int`", "`int`"], ["Itu tipe bilangan bulat, bukan waktu.", "That is a whole number, not a time."]],
    ],
  ),
  ask(
    "dart-variabel-05",
    ["Ketikan yang salah", "The wrong thing typed"],
    ["Pengguna mengetik `tiga` saat diminta jumlah. Program harus tetap jalan. Mana yang dipakai?", "The user types `three` when asked for a quantity. The program has to keep going. What do you use?"],
    ["Yang satu melempar error, yang lain memberi `null`.", "One throws an error, the other gives `null`."],
    [
      [["`int.tryParse(text)`", "`int.tryParse(text)`"], ["Hasilnya `null`, dan kamu bisa memeriksanya.", "It gives `null`, and you can check for that."]],
      [["`int.parse(text)`", "`int.parse(text)`"], ["Berhenti dengan `FormatException`.", "It stops with a `FormatException`."]],
      [["`text as int`", "`text as int`"], ["Teks tidak bisa dianggap angka begitu saja.", "Text cannot simply be treated as a number."]],
      [["`text.length`", "`text.length`"], ["Itu jumlah hurufnya.", "That is the number of letters."]],
    ],
  ),

  gap(
    "dart-alur-03",
    [
      ["Jam buka", "Opening hours"],
      ["Lengkapi `switch` yang memberi hasil.", "Complete a `switch` that gives a result."],
      ["Setiap pilihan memakai panah. \"Selain itu\" ditulis dengan satu garis.", "Every option uses an arrow. \"Anything else\" is a single line character."],
      ["Tanpa pilihan terakhir, Dart menolak karena belum semua hari ditangani.", "Without the last option, Dart refuses because not every day is covered."],
    ],
    "final hours = [[0]] (day) {\n  'Saturday' || 'Sunday' [[1]] '10-15',\n  [[2]] => '8-17',\n};",
    [["switch"], ["=>"], ["_"]],
  ),
  ask(
    "dart-alur-04",
    ["Bukan ya atau tidak", "Not a yes or no"],
    ["`if (stock) { ... }` ditolak: `Conditions must have a static type of 'bool'`. `stock` berisi 4. Apa yang ditulis?", "`if (stock) { ... }` is refused: `Conditions must have a static type of 'bool'`. `stock` holds 4. What do you write?"],
    ["Syarat harus sebuah pertanyaan dengan jawaban ya atau tidak.", "A condition has to be a question with a yes or no answer."],
    [
      [["`if (stock > 0)`", "`if (stock > 0)`"], ["Hasilnya `true` atau `false`.", "It gives `true` or `false`."]],
      [["`if (stock = 4)`", "`if (stock = 4)`"], ["Itu mengisi, bukan bertanya.", "That sets it instead of asking."]],
      [["`if stock`", "`if stock`"], ["Kurungnya wajib, dan tetap bukan `bool`.", "The brackets are required, and it is still no `bool`."]],
      [["`if ('stock')`", "`if ('stock')`"], ["Itu teks.", "That is text."]],
    ],
  ),
  gap(
    "dart-alur-05",
    [
      ["Ikuti perulangannya", "Follow the loop"],
      ["Berapa `sum` di akhir?", "What is `sum` at the end?"],
      ["`i` bernilai 1 sampai 5. Yang genap dilewati.", "`i` runs from 1 to 5. The even ones are skipped."],
      ["1 + 3 + 5.", "1 + 3 + 5."],
    ],
    "var sum = 0;\nfor (var i = 1; i <= 5; i++) {\n  if (i % 2 == 0) continue;\n  sum += i;\n}\nprint(sum); // [[0]]",
    [["9"]],
  ),

  gap(
    "dart-fungsi-03",
    [
      ["Fungsi satu baris", "A one-line function"],
      ["`total(7000)` harus memberi 7000, dan `total(7000, 3)` memberi 21000.", "`total(7000)` has to give 7000, and `total(7000, 3)` gives 21000."],
      ["Yang boleh dilewati ditulis di antara kurung siku, dengan nilai bawaan.", "What you may leave out goes in square brackets, with a default value."],
      ["`=>` sudah berisi `return`.", "`=>` already includes the `return`."],
    ],
    "[[0]] total(int price, [int quantity = [[1]]]) [[2]] price * quantity;",
    [["int"], ["1"], ["=>"]],
  ),
  ask(
    "dart-fungsi-04",
    ["Panggil dengan nama", "Call it by name"],
    ["`void order({required String cake, int quantity = 1})`. Pemanggilan mana yang benar?", "`void order({required String cake, int quantity = 1})`. Which call is right?"],
    ["Isi `{ }` selalu dipanggil dengan namanya.", "What is inside `{ }` is always called by name."],
    [
      [["`order(cake: 'Pie')`", "`order(cake: 'Pie')`"], ["`quantity` memakai nilai bawaan 1.", "`quantity` uses its default, 1."]],
      [["`order('Pie')`", "`order('Pie')`"], ["Namanya kurang: `cake:`.", "The name `cake:` is missing."]],
      [["`order(quantity: 2)`", "`order(quantity: 2)`"], ["`cake` wajib diisi.", "`cake` is required."]],
      [["`order(cake = 'Pie')`", "`order(cake = 'Pie')`"], ["Pakai titik dua, bukan `=`.", "Use a colon, not `=`."]],
    ],
  ),
  ask(
    "dart-fungsi-05",
    ["Fungsi yang memberi fungsi", "A function that gives a function"],
    ["`final half = discountOf(50);` memberi sebuah fungsi. Bagaimana menghitung harga 8000 setelah diskon?", "`final half = discountOf(50);` gives you a function. How do you work out 8000 after the discount?"],
    ["`half` sekarang dipakai seperti fungsi lain.", "`half` is now used like any other function."],
    [
      [["`half(8000)`", "`half(8000)`"], ["Fungsinya masih ingat angka 50.", "It still remembers the 50."]],
      [["`half * 8000`", "`half * 8000`"], ["`half` bukan angka.", "`half` is not a number."]],
      [["`discountOf(8000)`", "`discountOf(8000)`"], ["Itu membuat fungsi dengan diskon 8000%.", "That makes a function with 8000% off."]],
      [["`half.price`", "`half.price`"], ["Fungsi tidak punya isi seperti itu.", "A function has nothing like that."]],
    ],
  ),

  gap(
    "dart-null-03",
    [
      ["Tanda yang tepat", "The right sign"],
      ["`note` boleh kosong. Tampilkan panjangnya dengan aman, lalu pakai teks pengganti.", "`note` may be missing. Show its length safely, then use a replacement text."],
      ["Tanda tanya muncul di tiga tempat, dengan bentuk yang berbeda.", "The question mark appears in three places, each in another form."],
      ["`?.` melewati, `??` mengganti.", "`?.` skips, `??` replaces."],
    ],
    "String[[0]] note;\nprint(note[[1]]length);   // null\nprint(note [[2]] 'no note'); // no note",
    [["?"], ["?."], ["??"]],
  ),
  ask(
    "dart-null-04",
    ["Satu tanda seru", "One exclamation mark"],
    ["`print(prices['pie']!);` berhenti dengan `Null check operator used on a null value`. Pai tidak ada di daftar. Perbaikan terbaik?", "`print(prices['pie']!);` stops with `Null check operator used on a null value`. There is no pie in the list. What is the best fix?"],
    ["Beri nilai untuk keadaan kosong.", "Give a value for when it is missing."],
    [
      [["`print(prices['pie'] ?? 0);`", "`print(prices['pie'] ?? 0);`"], ["Program lanjut dengan 0.", "The program goes on with 0."]],
      [["`print(prices['pie']!!);`", "`print(prices['pie']!!);`"], ["Nilainya tetap kosong.", "It is still missing."]],
      [["Hapus baris `print`", "Delete the `print`"], ["Lalu pembeli tidak melihat harganya.", "Then customers see no price."]],
      [["Bungkus daftarnya dengan `const`", "Make the list `const`"], ["Itu tidak menambah pai.", "That adds no pie."]],
    ],
  ),
  ask(
    "dart-null-05",
    ["Setelah pemeriksaan", "After the check"],
    ["Setelah `if (name == null) return;`, kenapa `name.length` boleh ditulis tanpa `?`", "After `if (name == null) return;`, why may you write `name.length` without a `?`"],
    ["Apa yang terjadi di baris itu kalau `name` kosong?", "What happens on that line when `name` is missing?"],
    [
      [["Dart tahu fungsi sudah selesai kalau `name` kosong", "Dart knows the function has ended if `name` is missing"], ["Jadi di baris berikutnya `name` pasti ada.", "So on the next line `name` is there."]],
      [["`return` mengisi `name` dengan teks kosong", "`return` fills `name` with empty text"], ["`return` keluar dari fungsi.", "`return` leaves the function."]],
      [["`length` boleh untuk `null`", "`length` works on `null`"], ["Tidak, itu yang dicegah Dart.", "No, that is what Dart prevents."]],
      [["Pemeriksaan hanya sekali per file", "It checks only once per file"], ["Dart memeriksa setiap tempat.", "Dart checks every place."]],
    ],
  ),

  gap(
    "dart-koleksi-03",
    [
      ["Kue yang murah", "Cheap cakes"],
      ["Ambil nama kue yang harganya paling banyak 12000.", "Take the names of cakes up to 12000."],
      ["Saring dulu, lalu ubah, lalu jadikan daftar.", "Filter first, then change, then make a list."],
      ["Tanpa langkah terakhir hasilnya tampil dengan kurung bulat.", "Without the last step it shows with round brackets."],
    ],
    "final cheap = prices.entries\n    .[[0]]((cake) => cake.value <= 12000)\n    .[[1]]((cake) => cake.key)\n    .[[2]]();",
    [["where"], ["map"], ["toList"]],
  ),
  ask(
    "dart-koleksi-04",
    ["Pembeli yang berbeda", "Different customers"],
    ["Sari datang tiga kali dan Budi sekali. Kamu mau tahu berapa **orang** yang datang. Koleksi yang tepat?", "Sari came three times and Budi once. You want to know how many **people** came. Which collection fits?"],
    ["Mana yang membuang isi yang sama?", "Which one drops doubles?"],
    [
      [["`Set`", "`Set`"], ["Setiap nama hanya disimpan sekali: 2.", "Each name is stored once: 2."]],
      [["`List`", "`List`"], ["Sari dihitung tiga kali: 4.", "Sari counts three times: 4."]],
      [["`String`", "`String`"], ["Itu satu teks.", "That is one piece of text."]],
      [["`int`", "`int`"], ["Itu satu angka, tanpa nama.", "That is one number, without names."]],
    ],
  ),
  ask(
    "dart-koleksi-05",
    ["Ditolak karena mungkin kosong", "Refused because it may be missing"],
    ["`int price = prices['Pie'];` ditolak, padahal pai ada di dalam map. Kenapa?", "`int price = prices['Pie'];` is refused, though the pie is in the map. Why?"],
    ["Dart tidak membaca isi map saat memeriksa kode.", "Dart does not look inside the map while checking the code."],
    [
      [["Kunci bisa saja tidak ada, jadi hasilnya `int?`", "A key may be missing, so you get an `int?`"], ["Tambahkan pengganti, misalnya `?? 0`.", "Add a replacement, such as `?? 0`."]],
      [["Map hanya boleh berisi teks", "A map may only hold text"], ["Nilainya boleh tipe apa pun.", "Its values can be of any type."]],
      [["Kunci harus angka", "A key has to be a number"], ["Teks boleh menjadi kunci.", "Text can be a key."]],
      [["Map harus diurutkan dulu", "You have to sort the map first"], ["Mencari lewat kunci tidak butuh urutan.", "Looking up by key needs no order."]],
    ],
  ),

  gap(
    "dart-class-03",
    [
      ["Kue dengan nama dan harga", "A cake with a name and a price"],
      ["Lengkapi class supaya `Cake('Pie', price: 12000)` jalan.", "Complete the class so that `Cake('Pie', price: 12000)` works."],
      ["Constructor bernama sama dengan class-nya. Harga dipanggil dengan nama, dan wajib.", "The constructor has the class's name. The price is given by name, and it is required."],
      ["`this.name` langsung menyimpan masukan ke objek.", "`this.name` stores the input in the object right away."],
    ],
    "class Cake {\n  final String name;\n  final int price;\n\n  [[0]]([[1]].name, {[[2]] this.price});\n}",
    [["Cake"], ["this"], ["required"]],
  ),
  ask(
    "dart-class-04",
    ["Masih bisa disentuh", "You can still touch it"],
    ["`_stock` diawali garis bawah, tapi `main` di file yang sama masih bisa mengubahnya. Kenapa?", "`_stock` starts with an underscore, but `main` in the same file can still change it. Why?"],
    ["Garis bawah menjaga dari siapa?", "Who does the underscore keep out?"],
    [
      [["`_` menutup dari file lain, bukan dari file yang sama", "`_` closes it to other files, not to the same file"], ["Pindahkan class ke file sendiri.", "Move the class to a file of its own."]],
      [["`_` hanya hiasan", "`_` is only decoration"], ["Dari file lain benar-benar ditolak.", "From another file it really is refused."]],
      [["Harus ditulis `__stock`", "You have to write `__stock`"], ["Satu garis bawah sudah cukup.", "One underscore is enough."]],
      [["`main` boleh melanggar semua aturan", "`main` may break every rule"], ["`main` ikut aturan yang sama.", "`main` follows the same rules."]],
    ],
  ),
  ask(
    "dart-class-05",
    ["Janji yang belum dipenuhi", "A promise not kept"],
    ["`Missing concrete implementation of 'getter Product.price'` muncul di class `Candle extends Product`. Apa yang kurang?", "`Missing concrete implementation of 'getter Product.price'` shows up for the class `Candle extends Product`. What is missing?"],
    ["Pesannya menyebut nama yang dicari.", "The message names what it wants."],
    [
      [["`price` di dalam `Candle`", "`price` inside `Candle`"], ["Setiap `Product` harus punya harga.", "Every `Product` needs a price."]],
      [["`price` di dalam `main`", "`price` inside `main`"], ["Janjinya harus dipenuhi class-nya sendiri.", "The class itself has to keep the promise."]],
      [["Kata `abstract` di `main`", "The word `abstract` on `main`"], ["Itu untuk class.", "That is for classes."]],
      [["Objek `Candle` kedua", "A second `Candle` object"], ["Jumlah objek tidak berpengaruh.", "The number of objects does not matter."]],
    ],
  ),

  gap(
    "dart-async-03",
    [
      ["Tunggu harganya", "Wait for the price"],
      ["`loadPrice()` butuh waktu. Tunggu hasilnya, lalu tampilkan.", "`loadPrice()` takes time. Wait for the result, then show it."],
      ["Satu kata di depan pemanggilan. Satu kata lagi di fungsi yang memakainya.", "One word before the call. Another on the function that uses it."],
      ["Tanpa `await` yang tampil `Instance of 'Future<int>'`.", "Without `await` it shows `Instance of 'Future<int>'`."],
    ],
    "[[0]]<int> loadPrice() async => 7000;\n\nvoid main() [[1]] {\n  final price = [[2]] loadPrice();\n  print(price);\n}",
    [["Future"], ["async"], ["await"]],
  ),
  ask(
    "dart-async-04",
    ["Dua kue sekaligus", "Two cakes at once"],
    ["Pai butuh 3 detik, tart 1 detik, dan tidak saling menunggu. Dengan `Future.wait([...])`, berapa lama keduanya selesai?", "A pie takes 3 seconds, a tart 1, and neither waits for the other. With `Future.wait([...])`, how long until both are done?"],
    ["Keduanya mulai pada saat yang sama.", "Both start at the same moment."],
    [
      [["Sekitar 3 detik", "About 3 seconds"], ["Selama yang paling lama.", "As long as the slowest one."]],
      [["Sekitar 4 detik", "About 4 seconds"], ["Itu kalau ditunggu satu per satu.", "That is one after the other."]],
      [["Sekitar 1 detik", "About 1 second"], ["Painya belum selesai.", "The pie is not done yet."]],
      [["Sekitar 2 detik", "About 2 seconds"], ["Waktunya tidak dirata-rata.", "Times are not averaged."]],
    ],
  ),
  order(
    "dart-async-05",
    [
      ["Urutan yang tampil", "The order it shows"],
      ["`main` mencetak `A`, lalu `await bake()`, lalu mencetak `C`. `bake` menunggu satu detik, lalu mencetak `B`. Susun yang tampil.", "`main` prints `A`, then does `await bake()`, then prints `C`. `bake` waits a second and prints `B`. Arrange what shows."],
      ["`await` menahan baris berikutnya.", "`await` holds back the next line."],
      ["Tanpa `await`, `C` tampil sebelum `B`.", "Without `await`, `C` would show before `B`."],
    ],
    ["A", "B", "C"],
  ),

  ask(
    "dart-proyek-01",
    ["File yang mana?", "Which file?"],
    ["Kamu mau menambah aturan \"diskon 10% di atas Rp50.000\". Di mana menulisnya?", "You want to add the rule \"10% off above Rp50,000\". Where does it go?"],
    ["Tes harus bisa memeriksanya tanpa membuka menu.", "A test should be able to check it without opening the menu."],
    [
      [["`lib/shop.dart`", "`lib/shop.dart`"], ["Aturan toko ada di sini, dan tes bisa memakainya.", "The shop's rules are here, and the tests can use them."]],
      [["`bin/cashier.dart`", "`bin/cashier.dart`"], ["Itu hanya menu. Tes tidak bisa memeriksanya dengan mudah.", "That is only the menu. A test cannot easily check it."]],
      [["`pubspec.yaml`", "`pubspec.yaml`"], ["Itu nama proyek dan paketnya.", "That holds the project's name and packages."]],
      [["`income.txt`", "`income.txt`"], ["Itu catatan pemasukan.", "That is the record of the income."]],
    ],
  ),
  ask(
    "dart-proyek-02",
    ["Error buatan sendiri", "An error of your own"],
    ["Kenapa menu memakai `on Refused catch (error)`, bukan `catch (error)` saja?", "Why does the menu use `on Refused catch (error)` instead of only `catch (error)`?"],
    ["Bayangkan ada bug lain di dalam `sell`.", "Imagine another bug inside `sell`."],
    [
      [["Hanya penolakan yang ditangkap, jadi bug lain tetap terlihat", "It only catches refusals, so other bugs still show"], ["Bug yang disembunyikan sulit ditemukan.", "A hidden bug is hard to find."]],
      [["Supaya programnya lebih cepat", "To make the program faster"], ["Kecepatannya sama.", "The speed is the same."]],
      [["`catch` saja tidak ada di Dart", "Dart has no plain `catch`"], ["Ada, tapi menangkap semuanya.", "It does, and it catches everything."]],
      [["Supaya `income` bertambah", "To make `income` grow"], ["Pesanan yang ditolak tidak menambah apa pun.", "A refused order adds nothing."]],
    ],
  ),
  order(
    "dart-proyek-03",
    [
      ["Menambah fitur dengan aman", "Add a feature safely"],
      ["Kamu menambah diskon. Susun langkahnya, dengan tes lebih dulu.", "You add a discount. Arrange the steps, with the test first."],
      ["Tes baru harus terlihat gagal sebelum kodenya ditulis.", "You should see the new test fail before you write the code."],
      ["Tes yang pernah gagal terbukti memeriksa sesuatu.", "A test you saw fail is proven to check something."],
    ],
    ["Tulis tes untuk diskon", "Jalankan dart test, dan lihat gagal", "Tulis diskonnya di shop.dart", "Jalankan dart test, dan lihat lulus", "Coba lewat menu"],
    ["Write a test for the discount", "Run dart test and see it fail", "Write the discount in shop.dart", "Run dart test and see it pass", "Try it in the menu"],
  ),
];

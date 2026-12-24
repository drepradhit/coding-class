import type { Exercise } from "@/lib/exercise";
import { ask, gap, order } from "@/lib/exercise-pack";

export const csharp: Exercise[] = [
  gap(
    "csharp-halo-03",
    [
      ["Sisipkan hasil hitungan", "Put a result in the text"],
      ["Lengkapi supaya tampil `Rp7000`.", "Complete it so that it shows `Rp7000`."],
      ["Satu tanda di depan kutip menyalakan penyisipan.", "One sign before the quotes switches it on."],
      ["Tanpa tanda itu, yang tampil adalah tulisan `{3500 * 2}`.", "Without that sign it shows the text `{3500 * 2}`."],
    ],
    'Console.[[0]]([[1]]"Rp{3500 * 2}")[[2]]',
    [["WriteLine"], ["$"], [";"]],
  ),
  ask(
    "csharp-halo-04",
    ["Baca pesannya", "Read the message"],
    ["`Program.cs(3,28): error CS1002: ; expected`. Di mana kamu mencari?", "`Program.cs(3,28): error CS1002: ; expected`. Where do you look?"],
    ["Angka di dalam kurung adalah baris, lalu kolom.", "The numbers in brackets are the line, then the column."],
    [
      [["Akhir baris 3", "The end of line 3"], ["Titik komanya kurang di sana.", "The semicolon is missing there."]],
      [["Baris 28", "Line 28"], ["28 adalah kolomnya.", "28 is the column."]],
      [["File `CS1002`", "The file `CS1002`"], ["Itu nomor jenis errornya. Berguna untuk dicari di internet.", "That is the error's number. Useful for searching the web."]],
      [["File `.csproj`", "The `.csproj` file"], ["Pesannya menyebut `Program.cs`.", "The message names `Program.cs`."]],
    ],
  ),
  order(
    "csharp-halo-05",
    [
      ["Proyek baru", "A new project"],
      ["Susun dari terminal kosong sampai programmu tampil.", "Arrange the steps from an empty terminal to your program on screen."],
      ["`dotnet run` mencari proyek di folder tempat terminal berada.", "`dotnet run` looks for a project in the folder the terminal is in."],
      ["`dotnet run` meng-compile sendiri setiap kali kode berubah.", "`dotnet run` compiles by itself each time the code changed."],
    ],
    ["dotnet new console -o hello", "cd hello", "Ubah Program.cs", "Simpan file", "dotnet run"],
    ["dotnet new console -o hello", "cd hello", "Change Program.cs", "Save the file", "dotnet run"],
  ),

  gap(
    "csharp-variabel-03",
    [
      ["Pilih tipenya", "Pick the type"],
      ["Isi tipe yang paling tepat.", "Fill in the best type."],
      ["Uang punya tipe sendiri, dan angkanya diakhiri `m`.", "Money has a type of its own, and its numbers end with `m`."],
      ["`double` bisa salah sedikit di belakang koma. Untuk uang itu tidak boleh.", "A `double` can be off by a tiny bit. For money that is not acceptable."],
    ],
    '[[0]] name = "Sari";\n[[1]] quantity = 3;\n[[2]] discount = 0.1m;',
    [["string"], ["int"], ["decimal"]],
  ),
  ask(
    "csharp-variabel-04",
    ["Ketikan yang salah", "The wrong thing typed"],
    ["Pengguna mengetik `tiga` saat diminta jumlah. Program harus tetap jalan. Mana yang dipakai?", "The user types `three` when asked for a quantity. The program has to keep going. What do you use?"],
    ["Yang satu melempar error, yang lain memberi `false`.", "One throws an error, the other gives `false`."],
    [
      [["`int.TryParse(text, out int quantity)`", "`int.TryParse(text, out int quantity)`"], ["Hasilnya `false`, dan kamu bisa bertanya lagi.", "It gives `false`, and you can ask again."]],
      [["`int.Parse(text)`", "`int.Parse(text)`"], ["Berhenti dengan `FormatException`.", "It stops with a `FormatException`."]],
      [["`(int)text`", "`(int)text`"], ["Teks tidak bisa diubah seperti itu.", "You cannot convert text like that."]],
      [["`text.Length`", "`text.Length`"], ["Itu jumlah hurufnya.", "That is the number of letters."]],
    ],
  ),
  gap(
    "csharp-variabel-05",
    [
      ["Bagi dan sisa", "Divide and remainder"],
      ["17 donat dimasukkan ke kotak berisi 5. Tebak hasilnya.", "17 donuts go into boxes of 5. Guess the results."],
      ["Dua `int` memberi `int`.", "Two `int`s give an `int`."],
      ["3 kotak penuh, dan 2 donat tersisa.", "3 full boxes, and 2 donuts left."],
    ],
    "Console.WriteLine(17 / 5); // [[0]]\nConsole.WriteLine(17 % 5); // [[1]]",
    [["3"], ["2"]],
  ),

  gap(
    "csharp-alur-03",
    [
      ["Jam buka", "Opening hours"],
      ["Lengkapi `switch` yang memberi hasil.", "Complete a `switch` that gives a result."],
      ["Setiap pilihan memakai panah. \"Selain itu\" ditulis dengan satu garis.", "Every option uses an arrow. \"Anything else\" is a single line character."],
      ["`or` menggabungkan dua pilihan.", "`or` combines two options."],
    ],
    'string hours = day [[0]]\n{\n    "Saturday" or "Sunday" [[1]] "10-15",\n    [[2]] => "8-17",\n};',
    [["switch"], ["=>"], ["_"]],
  ),
  ask(
    "csharp-alur-04",
    ["for atau foreach?", "for or foreach?"],
    ["Kamu mau menampilkan setiap nama kue dari sebuah `List`. Nomornya tidak dibutuhkan. Mana yang paling sederhana?", "You want to show the name of every cake in a `List`. You do not need the numbers. What is simplest?"],
    ["Yang satu tidak bisa keluar dari batas daftar.", "One of them can never run past the end."],
    [
      [["`foreach (string cake in cakes)`", "`foreach (string cake in cakes)`"], ["Tidak ada nomor yang bisa salah.", "There is no number to get wrong."]],
      [["`for (int i = 0; i <= cakes.Count; i++)`", "`for (int i = 0; i <= cakes.Count; i++)`"], ["`<=` satu terlalu jauh.", "`<=` goes one too far."]],
      [["`while (cakes)`", "`while (cakes)`"], ["Daftar bukan `true` atau `false`.", "A list is not `true` or `false`."]],
      [["`if (cakes.Count > 0)`", "`if (cakes.Count > 0)`"], ["Itu hanya jalan sekali.", "That runs only once."]],
    ],
  ),
  gap(
    "csharp-alur-05",
    [
      ["Ikuti perulangannya", "Follow the loop"],
      ["Berapa `sum` di akhir?", "What is `sum` at the end?"],
      ["Perulangan berhenti saat jumlahnya mencapai 6.", "The loop stops once the sum reaches 6."],
      ["1 + 2 + 3 = 6, lalu `break`.", "1 + 2 + 3 = 6, then `break`."],
    ],
    "int sum = 0;\nfor (int i = 1; i <= 10; i++)\n{\n    sum += i;\n    if (sum >= 6) break;\n}\nConsole.WriteLine(sum); // [[0]]",
    [["6"]],
  ),

  gap(
    "csharp-method-03",
    [
      ["Method satu baris", "A one-line method"],
      ["`Total(7000)` harus memberi 7000.", "`Total(7000)` has to give 7000."],
      ["Tipe hasil ditulis paling depan.", "The type of the result comes first."],
      ["`=>` sudah berisi `return`.", "`=>` already includes the `return`."],
    ],
    "[[0]] Total(int price, int quantity = [[1]]) [[2]] price * quantity;",
    [["int"], ["1"], ["=>"]],
  ),
  ask(
    "csharp-method-04",
    ["Lewati yang di tengah", "Skip the middle one"],
    ["`void Order(string customer, string cake = \"donut\", int quantity = 1)`. Kamu mau 3 donat untuk Sari. Pemanggilan mana yang benar?", "`void Order(string customer, string cake = \"donut\", int quantity = 1)`. You want 3 donuts for Sari. Which call is right?"],
    ["Sebut nama masukan yang kamu isi.", "Name the input you are filling in."],
    [
      [["`Order(\"Sari\", quantity: 3)`", "`Order(\"Sari\", quantity: 3)`"], ["`cake` memakai nilai bawaannya.", "`cake` uses its default."]],
      [["`Order(\"Sari\", 3)`", "`Order(\"Sari\", 3)`"], ["3 masuk ke `cake`, yang harus teks.", "The 3 goes to `cake`, which has to be text."]],
      [["`Order(\"Sari\", quantity = 3)`", "`Order(\"Sari\", quantity = 3)`"], ["Di C# pakai titik dua.", "In C# you use a colon."]],
      [["`Order(quantity: 3)`", "`Order(quantity: 3)`"], ["`customer` wajib diisi.", "`customer` is required."]],
    ],
  ),
  ask(
    "csharp-method-05",
    ["Kebiasaan nama Try", "The Try habit"],
    ["Kamu melihat method `bool TryFind(int number, out Cake cake)`. Apa yang bisa kamu harapkan tanpa membaca isinya?", "You see a method `bool TryFind(int number, out Cake cake)`. What can you expect without reading it?"],
    ["Ingat `int.TryParse`.", "Think of `int.TryParse`."],
    [
      [["`false` kalau tidak ketemu, tanpa melempar error", "`false` when it is not found, without throwing an error"], ["Kuenya ada di `cake` kalau `true`.", "The cake is in `cake` when it is `true`."]],
      [["Melempar error kalau tidak ketemu", "It throws an error when it is not found"], ["Nama dengan `Try` justru menghindari itu.", "A name with `Try` avoids exactly that."]],
      [["Mencoba berkali-kali sampai berhasil", "It tries again until it works"], ["Hanya sekali.", "Only once."]],
      [["Selalu memberi `true`", "It always gives `true`"], ["Lalu tidak ada gunanya memberi `bool`.", "Then the `bool` would be useless."]],
    ],
  ),

  gap(
    "csharp-koleksi-03",
    [
      ["Daftar yang bisa bertambah", "A list that can grow"],
      ["Tambahkan tart, lalu tampilkan jumlahnya.", "Add a tart, then show how many there are."],
      ["`Length` milik array. `List` memakai kata lain.", "`Length` belongs to arrays. A `List` uses another word."],
      ["Method-nya diawali huruf besar.", "Method names start with a capital."],
    ],
    '[[0]]<string> cakes = ["donut", "pie"];\ncakes.[[1]]("tart");\nConsole.WriteLine(cakes.[[2]]); // 3',
    [["List"], ["Add"], ["Count"]],
  ),
  ask(
    "csharp-koleksi-04",
    ["Kunci yang tidak ada", "A key that is not there"],
    ["`prices[\"pie\"]` berhenti dengan `KeyNotFoundException`. Kamu mau tahu apakah pai dijual, dan harganya. Mana yang dipakai?", "`prices[\"pie\"]` stops with a `KeyNotFoundException`. You want to know whether pie is sold, and its price. What do you use?"],
    ["Satu pemanggilan yang menjawab keduanya.", "One call that answers both."],
    [
      [["`prices.TryGetValue(\"pie\", out int price)`", "`prices.TryGetValue(\"pie\", out int price)`"], ["`true` atau `false`, dan harganya di `price`.", "`true` or `false`, with the price in `price`."]],
      [["`prices.Add(\"pie\", 0)`", "`prices.Add(\"pie\", 0)`"], ["Itu menambah pai gratis.", "That adds a free pie."]],
      [["`prices.Count`", "`prices.Count`"], ["Itu jumlah isinya.", "That is how many there are."]],
      [["`prices[0]`", "`prices[0]`"], ["Kuncinya teks, bukan nomor.", "Its keys are text, not numbers."]],
    ],
  ),
  ask(
    "csharp-koleksi-05",
    ["Dari belakang", "From the end"],
    ["`int[] sales = [12, 7, 15];` Apa isi `sales[^1]`?", "`int[] sales = [12, 7, 15];` What is `sales[^1]`?"],
    ["`^` menghitung dari belakang, mulai dari 1.", "`^` counts from the end, starting at 1."],
    [
      [["15", "15"], ["Yang terakhir.", "The last one."]],
      [["7", "7"], ["Itu `sales[1]`.", "That is `sales[1]`."]],
      [["12", "12"], ["Itu `sales[0]`, atau `sales[^3]`.", "That is `sales[0]`, or `sales[^3]`."]],
      [["Error", "An error"], ["`^1` selalu ada kalau array tidak kosong.", "`^1` exists whenever the array is not empty."]],
    ],
  ),

  gap(
    "csharp-linq-03",
    [
      ["Kue yang murah", "Cheap cakes"],
      ["Ambil nama kue yang harganya paling banyak 12000, lalu simpan sebagai daftar.", "Take the names of cakes up to 12000, then keep them as a list."],
      ["Di LINQ, menyaring dan mengubah punya nama seperti di SQL.", "In LINQ, filtering and changing have names like in SQL."],
      ["`ToList()` menghitungnya sekarang.", "`ToList()` works it out now."],
    ],
    "var cheap = menu\n    .[[0]](cake => cake.Price <= 12000)\n    .[[1]](cake => cake.Name)\n    .[[2]]();",
    [["Where"], ["Select"], ["ToList"]],
  ),
  gap(
    "csharp-linq-04",
    [
      ["Sekarang atau nanti?", "Now or later?"],
      ["`prices` berisi 7000 dan 15000. Isi yang tampil.", "`prices` holds 7000 and 15000. Fill in what shows."],
      ["Yang tanpa `ToList()` baru dihitung saat ditampilkan.", "The one without `ToList()` is only worked out when you show it."],
      ["`later` ikut menghitung 5000 yang datang belakangan.", "`later` includes the 5000 that came afterwards."],
    ],
    "var later = prices.Where(p => p < 10000);\nvar now = prices.Where(p => p < 10000).ToList();\nprices.Add(5000);\n\nConsole.WriteLine(later.Count()); // [[0]]\nConsole.WriteLine(now.Count);     // [[1]]",
    [["2"], ["1"]],
  ),
  ask(
    "csharp-linq-05",
    ["Daftar yang kosong", "An empty list"],
    ["`menu.First(cake => cake.Price > 20000)` berhenti: `Sequence contains no matching element`. Tidak ada kue semahal itu. Apa gantinya?", "`menu.First(cake => cake.Price > 20000)` stops: `Sequence contains no matching element`. No cake costs that much. What do you use instead?"],
    ["Ada versi yang memberi `null`.", "There is a version that gives `null`."],
    [
      [["`FirstOrDefault`, lalu periksa apakah `null`", "`FirstOrDefault`, then check for `null`"], ["Program lanjut, dan kamu bisa memberi tahu pembeli.", "The program goes on, and you can tell the customer."]],
      [["`Last`", "`Last`"], ["Tetap tidak ada yang cocok.", "Still nothing matches."]],
      [["`Sum`", "`Sum`"], ["Itu menjumlahkan.", "That adds things up."]],
      [["`First` dua kali", "`First` twice"], ["Hasilnya sama.", "You get the same result."]],
    ],
  ),

  gap(
    "csharp-class-03",
    [
      ["Jaga stoknya", "Guard the stock"],
      ["Stok boleh dibaca dari luar, tapi hanya class ini yang mengubahnya.", "Others may read the stock, but only this class changes it."],
      ["Yang ditutup hanya `set`-nya.", "Only the `set` is closed off."],
      ["Tanpa `public` di depan, stok tidak bisa dibaca sama sekali.", "Without `public` in front, nobody could read it at all."],
    ],
    "class Cake\n{\n    [[0]] int Stock { get; [[1]] [[2]]; } = 5;\n}",
    [["public"], ["private"], ["set"]],
  ),
  ask(
    "csharp-class-04",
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
    "csharp-class-05",
    ["Yang tampil hanya Cake", "It only shows Cake"],
    ["`Console.WriteLine(donut);` menampilkan `Cake`. Kamu mau `Donut (3 left)`. Apa yang ditambahkan ke class?", "`Console.WriteLine(donut);` shows `Cake`. You want `Donut (3 left)`. What do you add to the class?"],
    ["`WriteLine` meminta objek mengubah dirinya menjadi teks.", "`WriteLine` asks the object to turn itself into text."],
    [
      [["`public override string ToString()`", "`public override string ToString()`"], ["Di dalamnya kamu menyusun teksnya.", "Inside it, you build the text."]],
      [["`public string Print()`", "`public string Print()`"], ["`WriteLine` tidak tahu tentang method ini.", "`WriteLine` does not know this method."]],
      [["Nama class baru: `Donut3Left`", "A new class name: `Donut3Left`"], ["Stoknya berubah, nama class tidak.", "The stock changes, a class name does not."]],
      [["`private set`", "`private set`"], ["Itu mengatur siapa yang boleh mengubah.", "That decides who may change it."]],
    ],
  ),

  gap(
    "csharp-warisan-03",
    [
      ["Boleh diganti", "May be replaced"],
      ["`BirthdayCake` mewarisi `PlainCake`, dan mengganti harganya.", "`BirthdayCake` inherits from `PlainCake` and changes the price."],
      ["Induk mengizinkan dengan satu kata, turunan mengganti dengan kata lain.", "The parent allows it with one word, the child replaces it with another."],
      ["Tanpa kata pertama: `CS0506`, tidak ditandai `virtual`.", "Without the first word: `CS0506`, not marked `virtual`."],
    ],
    "class PlainCake\n{\n    public [[0]] int Price => 7000;\n}\n\nclass BirthdayCake [[1]] PlainCake\n{\n    public [[2]] int Price => 70000;\n}",
    [["virtual"], [":"], ["override"]],
  ),
  ask(
    "csharp-warisan-04",
    ["Versi yang mana?", "Which version?"],
    ["`IProduct product = new GiftBox(4);` lalu `product.Price`. Harga milik siapa yang dipakai?", "`IProduct product = new GiftBox(4);` and then `product.Price`. Whose price is used?"],
    ["Yang penting objeknya, bukan tipe variabelnya.", "The object matters, not the variable's type."],
    [
      [["Milik `GiftBox`", "The one in `GiftBox`"], ["Itu polimorfisme.", "That is polymorphism."]],
      [["Milik `IProduct`", "The one in `IProduct`"], ["`IProduct` hanya berisi janji.", "`IProduct` only holds a promise."]],
      [["Milik `PlainCake`", "The one in `PlainCake`"], ["Tidak ada `PlainCake` di sini.", "There is no `PlainCake` here."]],
      [["Error, tipenya berbeda", "An error, the types differ"], ["`GiftBox` memenuhi `IProduct`, jadi boleh.", "A `GiftBox` fulfils `IProduct`, so it is fine."]],
    ],
  ),
  ask(
    "csharp-warisan-05",
    ["Kenapa bukan teks?", "Why not text?"],
    ["Cara bayar disimpan sebagai `Payment.Cash`, bukan `\"cash\"`. Apa untungnya?", "The way to pay is stored as `Payment.Cash`, not `\"cash\"`. What is the benefit?"],
    ["Apa yang terjadi kalau kamu salah ketik?", "What happens when you make a typo?"],
    [
      [["`Payment.Csah` langsung ditolak, `\"csah\"` tidak", "`Payment.Csah` is refused at once, `\"csah\"` is not"], ["Compiler tahu semua pilihannya.", "The compiler knows every choice."]],
      [["Teks tidak bisa disimpan di class", "A class cannot hold text"], ["Bisa.", "It can."]],
      [["Enum bisa berisi apa saja", "An enum can hold anything"], ["Justru hanya pilihan yang kamu tulis.", "Only the choices you wrote."]],
      [["Enum otomatis diterjemahkan", "Enums are translated for you"], ["Tidak, kamu sendiri yang mengatur teksnya.", "No, you choose the text yourself."]],
    ],
  ),

  order(
    "csharp-exception-03",
    [
      ["Jalan yang dilewati", "The path it takes"],
      ["`try { Log(\"A\"); int.Parse(\"x\"); Log(\"B\"); } catch (FormatException) { Log(\"C\"); } finally { Log(\"D\"); } Log(\"E\");` Susun yang tampil.", "`try { Log(\"A\"); int.Parse(\"x\"); Log(\"B\"); } catch (FormatException) { Log(\"C\"); } finally { Log(\"D\"); } Log(\"E\");` Arrange what shows."],
      ["Setelah gagal, sisa `try` dilewati. Itu sebabnya `B` tidak ada di daftar.", "After a failure the rest of the `try` is skipped. That is why `B` is not in the list."],
      ["Setelah ditangkap, program lanjut seperti biasa.", "Once caught, the program goes on as usual."],
    ],
    ["A", "C", "D", "E"],
  ),
  gap(
    "csharp-exception-04",
    [
      ["Tolak pesanan", "Refuse an order"],
      ["Laporkan masalah kalau jumlahnya melebihi stok, lalu tampilkan pesannya.", "Report a problem when the quantity is above the stock, then show the message."],
      ["Satu kata melempar, satu kata menangkap.", "One word throws, one word catches."],
      ["Pesan yang jelas bisa langsung ditampilkan ke pembeli.", "A clear message can go straight to the customer."],
    ],
    'void Sell(int stock, int quantity)\n{\n    if (quantity > stock) [[0]] new SoldOutException($"only {stock}");\n}\n\ntry\n{\n    Sell(4, 10);\n}\n[[1]] (SoldOutException error)\n{\n    Console.WriteLine(error.[[2]]);\n}',
    [["throw"], ["catch"], ["Message"]],
  ),
  ask(
    "csharp-exception-05",
    ["Tangkapan yang terlalu lebar", "A net that is too wide"],
    ["`catch (Exception) { }` membuat semua pesan error hilang. Kenapa ini masalah?", "`catch (Exception) { }` makes every error message disappear. Why is that a problem?"],
    ["Bagaimana kamu menemukan bug yang tidak bersuara?", "How do you find a bug that makes no sound?"],
    [
      [["Bug sungguhan ikut tersembunyi, dan program lanjut dengan data yang salah", "Real bugs are hidden too, and the program goes on with wrong data"], ["Tangkap jenis yang kamu harapkan saja.", "Catch only the kind you expect."]],
      [["`Exception` tidak boleh ditangkap", "You may not catch `Exception`"], ["Boleh, tapi jarang tepat.", "You may, but it is rarely right."]],
      [["`{ }` kosong ditolak compiler", "The compiler refuses an empty `{ }`"], ["Compiler tidak keberatan, dan itulah bahayanya.", "The compiler does not mind, and that is the danger."]],
      [["Programnya menjadi lambat", "The program becomes slow"], ["Bukan itu masalahnya.", "That is not the issue."]],
    ],
  ),

  gap(
    "csharp-async-03",
    [
      ["Tunggu harganya", "Wait for the price"],
      ["`LoadPrice()` butuh waktu. Tunggu hasilnya.", "`LoadPrice()` takes time. Wait for the result."],
      ["Hasil yang datang nanti punya tipe sendiri.", "A result that comes later has its own type."],
      ["Tanpa `await`, `price` berisi janjinya, bukan angkanya.", "Without `await`, `price` holds the promise, not the number."],
    ],
    "[[0]] [[1]]<int> LoadPrice()\n{\n    await Task.Delay(100);\n    return 7000;\n}\n\nint price = [[2]] LoadPrice();",
    [["async"], ["Task"], ["await"]],
  ),
  ask(
    "csharp-async-04",
    ["Dua kue sekaligus", "Two cakes at once"],
    ["Pai butuh 3 detik, tart 1 detik. `await Task.WhenAll(Bake(pie), Bake(tart))` selesai setelah berapa lama?", "A pie takes 3 seconds, a tart 1. How long does `await Task.WhenAll(Bake(pie), Bake(tart))` take?"],
    ["Keduanya mulai pada saat yang sama.", "Both start at the same moment."],
    [
      [["Sekitar 3 detik", "About 3 seconds"], ["Selama yang paling lama.", "As long as the slowest one."]],
      [["Sekitar 4 detik", "About 4 seconds"], ["Itu dengan dua `await` berurutan.", "That is with two `await`s in a row."]],
      [["Sekitar 1 detik", "About 1 second"], ["Painya belum selesai.", "The pie is not done yet."]],
      [["Sekitar 2 detik", "About 2 seconds"], ["Waktunya tidak dirata-rata.", "Times are not averaged."]],
    ],
  ),
  ask(
    "csharp-async-05",
    ["async void", "async void"],
    ["Kenapa `async Task Save()` lebih baik daripada `async void Save()`?", "Why is `async Task Save()` better than `async void Save()`?"],
    ["Apa yang bisa dilakukan pemanggilnya?", "What can the caller do?"],
    [
      [["Pemanggil bisa menunggu selesai, dan menangkap errornya", "The caller can wait for it and catch its errors"], ["Dengan `void` tidak ada yang bisa di-`await`.", "With `void` there is nothing to `await`."]],
      [["`Task` lebih cepat", "`Task` is faster"], ["Kecepatannya bukan alasannya.", "Speed is not the reason."]],
      [["`async void` tidak ada", "`async void` does not exist"], ["Ada, untuk tombol di aplikasi. Selain itu hindari.", "It does, for buttons in apps. Avoid it elsewhere."]],
      [["`Task` menyimpan file dua kali", "`Task` saves the file twice"], ["Hanya sekali.", "Only once."]],
    ],
  ),

  ask(
    "csharp-proyek-01",
    ["File yang mana?", "Which file?"],
    ["Kamu mau menambah aturan \"diskon 10% di atas Rp50.000\". Di mana menulisnya?", "You want to add the rule \"10% off above Rp50,000\". Where does it go?"],
    ["Tes harus bisa memeriksanya tanpa membuka menu.", "A test should be able to check it without opening the menu."],
    [
      [["`Shop.cs`", "`Shop.cs`"], ["Aturan toko ada di sini, dan tes bisa memakainya.", "The shop's rules are here, and the tests can use them."]],
      [["`Program.cs`", "`Program.cs`"], ["Itu hanya menu. Tes tidak bisa memeriksanya dengan mudah.", "That is only the menu. A test cannot easily check it."]],
      [["`Cashier.csproj`", "`Cashier.csproj`"], ["Itu pengaturan proyek.", "That holds the project's settings."]],
      [["`income.txt`", "`income.txt`"], ["Itu catatan pemasukan.", "That is the record of the income."]],
    ],
  ),
  gap(
    "csharp-proyek-02",
    [
      ["Hanya penolakan", "Only refusals"],
      ["Tampilkan alasan kalau pesanan ditolak, tanpa menyembunyikan bug lain.", "Show the reason when an order is refused, without hiding other bugs."],
      ["Tangkap jenis error yang kamu buat sendiri.", "Catch the kind of error you made yourself."],
      ["Error lain tetap menghentikan program, jadi kamu tahu ada bug.", "Any other error still stops the program, so you know there is a bug."],
    ],
    "[[0]]\n{\n    Console.WriteLine(shop.Sell(number, quantity));\n}\ncatch ([[1]] error)\n{\n    Console.WriteLine(error.[[2]]);\n}",
    [["try"], ["RefusedException"], ["Message"]],
  ),
  order(
    "csharp-proyek-03",
    [
      ["Pesanan yang ditolak", "An order that is refused"],
      ["Pembeli minta 5 tart, padahal stoknya 2. Susun yang terjadi.", "A customer asks for 5 tarts, but there are only 2. Arrange what happens."],
      ["Dari menu ke toko, ke kue, lalu kembali.", "From the menu to the shop, to the cake, and back."],
      ["Pemasukan ditambah setelah `Take`, jadi tidak berubah kalau ditolak.", "The income is added after `Take`, so a refusal never changes it."],
    ],
    ["Menu memanggil shop.Sell(3, 5)", "Shop menemukan kue nomor 3", "Cake.Take(5) melempar RefusedException", "catch menampilkan pesannya", "Menu tampil lagi"],
    ["The menu calls shop.Sell(3, 5)", "Shop finds cake number 3", "Cake.Take(5) throws a RefusedException", "The catch shows the message", "The menu shows again"],
  ),
];

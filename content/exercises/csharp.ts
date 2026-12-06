import { blank, quiz } from "@/lib/exercise-pack";

// csharp course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("csharp-halo-01", 2, {
    title: "Sisipkan nilai",
    prompt: "`int hp = 80;` Baris mana yang menampilkan `HP: 80`?",
    hint: "String interpolation diawali satu tanda khusus sebelum kutip.",
    options: [
      ["`Console.WriteLine(\"HP: {hp}\");`", "Tanpa tanda $, kurung kurawal ditampilkan apa adanya."],
      ["`Console.WriteLine(\"HP: \" hp);`", "Kurang tanda + di antara teks dan hp."],
      ["`Console.WriteLine($\"HP: {hp}\");`", "Betul. $ di depan kutip mengaktifkan interpolation."],
      ["`Console.WriteLine(HP: hp);`", "Teks harus di dalam tanda kutip."],
    ],
  }, {
    title: "Drop in a value",
    prompt: "`int hp = 80;` Which line prints `HP: 80`?",
    hint: "String interpolation starts with a special sign before the quote.",
    options: [
      ["`Console.WriteLine(\"HP: {hp}\");`", "Without the $, the braces print as they are."],
      ["`Console.WriteLine(\"HP: \" hp);`", "Missing a + between the text and hp."],
      ["`Console.WriteLine($\"HP: {hp}\");`", "Right. A $ before the quote turns on interpolation."],
      ["`Console.WriteLine(HP: hp);`", "Text has to be inside quotes."],
    ],
  }),
  blank("csharp-halo-02", "Console.Write(\"Kota: \");\nstring? city = Console.[[0]]();\nConsole.WriteLine([[1]]\"Kamu dari {city}\");", [["ReadLine"], ["$"]], {
    title: "Tanya kota",
    prompt: "Baca satu baris input, lalu tampilkan dengan string interpolation.",
    hint: "Method pembaca satu baris, lalu tanda pembuka interpolation.",
  }, {
    title: "Ask for a city",
    prompt: "Read one line of input, then print it with string interpolation.",
    hint: "The read-one-line method, then the sign that starts interpolation.",
  }),
  quiz("csharp-variabel-01", 0, {
    title: "Tipe untuk uang",
    prompt: "Kamu menyimpan harga barang di toko online. Tipe paling tepat adalah...",
    hint: "Tipe yang tidak menghasilkan selisih kecil seperti 0.30000000000000004.",
    options: [
      ["`decimal`", "Betul. decimal tepat untuk angka desimal basis 10 seperti uang."],
      ["`double`", "double bisa menghasilkan selisih kecil pada pecahan."],
      ["`int`", "int tidak bisa menyimpan sen atau pecahan."],
      ["`string`", "Harga sebagai teks tidak bisa langsung dihitung."],
    ],
  }, {
    title: "A type for money",
    prompt: "You store product prices for an online shop. The best type is...",
    hint: "The type that doesn't produce tiny errors like 0.30000000000000004.",
    options: [
      ["`decimal`", "Right. decimal is exact for base-10 decimals like money."],
      ["`double`", "double can produce tiny errors with fractions."],
      ["`int`", "int can't hold cents or fractions."],
      ["`string`", "A price as text can't be used in math directly."],
    ],
  }),
  blank("csharp-variabel-02", "if (int.[[0]](input, out int qty))\n    Console.WriteLine(qty * 2);\n\nint? bonus = null;\nConsole.WriteLine(bonus [[1]] 0);", [["TryParse"], ["??"]], {
    title: "Aman dari input aneh",
    prompt: "Ubah input jadi angka tanpa risiko error, lalu tampilkan bonus dengan cadangan 0 kalau null.",
    hint: "Versi \"coba ubah\" dari Parse, lalu operator nilai cadangan.",
  }, {
    title: "Safe from odd input",
    prompt: "Turn the input into a number with no risk of crashing, then print bonus with a fallback of 0 when it's null.",
    hint: "The \"try to convert\" version of Parse, then the fallback operator.",
  }),
  quiz("csharp-alur-01", 3, {
    title: "Garis bawah",
    prompt: "Di dalam switch expression, pola `_ => \"D\"` berarti...",
    hint: "Biasanya ditaruh paling bawah.",
    options: [
      ["Nilai sama dengan garis bawah", "Garis bawah bukan nilai yang dicocokkan."],
      ["Error compile", "Pola ini sah dan sangat umum."],
      ["Lewati baris ini", "Pola ini justru dipakai kalau tidak ada yang cocok."],
      ["Selain semua pola di atasnya", "Betul. `_` cocok dengan apa saja yang belum tertangkap."],
    ],
  }, {
    title: "The underscore",
    prompt: "Inside a switch expression, the pattern `_ => \"D\"` means...",
    hint: "It usually goes last.",
    options: [
      ["The value equals an underscore", "The underscore isn't a value to match."],
      ["A compile error", "This pattern is valid and very common."],
      ["Skip this line", "It's used exactly when nothing else matched."],
      ["Anything not matched above", "Right. `_` matches whatever hasn't been caught yet."],
    ],
  }),
  blank("csharp-alur-02", "string[] quests = { \"Cari kunci\", \"Buka pintu\" };\n[[0]] (string q [[1]] quests)\n    Console.WriteLine(q);", [["foreach"], ["in"]], {
    title: "Daftar misi",
    prompt: "Tampilkan setiap misi tanpa memakai indeks.",
    hint: "Loop \"untuk setiap\", lalu kata \"di dalam\" versi C#.",
  }, {
    title: "Quest list",
    prompt: "Print every quest without using an index.",
    hint: "The \"for each\" loop, then C#'s word for \"in\".",
  }),
  quiz("csharp-method-01", 1, {
    title: "Argumen bernama",
    prompt: "`static void Spawn(string type, int count = 1, bool boss = false)` Panggilan mana yang membuat 1 boss naga?",
    hint: "Lewati count yang sudah punya default.",
    options: [
      ["`Spawn(\"naga\", true);`", "true akan dicoba masuk ke count, yang bertipe int."],
      ["`Spawn(\"naga\", boss: true);`", "Betul. Argumen bernama melompati count, yang tetap 1."],
      ["`Spawn(boss = true, \"naga\");`", "Sintaksnya `nama: nilai`, dan argumen posisi harus duluan."],
      ["`Spawn(\"naga\", 1, \"boss\");`", "boss bertipe bool, bukan string."],
    ],
  }, {
    title: "Named arguments",
    prompt: "`static void Spawn(string type, int count = 1, bool boss = false)` Which call spawns 1 boss dragon?",
    hint: "Skip count, which already has a default.",
    options: [
      ["`Spawn(\"dragon\", true);`", "true would try to go into count, which is an int."],
      ["`Spawn(\"dragon\", boss: true);`", "Right. The named argument skips count, which stays 1."],
      ["`Spawn(boss = true, \"dragon\");`", "The syntax is `name: value`, and positional arguments come first."],
      ["`Spawn(\"dragon\", 1, \"boss\");`", "boss is a bool, not a string."],
    ],
  }),
  blank("csharp-method-02", "static int Triple(int x) [[0]] x * 3;\nstatic string Hi(string name = [[1]]) => $\"Hai {name}\";", [["=>"], ["\"teman\"", "\"kawan\"", "\"friend\""]], {
    title: "Method singkat",
    prompt: "Tulis Triple dalam bentuk panah, dan beri name nilai default \"teman\".",
    hint: "Panah untuk badan satu ekspresi, lalu teks dalam tanda kutip.",
  }, {
    title: "Short methods",
    prompt: "Write Triple in arrow form, and give name a default of \"friend\".",
    hint: "The arrow for a one-expression body, then text in quotes.",
  }),
  quiz("csharp-koleksi-01", 2, {
    title: "Jumlah isi",
    prompt: "`var xs = new List<int> { 4, 5 }; xs.Add(6);` Cara benar mengambil jumlah isinya adalah...",
    hint: "Untuk List, bukan array.",
    options: [
      ["`xs.Length`", "Length milik array, bukan List."],
      ["`xs.Size()`", "C# tidak punya Size()."],
      ["`xs.Count`", "Betul. List memakai Count, hasilnya 3."],
      ["`xs.Count()` saja yang bisa", "Count() dari LINQ juga jalan, tapi property Count adalah cara langsung."],
    ],
  }, {
    title: "How many items",
    prompt: "`var xs = new List<int> { 4, 5 }; xs.Add(6);` The right way to get its item count is...",
    hint: "For a List, not an array.",
    options: [
      ["`xs.Length`", "Length belongs to arrays, not Lists."],
      ["`xs.Size()`", "C# has no Size()."],
      ["`xs.Count`", "Right. Lists use Count, which gives 3."],
      ["Only `xs.Count()` works", "LINQ's Count() works too, but the Count property is the direct way."],
    ],
  }),
  blank("csharp-koleksi-02", "var hp = new Dictionary<string, int>();\nhp[\"Bit\"] = 100;\nif (hp.[[0]](\"Rani\", out int value))\n    Console.WriteLine(value);\nvar team = new List<string>();\nteam.[[1]](\"Bit\");", [["TryGetValue"], ["Add"]], {
    title: "Kamus dan daftar",
    prompt: "Baca HP Rani dengan aman, lalu tambahkan Bit ke tim.",
    hint: "\"Coba ambil nilai\", lalu method penambah List.",
  }, {
    title: "Dictionary and list",
    prompt: "Read Rani's HP safely, then add Bit to the team.",
    hint: "\"Try to get the value\", then the List's add method.",
  }),
  quiz("csharp-linq-01", 0, {
    title: "Hasil LINQ",
    prompt: "`new[] { 3, 8, 1, 6 }.Where(n => n > 2).OrderBy(n => n).First()` hasilnya...",
    hint: "Saring, urutkan naik, ambil yang pertama.",
    options: [
      ["3", "Betul. Tersisa 3, 8, 6 → urut 3, 6, 8 → pertama 3."],
      ["1", "1 tidak lolos syarat n > 2."],
      ["8", "Itu yang terbesar; OrderBy mengurutkan dari kecil."],
      ["6", "Setelah diurutkan, 6 ada di posisi kedua."],
    ],
  }, {
    title: "LINQ result",
    prompt: "`new[] { 3, 8, 1, 6 }.Where(n => n > 2).OrderBy(n => n).First()` gives...",
    hint: "Filter, sort ascending, take the first.",
    options: [
      ["3", "Right. 3, 8, 6 remain → sorted 3, 6, 8 → first is 3."],
      ["1", "1 fails the n > 2 condition."],
      ["8", "That's the largest; OrderBy sorts smallest first."],
      ["6", "After sorting, 6 is second."],
    ],
  }),
  blank("csharp-linq-02", "var names = players\n    .[[0]](p => p.Level >= 10)\n    .[[1]](p => p.Name)\n    .ToList();", [["Where"], ["Select"]], {
    title: "Nama pemain senior",
    prompt: "Ambil pemain dengan level minimal 10, lalu ubah jadi daftar namanya saja.",
    hint: "Langkah \"saring\", lalu langkah \"ubah bentuk\".",
  }, {
    title: "Senior player names",
    prompt: "Keep players at level 10 or above, then turn them into a list of just their names.",
    hint: "The \"filter\" step, then the \"reshape\" step.",
  }),
  quiz("csharp-class-01", 1, {
    title: "Hanya get",
    prompt: "`public string Name { get; }` diisi di constructor. Apa yang terjadi pada `pet.Name = \"Baru\";` di luar class?",
    hint: "Tidak ada set.",
    options: [
      ["Nama berganti", "Tanpa set, property tidak bisa diisi dari luar."],
      ["Error compile", "Betul. Property tanpa set hanya bisa diisi di constructor."],
      ["Diabaikan diam-diam", "C# tidak mengabaikan; compiler menolaknya."],
      ["Nama jadi null", "Tidak ada yang mengubahnya menjadi null."],
    ],
  }, {
    title: "get only",
    prompt: "`public string Name { get; }` is set in the constructor. What happens with `pet.Name = \"New\";` outside the class?",
    hint: "There's no set.",
    options: [
      ["The name changes", "Without set, the property can't be assigned from outside."],
      ["Compile error", "Right. A property without set can only be filled in the constructor."],
      ["Silently ignored", "C# doesn't ignore it; the compiler rejects it."],
      ["The name becomes null", "Nothing sets it to null."],
    ],
  }),
  blank("csharp-class-02", "class Coin\n{\n    public int Value { [[0]]; [[1]]; }\n}\n\nvar c = [[2]] Coin { Value = 5 };", [["get"], ["set", "init"], ["new"]], {
    title: "Property lengkap",
    prompt: "Buat property Value yang bisa dibaca dan diisi, lalu buat objeknya.",
    hint: "Pembaca, pengisi, lalu kata kunci pembuat objek.",
  }, {
    title: "A full property",
    prompt: "Make a Value property that can be read and set, then create the object.",
    hint: "The reader, the setter, then the object-creating keyword.",
  }),
  quiz("csharp-warisan-01", 3, {
    title: "Wajib diganti",
    prompt: "Kata kunci mana di class induk yang memaksa setiap turunan menulis versinya sendiri?",
    hint: "Method tanpa isi.",
    options: [
      ["`virtual`", "virtual hanya mengizinkan, tidak mewajibkan."],
      ["`override`", "override ditulis di turunan, bukan di induk."],
      ["`sealed`", "sealed justru melarang pewarisan lebih lanjut."],
      ["`abstract`", "Betul. Method abstract tidak punya isi dan wajib di-override."],
    ],
  }, {
    title: "Must be replaced",
    prompt: "Which base-class keyword forces every child class to write its own version?",
    hint: "A method with no body.",
    options: [
      ["`virtual`", "virtual allows it but doesn't require it."],
      ["`override`", "override goes in the child, not the base."],
      ["`sealed`", "sealed actually blocks further inheritance."],
      ["`abstract`", "Right. An abstract method has no body and must be overridden."],
    ],
  }),
  blank("csharp-warisan-02", "enum Level { Easy, Normal, Hard }\n\nclass Boss : Enemy\n{\n    public [[0]] int Attack() => base.Attack() * 3;\n}\n\nConsole.WriteLine((int)Level.Hard);  // [[1]]", [["override"], ["2"]], {
    title: "Boss dan level",
    prompt: "Ganti versi Attack milik induk, lalu tebak angka di balik Level.Hard.",
    hint: "Kata kunci pengganti method, lalu enum mulai dari 0.",
  }, {
    title: "Boss and levels",
    prompt: "Replace the parent's Attack, then work out the number behind Level.Hard.",
    hint: "The method-replacing keyword, then enums start at 0.",
  }),
  quiz("csharp-exception-01", 0, {
    title: "Urutan catch",
    prompt: "Kamu punya `catch (Exception)` dan `catch (FormatException)`. Urutan yang benar adalah...",
    hint: "Yang paling umum menangkap semuanya.",
    options: [
      ["FormatException dulu, baru Exception", "Betul. Spesifik dulu, jaring umum di akhir."],
      ["Exception dulu, baru FormatException", "Exception menangkap semuanya, jadi catch kedua tidak akan pernah tercapai."],
      ["Urutan tidak berpengaruh", "Berpengaruh: catch dicek dari atas."],
      ["Hanya boleh satu catch", "Boleh banyak catch untuk satu try."],
    ],
  }, {
    title: "Order of catches",
    prompt: "You have `catch (Exception)` and `catch (FormatException)`. The right order is...",
    hint: "The most general one catches everything.",
    options: [
      ["FormatException first, then Exception", "Right. Specific first, general safety net last."],
      ["Exception first, then FormatException", "Exception catches everything, so the second catch is never reached."],
      ["Order doesn't matter", "It does: catches are checked top to bottom."],
      ["Only one catch is allowed", "One try can have many catches."],
    ],
  }),
  blank("csharp-exception-02", "if (qty < 0)\n    [[0]] new ArgumentException(\"Jumlah tidak boleh negatif\");\n\n[[1]] var file = new StreamWriter(\"log.txt\");", [["throw"], ["using"]], {
    title: "Lempar dan tutup",
    prompt: "Lempar error untuk jumlah negatif, dan pastikan file ditutup otomatis.",
    hint: "Kata pelempar error, lalu kata yang membersihkan sumber daya di akhir blok.",
  }, {
    title: "Throw and close",
    prompt: "Throw an error for a negative amount, and make sure the file closes automatically.",
    hint: "The error-throwing word, then the word that cleans up resources at the end of the block.",
  }),
  quiz("csharp-async-01", 2, {
    title: "Paling cepat",
    prompt: "Tiga Task masing-masing butuh 2 detik. Cara mana yang selesai sekitar 2 detik?",
    hint: "Mulai semuanya dulu, baru tunggu bersamaan.",
    options: [
      ["`await A(); await B(); await C();`", "Berurutan: sekitar 6 detik."],
      ["`A().Wait(); B().Wait(); C().Wait();`", "Berurutan dan memblokir: sekitar 6 detik."],
      ["`await Task.WhenAll(A(), B(), C());`", "Betul. Ketiganya berjalan bersamaan."],
      ["Tidak mungkin di bawah 6 detik", "Mungkin, kalau dijalankan bersamaan."],
    ],
  }, {
    title: "The fastest",
    prompt: "Three Tasks each take 2 seconds. Which finishes in about 2 seconds?",
    hint: "Start them all first, then wait together.",
    options: [
      ["`await A(); await B(); await C();`", "In sequence: about 6 seconds."],
      ["`A().Wait(); B().Wait(); C().Wait();`", "In sequence and blocking: about 6 seconds."],
      ["`await Task.WhenAll(A(), B(), C());`", "Right. All three run at the same time."],
      ["Under 6 seconds is impossible", "It's possible if they run together."],
    ],
  }),
  blank("csharp-async-02", "static [[0]] Task<int> LoadScoreAsync()\n{\n    [[1]] Task.Delay(500);\n    return 42;\n}", [["async"], ["await"]], {
    title: "Method async",
    prompt: "Tandai method sebagai async, lalu tunggu Task.Delay tanpa memblokir.",
    hint: "Dua kata kunci pasangan.",
  }, {
    title: "An async method",
    prompt: "Mark the method as async, then wait for Task.Delay without blocking.",
    hint: "Two keywords that go together.",
  }),
];
export default pack;

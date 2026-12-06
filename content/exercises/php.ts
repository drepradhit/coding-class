import { arrange, blank, quiz } from "@/lib/exercise-pack";

// php course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("php-halo-01", 1, {
    title: "Di mana PHP berjalan?",
    prompt: "Kamu membuka `index.php` di browser lewat server. Siapa yang menjalankan kode PHP-nya?",
    hint: "Coba \"View Source\" di browser: apakah kode PHP-nya kelihatan?",
    options: [
      ["Browser pengunjung", "Browser tidak mengerti PHP. Yang sampai ke browser hanya hasilnya."],
      ["Server, lalu hasil HTML-nya dikirim ke browser", "Betul. PHP berjalan di server; pengunjung hanya menerima HTML hasilnya, kode PHP-nya tidak pernah terlihat."],
      ["Database", "Database menyimpan data, bukan menjalankan file PHP."],
      ["Komputer pengunjung lewat plugin", "Tidak ada plugin PHP di browser modern."],
    ],
  }, {
    title: "Where does PHP run?",
    prompt: "You open `index.php` in a browser through a server. Who runs the PHP code?",
    hint: "Try \"View Source\" in the browser: can you see the PHP code?",
    options: [
      ["The visitor's browser", "Browsers don't understand PHP. Only the output reaches the browser."],
      ["The server, which then sends the HTML to the browser", "Right. PHP runs on the server; visitors only receive the HTML output and never see the PHP code."],
      ["The database", "The database stores data; it doesn't run PHP files."],
      ["The visitor's computer through a plugin", "Modern browsers have no PHP plugin."],
    ],
  }),
  blank("php-halo-02", "<h1>Toko Kopi</h1>\n<p>Hari ini: [[0]] date('d-m-Y') [[1]]</p>\n<?php\n[[2]] \"Selamat datang!\";", [["<?="], ["?>"], ["echo", "print"]], {
    title: "PHP di dalam HTML",
    prompt: "Cetak tanggal hari ini di dalam paragraf dengan tag pendek, lalu cetak salam di blok PHP.",
    hint: "Tag pembuka singkat untuk mencetak, tag penutup PHP, lalu perintah cetak yang paling umum.",
    explain: "`<?= ... ?>` adalah singkatan dari `<?php echo ... ?>`, cocok untuk menyisipkan nilai ke HTML. Di blok PHP biasa, pakai `echo`. File yang diakhiri kode PHP tidak perlu tag penutup.",
  }, {
    title: "PHP inside HTML",
    prompt: "Print today's date inside the paragraph with the short tag, then print a greeting in the PHP block.",
    hint: "The short opening tag for printing, the PHP closing tag, then the most common print command.",
    explain: "`<?= ... ?>` is short for `<?php echo ... ?>`, handy for dropping values into HTML. In a regular PHP block, use `echo`. A file that ends in PHP code doesn't need a closing tag.",
  }),

  quiz("php-variabel-01", 2, {
    title: "Kutip satu atau dua?",
    prompt: "`$name = \"Rani\";` lalu `echo 'Halo $name';`. Apa yang tampil?",
    hint: "Hanya salah satu jenis kutip yang mengganti variabel dengan nilainya.",
    options: [
      ["`Halo Rani`", "Itu terjadi dengan kutip dua. Di sini kutip satu."],
      ["Error", "Kodenya sah, hanya hasilnya mungkin tidak sesuai harapan."],
      ["`Halo $name`", "Betul. Kutip satu mencetak teks apa adanya. Untuk menyisipkan variabel, pakai kutip dua: `\"Halo $name\"`."],
      ["`Halo`", "Teks `$name` tetap tercetak, bukan hilang."],
    ],
  }, {
    title: "Single or double quotes?",
    prompt: "`$name = \"Rani\";` then `echo 'Halo $name';`. What shows?",
    hint: "Only one kind of quote swaps variables for their values.",
    options: [
      ["`Halo Rani`", "That's what double quotes do. These are single quotes."],
      ["An error", "The code is valid; the output just may not be what you expect."],
      ["`Halo $name`", "Right. Single quotes print text as is. To insert a variable, use double quotes: `\"Halo $name\"`."],
      ["`Halo`", "The text `$name` still prints; it doesn't vanish."],
    ],
  }),
  blank("php-variabel-02", "$item = \"Kopi susu\";\n$price = 18000;\n$qty = 2;\n$total = $price [[0]] $qty;\necho \"Pesanan: \" [[1]] $item;", [["*"], ["."]], {
    title: "Hitung dan gabung",
    prompt: "Hitung total harga, lalu gabungkan teks \"Pesanan: \" dengan nama item.",
    hint: "Operator perkalian, lalu operator penggabung string khas PHP (bukan +).",
    explain: "PHP memakai `.` untuk menggabung string, bukan `+`. Kalau kamu menulis `\"Pesanan: \" + $item`, PHP mencoba menjumlahkan angka dan melempar error.",
  }, {
    title: "Calculate and join",
    prompt: "Calculate the total price, then join the text \"Pesanan: \" with the item name.",
    hint: "The multiply operator, then PHP's own string joining operator (not +).",
    explain: "PHP joins strings with `.`, not `+`. If you write `\"Pesanan: \" + $item`, PHP tries to add numbers and throws an error.",
  }),

  quiz("php-kondisi-01", 3, {
    title: "match yang ketat",
    prompt: "`$code = \"200\"; echo match ($code) { 200 => \"OK\", 404 => \"Hilang\", default => \"Lain\" };`. Hasilnya?",
    hint: "`match` membandingkan dengan `===`, termasuk tipenya.",
    options: [
      ["`OK`", "Akan benar kalau `$code` berupa angka 200. Di sini `$code` adalah string."],
      ["`Hilang`", "\"200\" tidak sama dengan 404 dengan cara apa pun."],
      ["Error UnhandledMatchError", "Error itu hanya muncul kalau tidak ada yang cocok dan tidak ada `default`."],
      ["`Lain`", "Betul. String \"200\" tidak identik (`===`) dengan angka 200, jadi jatuh ke `default`."],
    ],
  }, {
    title: "A strict match",
    prompt: "`$code = \"200\"; echo match ($code) { 200 => \"OK\", 404 => \"Hilang\", default => \"Lain\" };`. The output?",
    hint: "`match` compares with `===`, type included.",
    options: [
      ["`OK`", "That would be right if `$code` were the number 200. Here it's a string."],
      ["`Hilang`", "\"200\" isn't equal to 404 in any way."],
      ["UnhandledMatchError", "That error only happens when nothing matches and there's no `default`."],
      ["`Lain`", "Right. The string \"200\" isn't identical (`===`) to the number 200, so it falls to `default`."],
    ],
  }),
  blank("php-kondisi-02", "$menu = [\"Kopi\" => 18000, \"Teh\" => 12000];\n[[0]] ($menu as $name [[1]] $price) {\n    echo \"$name: Rp$price\\n\";\n}", [["foreach"], ["=>"]], {
    title: "Ulangi menu",
    prompt: "Cetak setiap nama menu beserta harganya.",
    hint: "Perulangan khusus array, lalu tanda panah yang memisahkan kunci dan nilai.",
    explain: "`foreach ($array as $key => $value)` memberi kunci dan nilai setiap putaran. Kalau hanya butuh nilainya, tulis `foreach ($menu as $price)`.",
  }, {
    title: "Loop the menu",
    prompt: "Print every menu name with its price.",
    hint: "The loop made for arrays, then the arrow that separates key and value.",
    explain: "`foreach ($array as $key => $value)` gives the key and value each round. If you only need the values, write `foreach ($menu as $price)`.",
  }),
  arrange("php-kondisi-03", [
    "$total = 0;",
    "foreach ($cart as $price) {",
    "    $total += $price;",
    "}",
    "if ($total >= 100000) {",
    "    $total -= 10000;",
    "}",
    "echo \"Bayar: Rp$total\";",
  ], {
    title: "Diskon belanja",
    prompt: "Susun program yang menjumlahkan harga di `$cart`, memberi potongan Rp10.000 kalau totalnya minimal Rp100.000, lalu mencetak jumlah bayar.",
    hint: "Siapkan total, jumlahkan semua dulu, baru periksa diskon setelah perulangan selesai. Cetak paling akhir.",
    explain: "Diskon harus diperiksa setelah perulangan selesai, karena baru saat itu total sudah lengkap. Kalau `if` ada di dalam `foreach`, potongan bisa terpakai berkali-kali.",
  }, {
    title: "A shopping discount",
    prompt: "Arrange a program that adds up the prices in `$cart`, takes off Rp10,000 when the total is at least Rp100,000, then prints the amount to pay.",
    hint: "Set up the total, add everything first, then check the discount after the loop ends. Print last.",
    explain: "The discount is checked after the loop because only then is the total complete. If the `if` sat inside the `foreach`, the discount could apply many times.",
  }),

  quiz("php-fungsi-01", 0, {
    title: "Tipe yang dijaga",
    prompt: "`declare(strict_types=1);` lalu `function double(int $n): int { return $n * 2; }` dipanggil dengan `double(\"5\")`. Apa yang terjadi?",
    hint: "Dengan strict_types, PHP tidak mengubah tipe diam-diam.",
    options: [
      ["TypeError: argumen harus int", "Betul. Mode strict menolak string walaupun isinya angka."],
      ["Hasilnya 10", "Itu terjadi tanpa `strict_types`, karena PHP mengubah \"5\" menjadi 5."],
      ["Hasilnya \"55\"", "PHP tidak menggandakan teks dengan `*`."],
      ["Hasilnya 0", "PHP tidak diam-diam mengganti nilai menjadi 0 di sini."],
    ],
  }, {
    title: "Guarded types",
    prompt: "With `declare(strict_types=1);`, `function double(int $n): int { return $n * 2; }` is called as `double(\"5\")`. What happens?",
    hint: "With strict_types, PHP doesn't convert types quietly.",
    options: [
      ["TypeError: the argument must be int", "Right. Strict mode rejects a string even when it holds a number."],
      ["It returns 10", "That happens without `strict_types`, because PHP turns \"5\" into 5."],
      ["It returns \"55\"", "PHP doesn't repeat text with `*`."],
      ["It returns 0", "PHP doesn't quietly replace the value with 0 here."],
    ],
  }),
  blank("php-fungsi-02", "function greet(string $name, string $greeting [[0]] \"Halo\"): string\n{\n    [[1]] \"$greeting, $name!\";\n}\n\necho greet(\"Dimas\");           // Halo, Dimas!\necho greet(\"Sari\", \"Selamat pagi\");", [["="], ["return"]], {
    title: "Parameter default",
    prompt: "Beri `$greeting` nilai default \"Halo\", lalu kembalikan kalimat sapaannya.",
    hint: "Tanda untuk memberi nilai awal, lalu kata kunci yang mengirim hasil keluar dari fungsi.",
    explain: "Parameter dengan `= nilai` boleh dilewati saat memanggil. `return` mengirim hasil ke pemanggil, jadi `echo greet(...)` bisa mencetaknya.",
  }, {
    title: "Default parameters",
    prompt: "Give `$greeting` a default of \"Halo\", then return the greeting sentence.",
    hint: "The sign for a starting value, then the keyword that sends a result out of a function.",
    explain: "A parameter with `= value` can be skipped when calling. `return` hands the result back, so `echo greet(...)` can print it.",
  }),

  quiz("php-array-01", 2, {
    title: "Urutan argumen",
    prompt: "Mana panggilan yang benar untuk mengambil angka genap dari `$nums`?",
    hint: "`array_filter` dan `array_map` terkenal punya urutan argumen yang berbeda. Untuk filter, array-nya duluan.",
    options: [
      ["`array_filter(fn($n) => $n % 2 === 0, $nums)`", "Urutan ini milik `array_map`. `array_filter` menerima array dulu."],
      ["`array_map($nums, fn($n) => $n % 2 === 0)`", "array_map tidak menyaring, dan urutannya juga terbalik."],
      ["`array_filter($nums, fn($n) => $n % 2 === 0)`", "Betul. array_filter(array, callback). Kunci aslinya tetap dipertahankan."],
      ["`$nums->filter(...)`", "Array PHP bukan objek, jadi tidak punya method."],
    ],
  }, {
    title: "Argument order",
    prompt: "Which call correctly keeps the even numbers from `$nums`?",
    hint: "`array_filter` and `array_map` are known for different argument orders. For filter, the array goes first.",
    options: [
      ["`array_filter(fn($n) => $n % 2 === 0, $nums)`", "That order belongs to `array_map`. `array_filter` takes the array first."],
      ["`array_map($nums, fn($n) => $n % 2 === 0)`", "array_map doesn't filter, and the order is reversed too."],
      ["`array_filter($nums, fn($n) => $n % 2 === 0)`", "Right. array_filter(array, callback). The original keys are kept."],
      ["`$nums->filter(...)`", "PHP arrays aren't objects, so they have no methods."],
    ],
  }),
  blank("php-array-02", "$tags = [[0]](\",\", \"php,laravel,web\");\necho count($tags);           // 3\necho [[1]](\" | \", $tags);   // php | laravel | web", [["explode"], ["implode", "join"]], {
    title: "Pecah dan satukan",
    prompt: "Pecah teks menjadi array di setiap koma, lalu satukan lagi dengan pemisah \" | \".",
    hint: "Dua fungsi yang namanya berlawanan: \"meledak\" dan \"meledak ke dalam\".",
    explain: "`explode(pemisah, teks)` memecah string menjadi array. `implode(pemisah, array)` kebalikannya. Keduanya menerima pemisah sebagai argumen pertama.",
  }, {
    title: "Split and join",
    prompt: "Split the text into an array at every comma, then join it back with \" | \".",
    hint: "Two functions with opposite names: \"explode\" and its reverse.",
    explain: "`explode(separator, text)` splits a string into an array. `implode(separator, array)` does the reverse. Both take the separator first.",
  }),

  quiz("php-form-01", 1, {
    title: "Nama yang berbahaya",
    prompt: "Kamu menampilkan `echo \"Halo, \" . $_GET['name'];`. Seseorang membuka `?name=<script>...</script>`. Apa perbaikannya?",
    hint: "Ubah karakter HTML khusus menjadi teks biasa sebelum dicetak.",
    options: [
      ["Ganti `$_GET` dengan `$_POST`", "POST juga bisa diisi apa saja oleh penyerang."],
      ["`echo \"Halo, \" . htmlspecialchars($_GET['name']);`", "Betul. htmlspecialchars mengubah < > menjadi &lt; &gt;, jadi skripnya tampil sebagai teks dan tidak jalan."],
      ["Pakai `strtoupper()`", "Huruf besar tidak menghentikan tag `<SCRIPT>`."],
      ["Tidak perlu, browser sudah aman", "Browser menjalankan skrip apa pun yang ada di HTML."],
    ],
  }, {
    title: "A dangerous name",
    prompt: "You print `echo \"Halo, \" . $_GET['name'];`. Someone opens `?name=<script>...</script>`. What's the fix?",
    hint: "Turn special HTML characters into plain text before printing.",
    options: [
      ["Swap `$_GET` for `$_POST`", "POST can also be filled with anything by an attacker."],
      ["`echo \"Halo, \" . htmlspecialchars($_GET['name']);`", "Right. htmlspecialchars turns < > into &lt; &gt;, so the script shows as text and never runs."],
      ["Use `strtoupper()`", "Uppercase doesn't stop a `<SCRIPT>` tag."],
      ["Nothing, browsers are already safe", "Browsers run any script that's in the HTML."],
    ],
  }),
  blank("php-form-02", "if ($_SERVER['REQUEST_METHOD'] === 'POST') {\n    $email = trim($_POST['email'] [[0]] '');\n    if (!filter_var($email, [[1]])) {\n        $error = \"Email tidak valid\";\n    }\n}", [["??"], ["FILTER_VALIDATE_EMAIL"]], {
    title: "Periksa email",
    prompt: "Ambil email dari form (pakai teks kosong kalau tidak dikirim), lalu periksa formatnya.",
    hint: "Operator yang memberi nilai cadangan kalau kuncinya tidak ada, lalu konstanta filter untuk email.",
    explain: "`$_POST['email'] ?? ''` mencegah peringatan \"undefined index\" kalau field-nya tidak dikirim. `filter_var` dengan `FILTER_VALIDATE_EMAIL` mengembalikan false untuk format yang salah.",
  }, {
    title: "Check the email",
    prompt: "Read the email from the form (use empty text when it isn't sent), then check its format.",
    hint: "The operator that gives a fallback when the key is missing, then the filter constant for emails.",
    explain: "`$_POST['email'] ?? ''` avoids an \"undefined index\" warning when the field isn't sent. `filter_var` with `FILTER_VALIDATE_EMAIL` returns false for a bad format.",
  }),

  quiz("php-session-01", 3, {
    title: "Ingat siapa yang login",
    prompt: "Pengguna berhasil login di `login.php`. Kamu ingin `dashboard.php` tahu namanya. Cara yang tepat?",
    hint: "Data yang disimpan di server dan terhubung ke satu pengunjung lewat cookie ID.",
    options: [
      ["Simpan di variabel global `$user`", "Variabel hilang begitu halaman selesai diproses."],
      ["Kirim lewat URL `?user=Rani`", "Siapa pun bisa mengganti URL dan mengaku orang lain."],
      ["Simpan nama di cookie `user`", "Cookie bisa diedit pengunjung sendiri, jadi tidak aman untuk status login."],
      ["`session_start();` lalu `$_SESSION['user'] = 'Rani';`", "Betul. Data session tersimpan di server; pengunjung hanya memegang ID-nya."],
    ],
  }, {
    title: "Remember who logged in",
    prompt: "A user logs in at `login.php`. You want `dashboard.php` to know their name. The right way?",
    hint: "Data stored on the server and tied to one visitor through an ID cookie.",
    options: [
      ["Keep it in a global `$user` variable", "Variables vanish as soon as the page finishes."],
      ["Pass it in the URL `?user=Rani`", "Anyone can edit the URL and pretend to be someone else."],
      ["Store the name in a `user` cookie", "Visitors can edit their own cookies, so it's unsafe for login state."],
      ["`session_start();` then `$_SESSION['user'] = 'Rani';`", "Right. Session data lives on the server; the visitor only holds its ID."],
    ],
  }),
  blank("php-session-02", "<?php\n[[0]]();\n\nif (!isset($_SESSION['user'])) {\n    header('Location: login.php');\n    [[1]];\n}\n?>\n<h1>Halo, <?= htmlspecialchars($_SESSION['user']) ?></h1>", [["session_start"], ["exit", "exit()", "die", "die()"]], {
    title: "Halaman khusus member",
    prompt: "Buka session di baris paling atas, lalu hentikan skrip setelah mengarahkan tamu ke halaman login.",
    hint: "Fungsi pembuka session, lalu perintah yang menghentikan skrip.",
    explain: "`session_start()` harus dipanggil sebelum ada output apa pun. `header('Location: ...')` hanya meminta browser pindah; tanpa `exit`, sisa halaman rahasia tetap diproses dan terkirim.",
  }, {
    title: "A members-only page",
    prompt: "Start the session on the very first line, then stop the script after sending guests to the login page.",
    hint: "The function that starts a session, then the command that stops a script.",
    explain: "`session_start()` must run before any output. `header('Location: ...')` only asks the browser to move; without `exit`, the rest of the secret page is still processed and sent.",
  }),

  quiz("php-pdo-01", 0, {
    title: "SQL injection",
    prompt: "Mana cara mencari produk berdasarkan `$_GET['id']` yang aman dari SQL injection?",
    hint: "Jangan pernah menempelkan input pengguna langsung ke teks SQL.",
    options: [
      ["`$stmt = $pdo->prepare('SELECT * FROM products WHERE id = ?'); $stmt->execute([$_GET['id']]);`", "Betul. Prepared statement mengirim SQL dan datanya terpisah, jadi input tidak pernah dibaca sebagai perintah SQL."],
      ["`$pdo->query(\"SELECT * FROM products WHERE id = \" . $_GET['id']);`", "Ini menempelkan input ke SQL. `?id=1 OR 1=1` akan membocorkan semua produk."],
      ["`$pdo->query(\"SELECT * FROM products WHERE id = '{$_GET['id']}'\");`", "Kutip tambahan tidak melindungi; penyerang tinggal menutup kutipnya sendiri."],
      ["Cukup sembunyikan id dari URL", "Penyerang tetap bisa mengirim permintaan dengan nilai apa pun."],
    ],
  }, {
    title: "SQL injection",
    prompt: "Which way of finding a product by `$_GET['id']` is safe from SQL injection?",
    hint: "Never paste user input straight into SQL text.",
    options: [
      ["`$stmt = $pdo->prepare('SELECT * FROM products WHERE id = ?'); $stmt->execute([$_GET['id']]);`", "Right. A prepared statement sends the SQL and the data separately, so input is never read as SQL commands."],
      ["`$pdo->query(\"SELECT * FROM products WHERE id = \" . $_GET['id']);`", "This pastes input into SQL. `?id=1 OR 1=1` would leak every product."],
      ["`$pdo->query(\"SELECT * FROM products WHERE id = '{$_GET['id']}'\");`", "Extra quotes don't protect you; the attacker just closes them."],
      ["Just hide the id from the URL", "Attackers can still send requests with any value."],
    ],
  }),
  blank("php-pdo-02", "$stmt = $pdo->[[0]]('SELECT name, price FROM products WHERE price < :max');\n$stmt->execute(['max' => 20000]);\n$products = $stmt->[[1]]();\n\nforeach ($products as $p) {\n    echo $p['name'];\n}", [["prepare"], ["fetchAll"]], {
    title: "Ambil produk murah",
    prompt: "Siapkan query dengan placeholder bernama, lalu ambil semua baris hasilnya sekaligus.",
    hint: "Method yang menyiapkan statement, lalu method yang mengambil semua baris (bukan cuma satu).",
    explain: "`prepare` + `execute` menjaga query tetap aman. `fetchAll()` mengembalikan array berisi semua baris; `fetch()` hanya mengambil satu baris berikutnya.",
  }, {
    title: "Fetch cheap products",
    prompt: "Prepare a query with a named placeholder, then fetch every result row at once.",
    hint: "The method that prepares a statement, then the one that fetches all rows (not just one).",
    explain: "`prepare` + `execute` keep the query safe. `fetchAll()` returns an array of every row; `fetch()` only grabs the next single row.",
  }),
  arrange("php-pdo-03", [
    "try {",
    "    $pdo = new PDO('mysql:host=localhost;dbname=toko', 'root', '');",
    "    $stmt = $pdo->prepare('INSERT INTO orders (item, qty) VALUES (?, ?)');",
    "    $stmt->execute([$item, $qty]);",
    "    echo 'Pesanan tersimpan';",
    "} catch (PDOException $e) {",
    "    echo 'Gagal menyimpan pesanan';",
    "}",
  ], {
    title: "Simpan pesanan",
    prompt: "Susun kode yang terhubung ke database, menyimpan pesanan dengan prepared statement, dan menangkap error koneksi atau query.",
    hint: "Semua kerja database di dalam `try`. Sambung dulu, siapkan query, jalankan, baru beri tahu berhasil. `catch` paling akhir.",
    explain: "Koneksi harus ada sebelum `prepare`, dan `execute` mengirim datanya. Pesan sukses ditaruh setelah `execute` supaya hanya tampil kalau penyimpanan benar-benar berhasil; kalau gagal, PDO melempar exception ke `catch`.",
  }, {
    title: "Save an order",
    prompt: "Arrange code that connects to the database, saves an order with a prepared statement, and catches connection or query errors.",
    hint: "All database work goes in `try`. Connect, prepare, execute, then report success. `catch` comes last.",
    explain: "The connection must exist before `prepare`, and `execute` sends the data. The success message comes after `execute` so it only shows if saving worked; on failure PDO throws an exception to `catch`.",
  }),

  quiz("php-oop-01", 2, {
    title: "Constructor ringkas",
    prompt: "`class Product { public function __construct(public string $name, private int $price) {} }`. Mana yang benar?",
    hint: "Visibility di parameter constructor sekaligus membuat properti.",
    options: [
      ["Kelas ini tidak punya properti", "Constructor promotion membuat properti otomatis dari parameternya."],
      ["`$p->price` bisa dibaca dari luar", "`price` bersifat private, hanya bisa dipakai di dalam kelas."],
      ["`$p->name` bisa dibaca dari luar, `$p->price` tidak", "Betul. Parameter `public` dan `private` di constructor langsung menjadi properti dengan visibility itu."],
      ["Harus menulis `$this->name = $name` di dalam constructor", "Tidak perlu lagi; constructor promotion (PHP 8) melakukannya."],
    ],
  }, {
    title: "A compact constructor",
    prompt: "`class Product { public function __construct(public string $name, private int $price) {} }`. Which is true?",
    hint: "Visibility on constructor parameters also creates properties.",
    options: [
      ["The class has no properties", "Constructor promotion creates properties from the parameters."],
      ["`$p->price` can be read from outside", "`price` is private, usable only inside the class."],
      ["`$p->name` is readable from outside, `$p->price` isn't", "Right. `public` and `private` parameters become properties with that visibility."],
      ["You must write `$this->name = $name` in the constructor", "Not anymore; constructor promotion (PHP 8) does it."],
    ],
  }),
  blank("php-oop-02", "class Cart\n{\n    private array $items = [];\n\n    public function add(string $item): static\n    {\n        [[0]]->items[] = $item;\n        return $this;\n    }\n}\n\n$cart = [[1]] Cart();\n$cart->add('Kopi')->add('Roti');", [["$this"], ["new"]], {
    title: "Keranjang berantai",
    prompt: "Tambahkan item ke properti milik objek ini, lalu buat objek baru dari kelas Cart.",
    hint: "Variabel khusus yang menunjuk objek saat ini, lalu kata kunci pembuat objek.",
    explain: "Di dalam method, `$this` adalah objek yang sedang dipakai. Karena `add` mengembalikan `$this`, pemanggilannya bisa dirantai: `->add(...)->add(...)`.",
  }, {
    title: "A chainable cart",
    prompt: "Add the item to this object's property, then create a new Cart object.",
    hint: "The special variable that points to the current object, then the keyword that makes objects.",
    explain: "Inside a method, `$this` is the object being used. Because `add` returns `$this`, calls can be chained: `->add(...)->add(...)`.",
  }),

  quiz("php-error-01", 1, {
    title: "Autoload Composer",
    prompt: "Kamu baru saja `composer require` sebuah library. Baris apa yang wajib ada di file PHP-mu sebelum memakainya?",
    hint: "Composer membuat satu file yang memuat semua kelas library secara otomatis.",
    options: [
      ["`include 'composer.json';`", "composer.json hanya daftar dependency, bukan kode PHP."],
      ["`require 'vendor/autoload.php';`", "Betul. File itu mendaftarkan autoloader, jadi semua kelas library dimuat saat pertama dipakai."],
      ["`require` setiap file library satu per satu", "Bisa, tapi melelahkan. Autoloader melakukannya untukmu."],
      ["Tidak perlu apa-apa", "PHP tidak tahu letak kelas library tanpa autoloader."],
    ],
  }, {
    title: "Composer autoload",
    prompt: "You just ran `composer require` for a library. Which line must your PHP file have before using it?",
    hint: "Composer generates one file that loads every library class automatically.",
    options: [
      ["`include 'composer.json';`", "composer.json is just the dependency list, not PHP code."],
      ["`require 'vendor/autoload.php';`", "Right. It registers the autoloader, so library classes load the first time you use them."],
      ["`require` every library file one by one", "Possible, but tiring. The autoloader does it for you."],
      ["Nothing at all", "PHP can't find library classes without the autoloader."],
    ],
  }),
  blank("php-error-02", "function withdraw(int $balance, int $amount): int\n{\n    if ($amount > $balance) {\n        [[0]] new InvalidArgumentException('Saldo tidak cukup');\n    }\n    return $balance - $amount;\n}\n\ntry {\n    echo withdraw(50000, 90000);\n} [[1]] (InvalidArgumentException $e) {\n    echo 'Gagal: ' . $e->getMessage();\n}", [["throw"], ["catch"]], {
    title: "Lempar dan tangkap",
    prompt: "Lempar exception kalau saldo kurang, lalu tangkap supaya pengguna melihat pesan yang ramah.",
    hint: "Kata kunci untuk melempar error, lalu pasangan blok `try`.",
    explain: "`throw` menghentikan fungsi dan melompat ke `catch` terdekat yang cocok dengan tipe exception-nya. `$e->getMessage()` berisi teks yang kamu tulis saat melempar.",
  }, {
    title: "Throw and catch",
    prompt: "Throw an exception when the balance is too low, then catch it so the user sees a friendly message.",
    hint: "The keyword that throws an error, then the partner of a `try` block.",
    explain: "`throw` stops the function and jumps to the nearest `catch` that matches the exception type. `$e->getMessage()` holds the text you wrote when throwing.",
  }),
];

export default pack;

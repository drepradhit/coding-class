import type { Exercise } from "@/lib/exercise";
import { ask, gap, order } from "@/lib/exercise-pack";

export const dasar: Exercise[] = [
  ask(
    "php-halo-04",
    ["Apa yang dilihat browser?", "What does the browser see?"],
    ["Halamanmu berisi `<p>Total: <?= 3 * 7000 ?></p>`. Pengunjung memilih **View page source**. Apa yang dia lihat?", "Your page holds `<p>Total: <?= 3 * 7000 ?></p>`. A visitor chooses **View page source**. What do they see?"],
    ["Di mana PHP dijalankan, dan apa yang dikirim setelahnya?", "Where does PHP run, and what is sent afterwards?"],
    [
      [["`<p>Total: 21000</p>`", "`<p>Total: 21000</p>`"], ["Server sudah menjalankan PHP-nya. Yang dikirim hanya HTML jadi.", "The server already ran the PHP. Only finished HTML is sent."]],
      [["`<p>Total: <?= 3 * 7000 ?></p>`", "`<p>Total: <?= 3 * 7000 ?></p>`"], ["Itu hanya terjadi kalau file dibuka langsung, tanpa server.", "That only happens when you open the file directly, without a server."]],
      [["Halaman kosong", "An empty page"], ["HTML di sekitar PHP tetap dikirim.", "The HTML around the PHP is still sent."]],
      [["Kode PHP di dalam `<script>`", "The PHP code inside a `<script>`"], ["PHP tidak berjalan di browser. JavaScript yang berjalan di sana.", "PHP does not run in the browser. JavaScript does."]],
    ],
  ),
  order(
    "php-halo-05",
    [
      ["Dari kode sampai browser", "From code to browser"],
      ["Folder `belajar-php` masih kosong. Mulai dengan menulis file-nya, lalu susun langkah sampai `index.php` tampil di browser.", "The folder `learn-php` is still empty. Start by writing the file, then arrange the steps until `index.php` shows in the browser."],
      ["Server membaca file dari folder tempat dia dinyalakan.", "The server reads files from the folder where you start it."],
      ["Setelah ini cukup simpan dan muat ulang. Server tidak perlu dinyalakan lagi.", "From now on, just save and reload. You do not need to restart the server."],
    ],
    ["Tulis index.php lalu simpan", "cd belajar-php", "php -S localhost:8000", "Buka http://localhost:8000"],
    ["Write index.php and save it", "cd learn-php", "php -S localhost:8000", "Open http://localhost:8000"],
  ),
  ask(
    "php-halo-06",
    ["Baca pesannya", "Read the message"],
    ["`Parse error: unexpected token \"echo\", expecting \",\" or \";\" ... on line 3`. Di mana kamu mencari dulu?", "`Parse error: unexpected token \"echo\", expecting \",\" or \";\" ... on line 3`. Where do you look first?"],
    ["PHP berhenti di tempat yang mengejutkannya. Apa yang ada tepat sebelumnya?", "PHP stops where it is surprised. What comes right before that?"],
    [
      [["Akhir baris 2", "The end of line 2"], ["PHP mengharapkan `;`, tapi yang datang `echo` dari baris 3.", "PHP expected a `;` but met the `echo` on line 3."]],
      [["Kata `echo` di baris 3 salah eja", "The word `echo` on line 3 is misspelled"], ["PHP mengenali `echo`, hanya tidak menduganya di situ.", "PHP knows `echo`, it just did not expect it there."]],
      [["Baris 4", "Line 4"], ["PHP belum sampai ke sana.", "PHP has not got that far."]],
      [["PHP harus dipasang ulang", "PHP has to be reinstalled"], ["PHP bekerja. Dia yang menemukan masalahnya.", "PHP works. It found the problem."]],
    ],
  ),
  gap(
    "php-halo-07",
    [
      ["PHP di dalam HTML", "PHP inside HTML"],
      ["Lengkapi supaya tahun ini tampil di dalam paragraf, dan `$shop` tampil dengan bentuk singkat.", "Complete it so this year shows in the paragraph, and `$shop` shows in the short form."],
      ["Yang pertama tanda pembuka lengkap. Yang kedua singkatan dari pembuka ditambah `echo`.", "The first is the full opening mark. The second is short for the opening plus `echo`."],
      ["`<?=` sama dengan `<?php echo`, dan paling sering dipakai di dalam HTML.", "`<?=` is the same as `<?php echo`, and is used most inside HTML."],
    ],
    "[[0]] $shop = \"Rani\"; ?>\n<h1>[[1]] $shop ?></h1>\n<p><?php [[2]] date(\"Y\"); ?></p>",
    [["<?php"], ["<?="], ["echo", "print"]],
  ),
  gap(
    "php-variabel-04",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["Salin ke file baru dan jalankan. Apa yang tampil di setiap baris?", "Copy it into a new file and run it. What does each line show?"],
      ["Kutip mana yang membaca isi variabel?", "Which quotes read the variable's value?"],
      ["Kutip satu menampilkan `$price` apa adanya.", "Single quotes show `$price` as it is."],
    ],
    "<?php\n$price = 7000;\necho \"$price\", \"\\n\";  // [[0]]\necho '$price', \"\\n\";  // [[1]]\necho $price * 2, \"\\n\"; // [[2]]",
    [["7000"], ["$price"], ["14000"]],
  ),
  ask(
    "php-variabel-05",
    ["Hasil perbandingan", "Comparing values"],
    ["`$quantity` berasal dari form dan isinya teks `\"3\"`. Apa hasil `$quantity === 3`?", "`$quantity` comes from a form and holds the text `\"3\"`. What does `$quantity === 3` give?"],
    ["`===` memeriksa dua hal.", "`===` checks two things."],
    [
      [["`false`, karena tipenya berbeda", "`false`, because the types differ"], ["Ubah dulu dengan `(int) $quantity`, lalu bandingkan.", "First convert it with `(int) $quantity`, then compare."]],
      [["`true`, karena nilainya sama", "`true`, because the values are equal"], ["Itu hasil `==`, yang mengubah tipenya dulu.", "That is what `==` gives, because it converts the types first."]],
      [["Error", "An error"], ["Membandingkan tipe yang berbeda boleh saja.", "You may compare different types."]],
      [["`3`", "`3`"], ["Perbandingan selalu menghasilkan `true` atau `false`.", "A comparison always gives `true` or `false`."]],
    ],
  ),
  gap(
    "php-variabel-06",
    [
      ["Label harga", "A price label"],
      ["Lengkapi supaya tampil `Harga: Rp7.000`.", "Complete it so it shows `Price: Rp7.000`."],
      ["Satu tanda untuk menyambung teks, dan satu fungsi untuk memformat angka.", "One mark to join text, and one function to format a number."],
      ["Titik menyambung teks. Tanda `+` akan memberi error.", "A dot joins text. A `+` would give an error."],
    ],
    [
      "<?php\n[[0]]price = 7000;\necho \"Harga: Rp\" [[1]] [[2]]($price, 0, \",\", \".\");",
      "<?php\n[[0]]price = 7000;\necho \"Price: Rp\" [[1]] [[2]]($price, 0, \",\", \".\");",
    ],
    [["$"], ["."], ["number_format"]],
  ),
  ask(
    "php-variabel-07",
    ["Alat saat bingung", "When you are puzzled"],
    ["`$total` seharusnya angka, tapi hasilnya aneh. Perintah mana yang paling banyak memberi tahu?", "`$total` should be a number, but the result is odd. Which command tells you the most?"],
    ["Kamu ingin melihat nilainya **dan** tipenya.", "You want to see its value **and** its type."],
    [
      [["`var_dump($total);`", "`var_dump($total);`"], ["Menunjukkan misalnya `string(5) \"7000 \"`: ternyata teks, dengan spasi.", "It shows something like `string(5) \"7000 \"`: it is text, with a space."]],
      [["`echo $total;`", "`echo $total;`"], ["`echo` menampilkan `7000` untuk teks maupun angka.", "`echo` shows `7000` for both text and a number."]],
      [["`print_r($total);`", "`print_r($total);`"], ["Bagus untuk array, tapi tipenya tidak terlihat.", "Good for arrays, but it does not show the type."]],
      [["`$total = 0;`", "`$total = 0;`"], ["Ini menghapus petunjuknya.", "That destroys the evidence."]],
    ],
  ),
  gap(
    "php-kondisi-04",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["Apa yang tampil untuk `$total` 150000? Lalu ubah menjadi 99000 dan jalankan lagi.", "What does it show for a `$total` of 150000? Then change it to 99000 and run it again."],
      ["Diperiksa dari atas, dan berhenti di yang pertama benar.", "It checks from the top and stops at the first true one."],
      ["150000 belum mencapai 200000, jadi pindah ke `elseif`.", "150000 is below 200000, so it moves on to `elseif`."],
    ],
    "<?php\n$total = 150000;\n\nif ($total >= 200000) {\n    echo 20;\n} elseif ($total >= 100000) {\n    echo 10;\n} else {\n    echo 0;\n}\n\n// 150000: [[0]]\n// 99000: [[1]]",
    [["10"], ["0"]],
  ),
  order(
    "php-kondisi-05",
    [
      ["Daftar di halaman", "A list on the page"],
      ["Susun daftar kue di dalam HTML.", "Arrange the list of cakes inside HTML."],
      ["`<ul>` hanya ada satu, `<li>` diulang.", "There is one `<ul>`, and the `<li>` repeats."],
      ["`foreach` ada di dalam `<ul>`, jadi hanya `<li>` yang berulang.", "The `foreach` sits inside the `<ul>`, so only the `<li>` repeats."],
    ],
    ["<ul>", "  <?php foreach ($cakes as $cake): ?>", "    <li><?= $cake ?></li>", "  <?php endforeach; ?>", "</ul>"],
  ),
  gap(
    "php-kondisi-06",
    [
      ["Status pesanan", "Order status"],
      ["Lengkapi `match`. Status lain menjadi `?`, dan status yang belum ada memakai `new`.", "Complete the `match`. Any other status becomes `?`, and a missing status uses `new`."],
      ["Satu tanda untuk nilai cadangan, satu kata untuk \"selain itu\".", "One mark for a fallback value, one word for \"anything else\"."],
      ["Tanpa `default`, `match` melempar error untuk status yang tidak dikenal.", "Without `default`, `match` throws an error for an unknown status."],
    ],
    "<?php\n$status = $order[\"status\"] [[0]] \"new\";\n\necho [[1]] ($status) {\n    \"new\" => \"...\",\n    \"paid\" => \"OK\",\n    [[2]] => \"?\",\n};",
    [["??"], ["match"], ["default"]],
  ),
  ask(
    "php-kondisi-07",
    ["Halaman yang tidak selesai", "A page that never finishes"],
    ["`$i = 1; while ($i <= 3) { echo $i; }`. Kenapa halamannya tidak pernah selesai?", "`$i = 1; while ($i <= 3) { echo $i; }`. Why does the page never finish?"],
    ["Berapa nilai `$i` di putaran kedua?", "What is `$i` in the second round?"],
    [
      [["`$i` tidak pernah berubah, jadi syaratnya selalu benar", "`$i` never changes, so the condition stays true"], ["Tambahkan `$i++;` di dalam loop.", "Add `$i++;` inside the loop."]],
      [["`echo` lambat", "`echo` is slow"], ["`echo` sangat cepat. Masalahnya jumlah putarannya.", "`echo` is very fast. The number of rounds is the problem."]],
      [["Seharusnya `===`", "It should be `===`"], ["`<=` sudah benar untuk menghitung sampai 3.", "`<=` is right for counting to 3."]],
      [["`while` hanya jalan di terminal", "`while` only works in the terminal"], ["Bekerja sama saja di halaman web.", "It works the same on a web page."]],
    ],
  ),
  gap(
    "php-fungsi-04",
    [
      ["Fungsi total", "A total function"],
      ["Lengkapi fungsi yang menghitung harga kali jumlah dan mengembalikan bilangan bulat.", "Complete the function that multiplies price by quantity and gives back a whole number."],
      ["Tipe hasil ditulis setelah titik dua. Di dalamnya, kembalikan hasilnya.", "The result type comes after the colon. Inside, give the result back."],
      ["`return` memberi nilai yang bisa dihitung lagi. `echo` hanya menampilkan.", "`return` gives a value you can calculate with. `echo` only shows it."],
    ],
    "<?php\n[[0]] total(int $price, int $quantity): [[1]]\n{\n    [[2]] $price * $quantity;\n}\n\necho total(7000, 3) + 5000; // 26000",
    [["function"], ["int"], ["return"]],
  ),
  ask(
    "php-fungsi-05",
    ["Hasilnya kosong", "An empty result"],
    ["`function double(int $n) { $n * 2; }` lalu `echo double(5);`. Tidak ada yang tampil. Kenapa?", "`function double(int $n) { $n * 2; }` and then `echo double(5);`. Nothing shows. Why?"],
    ["Hitungannya terjadi. Ke mana hasilnya pergi?", "The calculation happens. Where does its result go?"],
    [
      [["Lupa `return`, jadi hasilnya `null`", "`return` is missing, so the result is `null`"], ["`echo null` tidak menampilkan apa pun. Dengan tipe `: int`, PHP akan langsung protes.", "`echo null` shows nothing. With the type `: int`, PHP would complain at once."]],
      [["`double` nama yang dilarang", "`double` is a forbidden name"], ["Boleh dipakai sebagai nama fungsi.", "You may use it as a function name."]],
      [["`$n` harus `global`", "`$n` has to be `global`"], ["Parameter selalu ada di dalam fungsinya.", "A parameter always exists inside its function."]],
      [["`5` harus ditulis `\"5\"`", "`5` should be `\"5\"`"], ["Parameternya memang meminta `int`.", "The parameter asks for an `int`."]],
    ],
  ),
  gap(
    "php-fungsi-06",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["Apa hasil ketiga panggilan ini?", "What do these three calls give?"],
      ["Parameter yang tidak diisi memakai nilai bawaannya.", "A parameter you leave out uses its default."],
      ["`space: true` melompati `$currency`, yang tetap `Rp`.", "`space: true` skips `$currency`, which stays `Rp`."],
    ],
    "<?php\nfunction price(int $n, string $currency = \"Rp\", bool $space = false): string\n{\n    return $currency . ($space ? \" \" : \"\") . $n;\n}\n\necho price(500), \"\\n\";              // [[0]]\necho price(500, \"$\"), \"\\n\";         // [[1]]\necho price(500, space: true), \"\\n\"; // [[2]]",
    [["Rp500"], ["$500"], ["Rp 500"]],
  ),
  ask(
    "php-fungsi-07",
    ["Pakai di halaman lain", "Use it on another page"],
    ["`helpers.php` dan `menu.php` ada di folder yang sama. Baris mana yang paling aman di `menu.php`?", "`helpers.php` and `menu.php` are in the same folder. Which line is the safest in `menu.php`?"],
    ["Harus tetap benar dari folder mana pun PHP dijalankan.", "It has to work from whatever folder PHP is started in."],
    [
      [["`require __DIR__ . \"/helpers.php\";`", "`require __DIR__ . \"/helpers.php\";`"], ["`__DIR__` adalah folder `menu.php` sendiri, jadi tidak bergantung pada tempat menjalankannya.", "`__DIR__` is the folder of `menu.php` itself, so it does not depend on where you run it."]],
      [["`include \"helpers\";`", "`include \"helpers\";`"], ["Akhirannya harus ditulis. Dan `include` tetap lanjut walaupun filenya tidak ada.", "You need the extension. And `include` carries on even when the file is missing."]],
      [["`<script src=\"helpers.php\">`", "`<script src=\"helpers.php\">`"], ["Itu untuk JavaScript di browser.", "That is for JavaScript in the browser."]],
      [["Salin semua fungsinya ke `menu.php`", "Copy all functions into `menu.php`"], ["Nanti kamu memperbaiki di satu tempat dan lupa yang lain.", "Later you would correct one copy and forget the other."]],
    ],
  ),
  gap(
    "php-array-04",
    [
      ["Isi keranjang", "Filling a cart"],
      ["Tambahkan 1 `Pie`, naikkan `Donut` sebanyak 2, lalu hapus `Tart`.", "Add 1 `Pie`, raise `Donut` by 2, then remove `Tart`."],
      ["Mengisi memakai satu tanda, menambah memakai dua. Menghapus memakai sebuah perintah.", "Setting takes one sign, adding takes two. Removing takes a command."],
      ["Setelah ini isinya `[\"Donut\" => 5, \"Pie\" => 1]`.", "Afterwards it holds `[\"Donut\" => 5, \"Pie\" => 1]`."],
    ],
    "<?php\n$cart = [\"Donut\" => 3, \"Tart\" => 1];\n\n$cart[\"Pie\"] [[0]] 1;\n$cart[\"Donut\"] [[1]] 2;\n[[2]]($cart[\"Tart\"]);",
    [["="], ["+="], ["unset"]],
  ),
  gap(
    "php-array-05",
    [
      ["Olah seluruh daftar", "Work on the whole list"],
      ["Sisakan kue yang harganya di bawah 10000, lalu jumlahkan semua harga.", "Keep the cakes below 10000, then add up all prices."],
      ["Tiga fungsi yang namanya diawali `array_`: menyaring, menjumlahkan, mengambil kolom.", "Three functions that start with `array_`: filter, add up, take a column."],
      ["`array_filter` menerima array dulu, baru fungsinya.", "`array_filter` takes the array first, then the function."],
    ],
    "<?php\n$cheap = [[0]]($menu, fn ($cake) => $cake[\"price\"] < 10000);\n\n$total = [[1]]([[2]]($menu, \"price\"));",
    [["array_filter"], ["array_sum"], ["array_column"]],
  ),
  ask(
    "php-array-06",
    ["Termurah dulu", "Cheapest first"],
    ["Mana yang mengurutkan `$menu` dari yang termurah?", "Which one sorts `$menu` with the cheapest first?"],
    ["`$a` di kiri berarti dari kecil ke besar. Apa yang dikembalikan `usort`?", "`$a` on the left means small to large. What does `usort` give back?"],
    [
      [["`usort($menu, fn ($a, $b) => $a[\"price\"] <=> $b[\"price\"]);`", "`usort($menu, fn ($a, $b) => $a[\"price\"] <=> $b[\"price\"]);`"], ["`usort` mengubah `$menu` langsung.", "`usort` changes `$menu` itself."]],
      [["`$menu = usort($menu, fn ($a, $b) => $a[\"price\"] <=> $b[\"price\"]);`", "`$menu = usort($menu, fn ($a, $b) => $a[\"price\"] <=> $b[\"price\"]);`"], ["`usort` mengembalikan `true`, jadi menunya hilang.", "`usort` returns `true`, so your menu is gone."]],
      [["`usort($menu, fn ($a, $b) => $b[\"price\"] <=> $a[\"price\"]);`", "`usort($menu, fn ($a, $b) => $b[\"price\"] <=> $a[\"price\"]);`"], ["Ini termahal dulu.", "This puts the most expensive first."]],
      [["`sort($menu[\"price\"]);`", "`sort($menu[\"price\"]);`"], ["`$menu` adalah daftar bernomor. Tidak ada kunci `price` di sana.", "`$menu` is a numbered list. It has no key `price`."]],
    ],
  ),
  order(
    "php-array-07",
    [
      ["Total keranjang", "The total of a cart"],
      ["Diketahui `$cart = [\"Donut\" => 2, \"Pie\" => 1]` dan `$prices = [\"Donut\" => 7000, \"Pie\" => 12000]`. Susun kode yang menghitung totalnya.", "Given `$cart = [\"Donut\" => 2, \"Pie\" => 1]` and `$prices = [\"Donut\" => 7000, \"Pie\" => 12000]`, arrange the code that works out the total."],
      ["Mulai dari 0, tambahkan setiap baris, tampilkan sekali di akhir.", "Start at 0, add each line, show it once at the end."],
      ["Hasilnya 26000: 2 × 7000 ditambah 1 × 12000.", "The result is 26000: 2 × 7000 plus 1 × 12000."],
    ],
    ["$total = 0;", "foreach ($cart as $name => $quantity) {", "    $total += $prices[$name] * $quantity;", "}", "echo $total;"],
  ),
];

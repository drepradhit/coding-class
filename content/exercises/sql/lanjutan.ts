import { ask, gap, order, query } from "@/lib/exercise-pack";

/** Lists a table's columns with their rules, so any spelling of the same table passes. */
const columnsOf = (table: string) =>
  `SELECT name || ' ' || upper(type) || iif("notnull", ' NOT NULL', '') || iif(pk, ' PRIMARY KEY', '') AS "column" FROM pragma_table_info('${table}')`;

export const lanjutan = [
  query(
    "sql-ubah-04",
    [
      ["Menu baru", "A new item"],
      ["Tambahkan produk `Es Teh`, kategori `Minuman`, harga 6000, stok 50. Jangan isi `id`.", "Add the product `Es Teh`, category `Minuman`, price 6000, stock 50. Do not fill in `id`."],
      ["Sebutkan empat kolomnya, lalu empat nilainya dengan urutan yang sama. Teks memakai kutip.", "Name the four columns, then their four values in the same order. Text needs quotes."],
      ["Kolom yang tidak disebut, yaitu `id`, diisi oleh database.", "The database fills in the column you left out, `id`."],
    ],
    "INSERT INTO products ()\nVALUES ();\n",
    "INSERT INTO products (name, category, price, stock)\nVALUES ('Es Teh', 'Minuman', 6000, 50);\n",
    "SELECT * FROM products ORDER BY id",
  ),
  query(
    "sql-ubah-05",
    [
      ["Harga camilan naik", "Snacks go up"],
      ["Naikkan harga semua `Camilan` sebesar 2000. Produk lain tidak boleh berubah.", "Raise the price of every `Camilan` (snack) by 2000. Other products must stay the same."],
      ["Harga barunya dihitung dari harga lama. Jangan lupa saringannya.", "Work out the new price from the old one. Do not forget the filter."],
      ["Tanpa `WHERE`, seluruh menu ikut naik.", "Without `WHERE`, the whole menu would go up."],
    ],
    "UPDATE products\nSET \n",
    "UPDATE products\nSET price = price + 2000\nWHERE category = 'Camilan';\n",
    "SELECT id, name, price FROM products ORDER BY id",
  ),
  query(
    "sql-ubah-06",
    [
      ["Hapus yang habis", "Remove what is sold out"],
      ["Hapus semua produk yang stoknya 0, dan hanya itu.", "Delete all products with a stock of 0, and nothing else."],
      ["Tulis dulu `SELECT` dengan syarat yang sama. Kalau hasilnya benar, ganti menjadi perintah hapus.", "First write a `SELECT` with the same condition. If the result is right, change it to the delete command."],
      ["`DELETE` menghapus baris, bukan kolom, jadi tidak ada `*`.", "`DELETE` removes rows, not columns, so there is no `*`."],
    ],
    "SELECT * FROM products\nWHERE stock = 0;\n",
    "DELETE FROM products\nWHERE stock = 0;\n",
    "SELECT id, name, stock FROM products ORDER BY id",
  ),
  order(
    "sql-ubah-07",
    [
      ["Menghapus dengan aman", "Deleting safely"],
      ["Susun langkah aman untuk menghapus pesanan lama.", "Arrange the safe steps for deleting old orders."],
      ["Lihat dulu, baru hapus, lalu periksa lagi.", "Look first, then delete, then check again."],
      ["`SELECT` dan `DELETE` memakai `WHERE` yang sama persis.", "`SELECT` and `DELETE` use exactly the same `WHERE`."],
    ],
    ["-- 1. mana yang kena?", "SELECT * FROM orders WHERE order_date < '2024-08-03';", "-- 2. hapus", "DELETE FROM orders WHERE order_date < '2024-08-03';", "-- 3. sisanya", "SELECT COUNT(*) FROM orders;"],
    ["-- 1. which rows?", "SELECT * FROM orders WHERE order_date < '2024-08-03';", "-- 2. delete", "DELETE FROM orders WHERE order_date < '2024-08-03';", "-- 3. what is left", "SELECT COUNT(*) FROM orders;"],
  ),
  query(
    "sql-tabel-04",
    [
      ["Tabel pemasok", "A suppliers table"],
      ["Buat tabel `suppliers` dengan `id` (bilangan bulat, primary key), `name` (teks, wajib diisi), dan `phone` (teks).", "Create a table `suppliers` with `id` (whole number, primary key), `name` (text, required) and `phone` (text)."],
      ["Setiap kolom: nama, tipe, aturan. Tidak ada koma setelah yang terakhir.", "Each column: name, type, rules. No comma after the last one."],
      ["`NOT NULL` membuat database menolak pemasok tanpa nama.", "`NOT NULL` makes the database refuse a supplier without a name."],
    ],
    "CREATE TABLE suppliers (\n  id INTEGER PRIMARY KEY\n);\n",
    "CREATE TABLE suppliers (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  phone TEXT\n);\n",
    columnsOf("suppliers"),
  ),
  gap(
    "sql-tabel-05",
    [
      ["Aturan yang tepat", "The right rules"],
      ["Email tidak boleh dobel, umur harus lebih dari 0, dan `active` bernilai 1 kalau tidak diisi.", "No duplicate emails, the age must be above 0, and `active` is 1 when nothing is given."],
      ["Tiga aturan: berbeda dari yang lain, sebuah syarat, dan nilai bawaan.", "Three rules: different from the others, a condition, and a standard value."],
      ["Aturan ditulis setelah tipe kolomnya.", "Rules come after the column's type."],
    ],
    "CREATE TABLE members (\n  id INTEGER PRIMARY KEY,\n  email TEXT [[0]],\n  age INTEGER [[1]] (age > 0),\n  active INTEGER [[2]] 1\n);",
    [["UNIQUE", "unique"], ["CHECK", "check"], ["DEFAULT", "default"]],
  ),
  ask(
    "sql-tabel-06",
    ["Banyak nomor telepon", "Many phone numbers"],
    ["Seorang pelanggan bisa punya satu sampai lima nomor telepon. Rancangan mana yang terbaik?", "A customer can have one to five phone numbers. Which design is best?"],
    ["Apa yang terjadi kalau ada nomor keenam? Bagaimana cara mencari satu nomor?", "What if there is a sixth number? How do you search for one number?"],
    [
      [["Tabel `phones` dengan `customer_id` dan `number`", "A table `phones` with `customer_id` and `number`"], ["Satu nomor, satu baris. Jumlahnya bebas dan mudah dicari.", "One number, one row. Any number of them, and easy to search."]],
      [["Kolom `phone1` sampai `phone5`", "Columns `phone1` to `phone5`"], ["Kebanyakan kosong, pencariannya butuh lima syarat, dan nomor keenam tidak muat.", "Mostly empty, a search needs five conditions, and a sixth number does not fit."]],
      [["Satu kolom berisi `'0812, 0813, 0814'`", "One column holding `'0812, 0813, 0814'`"], ["Nomor di dalam teks sulit dicari, diubah, dan diperiksa.", "Numbers inside a text are hard to search, change and check."]],
      [["Satu baris pelanggan untuk setiap nomor", "One customer row for each number"], ["Nama dan kotanya ikut dobel, dan bisa menjadi berbeda.", "The name and city are duplicated too, and may start to differ."]],
    ],
  ),
  query(
    "sql-tabel-07",
    [
      ["Tambah kolom", "Add a column"],
      ["Tambahkan kolom `email` bertipe `TEXT` ke tabel `customers`, lalu isi email Budi (`id` 1) dengan `budi@example.com`.", "Add a column `email` of type `TEXT` to the table `customers`, then set the email of Budi (`id` 1) to `budi@example.com`."],
      ["Dua perintah, masing-masing diakhiri titik koma: ubah tabelnya, lalu ubah barisnya.", "Two commands, each ending in a semicolon: change the table, then change the row."],
      ["Kolom baru berisi `NULL` untuk baris yang sudah ada.", "The new column is `NULL` for rows that already exist."],
    ],
    "ALTER TABLE customers \n",
    "ALTER TABLE customers ADD COLUMN email TEXT;\nUPDATE customers SET email = 'budi@example.com' WHERE id = 1;\n",
    "SELECT id, name, email FROM customers ORDER BY id",
  ),
  query(
    "sql-lanjut-04",
    [
      ["Label harga", "Price labels"],
      ["Tampilkan `name` dan `label`: `cheap` untuk harga di bawah 10000, `medium` di bawah 25000, sisanya `expensive`. Urutkan menurut `id`.", "Show `name` and `label`: `cheap` below 10000, `medium` below 25000, everything else `expensive`. Sort by `id`."],
      ["Syarat pertama yang benar dipakai, jadi yang paling sempit ditulis dulu. Tutup dengan `END`.", "The first true condition is used, so write the narrowest first. Close with `END`."],
      ["Nasi Goreng tepat 25000, jadi sudah tidak termasuk `medium`.", "Nasi Goreng is exactly 25000, so it is no longer `medium`."],
    ],
    "SELECT name,\n  CASE\n    WHEN price < 10000 THEN 'cheap'\n  END AS label\nFROM products\nORDER BY id;\n",
    "SELECT name,\n  CASE\n    WHEN price < 10000 THEN 'cheap'\n    WHEN price < 25000 THEN 'medium'\n    ELSE 'expensive'\n  END AS label\nFROM products\nORDER BY id;\n",
  ),
  query(
    "sql-lanjut-05",
    [
      ["Di atas rata-rata", "Above average"],
      ["Tampilkan `name` dan `stock` produk yang stoknya di atas rata-rata semua produk.", "Show the `name` and `stock` of products with more stock than the average of all products."],
      ["Hitung rata-ratanya di dalam kurung, dengan query sendiri.", "Work out the average inside brackets, with its own query."],
      ["`AVG` tidak boleh langsung di `WHERE`, tapi subquery boleh, karena hasilnya satu angka.", "`AVG` may not go straight into `WHERE`, but a subquery may, because it gives one number."],
    ],
    "SELECT name, stock\nFROM products\nWHERE stock > \n",
    "SELECT name, stock\nFROM products\nWHERE stock > (SELECT AVG(stock) FROM products);\n",
  ),
  gap(
    "sql-lanjut-06",
    [
      ["Pembeli Nasi Goreng", "Who bought Nasi Goreng?"],
      ["Cari nama pelanggan yang pernah membeli produk 4.", "Find the names of customers who have bought product 4."],
      ["Subquery-nya menghasilkan daftar, bukan satu nilai.", "The subquery gives a list, not one value."],
      ["Query di dalam mengumpulkan id pelanggan, query di luar mencari namanya.", "The inner query collects customer ids, the outer one looks up the names."],
    ],
    "SELECT name FROM customers\nWHERE id [[0]] (\n  SELECT [[1]] FROM orders WHERE product_id = 4\n);",
    [["IN", "in"], ["customer_id"]],
  ),
  ask(
    "sql-lanjut-07",
    ["Label yang salah", "The wrong label"],
    ["`CASE WHEN stock <= 10 THEN 'low' WHEN stock = 0 THEN 'sold out' ELSE 'fine' END`. Apa label untuk stok 0?", "`CASE WHEN stock <= 10 THEN 'low' WHEN stock = 0 THEN 'sold out' ELSE 'fine' END`. What label does a stock of 0 get?"],
    ["Baca dari atas, dan berhenti di syarat pertama yang benar.", "Read from the top and stop at the first true condition."],
    [
      [["`low`", "`low`"], ["0 juga `<= 10`, jadi syarat kedua tidak pernah diperiksa. Tukar urutannya.", "0 is also `<= 10`, so the second condition is never checked. Swap them."]],
      [["`sold out`", "`sold out`"], ["Itu yang diinginkan, tapi syarat di atasnya sudah benar lebih dulu.", "That is what you want, but the condition above it is true first."]],
      [["`low` dan `sold out`", "`low` and `sold out`"], ["`CASE` selalu memberi satu nilai saja.", "`CASE` always gives just one value."]],
      [["`fine`", "`fine`"], ["`ELSE` hanya dipakai kalau tidak ada syarat yang benar.", "`ELSE` is only used when no condition is true."]],
    ],
  ),
  ask(
    "sql-index-04",
    ["Baca rencananya", "Read the plan"],
    ["`EXPLAIN QUERY PLAN` menampilkan `SCAN orders` untuk tabel berisi 5 juta baris. Apa artinya?", "`EXPLAIN QUERY PLAN` shows `SCAN orders` for a table with 5 million rows. What does it mean?"],
    ["Bandingkan dengan `SEARCH ... USING INDEX`.", "Compare it with `SEARCH ... USING INDEX`."],
    [
      [["Semua baris dibaca satu per satu", "Every row is read one by one"], ["Kalau query ini sering dipakai, index di kolom saringannya akan membantu.", "If you run this query often, an index on the filter column will help."]],
      [["Query-nya salah", "The query is wrong"], ["Hasilnya tetap benar, hanya lambat.", "The result is still right, just slow."]],
      [["Index sedang dipakai", "An index is being used"], ["Itu ditulis sebagai `SEARCH ... USING INDEX`.", "That is written as `SEARCH ... USING INDEX`."]],
      [["Tabelnya sedang diperiksa dari kerusakan", "The table is being checked for damage"], ["Ini hanya rencana membaca. Tidak ada yang dijalankan.", "It is only a plan for reading. Nothing is run."]],
    ],
  ),
  query(
    "sql-index-05",
    [
      ["Percepat pencarian", "Speed up the search"],
      ["Aplikasi sering mencari pesanan menurut `product_id`. Buat index untuk kolom itu di tabel `orders`. Namanya bebas.", "The app often looks up orders by `product_id`. Create an index for that column in the table `orders`. Any name will do."],
      ["Perintahnya menyebut nama index, lalu tabelnya, lalu kolomnya di dalam kurung.", "The command names the index, then the table, then the column in brackets."],
      ["`JOIN` lewat `product_id` juga menjadi lebih cepat.", "A `JOIN` through `product_id` becomes faster too."],
    ],
    "CREATE INDEX \n",
    "CREATE INDEX idx_orders_product ON orders (product_id);\n",
    `SELECT tbl_name || ' (' || (SELECT group_concat(name, ', ') FROM pragma_index_info(m.name)) || ')' AS "index" FROM sqlite_master m WHERE type = 'index'`,
  ),
  gap(
    "sql-index-06",
    [
      ["Buktikan", "Prove it"],
      ["Buat index, lalu minta rencana query-nya.", "Create an index, then ask for the plan of the query."],
      ["Kata pertama membuat sesuatu yang baru. Yang terakhir berarti \"rencana\".", "The first word makes something new. The last one is what you follow before you start."],
      ["Sebelum index: `SCAN`. Sesudahnya: `SEARCH`.", "Before the index: `SCAN`. After it: `SEARCH`."],
    ],
    "[[0]] INDEX idx_city [[1]] customers (city);\n\nEXPLAIN QUERY [[2]]\nSELECT name FROM customers WHERE city = 'Medan';",
    [["CREATE", "create"], ["ON", "on"], ["PLAN", "plan"]],
  ),
  ask(
    "sql-index-07",
    ["Index di mana-mana?", "Indexes everywhere?"],
    ["Tabel `logs` menerima 1.000 baris baru setiap detik dan hampir tidak pernah dibaca. Seseorang ingin index di semua 12 kolomnya. Apa akibatnya?", "The table `logs` gets 1,000 new rows a second and is almost never read. Someone wants an index on all 12 columns. What happens?"],
    ["Siapa yang harus memperbarui index saat ada baris baru?", "What has to update the indexes when a row is added?"],
    [
      [["Menulis menjadi jauh lebih lambat, dan hampir tidak ada gunanya", "Writing becomes much slower, with almost no gain"], ["Setiap baris baru juga harus masuk ke 12 index.", "Each new row also has to go into 12 indexes."]],
      [["Semuanya menjadi lebih cepat", "Everything becomes faster"], ["Hanya membaca yang lebih cepat, dan tabel ini jarang dibaca.", "Only reading gets faster, and this table is hardly ever read."]],
      [["Tidak ada bedanya", "It makes no difference"], ["Index memakan tempat dan waktu pada setiap perubahan.", "Indexes take space, and time with each change."]],
      [["Database menolaknya", "The database refuses"], ["Boleh saja, hanya merugikan.", "It is allowed, just harmful."]],
    ],
  ),
  order(
    "sql-aman-04",
    [
      ["Semua atau tidak sama sekali", "Everything or nothing"],
      ["Susun transaksi: catat pesanan, kurangi stok, lalu simpan.", "Arrange the transaction: write down the order, lower the stock, then save."],
      ["Perubahannya ada di antara perintah mulai dan perintah simpan.", "The changes go between the start and the save."],
      ["Kalau listrik mati sebelum `COMMIT`, tidak ada yang berubah.", "If the power fails before `COMMIT`, nothing has changed."],
    ],
    ["BEGIN;", "INSERT INTO orders (customer_id, product_id, quantity) VALUES (1, 4, 2);", "UPDATE products SET stock = stock - 2 WHERE id = 4;", "COMMIT;"],
  ),
  query(
    "sql-aman-05",
    [
      ["Batalkan kecelakaan", "Undo an accident"],
      ["Transaksi ini menghapus semua pelanggan. Batalkan, supaya 8 pelanggan itu tetap ada, lalu ubah kota Tono (`id` 8) menjadi `Bogor`.", "This transaction deletes all customers. Undo it so the 8 customers stay, then set the city of Tono (`id` 8) to `Bogor`."],
      ["Perintah pembatalnya ditulis setelah `DELETE`, sebelum perubahan yang ingin kamu simpan.", "The undo command goes after the `DELETE` and before the change you want to keep."],
      ["`ROLLBACK` kembali ke keadaan saat `BEGIN`. Perubahan sesudahnya tersimpan seperti biasa.", "`ROLLBACK` goes back to how it was at `BEGIN`. Changes after it are saved as usual."],
    ],
    "BEGIN;\nDELETE FROM customers;\n",
    "BEGIN;\nDELETE FROM customers;\nROLLBACK;\nUPDATE customers SET city = 'Bogor' WHERE id = 8;\n",
    "SELECT id, name, city FROM customers ORDER BY id",
  ),
  ask(
    "sql-aman-06",
    ["Kode yang aman", "The safe code"],
    ["`input` berasal dari kotak pencarian. Kode mana yang aman?", "`input` comes from a search box. Which code is safe?"],
    ["Di mana nilainya tidak pernah menjadi bagian dari teks query?", "Where does the value never become part of the query's text?"],
    [
      [["`db.prepare(\"SELECT * FROM products WHERE name = ?\").all(input)`", "`db.prepare(\"SELECT * FROM products WHERE name = ?\").all(input)`"], ["Query dan nilainya dikirim terpisah, jadi isian tidak bisa menjadi perintah.", "The query and the value are sent separately, so input can never become a command."]],
      [["`db.exec(\"SELECT * FROM products WHERE name = '\" + input + \"'\")`", "`db.exec(\"SELECT * FROM products WHERE name = '\" + input + \"'\")`"], ["Tanda kutip di dalam isian menutup teksnya. Inilah SQL injection.", "A quote in the input closes the text. This is SQL injection."]],
      [["Menghapus kata `DROP` dari `input` dulu", "Removing the word `DROP` from `input` first"], ["`' OR '1'='1` tidak memakai `DROP`, dan tetap membocorkan semuanya.", "`' OR '1'='1` uses no `DROP` and still leaks everything."]],
      [["Memeriksa `input` dengan JavaScript di halaman", "Checking `input` with JavaScript on the page"], ["Penyerang bisa mengirim permintaan tanpa lewat halamanmu.", "An attacker can send requests without using your page."]],
    ],
  ),
  gap(
    "sql-aman-07",
    [
      ["Isi yang kosong", "Fill in the gaps"],
      ["Python: cari pelanggan menurut kota dengan aman, lalu simpan perubahan lain dalam satu transaksi.", "Python: look up customers by city safely, then save another change in one transaction."],
      ["Satu tanda untuk tempat nilainya, dan satu kata untuk menyimpan.", "One mark for where the value goes, and one word to save."],
      ["Nilainya ada di dalam tuple, terpisah dari query-nya.", "The value is in a tuple, separate from the query."],
    ],
    'cursor.execute("SELECT name FROM customers WHERE city = [[0]]", (city,))\n\ncursor.execute("UPDATE products SET stock = stock - 1 WHERE id = 4")\nconnection.[[1]]()',
    [["?"], ["commit"]],
  ),
  order(
    "sql-proyek-04",
    [
      ["Urutan membuat tabel", "The order of creating tables"],
      ["Susun file-nya: semua tabel dulu, baru semua isinya. Yang ditunjuk selalu lebih dulu dari yang menunjuk.", "Arrange the file: first all tables, then all data. What is pointed to always comes before what points to it."],
      ["`sale_items` menunjuk ke `menu`.", "`sale_items` points to `menu`."],
      ["Menghapus terbalik: `sale_items` dulu, baru `menu`.", "Dropping goes the other way: `sale_items` first, then `menu`."],
    ],
    ["CREATE TABLE menu (id INTEGER PRIMARY KEY, name TEXT);", "CREATE TABLE sale_items (menu_id INTEGER REFERENCES menu(id), quantity INTEGER);", "INSERT INTO menu VALUES (1, 'Donut');", "INSERT INTO sale_items VALUES (1, 3);"],
  ),
  query(
    "sql-proyek-05",
    [
      ["Pemasukan per hari", "Income per day"],
      ["Tampilkan `order_date` dan total pemasukannya (`quantity` × `price`) sebagai `income`, urut menurut tanggal.", "Show each `order_date` and its total income (`quantity` × `price`) as `income`, sorted by date."],
      ["Sambungkan `orders` dengan `products` untuk harganya, lalu kelompokkan menurut tanggal.", "Connect `orders` to `products` for the price, then group by date."],
      ["Sambungkan dulu, kelompokkan, lalu jumlahkan.", "First connect, then group, then add up."],
    ],
    "SELECT o.order_date\nFROM orders o\n",
    "SELECT o.order_date, SUM(o.quantity * p.price) AS income\nFROM orders o\nJOIN products p ON p.id = o.product_id\nGROUP BY o.order_date\nORDER BY o.order_date;\n",
  ),
  query(
    "sql-proyek-06",
    [
      ["Pelanggan terbaik", "The best customers"],
      ["Tampilkan tiga pelanggan dengan belanja terbanyak: `name` dan totalnya sebagai `spent`, terbanyak dulu.", "Show the three customers who spent the most: `name` and their total as `spent`, the most first."],
      ["Kamu butuh ketiga tabel, satu kelompok per pelanggan, lalu urutkan dan batasi.", "You need all three tables, one group per customer, then sort and limit."],
      ["Kelompokkan menurut `c.id`, karena dua pelanggan bisa punya nama yang sama.", "Group by `c.id`, because two customers may have the same name."],
    ],
    "SELECT c.name\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\n",
    "SELECT c.name, SUM(o.quantity * p.price) AS spent\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nJOIN products p ON p.id = o.product_id\nGROUP BY c.id\nORDER BY spent DESC\nLIMIT 3;\n",
  ),
  ask(
    "sql-proyek-07",
    ["Kenapa tabel penghubung?", "Why a table in between?"],
    ["Satu penjualan berisi banyak kue, dan satu kue ada di banyak penjualan. Kenapa ada tabel `sale_items`?", "One sale holds many cakes, and one cake is in many sales. Why is there a table `sale_items`?"],
    ["Coba simpan \"3 donat dan 1 kopi\" di satu baris `sales`.", "Try to store \"3 donuts and 1 coffee\" in one row of `sales`."],
    [
      [["Setiap pasangan penjualan dan kue mendapat baris sendiri, dengan jumlahnya", "Each pair of sale and cake gets its own row, with its quantity"], ["Hubungan banyak ke banyak selalu butuh tabel di tengah.", "A many-to-many relation always needs a table in the middle."]],
      [["Supaya query-nya lebih cepat", "To make queries faster"], ["Untuk itu ada index. Tabel ini soal bentuk datanya.", "That is what indexes are for. This table is about the shape of the data."]],
      [["SQLite mewajibkan tiga tabel", "SQLite requires three tables"], ["Jumlah tabel mengikuti datamu.", "The number of tables follows from your data."]],
      [["Sebagai cadangan kalau `sales` terhapus", "As a backup in case `sales` is deleted"], ["Isinya berbeda. Cadangan adalah salinan file `cafe.db`.", "It holds something else. A backup is a copy of the file `cafe.db`."]],
    ],
  ),
];

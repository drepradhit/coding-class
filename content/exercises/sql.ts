import { arrange, blank, quiz } from "@/lib/exercise-pack";

// sql course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("sql-select-01", 2, {
    title: "Arti bintang",
    prompt: "Apa arti `*` pada `SELECT * FROM products;`?",
    hint: "Bukan perkalian.",
    options: [
      ["Kalikan semua harga", "Di posisi ini `*` bukan operator perkalian."],
      ["Baris pertama saja", "`*` tidak membatasi jumlah baris."],
      ["Semua kolom", "Betul. `*` memilih semua kolom tabel."],
      ["Semua tabel", "Tabelnya tetap satu: yang ditulis setelah `FROM`."],
    ],
  }, {
    title: "What the star means",
    prompt: "What does `*` mean in `SELECT * FROM products;`?",
    hint: "It's not multiplication.",
    options: [
      ["Multiply every price", "In this spot `*` isn't multiplication."],
      ["First row only", "`*` doesn't limit the rows."],
      ["Every column", "Right. `*` picks all of the table's columns."],
      ["Every table", "It's still one table: the one after `FROM`."],
    ],
  }),
  blank("sql-select-02", "[[0]] name, city [[1]] customers;", [["SELECT", "select"], ["FROM", "from"]], {
    title: "Nama dan kota",
    prompt: "Tampilkan kolom name dan city dari tabel customers.",
    hint: "Dua kata kunci: pilih kolom, lalu sebut tabelnya.",
  }, {
    title: "Name and city",
    prompt: "Show the name and city columns from the customers table.",
    hint: "Two keywords: pick the columns, then name the table.",
  }),
  quiz("sql-where-01", 3, {
    title: "Kutip untuk teks",
    prompt: "Query mana yang benar untuk mencari pelanggan dari Medan?",
    hint: "Teks di SQL memakai kutip tunggal.",
    options: [
      ["`WHERE city = Medan`", "Tanpa kutip, Medan dikira nama kolom."],
      ["`WHERE city == 'Medan'`", "SQL memakai satu tanda `=` untuk membandingkan."],
      ["`WHERE 'city' = 'Medan'`", "Ini membandingkan teks \"city\" dengan \"Medan\", hasilnya selalu salah."],
      ["`WHERE city = 'Medan'`", "Betul. Nama kolom tanpa kutip, nilainya dengan kutip tunggal."],
    ],
  }, {
    title: "Quotes for text",
    prompt: "Which query correctly finds customers from Medan?",
    hint: "Text in SQL uses single quotes.",
    options: [
      ["`WHERE city = Medan`", "Without quotes, Medan is taken as a column name."],
      ["`WHERE city == 'Medan'`", "SQL compares with a single `=`."],
      ["`WHERE 'city' = 'Medan'`", "This compares the text \"city\" with \"Medan\", which is always false."],
      ["`WHERE city = 'Medan'`", "Right. Column name without quotes, value in single quotes."],
    ],
  }),
  blank("sql-where-02", "SELECT name FROM products\nWHERE category = 'Makanan' [[0]] price < 25000;", [["AND", "and"]], {
    title: "Makanan murah",
    prompt: "Cari produk kategori Makanan yang harganya juga di bawah 25000.",
    hint: "Kedua syarat harus benar sekaligus.",
  }, {
    title: "Cheap food",
    prompt: "Find products in the Makanan category whose price is also below 25000.",
    hint: "Both conditions must be true at once.",
  }),
  quiz("sql-order-01", 0, {
    title: "Termurah dulu",
    prompt: "`ORDER BY price` tanpa ASC atau DESC mengurutkan dari...",
    hint: "Lihat mana yang jadi bawaan.",
    options: [
      ["Termurah ke termahal", "Betul. ASC (naik) adalah bawaannya."],
      ["Termahal ke termurah", "Itu butuh `DESC`."],
      ["Urutan acak", "Dengan ORDER BY hasilnya selalu urut."],
      ["Urutan id", "Urutannya mengikuti kolom yang disebut, yaitu price."],
    ],
  }, {
    title: "Cheapest first",
    prompt: "`ORDER BY price` without ASC or DESC sorts from...",
    hint: "Think about the default.",
    options: [
      ["Cheapest to most expensive", "Right. ASC (ascending) is the default."],
      ["Most expensive to cheapest", "That needs `DESC`."],
      ["Random order", "With ORDER BY the result is always sorted."],
      ["By id", "It follows the column you named: price."],
    ],
  }),
  blank("sql-order-02", "SELECT name, stock FROM products\nORDER BY stock [[0]]\n[[1]] 1;", [["DESC", "desc"], ["LIMIT", "limit"]], {
    title: "Stok terbanyak",
    prompt: "Tampilkan satu produk dengan stok paling banyak.",
    hint: "Urutkan dari besar, lalu ambil baris pertama saja.",
  }, {
    title: "Most stock",
    prompt: "Show the one product with the most stock.",
    hint: "Sort from big to small, then keep only the first row.",
  }),
  quiz("sql-pola-01", 1, {
    title: "Mencari yang kosong",
    prompt: "Bagaimana mencari pelanggan yang kolom city-nya kosong (NULL)?",
    hint: "NULL tidak bisa dibandingkan dengan tanda sama dengan.",
    options: [
      ["`WHERE city = NULL`", "Perbandingan dengan NULL lewat `=` tidak pernah benar."],
      ["`WHERE city IS NULL`", "Betul. NULL dicek dengan `IS NULL`."],
      ["`WHERE city = ''`", "Teks kosong berbeda dengan NULL."],
      ["`WHERE city LIKE NULL`", "LIKE untuk pola teks, bukan untuk NULL."],
    ],
  }, {
    title: "Finding empty values",
    prompt: "How do you find customers whose city is empty (NULL)?",
    hint: "NULL can't be compared with an equals sign.",
    options: [
      ["`WHERE city = NULL`", "Comparing with NULL using `=` is never true."],
      ["`WHERE city IS NULL`", "Right. NULL is checked with `IS NULL`."],
      ["`WHERE city = ''`", "Empty text is different from NULL."],
      ["`WHERE city LIKE NULL`", "LIKE is for text patterns, not NULL."],
    ],
  }),
  blank("sql-pola-02", "SELECT name FROM products\nWHERE name [[0]] 'Mie%';", [["LIKE", "like"]], {
    title: "Diawali Mie",
    prompt: "Cari produk yang namanya diawali kata Mie.",
    hint: "Operator untuk mencocokkan pola teks.",
  }, {
    title: "Starts with Mie",
    prompt: "Find products whose name starts with Mie.",
    hint: "The operator for matching a text pattern.",
  }),
  quiz("sql-agregat-01", 2, {
    title: "Rata-rata harga",
    prompt: "Fungsi mana yang menghitung harga rata-rata produk?",
    hint: "Singkatan dari kata Inggris untuk rata-rata.",
    options: [
      ["`SUM(price)`", "SUM menjumlahkan semua harga, belum dibagi."],
      ["`COUNT(price)`", "COUNT menghitung banyaknya baris."],
      ["`AVG(price)`", "Betul. AVG = average, rata-rata."],
      ["`MID(price)`", "Tidak ada fungsi agregat MID untuk rata-rata."],
    ],
  }, {
    title: "Average price",
    prompt: "Which function calculates the average product price?",
    hint: "It's short for the English word.",
    options: [
      ["`SUM(price)`", "SUM adds every price but doesn't divide."],
      ["`COUNT(price)`", "COUNT counts the rows."],
      ["`AVG(price)`", "Right. AVG = average."],
      ["`MID(price)`", "There's no MID aggregate for averages."],
    ],
  }),
  blank("sql-agregat-02", "SELECT [[0]](*) [[1]] total_orders FROM orders;", [["COUNT", "count"], ["AS", "as"]], {
    title: "Hitung pesanan",
    prompt: "Hitung semua baris di orders dan beri nama kolomnya total_orders.",
    hint: "Satu fungsi untuk menghitung baris, satu kata kunci untuk memberi nama.",
  }, {
    title: "Count the orders",
    prompt: "Count every row in orders and name the column total_orders.",
    hint: "One function counts rows, one keyword gives the name.",
  }),
  quiz("sql-group-01", 3, {
    title: "Saring kelompok",
    prompt: "Kamu ingin kategori yang punya lebih dari 3 produk. Syaratnya ditaruh di mana?",
    hint: "Syarat ini memakai hasil COUNT, yang baru ada setelah pengelompokan.",
    options: [
      ["`WHERE COUNT(*) > 3`", "WHERE berjalan sebelum kelompok dibuat, jadi belum ada COUNT."],
      ["`ORDER BY COUNT(*) > 3`", "ORDER BY hanya mengurutkan."],
      ["`LIMIT 3`", "LIMIT memotong jumlah baris hasil, bukan menyaring kelompok."],
      ["`HAVING COUNT(*) > 3`", "Betul. HAVING menyaring kelompok setelah dihitung."],
    ],
  }, {
    title: "Filter the groups",
    prompt: "You want categories with more than 3 products. Where does that condition go?",
    hint: "It uses a COUNT, which only exists after grouping.",
    options: [
      ["`WHERE COUNT(*) > 3`", "WHERE runs before groups exist, so there's no COUNT yet."],
      ["`ORDER BY COUNT(*) > 3`", "ORDER BY only sorts."],
      ["`LIMIT 3`", "LIMIT cuts result rows; it doesn't filter groups."],
      ["`HAVING COUNT(*) > 3`", "Right. HAVING filters groups after they're counted."],
    ],
  }),
  blank("sql-group-02", "SELECT category, SUM(stock)\nFROM products\n[[0]] category;", [["GROUP BY", "group by"]], {
    title: "Stok per kategori",
    prompt: "Jumlahkan stok untuk setiap kategori.",
    hint: "Dua kata yang mengelompokkan baris.",
  }, {
    title: "Stock per category",
    prompt: "Add up the stock for each category.",
    hint: "Two words that group the rows.",
  }),
  quiz("sql-join-01", 0, {
    title: "Pelanggan tanpa pesanan",
    prompt: "Kamu ingin daftar SEMUA pelanggan, termasuk yang belum pernah memesan. JOIN apa yang dipakai dari customers ke orders?",
    hint: "Tabel kiri harus tetap utuh.",
    options: [
      ["`LEFT JOIN`", "Betul. Semua pelanggan tetap muncul; yang tanpa pesanan diisi NULL."],
      ["`INNER JOIN`", "INNER JOIN membuang pelanggan yang tidak punya pesanan."],
      ["`JOIN` biasa", "`JOIN` biasa sama dengan INNER JOIN."],
      ["Tidak perlu JOIN", "Data pesanan ada di tabel lain, jadi perlu disambung."],
    ],
  }, {
    title: "Customers without orders",
    prompt: "You want EVERY customer, including those who never ordered. Which JOIN goes from customers to orders?",
    hint: "The left table must stay whole.",
    options: [
      ["`LEFT JOIN`", "Right. Every customer stays; those without orders get NULL."],
      ["`INNER JOIN`", "INNER JOIN drops customers with no orders."],
      ["A plain `JOIN`", "A plain `JOIN` is the same as INNER JOIN."],
      ["No JOIN needed", "The orders live in another table, so you must connect them."],
    ],
  }),
  blank("sql-join-02", "SELECT c.name, o.quantity\nFROM orders o\nJOIN customers c [[0]] o.customer_id = c.id;", [["ON", "on"]], {
    title: "Syarat sambungan",
    prompt: "Lengkapi kata kunci sebelum syarat yang menyambungkan dua tabel.",
    hint: "Kata pendek yang artinya \"berdasarkan\".",
  }, {
    title: "The join condition",
    prompt: "Fill in the keyword that comes before the condition linking the two tables.",
    hint: "A short word meaning \"based on\".",
  }),
  quiz("sql-ubah-01", 1, {
    title: "UPDATE tanpa WHERE",
    prompt: "Apa yang terjadi pada `UPDATE products SET stock = 0;`?",
    hint: "Tidak ada saringan baris.",
    options: [
      ["Hanya baris pertama berubah", "Tanpa WHERE tidak ada batasan baris."],
      ["Semua produk stoknya jadi 0", "Betul. Tanpa WHERE, semua baris diubah."],
      ["Error karena tidak ada WHERE", "WHERE tidak wajib, justru itu yang berbahaya."],
      ["Tidak ada yang berubah", "Perintahnya valid dan langsung dijalankan."],
    ],
  }, {
    title: "UPDATE without WHERE",
    prompt: "What does `UPDATE products SET stock = 0;` do?",
    hint: "There's no row filter.",
    options: [
      ["Only the first row changes", "Without WHERE nothing limits the rows."],
      ["Every product's stock becomes 0", "Right. Without WHERE, every row changes."],
      ["Error because WHERE is missing", "WHERE is optional, which is exactly the danger."],
      ["Nothing changes", "The statement is valid and runs straight away."],
    ],
  }),
  blank("sql-ubah-02", "[[0]] INTO customers (name, city)\n[[1]] ('Wati', 'Malang');", [["INSERT", "insert"], ["VALUES", "values"]], {
    title: "Pelanggan baru",
    prompt: "Tambahkan pelanggan Wati dari Malang.",
    hint: "Kata kunci untuk memasukkan, lalu kata kunci sebelum daftar nilai.",
  }, {
    title: "New customer",
    prompt: "Add the customer Wati from Malang.",
    hint: "The keyword for adding, then the keyword before the list of values.",
  }),
  quiz("sql-tabel-01", 2, {
    title: "Wajib diisi",
    prompt: "Constraint mana yang membuat kolom tidak boleh kosong?",
    hint: "Kosong di SQL disebut NULL.",
    options: [
      ["`UNIQUE`", "UNIQUE melarang nilai kembar, tapi masih boleh kosong."],
      ["`DEFAULT`", "DEFAULT memberi nilai bawaan, tidak melarang NULL."],
      ["`NOT NULL`", "Betul. NOT NULL menolak baris yang kolomnya kosong."],
      ["`CHECK`", "CHECK memeriksa syarat nilai; untuk wajib diisi ada constraint khusus."],
    ],
  }, {
    title: "Must be filled",
    prompt: "Which constraint stops a column from being empty?",
    hint: "Empty in SQL is called NULL.",
    options: [
      ["`UNIQUE`", "UNIQUE forbids duplicates, but empty is still allowed."],
      ["`DEFAULT`", "DEFAULT gives a starting value; it doesn't forbid NULL."],
      ["`NOT NULL`", "Right. NOT NULL rejects rows with that column empty."],
      ["`CHECK`", "CHECK tests a condition; there's a dedicated constraint for required."],
    ],
  }),
  blank("sql-tabel-02", "[[0]] TABLE tags (\n  id INTEGER [[1]],\n  label TEXT NOT NULL\n);", [["CREATE", "create"], ["PRIMARY KEY", "primary key"]], {
    title: "Tabel tags",
    prompt: "Buat tabel tags dengan id sebagai penanda unik setiap baris.",
    hint: "Kata kunci untuk membuat, lalu dua kata untuk penanda unik.",
  }, {
    title: "The tags table",
    prompt: "Create a tags table with id as the unique tag of each row.",
    hint: "The keyword to create, then two words for the unique tag.",
  }),
  quiz("sql-lanjut-01", 0, {
    title: "Di atas rata-rata",
    prompt: "Query mana yang mencari produk dengan harga di atas rata-rata?",
    hint: "Rata-ratanya harus dihitung dulu di dalam kurung.",
    options: [
      ["`WHERE price > (SELECT AVG(price) FROM products)`", "Betul. Subquery menghitung rata-rata, lalu query luar membandingkan."],
      ["`WHERE price > AVG(price)`", "Fungsi agregat tidak boleh langsung di WHERE."],
      ["`HAVING price > AVG`", "AVG butuh kolom, dan HAVING dipakai untuk kelompok."],
      ["`ORDER BY AVG(price)`", "Ini mengurutkan, tidak menyaring."],
    ],
  }, {
    title: "Above average",
    prompt: "Which query finds products priced above the average?",
    hint: "The average must be calculated first, in brackets.",
    options: [
      ["`WHERE price > (SELECT AVG(price) FROM products)`", "Right. The subquery finds the average; the outer query compares."],
      ["`WHERE price > AVG(price)`", "Aggregates can't go straight into WHERE."],
      ["`HAVING price > AVG`", "AVG needs a column, and HAVING is for groups."],
      ["`ORDER BY AVG(price)`", "That sorts; it doesn't filter."],
    ],
  }),
  blank("sql-lanjut-02", "SELECT name,\n  [[0]] WHEN stock = 0 THEN 'habis' ELSE 'ada' [[1]] AS status\nFROM products;", [["CASE", "case"], ["END", "end"]], {
    title: "Status stok",
    prompt: "Beri label habis atau ada berdasarkan stok.",
    hint: "Kata pembuka dan penutup blok kondisi di SQL.",
  }, {
    title: "Stock status",
    prompt: "Label each product habis (sold out) or ada (available) based on stock.",
    hint: "The opening and closing words of a condition block in SQL.",
  }),
  arrange("sql-group-03", [
    "SELECT category, COUNT(*) AS total",
    "FROM products",
    "WHERE price > 10000",
    "GROUP BY category",
    "HAVING COUNT(*) >= 2",
    "ORDER BY total DESC;",
  ], {
    title: "Urutan klausa",
    prompt: "Susun query yang menghitung produk di atas 10000 per kategori, hanya kategori dengan minimal 2 produk, dari yang terbanyak.",
    hint: "Urutan tulis: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.",
  }, {
    title: "Clause order",
    prompt: "Arrange a query that counts products over 10000 per category, keeping only categories with at least 2 products, most first.",
    hint: "Writing order: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.",
  }),
];
export default pack;

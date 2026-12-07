import { arrange, blank, quiz } from "@/lib/exercise-pack";

// Python course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  // 01 Getting Started
  quiz("python-halo-01", 0, {
    title: "Hasil print",
    prompt: "Apa yang tampil saat `print(3 + 4)` dijalankan?",
    hint: "Tanpa tanda kutip, Python memperlakukan isinya sebagai hitungan.",
    options: [
      ["7", "Betul. Python menghitung dulu, lalu menampilkan hasilnya."],
      ["3 + 4", "Itu terjadi kalau ditulis sebagai teks: `print(\"3 + 4\")`."],
      ["34", "Angka dijumlahkan, bukan disambung."],
      ["Error", "Kode ini valid. `print` boleh berisi hitungan."],
    ],
  }, {
    title: "What print shows",
    prompt: "What is shown when `print(3 + 4)` runs?",
    hint: "Without quotes, Python treats it as a calculation.",
    options: [
      ["7", "Right. Python calculates first, then prints the result."],
      ["3 + 4", "That only happens when it's text: `print(\"3 + 4\")`."],
      ["34", "Numbers are added, not joined."],
      ["Error", "This code is valid. `print` can hold a calculation."],
    ],
  }),
  blank("python-halo-02", `[[0]] greeting for the user\n[[1]]("Halo")`, [["#"], ["print"]], {
    title: "Komentar dan print",
    prompt: "Lengkapi kode: baris pertama adalah komentar, baris kedua menampilkan teks Halo.",
    hint: "Komentar diawali satu simbol. Fungsi untuk menampilkan sudah kamu pakai di materi ini.",
    explain: "`#` membuat komentar, dan `print` menampilkan teks ke layar.",
  }, {
    title: "Comment and print",
    prompt: "Complete the code: the first line is a comment, the second shows the text Halo.",
    hint: "Comments start with one symbol. You already used the function that shows things.",
    explain: "`#` starts a comment, and `print` shows text on screen.",
  }),
  quiz("python-halo-03", 2, {
    title: "Indentasi",
    prompt: "Kode `if 5 > 2:` lalu baris berikutnya `print(\"Ya\")` tanpa spasi di depan. Apa yang terjadi?",
    hint: "Isi sebuah blok di Python harus menjorok ke dalam.",
    options: [
      ["Tampil Ya", "Python tidak sampai menjalankannya karena penulisannya salah."],
      ["Tidak tampil apa-apa", "Python tidak diam saja, ia melapor kesalahan."],
      ["Muncul IndentationError", "Betul. Python menunggu baris yang menjorok setelah titik dua."],
      ["Tampil True", "`print(\"Ya\")` tidak menampilkan True."],
    ],
  }, {
    title: "Indentation",
    prompt: "The code `if 5 > 2:` is followed by `print(\"Ya\")` with no spaces in front. What happens?",
    hint: "A block's body in Python must be indented.",
    options: [
      ["Ya is shown", "Python never gets that far because the code is written wrong."],
      ["Nothing is shown", "Python doesn't stay silent, it reports a mistake."],
      ["An IndentationError appears", "Right. Python expects an indented line after the colon."],
      ["True is shown", "`print(\"Ya\")` doesn't show True."],
    ],
  }),
  quiz("python-input-01", 1, {
    title: "Tipe hasil input",
    prompt: "Pengguna mengetik `25` saat `x = input()`. Apa tipe `x`?",
    hint: "Ingat aturan nomor satu tentang `input()`.",
    options: [
      ["int", "Tidak otomatis. Kamu harus mengubahnya sendiri dengan `int()`."],
      ["str (teks)", "Betul. `input()` selalu mengembalikan teks."],
      ["float", "Tidak. Python tidak menebak tipe angka dari ketikan."],
      ["bool", "`input()` tidak pernah mengembalikan True atau False."],
    ],
  }, {
    title: "Type of input",
    prompt: "The user types `25` for `x = input()`. What type is `x`?",
    hint: "Remember rule number one about `input()`.",
    options: [
      ["int", "Not automatically. You have to convert it with `int()`."],
      ["str (text)", "Right. `input()` always returns text."],
      ["float", "No. Python doesn't guess a number type from typing."],
      ["bool", "`input()` never returns True or False."],
    ],
  }),
  blank("python-input-02", `qty = [[0]](input("Jumlah: "))\nprint(qty * 2)`, [["int"]], {
    title: "Ubah jadi angka",
    prompt: "Supaya `qty * 2` menghasilkan angka yang benar, ubah hasil `input()` menjadi bilangan bulat.",
    hint: "Nama fungsinya sama dengan nama tipe bilangan bulat.",
    explain: "`int()` mengubah teks seperti \"3\" menjadi angka 3, jadi hasilnya 6, bukan 33.",
  }, {
    title: "Make it a number",
    prompt: "So that `qty * 2` gives the right number, convert the result of `input()` into a whole number.",
    hint: "The function has the same name as the whole-number type.",
    explain: "`int()` turns text like \"3\" into the number 3, so the result is 6, not 33.",
  }),
  arrange("python-input-03", [
    "# ask for the name and age",
    "name = input(\"Nama: \")",
    "age = int(input(\"Umur: \"))",
    "next_year = age + 1",
    "print(\"Halo,\", name)",
    "print(\"Tahun depan umurmu\", next_year)",
  ], {
    title: "Program sapaan",
    prompt: "Susun program yang menanyakan nama dan umur, lalu menyapa dan menyebut umur tahun depan.",
    hint: "Variabel harus diisi dulu sebelum dipakai.",
    explain: "Tanya dulu, ubah umur jadi angka, hitung, baru tampilkan.",
  }, {
    title: "Greeting program",
    prompt: "Arrange a program that asks for a name and age, then greets the user and states next year's age.",
    hint: "A variable must be filled before it's used.",
    explain: "Ask first, convert the age to a number, calculate, then print.",
  }),
  // 02 Variables & Types
  quiz("python-var-01", 2, {
    title: "Nama variabel",
    prompt: "Nama variabel mana yang valid di Python?",
    hint: "Ingat larangannya: diawali angka, ada spasi atau strip, dan kata kunci.",
    options: [
      ["2nilai", "Nama variabel tidak boleh diawali angka."],
      ["total-harga", "Tanda strip dibaca sebagai pengurangan. Pakai garis bawah."],
      ["total_harga", "Betul. Huruf, angka (bukan di awal), dan garis bawah boleh."],
      ["class", "`class` adalah kata kunci Python."],
    ],
  }, {
    title: "Variable names",
    prompt: "Which variable name is valid in Python?",
    hint: "Remember the no-gos: a starting digit, spaces or dashes, and keywords.",
    options: [
      ["2nilai", "A variable name can't start with a digit."],
      ["total-harga", "A dash is read as minus. Use an underscore."],
      ["total_harga", "Right. Letters, digits (not first) and underscores are fine."],
      ["class", "`class` is a Python keyword."],
    ],
  }),
  quiz("python-var-02", 1, {
    title: "Isi kotak terakhir",
    prompt: "Setelah `stock = 10`, lalu `stock = stock - 4`, lalu `stock = stock * 2`, berapa isi `stock`?",
    hint: "Jalankan baris satu per satu. Hitung sisi kanan dulu, baru simpan.",
    options: [
      ["10", "Itu isi awal. Kotaknya diisi ulang dua kali setelahnya."],
      ["12", "Betul. 10 - 4 = 6, lalu 6 × 2 = 12."],
      ["16", "Urutannya penting: kurangi dulu, baru kali."],
      ["6", "Itu isi setelah baris kedua saja."],
    ],
  }, {
    title: "Final contents",
    prompt: "After `stock = 10`, then `stock = stock - 4`, then `stock = stock * 2`, what does `stock` hold?",
    hint: "Run the lines one by one. Work out the right side first, then store it.",
    options: [
      ["10", "That's the starting value. The box is refilled twice after that."],
      ["12", "Right. 10 - 4 = 6, then 6 × 2 = 12."],
      ["16", "Order matters: subtract first, then multiply."],
      ["6", "That's only the value after the second line."],
    ],
  }),
  blank("python-var-03", `a = "kopi"\nb = "teh"\na, b = [[0]], [[1]]\nprint(a, b)  # teh kopi`, [["b"], ["a"]], {
    title: "Tukar isi",
    prompt: "Tukar isi `a` dan `b` dalam satu baris sehingga tampil `teh kopi`.",
    hint: "Sisi kanan dihitung dulu dengan nilai lama, lalu dibagikan ke kiri.",
    explain: "`a, b = b, a` mengambil kedua nilai lama lebih dulu, lalu menyimpannya terbalik.",
  }, {
    title: "Swap them",
    prompt: "Swap the values of `a` and `b` in one line so `teh kopi` is printed.",
    hint: "The right side is evaluated first with the old values, then handed out to the left.",
    explain: "`a, b = b, a` grabs both old values first, then stores them the other way round.",
  }),
  quiz("python-tipe-01", 3, {
    title: "Tipe sebuah nilai",
    prompt: "Apa hasil `type(\"3.14\")`?",
    hint: "Lihat baik-baik tanda kutipnya.",
    options: [
      ["float", "Isinya memang mirip desimal, tapi ia diapit kutip."],
      ["int", "Bukan bilangan bulat, dan bukan angka sama sekali."],
      ["bool", "Bool hanya True atau False."],
      ["str", "Betul. Apa pun di dalam kutip adalah teks."],
    ],
  }, {
    title: "A value's type",
    prompt: "What does `type(\"3.14\")` return?",
    hint: "Look closely at the quotes.",
    options: [
      ["float", "It does look like a decimal, but it's inside quotes."],
      ["int", "It's not a whole number, nor a number at all."],
      ["bool", "A bool is only True or False."],
      ["str", "Right. Anything inside quotes is text."],
    ],
  }),
  quiz("python-tipe-02", 0, {
    title: "Memotong desimal",
    prompt: "Apa hasil `print(int(7.9))`?",
    hint: "`int()` tidak membulatkan.",
    options: [
      ["7", "Betul. `int()` membuang bagian desimal begitu saja."],
      ["8", "Itu hasil membulatkan. `int()` hanya memotong."],
      ["7.9", "`int()` selalu menghasilkan bilangan bulat."],
      ["ValueError", "Mengubah float ke int itu boleh. ValueError muncul untuk teks seperti \"7.9\"."],
    ],
  }, {
    title: "Cutting decimals",
    prompt: "What does `print(int(7.9))` show?",
    hint: "`int()` doesn't round.",
    options: [
      ["7", "Right. `int()` just drops the decimal part."],
      ["8", "That would be rounding. `int()` only cuts."],
      ["7.9", "`int()` always gives a whole number."],
      ["ValueError", "Converting a float to int is fine. ValueError is for text like \"7.9\"."],
    ],
  }),
  blank("python-tipe-03", `total = 30000\nprint("Total: Rp" + [[0]](total))`, [["str"]], {
    title: "Sambung angka dan teks",
    prompt: "Lengkapi supaya angka `total` bisa disambung dengan teks tanpa error.",
    hint: "Ubah angkanya menjadi teks lebih dulu.",
    explain: "`str(total)` mengubah 30000 menjadi \"30000\", jadi kedua sisi `+` sama-sama teks.",
  }, {
    title: "Join a number and text",
    prompt: "Complete it so the number `total` can join the text without an error.",
    hint: "Turn the number into text first.",
    explain: "`str(total)` turns 30000 into \"30000\", so both sides of `+` are text.",
  }),
  // 03 Numbers & Math
  quiz("python-aritmetika-01", 1, {
    title: "Sisa bagi",
    prompt: "Berapa hasil `17 % 5`?",
    hint: "`%` bukan persen. Bagi dulu, lalu lihat sisanya.",
    options: [
      ["3.4", "Itu hasil `17 / 5`."],
      ["2", "Betul. 17 = 5 × 3 + 2, jadi sisanya 2."],
      ["3", "Itu hasil `17 // 5`, bagian bulatnya."],
      ["0.17", "`%` bukan persen."],
    ],
  }, {
    title: "Remainder",
    prompt: "What is `17 % 5`?",
    hint: "`%` isn't percent. Divide, then look at what's left.",
    options: [
      ["3.4", "That's `17 / 5`."],
      ["2", "Right. 17 = 5 × 3 + 2, so 2 is left."],
      ["3", "That's `17 // 5`, the whole part."],
      ["0.17", "`%` isn't percent."],
    ],
  }),
  quiz("python-aritmetika-02", 3, {
    title: "Urutan pengerjaan",
    prompt: "Apa hasil `print(2 + 3 * 2 ** 2)`?",
    hint: "Pangkat dulu, lalu kali, baru tambah.",
    options: [
      ["100", "Itu kalau dikerjakan dari kiri ke kanan begitu saja."],
      ["20", "Itu `(2 + 3) * 2 ** 2`. Tidak ada kurung di soal."],
      ["38", "Pangkatnya hanya untuk 2, bukan 3 × 2."],
      ["14", "Betul. 2 ** 2 = 4, lalu 3 × 4 = 12, lalu 2 + 12 = 14."],
    ],
  }, {
    title: "Order of operations",
    prompt: "What does `print(2 + 3 * 2 ** 2)` show?",
    hint: "Power first, then multiply, then add.",
    options: [
      ["100", "That's working strictly left to right."],
      ["20", "That's `(2 + 3) * 2 ** 2`. There are no brackets here."],
      ["38", "The power applies only to 2, not to 3 × 2."],
      ["14", "Right. 2 ** 2 = 4, then 3 × 4 = 12, then 2 + 12 = 14."],
    ],
  }),
  blank("python-aritmetika-03", `minutes = 135\nhours = minutes [[0]] 60\nrest = minutes [[1]] 60\nprint(hours, "jam", rest, "menit")  # 2 jam 15 menit`, [["//"], ["%"]], {
    title: "Menit ke jam",
    prompt: "Ubah 135 menit menjadi jam dan sisa menit.",
    hint: "Jam adalah bagian bulat, menit adalah sisanya.",
    explain: "`135 // 60` = 2 jam penuh, dan `135 % 60` = 15 menit sisanya.",
  }, {
    title: "Minutes to hours",
    prompt: "Turn 135 minutes into hours and leftover minutes.",
    hint: "Hours are the whole part, minutes are what's left.",
    explain: "`135 // 60` = 2 full hours, and `135 % 60` = 15 minutes left.",
  }),
  blank("python-penugasan-01", `points = 10\npoints [[0]] 5  # now 15\nprint(points)`, [["+="]], {
    title: "Tambah ke isi",
    prompt: "Tambahkan 5 ke `points` memakai operator penugasan singkat.",
    hint: "Operator tambah diikuti tanda sama dengan.",
    explain: "`points += 5` sama dengan `points = points + 5`.",
  }, {
    title: "Add to it",
    prompt: "Add 5 to `points` using a shorthand assignment operator.",
    hint: "The plus operator followed by an equals sign.",
    explain: "`points += 5` is the same as `points = points + 5`.",
  }),
  quiz("python-penugasan-02", 0, {
    title: "Mobil yang dibutuhkan",
    prompt: "30 orang, satu mobil muat 8. Ekspresi mana yang memberi jumlah mobil yang cukup?",
    hint: "Tidak boleh ada yang tertinggal, jadi bulatkan ke atas.",
    options: [
      ["`math.ceil(30 / 8)`", "Betul. 3.75 dibulatkan ke atas menjadi 4 mobil."],
      ["`math.floor(30 / 8)`", "Itu 3 mobil, dan 6 orang tertinggal."],
      ["`30 // 8`", "Itu juga 3. Bagi bulat membuang sisanya."],
      ["`round(30 / 8, 2)`", "Itu 3.75. Tidak ada 0.75 mobil."],
    ],
  }, {
    title: "Cars needed",
    prompt: "30 people, one car seats 8. Which expression gives enough cars?",
    hint: "Nobody can be left behind, so round up.",
    options: [
      ["`math.ceil(30 / 8)`", "Right. 3.75 rounded up is 4 cars."],
      ["`math.floor(30 / 8)`", "That's 3 cars, and 6 people are left behind."],
      ["`30 // 8`", "Also 3. Floor division drops the remainder."],
      ["`round(30 / 8, 2)`", "That's 3.75. There's no such thing as 0.75 of a car."],
    ],
  }),
  arrange("python-penugasan-03", [
    "import math",
    "price = 85000",
    "discount = price * 15 / 100",
    "price -= discount",
    "price = math.ceil(price)",
    "print(\"Bayar: Rp\", price)",
  ], {
    title: "Hitung harga diskon",
    prompt: "Susun program yang menghitung harga setelah diskon 15%, membulatkannya ke atas, lalu menampilkannya.",
    hint: "Modul diimpor paling atas. Diskon dihitung sebelum dikurangkan.",
    explain: "Import, simpan harga, hitung diskon, kurangi, bulatkan, tampilkan.",
  }, {
    title: "Work out a discounted price",
    prompt: "Arrange a program that works out the price after a 15% discount, rounds it up, then prints it.",
    hint: "Modules are imported at the top. The discount is worked out before it's subtracted.",
    explain: "Import, store the price, work out the discount, subtract, round, print.",
  }),
  // 04 Strings
  quiz("python-string-01", 3, {
    title: "Huruf terakhir",
    prompt: "`city = \"Bandung\"`. Ekspresi mana yang menghasilkan huruf `g`?",
    hint: "Indeks dimulai dari 0, dan indeks negatif menghitung dari belakang.",
    options: [
      ["`city[7]`", "Bandung punya 7 huruf, jadi indeks terakhirnya 6. Ini IndexError."],
      ["`city[1]`", "Itu huruf kedua, `a`."],
      ["`city[0]`", "Itu huruf pertama, `B`."],
      ["`city[-1]`", "Betul. `-1` selalu menunjuk huruf terakhir."],
    ],
  }, {
    title: "Last letter",
    prompt: "`city = \"Bandung\"`. Which expression gives the letter `g`?",
    hint: "Indexes start at 0, and negative ones count from the back.",
    options: [
      ["`city[7]`", "Bandung has 7 letters, so the last index is 6. This is an IndexError."],
      ["`city[1]`", "That's the second letter, `a`."],
      ["`city[0]`", "That's the first letter, `B`."],
      ["`city[-1]`", "Right. `-1` always points to the last letter."],
    ],
  }),
  quiz("python-string-02", 1, {
    title: "Hasil slicing",
    prompt: "Apa hasil `\"python\"[1:4]`?",
    hint: "Mulai dari indeks 1, berhenti sebelum indeks 4.",
    options: [
      ["`pyth`", "Itu `[0:4]`. Indeks 0 tidak ikut."],
      ["`yth`", "Betul. Indeks 1, 2, 3: y, t, h."],
      ["`ytho`", "Indeks 4 tidak ikut."],
      ["`yt`", "Masih kurang satu. Panjangnya 4 - 1 = 3."],
    ],
  }, {
    title: "Slice result",
    prompt: "What is `\"python\"[1:4]`?",
    hint: "Start at index 1, stop just before index 4.",
    options: [
      ["`pyth`", "That's `[0:4]`. Index 0 isn't included."],
      ["`yth`", "Right. Indexes 1, 2, 3: y, t, h."],
      ["`ytho`", "Index 4 isn't included."],
      ["`yt`", "One short. The length is 4 - 1 = 3."],
    ],
  }),
  blank("python-string-03", `phone = "081234567890"\nprint("****" + phone[[[0]]])  # ****7890`, [["-4:"]], {
    title: "Sembunyikan nomor",
    prompt: "Ambil 4 angka terakhir nomor HP dengan slicing.",
    hint: "Mulai dari indeks negatif, dan kosongkan bagian akhir.",
    explain: "`phone[-4:]` mulai dari 4 karakter terakhir dan berjalan sampai habis.",
  }, {
    title: "Hide the number",
    prompt: "Take the last 4 digits of the phone number with a slice.",
    hint: "Start at a negative index and leave the end empty.",
    explain: "`phone[-4:]` starts 4 characters from the end and runs to the finish.",
  }),
  quiz("python-strmethod-01", 2, {
    title: "Method tidak mengubah aslinya",
    prompt: "`name = \" rani \"` lalu `name.strip()` lalu `print(len(name))`. Apa yang tampil?",
    hint: "Apakah hasil `strip()` disimpan?",
    options: [
      ["4", "Itu panjang `\"rani\"`, tapi hasil strip tidak disimpan."],
      ["0", "String-nya tidak kosong."],
      ["6", "Betul. Hasil `strip()` dibuang, jadi `name` masih berisi spasi: panjangnya 6."],
      ["Error", "Kode ini valid."],
    ],
  }, {
    title: "Methods don't change the original",
    prompt: "`name = \" rani \"`, then `name.strip()`, then `print(len(name))`. What is shown?",
    hint: "Is the result of `strip()` stored?",
    options: [
      ["4", "That's the length of `\"rani\"`, but the stripped result isn't stored."],
      ["0", "The string isn't empty."],
      ["6", "Right. The result of `strip()` is thrown away, so `name` still has its spaces: length 6."],
      ["Error", "This code is valid."],
    ],
  }),
  blank("python-strmethod-02", `line = "Rani,17,Bandung"\nparts = line.[[0]](",")\nprint(parts[2])  # Bandung`, [["split"]], {
    title: "Pecah di koma",
    prompt: "Pecah teks di setiap koma supaya bagian ketiganya bisa diambil.",
    hint: "Method ini mengubah string menjadi list.",
    explain: "`split(\",\")` memotong teks di setiap koma menjadi `['Rani', '17', 'Bandung']`.",
  }, {
    title: "Split at commas",
    prompt: "Split the text at every comma so the third part can be taken.",
    hint: "This method turns a string into a list.",
    explain: "`split(\",\")` cuts the text at each comma into `['Rani', '17', 'Bandung']`.",
  }),
  arrange("python-strmethod-03", [
    "raw_email = \"  Budi@Mail.COM \"",
    "email = raw_email.strip()",
    "email = email.lower()",
    "username = email.split(\"@\")[0]",
    "print(username)",
  ], {
    title: "Ambil username",
    prompt: "Susun kode yang merapikan email (buang spasi, huruf kecil), lalu mengambil bagian sebelum `@`.",
    hint: "Rapikan dulu, baru pecah.",
    explain: "strip, lalu lower, lalu split di `@` dan ambil bagian 0. Hasilnya `budi`.",
  }, {
    title: "Get the username",
    prompt: "Arrange code that tidies an email (remove spaces, lowercase), then takes the part before `@`.",
    hint: "Tidy first, then split.",
    explain: "strip, then lower, then split at `@` and take part 0. The result is `budi`.",
  }),
  quiz("python-fstring-01", 0, {
    title: "Lupa huruf f",
    prompt: "`name = \"Rani\"` lalu `print(\"Halo {name}\")`. Apa yang tampil?",
    hint: "Perhatikan apa yang ada di depan tanda kutip.",
    options: [
      ["`Halo {name}`", "Betul. Tanpa `f`, kurung kurawal hanyalah teks biasa."],
      ["`Halo Rani`", "Itu terjadi kalau ditulis `f\"Halo {name}\"`."],
      ["`Halo name`", "Kurung kurawalnya tidak hilang."],
      ["NameError", "Tidak ada error. Teksnya ditampilkan apa adanya."],
    ],
  }, {
    title: "Missing f",
    prompt: "`name = \"Rani\"`, then `print(\"Halo {name}\")`. What is shown?",
    hint: "Look at what sits before the quote.",
    options: [
      ["`Halo {name}`", "Right. Without the `f`, the braces are just text."],
      ["`Halo Rani`", "That happens with `f\"Halo {name}\"`."],
      ["`Halo name`", "The braces don't disappear."],
      ["NameError", "No error. The text is printed as is."],
    ],
  }),
  blank("python-fstring-02", `price = 12500.5\nprint(f"Rp{price[[0]]}")  # Rp12500.50`, [[":.2f"]], {
    title: "Dua angka desimal",
    prompt: "Tampilkan harga dengan tepat dua angka di belakang koma.",
    hint: "Titik dua, titik, angka, lalu huruf untuk float.",
    explain: "`:.2f` memformat angka sebagai desimal dengan dua angka di belakang koma.",
  }, {
    title: "Two decimals",
    prompt: "Show the price with exactly two decimal places.",
    hint: "Colon, dot, a number, then the letter for float.",
    explain: "`:.2f` formats a number as a decimal with two places.",
  }),
  quiz("python-fstring-03", 2, {
    title: "Pemisah ribuan",
    prompt: "Apa hasil `f\"{2500000:,}\"`?",
    hint: "Kode `:,` menambahkan pemisah ribuan gaya Inggris.",
    options: [
      ["`2.500.000`", "Python memakai koma, bukan titik. Perlu `replace` untuk gaya Indonesia."],
      ["`2500000`", "Kode `:,` menambahkan pemisah."],
      ["`2,500,000`", "Betul. Koma setiap tiga angka."],
      ["`2,500,000.00`", "Tidak ada desimal yang ditambahkan."],
    ],
  }, {
    title: "Thousands separator",
    prompt: "What is `f\"{2500000:,}\"`?",
    hint: "The `:,` code adds English-style thousands separators.",
    options: [
      ["`2.500.000`", "Python uses commas, not dots. You'd need `replace` for Indonesian style."],
      ["`2500000`", "The `:,` code adds separators."],
      ["`2,500,000`", "Right. A comma every three digits."],
      ["`2,500,000.00`", "No decimals are added."],
    ],
  }),
  // 05 Conditionals
  quiz("python-bool-01", 1, {
    title: "Sama dengan",
    prompt: "Mana yang bertanya \"apakah `age` sama dengan 17?\"",
    hint: "Satu tanda sama dengan mengisi, dua tanda bertanya.",
    options: [
      ["`age = 17`", "Ini mengisi `age` dengan 17, bukan bertanya."],
      ["`age == 17`", "Betul. `==` membandingkan dan menghasilkan True atau False."],
      ["`age === 17`", "Tiga tanda sama dengan bukan Python."],
      ["`age is 17`", "`is` mengecek apakah objeknya sama persis, bukan nilainya. Jangan dipakai untuk angka."],
    ],
  }, {
    title: "Equal to",
    prompt: "Which one asks \"is `age` equal to 17?\"",
    hint: "One equals sign stores, two ask.",
    options: [
      ["`age = 17`", "This stores 17 in `age`; it doesn't ask."],
      ["`age == 17`", "Right. `==` compares and gives True or False."],
      ["`age === 17`", "Triple equals isn't Python."],
      ["`age is 17`", "`is` checks for the very same object, not the value. Don't use it for numbers."],
    ],
  }),
  quiz("python-bool-02", 3, {
    title: "And dan or",
    prompt: "`has_ticket = False` dan `age = 20`. Apa hasil `has_ticket and age >= 17 or age > 60`?",
    hint: "`and` dikerjakan sebelum `or`.",
    options: [
      ["True", "Coba hitung bagian `and` dulu."],
      ["Error", "Ekspresinya valid."],
      ["None", "Perbandingan selalu menghasilkan True atau False."],
      ["False", "Betul. `False and True` = False, lalu `False or False` = False."],
    ],
  }, {
    title: "And and or",
    prompt: "`has_ticket = False` and `age = 20`. What is `has_ticket and age >= 17 or age > 60`?",
    hint: "`and` is evaluated before `or`.",
    options: [
      ["True", "Work out the `and` part first."],
      ["Error", "The expression is valid."],
      ["None", "Comparisons always give True or False."],
      ["False", "Right. `False and True` = False, then `False or False` = False."],
    ],
  }),
  blank("python-bool-03", `day = "Minggu"\nis_weekend = day == "Sabtu" [[0]] day == "Minggu"\nprint(is_weekend)  # True`, [["or"]], {
    title: "Akhir pekan",
    prompt: "Lengkapi supaya `is_weekend` True kalau harinya Sabtu atau Minggu.",
    hint: "Cukup salah satu syarat yang benar.",
    explain: "`or` bernilai True kalau minimal satu sisi True.",
  }, {
    title: "Weekend",
    prompt: "Complete it so `is_weekend` is True when the day is Sabtu or Minggu.",
    hint: "One true condition is enough.",
    explain: "`or` is True when at least one side is True.",
  }),
  blank("python-if-01", `if temp > 30[[0]]\n    print("Panas")\n[[1]]:\n    print("Sejuk")`, [[":"], ["else"]], {
    title: "Lengkapi if",
    prompt: "Lengkapi tanda dan kata kunci yang hilang.",
    hint: "Setiap baris syarat diakhiri simbol yang sama. Jalan lainnya punya kata kunci sendiri.",
    explain: "Baris `if` diakhiri `:`, dan `else:` menangkap semua kasus lainnya.",
  }, {
    title: "Complete the if",
    prompt: "Fill in the missing symbol and keyword.",
    hint: "Every condition line ends with the same symbol. The other path has its own keyword.",
    explain: "The `if` line ends with `:`, and `else:` catches every other case.",
  }),
  quiz("python-if-02", 2, {
    title: "Urutan elif",
    prompt: "`score = 95`. Kode: `if score >= 70: print(\"C\")`, lalu `elif score >= 90: print(\"A\")`. Apa yang tampil?",
    hint: "Python berhenti di syarat pertama yang True.",
    options: [
      ["A", "Syarat `>= 90` tidak pernah dicek karena syarat pertama sudah True."],
      ["A lalu C", "Hanya satu jalan yang diambil."],
      ["C", "Betul. 95 >= 70 sudah True, jadi elif dilewati. Urutannya salah."],
      ["Tidak tampil apa-apa", "Syarat pertama True, jadi pasti ada yang tampil."],
    ],
  }, {
    title: "Elif order",
    prompt: "`score = 95`. Code: `if score >= 70: print(\"C\")`, then `elif score >= 90: print(\"A\")`. What is shown?",
    hint: "Python stops at the first True condition.",
    options: [
      ["A", "The `>= 90` check never runs because the first one is already True."],
      ["A then C", "Only one path is taken."],
      ["C", "Right. 95 >= 70 is already True, so elif is skipped. The order is wrong."],
      ["Nothing", "The first condition is True, so something is printed."],
    ],
  }),
  arrange("python-if-03", [
    "score = 82",
    "if score >= 90:",
    "    grade = \"A\"",
    "elif score >= 80:",
    "    grade = \"B\"",
    "else:",
    "    grade = \"C\"",
    "print(grade)",
  ], {
    title: "Tentukan grade",
    prompt: "Susun program yang memberi grade A (90+), B (80+), atau C (lainnya), lalu menampilkannya.",
    hint: "Syarat paling ketat di atas. Perhatikan indentasi isi blok.",
    explain: "if, elif, else berurutan dari yang paling ketat. Hasilnya B.",
  }, {
    title: "Work out the grade",
    prompt: "Arrange a program that gives grade A (90+), B (80+) or C (otherwise), then prints it.",
    hint: "Strictest condition on top. Watch the block indentation.",
    explain: "if, elif, else from strictest down. The result is B.",
  }),
  // 06 Loops
  quiz("python-for-01", 2, {
    title: "Isi range",
    prompt: "Angka apa saja yang dihasilkan `range(2, 7, 2)`?",
    hint: "Mulai dari 2, lompat 2, berhenti sebelum 7.",
    options: [
      ["2, 4, 6, 8", "8 sudah melewati batas akhir 7."],
      ["2, 3, 4, 5, 6", "Itu tanpa langkah 2."],
      ["2, 4, 6", "Betul. 2, lalu 4, lalu 6. Angka 8 sudah lewat batas."],
      ["2, 4, 6, 7", "Langkahnya selalu 2, dan 7 tidak ikut."],
    ],
  }, {
    title: "What range gives",
    prompt: "Which numbers does `range(2, 7, 2)` produce?",
    hint: "Start at 2, jump by 2, stop before 7.",
    options: [
      ["2, 4, 6, 8", "8 is past the end limit of 7."],
      ["2, 3, 4, 5, 6", "That's without the step of 2."],
      ["2, 4, 6", "Right. 2, then 4, then 6. 8 is past the limit."],
      ["2, 4, 6, 7", "The step is always 2, and 7 isn't included."],
    ],
  }),
  blank("python-for-02", `total = 0\nfor n in [[0]](1, 6):\n    total [[1]] n\nprint(total)  # 15`, [["range"], ["+="]], {
    title: "Jumlah 1 sampai 5",
    prompt: "Lengkapi supaya program menjumlah angka 1 sampai 5.",
    hint: "Butuh fungsi penghasil deretan angka dan operator penugasan singkat untuk menambah.",
    explain: "`range(1, 6)` memberi 1 sampai 5, dan `total += n` menambahkannya satu per satu: 15.",
  }, {
    title: "Sum of 1 to 5",
    prompt: "Complete it so the program adds up 1 to 5.",
    hint: "You need the number-sequence function and the shorthand add operator.",
    explain: "`range(1, 6)` gives 1 to 5, and `total += n` adds them one by one: 15.",
  }),
  arrange("python-for-03", [
    "number = 7",
    "for i in range(1, 11):",
    "    result = number * i",
    "    print(f\"{number} x {i} = {result}\")",
    "print(\"Selesai\")",
  ], {
    title: "Tabel perkalian",
    prompt: "Susun program yang menampilkan tabel perkalian 7 dari 1 sampai 10, lalu menulis Selesai sekali di akhir.",
    hint: "Yang diulang menjorok. Selesai hanya tampil sekali.",
    explain: "Dua baris di dalam `for` diulang 10 kali, sedangkan `print(\"Selesai\")` berada di luar.",
  }, {
    title: "Times table",
    prompt: "Arrange a program that prints the 7 times table from 1 to 10, then prints Selesai once at the end.",
    hint: "Repeated lines are indented. Selesai appears only once.",
    explain: "The two lines inside `for` repeat 10 times, while `print(\"Selesai\")` sits outside.",
  }),
  quiz("python-while-01", 0, {
    title: "Perulangan tanpa akhir",
    prompt: "`n = 5`, lalu `while n > 0: print(n)`. Kenapa tidak pernah berhenti?",
    hint: "Apa yang membuat syaratnya suatu saat False?",
    options: [
      ["Tidak ada `n -= 1` di dalam blok", "Betul. `n` tetap 5 selamanya, jadi syaratnya selalu True."],
      ["Syaratnya harus `n >= 0`", "Itu tetap tidak berhenti tanpa perubahan `n`."],
      ["`while` tidak boleh dipakai dengan angka", "Boleh. Masalahnya tidak ada perubahan."],
      ["`print` harus di luar blok", "Memindahkan `print` tidak membuat syaratnya berubah."],
    ],
  }, {
    title: "Infinite loop",
    prompt: "`n = 5`, then `while n > 0: print(n)`. Why does it never stop?",
    hint: "What would eventually make the condition False?",
    options: [
      ["There's no `n -= 1` in the block", "Right. `n` stays 5 forever, so the condition is always True."],
      ["The condition should be `n >= 0`", "It still wouldn't stop without changing `n`."],
      ["`while` can't be used with numbers", "It can. The problem is nothing changes."],
      ["`print` must be outside the block", "Moving `print` doesn't change the condition."],
    ],
  }),
  quiz("python-while-02", 1, {
    title: "Berapa minggu",
    prompt: "`s = 0`, `w = 0`, lalu `while s < 100: s += 30; w += 1`. Berapa `w` di akhir?",
    hint: "Ikuti `s`: 30, 60, 90, ... kapan ia tidak lagi kurang dari 100?",
    options: [
      ["3", "Setelah 3 minggu `s` = 90, masih kurang dari 100."],
      ["4", "Betul. 30, 60, 90, 120. Setelah putaran ke-4, `s` tidak lagi < 100."],
      ["100", "`w` menghitung putaran, bukan uang."],
      ["5", "Perulangan sudah berhenti saat `s` = 120."],
    ],
  }, {
    title: "How many weeks",
    prompt: "`s = 0`, `w = 0`, then `while s < 100: s += 30; w += 1`. What is `w` at the end?",
    hint: "Follow `s`: 30, 60, 90, ... when is it no longer below 100?",
    options: [
      ["3", "After 3 weeks `s` = 90, still below 100."],
      ["4", "Right. 30, 60, 90, 120. After round 4, `s` is no longer < 100."],
      ["100", "`w` counts rounds, not money."],
      ["5", "The loop already stopped when `s` = 120."],
    ],
  }),
  blank("python-while-03", `count = 10\n[[0]] count > 0:\n    print(count)\n    count [[1]] 1\nprint("Meluncur!")`, [["while"], ["-="]], {
    title: "Hitung mundur",
    prompt: "Lengkapi hitung mundur dari 10 sampai 1 dengan while.",
    hint: "Kata kunci perulangan bersyarat, lalu kurangi `count` setiap putaran.",
    explain: "`while count > 0:` mengulang selama masih positif, dan `count -= 1` memastikan perulangan berhenti.",
  }, {
    title: "Countdown",
    prompt: "Complete a countdown from 10 to 1 with while.",
    hint: "The conditional loop keyword, then decrease `count` each round.",
    explain: "`while count > 0:` repeats while it's positive, and `count -= 1` makes sure the loop ends.",
  }),
  quiz("python-break-01", 3, {
    title: "Break atau continue",
    prompt: "Kamu menjumlah harga, tapi ingin melewati barang yang harganya 0 dan tetap memproses sisanya. Pakai apa?",
    hint: "Kamu tidak ingin berhenti, hanya melompati satu.",
    options: [
      ["`break`", "`break` menghentikan seluruh perulangan, jadi barang sesudahnya tidak dihitung."],
      ["`pass`", "`pass` tidak melompati apa pun, baris berikutnya tetap jalan."],
      ["`stop`", "`stop` bukan kata kunci Python."],
      ["`continue`", "Betul. `continue` melewati putaran ini dan lanjut ke barang berikutnya."],
    ],
  }, {
    title: "Break or continue",
    prompt: "You're adding up prices but want to skip items priced 0 and keep processing the rest. Which do you use?",
    hint: "You don't want to stop, just skip one.",
    options: [
      ["`break`", "`break` stops the whole loop, so later items aren't counted."],
      ["`pass`", "`pass` doesn't skip anything; the next line still runs."],
      ["`stop`", "`stop` isn't a Python keyword."],
      ["`continue`", "Right. `continue` skips this round and moves to the next item."],
    ],
  }),
  quiz("python-break-02", 1, {
    title: "Hasil break",
    prompt: "Apa yang tampil? `for n in range(1, 10):` lalu `if n == 3: break` lalu `print(n)` (di dalam for).",
    hint: "`print` ada setelah `if`. Apa yang terjadi saat n bernilai 3?",
    options: [
      ["1 2 3", "Saat n = 3, `break` terjadi sebelum `print`."],
      ["1 2", "Betul. Saat n = 3, perulangan berhenti sebelum sempat mencetak."],
      ["1 2 4 5 6 7 8 9", "Itu perilaku `continue`, bukan `break`."],
      ["Tidak ada", "n = 1 dan 2 sempat dicetak."],
    ],
  }, {
    title: "What break does",
    prompt: "What's printed? `for n in range(1, 10):`, then `if n == 3: break`, then `print(n)` (inside the for).",
    hint: "`print` comes after the `if`. What happens when n is 3?",
    options: [
      ["1 2 3", "When n = 3, `break` happens before `print`."],
      ["1 2", "Right. When n = 3, the loop stops before it can print."],
      ["1 2 4 5 6 7 8 9", "That's how `continue` behaves, not `break`."],
      ["Nothing", "n = 1 and 2 do get printed."],
    ],
  }),
  arrange("python-break-03", [
    "names = [\"Rani\", \"Sari\", \"Tono\"]",
    "for name in names:",
    "    if name == \"Budi\":",
    "        print(\"Ketemu\")",
    "        break",
    "else:",
    "    print(\"Tidak ada\")",
  ], {
    title: "Cari atau lapor",
    prompt: "Susun pencarian Budi yang berhenti saat ketemu, dan menampilkan Tidak ada kalau perulangan selesai tanpa break.",
    hint: "`else` sejajar dengan `for`, bukan dengan `if`.",
    explain: "`else` milik perulangan berjalan karena tidak ada `break`. Hasilnya Tidak ada.",
  }, {
    title: "Find or report",
    prompt: "Arrange a search for Budi that stops when found, and prints Tidak ada if the loop finishes without a break.",
    hint: "`else` lines up with `for`, not with `if`.",
    explain: "The loop's `else` runs because there was no `break`. The result is Tidak ada.",
  }),
];

export default pack;

import { arrange, blank, quiz } from "@/lib/exercise-pack";

// Python course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("python-halo-01", 0, {
    title: "Hasil print",
    prompt: "Apa yang tampil saat `print(3 + 4)` dijalankan?",
    hint: "Tanpa tanda kutip, Python memperlakukan isinya sebagai hitungan.",
    options: [
      ["7", "Betul. Python menghitung dulu, lalu menampilkan hasilnya."],
      ["3 + 4", "Itu terjadi kalau ditulis sebagai teks: `print(\"3 + 4\")`."],
      ["34", "Angka dijumlahkan, bukan disambung. Disambung hanya untuk teks."],
      ["Error", "Kode ini valid. `print` boleh berisi hitungan."],
    ],
  }, {
    title: "What print shows",
    prompt: "What is shown when `print(3 + 4)` runs?",
    hint: "Without quotes, Python treats it as a calculation.",
    options: [
      ["7", "Right. Python calculates first, then prints the result."],
      ["3 + 4", "That happens only when it's text: `print(\"3 + 4\")`."],
      ["34", "Numbers are added, not joined. Joining is for text."],
      ["Error", "This code is valid. `print` can hold a calculation."],
    ],
  }),
  blank("python-halo-02", "[[0]] greeting\n[[1]](\"Halo\")", [["#"], ["print"]], {
    title: "Komentar dan print",
    prompt: "Lengkapi kode: baris pertama adalah komentar, baris kedua menampilkan teks Halo.",
    hint: "Komentar diawali satu simbol. Fungsi untuk menampilkan sudah kamu pakai di materi ini.",
  }, {
    title: "Comment and print",
    prompt: "Complete the code: the first line is a comment, the second shows the text Halo.",
    hint: "Comments start with one symbol. You already used the function that shows things.",
  }),
  quiz("python-variabel-01", 2, {
    title: "Nama variabel",
    prompt: "Nama variabel mana yang valid di Python?",
    hint: "Ingat tiga larangan: diawali angka, ada spasi/strip, dan kata kunci.",
    options: [
      ["2nilai", "Nama variabel tidak boleh diawali angka."],
      ["total-harga", "Tanda strip dibaca sebagai pengurangan. Pakai garis bawah."],
      ["total_harga", "Betul. Huruf, angka (bukan di awal), dan garis bawah boleh."],
      ["class", "`class` adalah kata kunci Python."],
    ],
  }, {
    title: "Variable names",
    prompt: "Which variable name is valid in Python?",
    hint: "Remember the three no-gos: starting digit, spaces/dashes, and keywords.",
    options: [
      ["2nilai", "A variable name can't start with a digit."],
      ["total-harga", "A dash is read as minus. Use an underscore."],
      ["total_harga", "Right. Letters, digits (not first) and underscores are fine."],
      ["class", "`class` is a Python keyword."],
    ],
  }),
  blank("python-variabel-02", "age = [[0]](\"20\")\nprint(age + 1)", [["int"]], {
    title: "Ubah teks jadi angka",
    prompt: "Ubah teks \"20\" menjadi bilangan bulat supaya bisa ditambah 1.",
    hint: "Nama fungsinya sama dengan nama tipe bilangan bulat.",
  }, {
    title: "Turn text into a number",
    prompt: "Turn the text \"20\" into a whole number so 1 can be added.",
    hint: "The function has the same name as the whole-number type.",
  }),
  quiz("python-operator-01", 1, {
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
  blank("python-operator-02", "age = 20\nhas_id = True\nprint(age >= 17 [[0]] has_id)", [["and"]], {
    title: "Dua syarat",
    prompt: "Tampilkan True hanya kalau umur minimal 17 DAN punya KTP.",
    hint: "Kata kuncinya dalam bahasa Inggris, artinya \"dan\".",
  }, {
    title: "Two conditions",
    prompt: "Print True only if the age is at least 17 AND there is an ID.",
    hint: "The keyword is the English word for joining both.",
  }),
  quiz("python-string-01", 3, {
    title: "Index string",
    prompt: "Apa hasil `\"Python\"[-1]`?",
    hint: "Index negatif menghitung dari belakang.",
    options: [
      ["P", "Itu `[0]`, karakter pertama."],
      ["o", "Itu `[-2]`."],
      ["Error", "Index negatif boleh di Python."],
      ["n", "Betul. `-1` selalu karakter terakhir."],
    ],
  }, {
    title: "String index",
    prompt: "What is `\"Python\"[-1]`?",
    hint: "Negative indexes count from the end.",
    options: [
      ["P", "That's `[0]`, the first character."],
      ["o", "That's `[-2]`."],
      ["Error", "Negative indexes are allowed in Python."],
      ["n", "Right. `-1` is always the last character."],
    ],
  }),
  blank("python-string-02", "name = \"Ayu\"\nprint([[0]]\"Halo {name}\")", [["f"]], {
    title: "f-string",
    prompt: "Jadikan teks ini f-string supaya `{name}` diganti isi variabel.",
    hint: "Cukup satu huruf sebelum tanda kutip.",
  }, {
    title: "f-string",
    prompt: "Make this an f-string so `{name}` is replaced by the variable.",
    hint: "Just one letter before the quote.",
  }),
  quiz("python-list-01", 1, {
    title: "Tambah ke list",
    prompt: "Method mana yang menambah item di akhir list?",
    hint: "Kata Inggrisnya berarti \"menempelkan di belakang\".",
    options: [
      ["`insert()`", "`insert` menambah di posisi tertentu, bukan otomatis di akhir."],
      ["`append()`", "Betul. `append` selalu menaruh item di paling belakang."],
      ["`add()`", "`add` milik set, bukan list."],
      ["`push()`", "`push` dipakai di JavaScript, bukan Python."],
    ],
  }, {
    title: "Add to a list",
    prompt: "Which method adds an item at the end of a list?",
    hint: "The English word means \"attach at the back\".",
    options: [
      ["`insert()`", "`insert` adds at a given position, not automatically at the end."],
      ["`append()`", "Right. `append` always puts the item last."],
      ["`add()`", "`add` belongs to sets, not lists."],
      ["`push()`", "`push` is JavaScript, not Python."],
    ],
  }),
  blank("python-list-02", "scores = [70, 95, 60]\nprint([[0]](scores))", [["max"]], {
    title: "Nilai tertinggi",
    prompt: "Tampilkan nilai terbesar di list `scores`.",
    hint: "Fungsi bawaan ini kebalikan dari `min`.",
  }, {
    title: "Highest score",
    prompt: "Print the largest value in the `scores` list.",
    hint: "This built-in is the opposite of `min`.",
  }),
  quiz("python-tuple-01", 2, {
    title: "Buang duplikat",
    prompt: "Kamu punya list nama yang banyak kembarnya. Cara tercepat mendapat nama unik?",
    hint: "Salah satu koleksi di materi ini selalu menyimpan isi yang unik.",
    options: [
      ["Ubah jadi tuple", "Tuple tetap menyimpan duplikat, hanya tidak bisa diubah."],
      ["Urutkan dengan `sort()`", "Mengurutkan tidak membuang duplikat."],
      ["Ubah jadi set dengan `set()`", "Betul. Set hanya menyimpan setiap nilai sekali."],
      ["Pakai `len()`", "`len` hanya menghitung jumlah item."],
    ],
  }, {
    title: "Drop duplicates",
    prompt: "You have a list of names with many repeats. Fastest way to get unique names?",
    hint: "One collection in this lesson always keeps its items unique.",
    options: [
      ["Turn it into a tuple", "Tuples still keep duplicates; they just can't change."],
      ["Sort it with `sort()`", "Sorting doesn't remove duplicates."],
      ["Turn it into a set with `set()`", "Right. A set keeps each value only once."],
      ["Use `len()`", "`len` only counts the items."],
    ],
  }),
  quiz("python-dict-01", 0, {
    title: "Kunci tidak ada",
    prompt: "`user = {\"name\": \"Ari\"}`. Apa yang terjadi pada `user.get(\"age\", 0)`?",
    hint: "`get` punya argumen kedua untuk keadaan darurat.",
    options: [
      ["Menghasilkan 0", "Betul. Kunci `age` tidak ada, jadi nilai cadangan 0 yang dipakai."],
      ["KeyError", "Itu terjadi pada `user[\"age\"]`, bukan `get`."],
      ["Menambah kunci age", "`get` hanya membaca, tidak menambah."],
      ["Menghasilkan \"age\"", "`get` mengembalikan nilai, bukan nama kuncinya."],
    ],
  }, {
    title: "Missing key",
    prompt: "`user = {\"name\": \"Ari\"}`. What does `user.get(\"age\", 0)` do?",
    hint: "`get` has a second argument for emergencies.",
    options: [
      ["Returns 0", "Right. There's no `age` key, so the fallback 0 is used."],
      ["KeyError", "That happens with `user[\"age\"]`, not `get`."],
      ["Adds an age key", "`get` only reads; it never adds."],
      ["Returns \"age\"", "`get` returns a value, not the key's name."],
    ],
  }),
  blank("python-dict-02", "prices = {\"kopi\": 18000}\nprices[[[0]]] = 8000\nprint(prices)", [["\"teh\"", "'teh'"]], {
    title: "Tambah menu",
    prompt: "Tambahkan kunci teh dengan harga 8000.",
    hint: "Kunci berupa teks, jadi pakai tanda kutip.",
  }, {
    title: "Add a menu item",
    prompt: "Add the key teh with the price 8000.",
    hint: "The key is text, so use quotes.",
  }),
  quiz("python-if-01", 1, {
    title: "Cabang yang jalan",
    prompt: "`score = 95`. Dengan kode di materi, apa yang tampil?",
    hint: "Python berhenti di kondisi pertama yang benar.",
    options: [
      ["A lalu B", "Hanya satu cabang yang dijalankan."],
      ["A", "Betul. `95 >= 90` benar, jadi cabang lain dilewati."],
      ["B", "`score >= 80` memang benar, tapi `>= 90` dicek lebih dulu."],
      ["Belajar lagi, ya", "Itu hanya kalau semua kondisi salah."],
    ],
  }, {
    title: "Which branch runs",
    prompt: "`score = 95`. With the lesson's code, what is printed?",
    hint: "Python stops at the first true condition.",
    options: [
      ["A then B", "Only one branch runs."],
      ["A", "Right. `95 >= 90` is true, so the other branches are skipped."],
      ["B", "`score >= 80` is true too, but `>= 90` is checked first."],
      ["Keep studying", "That only happens when every condition is false."],
    ],
  }),
  blank("python-if-02", "if temp > 30[[0]]\n    print(\"Panas\")\n[[1]]:\n    print(\"Sejuk\")", [[":"], ["else"]], {
    title: "Lengkapi if",
    prompt: "Lengkapi tanda yang hilang dan cabang untuk keadaan lainnya.",
    hint: "Setiap baris kondisi diakhiri satu tanda. Cabang terakhir tidak punya kondisi.",
  }, {
    title: "Complete the if",
    prompt: "Fill in the missing symbol and the branch for every other case.",
    hint: "Each condition line ends with one symbol. The last branch has no condition.",
  }),
  quiz("python-loop-01", 2, {
    title: "Isi range",
    prompt: "Angka apa saja yang dihasilkan `range(2, 6)`?",
    hint: "Angka akhir tidak ikut.",
    options: [
      ["2, 3, 4, 5, 6", "Angka akhir (6) tidak ikut."],
      ["0 sampai 6", "Angka awal adalah 2, bukan 0."],
      ["2, 3, 4, 5", "Betul. Mulai dari 2, berhenti sebelum 6."],
      ["3, 4, 5", "Angka awal ikut dihitung."],
    ],
  }, {
    title: "What range gives",
    prompt: "Which numbers does `range(2, 6)` produce?",
    hint: "The end number is left out.",
    options: [
      ["2, 3, 4, 5, 6", "The end number (6) is left out."],
      ["0 to 6", "The start is 2, not 0."],
      ["2, 3, 4, 5", "Right. Start at 2, stop before 6."],
      ["3, 4, 5", "The start number is included."],
    ],
  }),
  blank("python-loop-02", "for n in range(10):\n    if n == 5:\n        [[0]]\n    print(n)", [["break"]], {
    title: "Berhenti di 5",
    prompt: "Hentikan perulangan sepenuhnya saat n bernilai 5.",
    hint: "Bukan melewati satu putaran, tapi keluar dari loop.",
  }, {
    title: "Stop at 5",
    prompt: "Stop the loop completely when n is 5.",
    hint: "Not skipping one round: leaving the loop.",
  }),
  quiz("python-fungsi-01", 3, {
    title: "print atau return",
    prompt: "`def add(a, b): print(a + b)`. Berapa isi `x` setelah `x = add(2, 3)`?",
    hint: "Fungsi tanpa `return` tetap mengembalikan sesuatu, tapi bukan hasil hitungan.",
    options: [
      ["5", "5 memang tampil di layar, tapi tidak dikembalikan."],
      ["\"5\"", "`print` tidak mengubah hasil jadi teks yang dikembalikan."],
      ["Error", "Kodenya valid."],
      ["None", "Betul. Tanpa `return`, fungsi mengembalikan `None`."],
    ],
  }, {
    title: "print or return",
    prompt: "`def add(a, b): print(a + b)`. What is `x` after `x = add(2, 3)`?",
    hint: "A function without `return` still gives something back, just not the result.",
    options: [
      ["5", "5 is shown on screen, but it isn't returned."],
      ["\"5\"", "`print` doesn't turn the result into returned text."],
      ["Error", "The code is valid."],
      ["None", "Right. Without `return`, a function returns `None`."],
    ],
  }),
  blank("python-fungsi-02", "[[0]] square(n):\n    [[1]] n * n\n\nprint(square(4))", [["def"], ["return"]], {
    title: "Fungsi kuadrat",
    prompt: "Buat fungsi `square` yang mengembalikan n kali n.",
    hint: "Satu kata untuk membuat fungsi, satu kata untuk mengirim hasil keluar.",
  }, {
    title: "Square function",
    prompt: "Write a `square` function that gives back n times n.",
    hint: "One word to define a function, one word to send the result out.",
  }),
  quiz("python-modul-01", 0, {
    title: "Angka dadu",
    prompt: "Fungsi mana yang memberi bilangan bulat acak dari 1 sampai 6?",
    hint: "Cari di modul yang namanya berarti \"acak\".",
    options: [
      ["`random.randint(1, 6)`", "Betul. `randint` memberi bilangan bulat acak, kedua ujung ikut."],
      ["`math.random(6)`", "`math` tidak punya fungsi acak."],
      ["`random.choice(6)`", "`choice` memilih dari sebuah list, bukan dari angka."],
      ["`range(1, 6)`", "`range` membuat deret, tidak acak, dan 6 tidak ikut."],
    ],
  }, {
    title: "Die roll",
    prompt: "Which function gives a random whole number from 1 to 6?",
    hint: "Look in the module whose name means \"chance\".",
    options: [
      ["`random.randint(1, 6)`", "Right. `randint` gives a random integer, both ends included."],
      ["`math.random(6)`", "`math` has no random function."],
      ["`random.choice(6)`", "`choice` picks from a list, not a number."],
      ["`range(1, 6)`", "`range` makes a sequence, isn't random, and leaves out 6."],
    ],
  }),
  quiz("python-error-01", 2, {
    title: "Error yang tepat",
    prompt: "`int(\"abc\")` menghasilkan error apa?",
    hint: "Tipenya benar (teks), tapi isinya tidak bisa diubah jadi angka.",
    options: [
      ["`TypeError`", "Tipenya sah untuk `int()`; masalahnya ada di isi teksnya."],
      ["`ZeroDivisionError`", "Tidak ada pembagian di sini."],
      ["`ValueError`", "Betul. Nilai \"abc\" tidak bisa dibaca sebagai angka."],
      ["`KeyError`", "Itu untuk kunci dictionary yang tidak ada."],
    ],
  }, {
    title: "The right error",
    prompt: "Which error does `int(\"abc\")` raise?",
    hint: "The type is fine (text), but its content can't become a number.",
    options: [
      ["`TypeError`", "Text is a valid type for `int()`; the problem is its content."],
      ["`ZeroDivisionError`", "There's no division here."],
      ["`ValueError`", "Right. The value \"abc\" can't be read as a number."],
      ["`KeyError`", "That's for missing dictionary keys."],
    ],
  }),
  blank("python-error-02", "with open(\"log.txt\", \"[[0]]\") as f:\n    f.write(\"baris baru\\n\")", [["a"]], {
    title: "Tambah ke file",
    prompt: "Tambahkan baris ke akhir file tanpa menghapus isi lamanya.",
    hint: "Mode \"w\" menimpa. Cari mode yang menambah.",
  }, {
    title: "Append to a file",
    prompt: "Add a line to the end of the file without deleting what's there.",
    hint: "Mode \"w\" overwrites. Find the mode that adds.",
  }),
  quiz("python-class-01", 1, {
    title: "Kapan __init__ jalan",
    prompt: "Kapan method `__init__` dijalankan?",
    hint: "Lihat baris `bit = Hero(\"Bit\", 100)`.",
    options: [
      ["Saat class ditulis", "Menulis class belum membuat object apa pun."],
      ["Saat object baru dibuat", "Betul. `Hero(...)` membuat object lalu menjalankan `__init__`."],
      ["Saat object di-print", "Itu tugas `__str__`."],
      ["Hanya kalau dipanggil manual", "Python memanggilnya otomatis."],
    ],
  }, {
    title: "When __init__ runs",
    prompt: "When does the `__init__` method run?",
    hint: "Look at the line `bit = Hero(\"Bit\", 100)`.",
    options: [
      ["When the class is written", "Writing a class doesn't create any object yet."],
      ["When a new object is made", "Right. `Hero(...)` makes an object, then runs `__init__`."],
      ["When the object is printed", "That's the job of `__str__`."],
      ["Only when called by hand", "Python calls it for you."],
    ],
  }),
  blank("python-class-02", "class Cat:\n    def __init__([[0]], name):\n        [[1]].name = name\n\ntom = Cat(\"Tom\")", [["self"], ["self"]], {
    title: "Kata self",
    prompt: "Lengkapi parameter pertama method dan cara menyimpan atribut.",
    hint: "Kata yang sama dipakai dua kali: object itu sendiri.",
  }, {
    title: "The word self",
    prompt: "Fill in the method's first parameter and how the attribute is stored.",
    hint: "The same word twice: the object itself.",
  }),
  quiz("python-inherit-01", 3, {
    title: "Memanggil induk",
    prompt: "Di dalam `__init__` class anak, bagaimana menjalankan `__init__` milik induk?",
    hint: "Nama fungsinya berarti \"di atas\".",
    options: [
      ["`parent.__init__(name)`", "Tidak ada nama `parent` otomatis di Python."],
      ["`self.__init__(name)`", "Itu memanggil `__init__` anak sendiri, berputar tanpa henti."],
      ["`Hero()`", "Itu membuat object Hero baru, bukan mengisi object ini."],
      ["`super().__init__(name)`", "Betul. `super()` mengarah ke class induk."],
    ],
  }, {
    title: "Calling the parent",
    prompt: "Inside a child class's `__init__`, how do you run the parent's `__init__`?",
    hint: "The function's name means \"above\".",
    options: [
      ["`parent.__init__(name)`", "Python has no automatic name `parent`."],
      ["`self.__init__(name)`", "That calls the child's own `__init__`, looping forever."],
      ["`Hero()`", "That makes a brand-new Hero instead of setting up this object."],
      ["`super().__init__(name)`", "Right. `super()` points to the parent class."],
    ],
  }),
  arrange("python-loop-03", [
    "total = 0",
    "for price in [5000, 12000, 8000]:",
    "    if price > 10000:",
    "        continue",
    "    total += price",
    "print(total)",
  ], {
    title: "Total yang murah saja",
    prompt: "Susun program yang menjumlahkan harga di bawah 10000, lalu mencetak totalnya (13000).",
    hint: "Siapkan total dulu, lalu loop. continue melewati harga mahal sebelum ditambahkan. print ada di luar loop.",
  }, {
    title: "Only the cheap ones",
    prompt: "Arrange a program that adds up the prices under 10000, then prints the total (13000).",
    hint: "Set up the total first, then the loop. continue skips expensive prices before they're added. print sits outside the loop.",
  }),
];
export default pack;

import { blank, quiz } from "@/lib/exercise-pack";

// cpp course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("cpp-halo-01", 1, {
    title: "Arah panah",
    prompt: "Mana yang benar untuk menampilkan skor ke layar?",
    hint: "Data mengalir KE cout.",
    options: [
      ["`std::cout >> skor;`", "Panah `>>` dipakai cin untuk membaca."],
      ["`std::cout << skor;`", "Betul. `<<` mengalirkan data ke layar."],
      ["`std::cin << skor;`", "cin untuk membaca, dan panahnya `>>`."],
      ["`print(skor);`", "Itu gaya Python, bukan C++."],
    ],
  }, {
    title: "Which way the arrow points",
    prompt: "Which line prints the score to the screen?",
    hint: "Data flows INTO cout.",
    options: [
      ["`std::cout >> score;`", "The `>>` arrow is cin's, for reading."],
      ["`std::cout << score;`", "Right. `<<` pours data onto the screen."],
      ["`std::cin << score;`", "cin reads, and its arrow is `>>`."],
      ["`print(score);`", "That's Python style, not C++."],
    ],
  }),
  blank("cpp-halo-02", "#include <iostream>\n\nint main() {\n    int age;\n    std::[[0]] >> age;\n    std::cout << age [[1]] \"\\n\";\n}", [["cin"], ["<<"]], {
    title: "Baca lalu tampilkan",
    prompt: "Baca umur dari keyboard, lalu tampilkan lagi.",
    hint: "Alat membaca input, lalu panah ke arah cout.",
  }, {
    title: "Read, then print",
    prompt: "Read an age from the keyboard, then print it back.",
    hint: "The input tool, then the arrow pointing into cout.",
  }),
  quiz("cpp-variabel-01", 2, {
    title: "Tebakan auto",
    prompt: "Tipe apa yang dipilih compiler untuk `auto x = 2.5;`?",
    hint: "Ada titik desimal.",
    options: [
      ["`int`", "2.5 punya pecahan, jadi bukan int."],
      ["`std::string`", "Tidak ada tanda kutip, jadi bukan teks."],
      ["`double`", "Betul. Angka berdesimal tanpa akhiran f adalah double."],
      ["Tidak ada tipe", "C++ selalu punya tipe; auto hanya menebaknya."],
    ],
  }, {
    title: "auto's guess",
    prompt: "What type does the compiler pick for `auto x = 2.5;`?",
    hint: "There's a decimal point.",
    options: [
      ["`int`", "2.5 has a fraction, so not int."],
      ["`std::string`", "No quotes, so it isn't text."],
      ["`double`", "Right. A decimal literal without an f suffix is a double."],
      ["No type", "C++ always has a type; auto only infers it."],
    ],
  }),
  blank("cpp-variabel-02", "std::string name = \"Bit\";\nstd::string greet = \"Halo \" [[0]] name;\nstd::cout << greet.[[1]]();  // 8", [["+"], ["size", "length"]], {
    title: "Gabung dan hitung",
    prompt: "Gabungkan dua teks, lalu tampilkan panjangnya.",
    hint: "Tanda tambah, dan fungsi yang mengembalikan jumlah karakter.",
  }, {
    title: "Join and count",
    prompt: "Join two strings, then print the length.",
    hint: "The plus sign, and the function that returns how many characters.",
  }),
  quiz("cpp-alur-01", 0, {
    title: "Yang jatuh",
    prompt: "`int n = 1; switch (n) { case 1: cout << \"A\"; case 2: cout << \"B\"; break; }` Apa yang tampil?",
    hint: "Lihat case mana yang tidak punya break.",
    options: [
      ["`AB`", "Betul. case 1 tidak punya break, jadi eksekusi jatuh ke case 2."],
      ["`A`", "Tanpa break, eksekusi tidak berhenti setelah A."],
      ["`B`", "case 1 cocok, jadi A pasti tampil dulu."],
      ["Tidak ada", "n bernilai 1, jadi case 1 dijalankan."],
    ],
  }, {
    title: "Falling through",
    prompt: "`int n = 1; switch (n) { case 1: cout << \"A\"; case 2: cout << \"B\"; break; }` What is printed?",
    hint: "Look for the case without a break.",
    options: [
      ["`AB`", "Right. case 1 has no break, so execution falls into case 2."],
      ["`A`", "Without a break, execution doesn't stop after A."],
      ["`B`", "case 1 matches, so A is printed first."],
      ["Nothing", "n is 1, so case 1 runs."],
    ],
  }),
  blank("cpp-alur-02", "std::string names[] = {\"Ana\", \"Budi\", \"Cici\"};\nfor ([[0]] name [[1]] names) {\n    std::cout << name << \"\\n\";\n}", [["auto", "std::string", "string", "const auto&", "auto&"], [":"]], {
    title: "Telusuri semua",
    prompt: "Tulis range-for yang menampilkan setiap nama.",
    hint: "Biarkan compiler menebak tipenya, lalu tanda \"di dalam\".",
  }, {
    title: "Visit them all",
    prompt: "Write a range-for that prints every name.",
    hint: "Let the compiler infer the type, then the \"in\" sign.",
  }),
  quiz("cpp-fungsi-01", 3, {
    title: "Salinan atau asli",
    prompt: "`void addOne(int x) { x++; }` lalu `int a = 5; addOne(a);` Berapa a sekarang?",
    hint: "Parameter tanpa & menerima salinan.",
    options: [
      ["6", "Yang bertambah hanya salinan di dalam fungsi."],
      ["0", "Tidak ada yang mengubah a menjadi 0."],
      ["Error compile", "Kodenya sah."],
      ["5", "Betul. x hanya fotokopi, a tetap 5. Pakai `int& x` kalau mau mengubah a."],
    ],
  }, {
    title: "Copy or original",
    prompt: "`void addOne(int x) { x++; }` then `int a = 5; addOne(a);` What is a now?",
    hint: "A parameter without & receives a copy.",
    options: [
      ["6", "Only the copy inside the function grew."],
      ["0", "Nothing sets a to 0."],
      ["Compile error", "The code is valid."],
      ["5", "Right. x is just a photocopy, so a stays 5. Use `int& x` to change a."],
    ],
  }),
  blank("cpp-fungsi-02", "void levelUp(int[[0]] level, int amount [[1]] 1) {\n    level += amount;\n}", [["&"], ["="]], {
    title: "Naik level",
    prompt: "Buat level asli ikut berubah, dan beri amount nilai default 1.",
    hint: "Tanda referensi setelah tipe, lalu tanda untuk nilai default.",
  }, {
    title: "Level up",
    prompt: "Make the original level change, and give amount a default of 1.",
    hint: "The reference sign after the type, then the sign for a default value.",
  }),
  quiz("cpp-vector-01", 1, {
    title: "Isi vector",
    prompt: "`std::vector<int> v = {1, 2}; v.push_back(3); v.pop_back(); v.push_back(9);` Berapa `v.size()`?",
    hint: "Hitung: tambah, buang, tambah.",
    options: [
      ["2", "Ada dua push_back dan satu pop_back setelah isi awal 2."],
      ["3", "Betul. 2 → 3 → 2 → 3. Isinya 1, 2, 9."],
      ["4", "pop_back membuang satu isi."],
      ["9", "9 adalah nilai terakhir, bukan jumlah isi."],
    ],
  }, {
    title: "What's in the vector",
    prompt: "`std::vector<int> v = {1, 2}; v.push_back(3); v.pop_back(); v.push_back(9);` What is `v.size()`?",
    hint: "Count: add, drop, add.",
    options: [
      ["2", "There are two push_backs and one pop_back after starting with 2."],
      ["3", "Right. 2 → 3 → 2 → 3. It holds 1, 2, 9."],
      ["4", "pop_back removes one item."],
      ["9", "9 is the last value, not the count."],
    ],
  }),
  blank("cpp-vector-02", "std::vector<[[0]]> scores;\nscores.[[1]](88);", [["int"], ["push_back", "emplace_back"]], {
    title: "Vector skor",
    prompt: "Buat vector berisi bilangan bulat, lalu tambahkan 88 di belakang.",
    hint: "Tipe bilangan bulat, lalu fungsi \"dorong ke belakang\".",
  }, {
    title: "A vector of scores",
    prompt: "Make a vector of whole numbers, then add 88 at the end.",
    hint: "The whole-number type, then the \"push to the back\" function.",
  }),
  quiz("cpp-stl-01", 2, {
    title: "Wadah yang pas",
    prompt: "Kamu mau menyimpan username yang sudah terdaftar dan sering mengecek \"sudah ada belum?\". Paling cocok pakai...",
    hint: "Isinya unik dan tidak butuh nilai pasangan.",
    options: [
      ["`std::vector<std::string>`", "Bisa, tapi mencari di vector harus memeriksa satu per satu dan duplikat tidak dicegah."],
      ["`std::map<std::string, int>`", "Kamu tidak butuh nilai pasangan untuk setiap username."],
      ["`std::set<std::string>`", "Betul. set menjaga isi unik dan cepat untuk mengecek keberadaan."],
      ["`std::string`", "Satu string hanya menyimpan satu teks."],
    ],
  }, {
    title: "The right container",
    prompt: "You store registered usernames and often check \"is this taken?\". The best fit is...",
    hint: "Unique items, no paired value needed.",
    options: [
      ["`std::vector<std::string>`", "It works, but searching a vector checks items one by one and allows duplicates."],
      ["`std::map<std::string, int>`", "You don't need a value paired with each username."],
      ["`std::set<std::string>`", "Right. A set keeps items unique and is quick to check membership."],
      ["`std::string`", "A single string holds just one piece of text."],
    ],
  }),
  blank("cpp-stl-02", "std::vector<int> v = {5, 2, 8};\nstd::[[0]](v.[[1]](), v.end());", [["sort"], ["begin"]], {
    title: "Urutkan",
    prompt: "Urutkan vector dari kecil ke besar.",
    hint: "Nama algoritmanya, lalu awal rentang.",
  }, {
    title: "Sort it",
    prompt: "Sort the vector from smallest to largest.",
    hint: "The algorithm's name, then the start of the range.",
  }),
  quiz("cpp-class-01", 0, {
    title: "Dari luar class",
    prompt: "`hp` ada di bagian `private` class Hero. Di `main`, baris mana yang ditolak compiler?",
    hint: "private hanya boleh disentuh dari dalam class.",
    options: [
      ["`bit.hp = 500;`", "Betul. hp private, jadi tidak bisa diakses langsung dari main."],
      ["`bit.takeHit(10);`", "takeHit public, jadi boleh dipanggil."],
      ["`bit.getHp();`", "getHp public, itulah jalan resmi membaca hp."],
      ["`Hero bit(\"Bit\", 100);`", "Membuat objek lewat constructor public itu sah."],
    ],
  }, {
    title: "From outside the class",
    prompt: "`hp` is in the `private` section of class Hero. In `main`, which line does the compiler reject?",
    hint: "private can only be touched from inside the class.",
    options: [
      ["`bit.hp = 500;`", "Right. hp is private, so main can't reach it directly."],
      ["`bit.takeHit(10);`", "takeHit is public, so it can be called."],
      ["`bit.getHp();`", "getHp is public; it's the official way to read hp."],
      ["`Hero bit(\"Bit\", 100);`", "Creating an object through a public constructor is fine."],
    ],
  }),
  blank("cpp-class-02", "class Coin {\n[[0]]:\n    Coin(int v) : value(v) {}\n    int getValue() [[1]] { return value; }\nprivate:\n    int value;\n};", [["public"], ["const"]], {
    title: "Lengkapi class",
    prompt: "Buka constructor dan getter untuk umum, dan janjikan getter tidak mengubah objek.",
    hint: "Kebalikan private, lalu kata kunci \"tidak berubah\".",
  }, {
    title: "Complete the class",
    prompt: "Open the constructor and getter to everyone, and promise the getter won't change the object.",
    hint: "The opposite of private, then the \"won't change\" keyword.",
  }),
  quiz("cpp-warisan-01", 2, {
    title: "Kenapa virtual",
    prompt: "`Enemy* e = new Dragon();` lalu `e->attack()`. Kapan versi Dragon yang dipanggil?",
    hint: "Kata kunci di class induk.",
    options: [
      ["Selalu", "Tanpa tanda khusus, yang dipakai adalah tipe pointer, yaitu Enemy."],
      ["Kalau Dragon punya constructor", "Constructor tidak menentukan method mana yang dipanggil."],
      ["Kalau attack ditandai virtual di Enemy", "Betul. virtual membuat C++ melihat objek aslinya saat program berjalan."],
      ["Tidak pernah", "Bisa, dengan virtual. Itu inti polimorfisme."],
    ],
  }, {
    title: "Why virtual",
    prompt: "`Enemy* e = new Dragon();` then `e->attack()`. When is Dragon's version called?",
    hint: "A keyword in the base class.",
    options: [
      ["Always", "Without a special mark, the pointer type (Enemy) decides."],
      ["If Dragon has a constructor", "Constructors don't decide which method is called."],
      ["If attack is marked virtual in Enemy", "Right. virtual makes C++ check the real object while the program runs."],
      ["Never", "It can, with virtual. That's the heart of polymorphism."],
    ],
  }),
  blank("cpp-warisan-02", "class Cat : [[0]] Animal {\npublic:\n    std::string sound() const [[1]] { return \"meong\"; }\n};", [["public"], ["override"]], {
    title: "Kucing adalah hewan",
    prompt: "Turunkan Cat dari Animal secara publik, lalu tandai sound sebagai pengganti versi induk.",
    hint: "Jenis pewarisan yang biasa dipakai, lalu kata kunci \"menimpa\".",
  }, {
    title: "A cat is an animal",
    prompt: "Derive Cat from Animal publicly, then mark sound as replacing the base version.",
    hint: "The usual kind of inheritance, then the \"replace\" keyword.",
  }),
  quiz("cpp-smart-01", 1, {
    title: "Salin unique_ptr",
    prompt: "`auto a = std::make_unique<Hero>(\"Bit\", 100); auto b = a;` Apa yang terjadi?",
    hint: "unique = hanya satu pemilik.",
    options: [
      ["b menjadi salinan Hero", "unique_ptr tidak bisa disalin."],
      ["Error compile", "Betul. unique_ptr tidak bisa disalin. Pakai `auto b = std::move(a);` untuk memindahkan kepemilikan."],
      ["a dan b berbagi Hero", "Berbagi pemilik adalah tugas shared_ptr."],
      ["Memori bocor", "Smart pointer justru mencegah kebocoran."],
    ],
  }, {
    title: "Copying a unique_ptr",
    prompt: "`auto a = std::make_unique<Hero>(\"Bit\", 100); auto b = a;` What happens?",
    hint: "unique = only one owner.",
    options: [
      ["b becomes a copy of the Hero", "A unique_ptr can't be copied."],
      ["Compile error", "Right. A unique_ptr can't be copied. Use `auto b = std::move(a);` to hand over ownership."],
      ["a and b share the Hero", "Sharing ownership is shared_ptr's job."],
      ["A memory leak", "Smart pointers are what prevent leaks."],
    ],
  }),
  blank("cpp-smart-02", "auto boss = std::[[0]]<Dragon>();\nauto other = std::[[1]](boss);", [["make_unique"], ["move"]], {
    title: "Pindah tangan",
    prompt: "Buat Dragon dengan satu pemilik, lalu pindahkan kepemilikannya ke other.",
    hint: "Pembuat unique_ptr, lalu fungsi pemindah.",
  }, {
    title: "Changing hands",
    prompt: "Make a Dragon with a single owner, then move ownership to other.",
    hint: "The unique_ptr maker, then the move function.",
  }),
  quiz("cpp-lambda-01", 3, {
    title: "Tangkap referensi",
    prompt: "`int n = 1; auto f = [n]() mutable { n = 5; }; f();` Berapa n di luar?",
    hint: "Tanpa & di capture, lambda memegang salinan.",
    options: [
      ["5", "Yang menjadi 5 hanya salinan di dalam lambda."],
      ["0", "Tidak ada yang membuat n menjadi 0."],
      ["Error compile", "Dengan mutable, salinan boleh diubah."],
      ["1", "Betul. `[n]` menyalin. Pakai `[&n]` kalau mau mengubah n di luar."],
    ],
  }, {
    title: "Capturing by reference",
    prompt: "`int n = 1; auto f = [n]() mutable { n = 5; }; f();` What is n outside?",
    hint: "Without & in the capture, the lambda holds a copy.",
    options: [
      ["5", "Only the copy inside the lambda became 5."],
      ["0", "Nothing sets n to 0."],
      ["Compile error", "With mutable, the copy may be changed."],
      ["1", "Right. `[n]` copies. Use `[&n]` to change the outside n."],
    ],
  }),
  blank("cpp-lambda-02", "[[0]] <typename T>\nT twice(T x) {\n    return x * 2;\n}\n\nstd::sort(v.begin(), v.end(), [](int a, int b) { return a [[1]] b; });", [["template"], [">"]], {
    title: "Generik dan lambda",
    prompt: "Jadikan twice berlaku untuk tipe apa pun, lalu urutkan v dari besar ke kecil.",
    hint: "Kata kunci untuk fungsi generik, lalu perbandingan \"a lebih besar\".",
  }, {
    title: "Generic and lambda",
    prompt: "Make twice work for any type, then sort v from largest to smallest.",
    hint: "The keyword for generic functions, then the \"a is bigger\" comparison.",
  }),
];
export default pack;

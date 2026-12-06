import { blank, quiz } from "@/lib/exercise-pack";

// java course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("java-halo-01", 2, {
    title: "Nama file",
    prompt: "Kamu menulis `public class Hero { ... }`. File-nya harus bernama...",
    hint: "Sama persis dengan nama class public.",
    options: [
      ["`hero.java`", "Huruf besar-kecil harus sama: Hero, bukan hero."],
      ["`Main.java`", "Main hanya cocok untuk class bernama Main."],
      ["`Hero.java`", "Betul. Nama file = nama class public + .java."],
      ["Bebas", "Java menolak kalau nama file tidak cocok dengan class public."],
    ],
  }, {
    title: "File name",
    prompt: "You wrote `public class Hero { ... }`. The file must be named...",
    hint: "Exactly the public class's name.",
    options: [
      ["`hero.java`", "Case matters: Hero, not hero."],
      ["`Main.java`", "Main only fits a class named Main."],
      ["`Hero.java`", "Right. File name = public class name + .java."],
      ["Anything", "Java refuses if the file name doesn't match the public class."],
    ],
  }),
  blank("java-halo-02", "public class Main {\n    public static void [[0]](String[] args) {\n        System.out.[[1]](\"Siap belajar!\");\n    }\n}", [["main"], ["println"]], {
    title: "Pintu masuk",
    prompt: "Lengkapi nama method awal dan perintah tampil-lalu-pindah-baris.",
    hint: "Method yang dicari JVM saat program dijalankan, lalu print + line.",
  }, {
    title: "The front door",
    prompt: "Fill in the starting method's name and the print-then-new-line command.",
    hint: "The method the JVM looks for when the program runs, then print + line.",
  }),
  quiz("java-variabel-01", 3, {
    title: "Bandingkan teks",
    prompt: "Cara paling tepat mengecek apakah String `answer` berisi teks \"ya\" adalah...",
    hint: "Untuk String, bandingkan isinya, bukan objeknya.",
    options: [
      ["`answer == \"ya\"`", "`==` membandingkan objek, bisa false walau teksnya sama."],
      ["`answer = \"ya\"`", "Satu tanda sama dengan berarti mengisi, bukan membandingkan."],
      ["`answer.length() == 2`", "Teks lain dengan dua huruf juga lolos."],
      ["`answer.equals(\"ya\")`", "Betul. `.equals` membandingkan isi teks."],
    ],
  }, {
    title: "Comparing text",
    prompt: "The right way to check whether String `answer` holds the text \"yes\" is...",
    hint: "For Strings, compare the contents, not the object.",
    options: [
      ["`answer == \"yes\"`", "`==` compares objects and can be false even when the text matches."],
      ["`answer = \"yes\"`", "A single equals sign assigns; it doesn't compare."],
      ["`answer.length() == 3`", "Any other three-letter text would pass too."],
      ["`answer.equals(\"yes\")`", "Right. `.equals` compares the text."],
    ],
  }),
  blank("java-variabel-02", "Scanner in = new [[0]](System.in);\nint age = in.[[1]]();", [["Scanner"], ["nextInt"]], {
    title: "Baca angka",
    prompt: "Buat pembaca input dari keyboard, lalu baca satu bilangan bulat.",
    hint: "Nama class-nya, lalu method \"bilangan bulat berikutnya\".",
  }, {
    title: "Read a number",
    prompt: "Make a keyboard input reader, then read one whole number.",
    hint: "The class name, then the \"next integer\" method.",
  }),
  quiz("java-alur-01", 1, {
    title: "Hitung mundur",
    prompt: "Apa yang tampil? `for (int i = 1; i <= 10; i++) { if (i % 4 == 0) break; System.out.print(i); }`",
    hint: "break menghentikan loop saat i habis dibagi 4.",
    options: [
      ["`1234`", "Saat i = 4, break jalan sebelum print."],
      ["`123`", "Betul. Saat i = 4, loop berhenti sebelum 4 ditampilkan."],
      ["`12356789`", "Itu hasil `continue` yang dipakai untuk melompati kelipatan 4, bukan break."],
      ["`4`", "4 justru tidak sempat ditampilkan."],
    ],
  }, {
    title: "Stopping early",
    prompt: "What is printed? `for (int i = 1; i <= 10; i++) { if (i % 4 == 0) break; System.out.print(i); }`",
    hint: "break stops the loop when i is divisible by 4.",
    options: [
      ["`1234`", "At i = 4, break runs before the print."],
      ["`123`", "Right. At i = 4 the loop stops before printing 4."],
      ["`12356789`", "That's what `continue` would give by skipping multiples of 4, not break."],
      ["`4`", "4 never gets printed."],
    ],
  }),
  blank("java-alur-02", "String[] heroes = {\"Bit\", \"Rani\"};\nfor (String h [[0]] heroes) {\n    if (h.equals(\"Bit\")) [[1]];\n    System.out.println(h);\n}", [[":"], ["continue"]], {
    title: "Lewati satu",
    prompt: "Telusuri semua hero dengan for-each, tapi lewati Bit (hanya Rani yang tampil).",
    hint: "Tanda \"di dalam\" pada for-each, lalu kata kunci untuk melompat ke putaran berikutnya.",
  }, {
    title: "Skip one",
    prompt: "Walk through every hero with for-each, but skip Bit (only Rani is printed).",
    hint: "The \"in\" sign of for-each, then the keyword that jumps to the next round.",
  }),
  quiz("java-method-01", 0, {
    title: "Tipe hasil",
    prompt: "Method mana yang tidak mengembalikan nilai apa pun?",
    hint: "Kata yang berarti \"kosong\".",
    options: [
      ["`static void greet()`", "Betul. void berarti tidak ada nilai yang dikembalikan."],
      ["`static int greet()`", "int berarti mengembalikan bilangan bulat."],
      ["`static String greet()`", "String berarti mengembalikan teks."],
      ["`static boolean greet()`", "boolean berarti mengembalikan true atau false."],
    ],
  }, {
    title: "Result type",
    prompt: "Which method returns no value at all?",
    hint: "The word that means \"empty\".",
    options: [
      ["`static void greet()`", "Right. void means nothing is returned."],
      ["`static int greet()`", "int means it returns a whole number."],
      ["`static String greet()`", "String means it returns text."],
      ["`static boolean greet()`", "boolean means it returns true or false."],
    ],
  }),
  blank("java-method-02", "static [[0]] isAdult(int age) {\n    [[1]] age >= 18;\n}", [["boolean"], ["return"]], {
    title: "Cek dewasa",
    prompt: "Method ini menjawab true atau false. Lengkapi tipe hasil dan kata untuk mengirim hasilnya.",
    hint: "Tipe untuk true/false, lalu kata kunci pengirim hasil.",
  }, {
    title: "Adult check",
    prompt: "This method answers true or false. Fill in the result type and the word that sends the result.",
    hint: "The true/false type, then the keyword that sends the result back.",
  }),
  quiz("java-array-01", 1, {
    title: "Indeks terakhir",
    prompt: "`int[] a = new int[5];` Indeks terakhir yang sah adalah...",
    hint: "Indeks mulai dari 0.",
    options: [
      ["5", "a[5] di luar batas dan menghasilkan ArrayIndexOutOfBoundsException."],
      ["4", "Betul. Lima isi: indeks 0 sampai 4."],
      ["6", "Itu dua langkah di luar batas."],
      ["Tidak ada, isinya kosong", "Array int baru berisi lima angka 0, jadi indeks 0–4 sah."],
    ],
  }, {
    title: "The last index",
    prompt: "`int[] a = new int[5];` The last valid index is...",
    hint: "Indexes start at 0.",
    options: [
      ["5", "a[5] is out of bounds and throws ArrayIndexOutOfBoundsException."],
      ["4", "Right. Five slots: indexes 0 to 4."],
      ["6", "That's two steps past the end."],
      ["None, it's empty", "A new int array holds five zeros, so indexes 0–4 are valid."],
    ],
  }),
  blank("java-array-02", "int[] nums = {9, 3, 6};\nArrays.[[0]](nums);\nSystem.out.println(nums.[[1]]);", [["sort"], ["length"]], {
    title: "Urutkan dan hitung",
    prompt: "Urutkan array, lalu tampilkan jumlah isinya.",
    hint: "Method pengurut dari class Arrays, lalu panjang array (tanpa kurung).",
  }, {
    title: "Sort and count",
    prompt: "Sort the array, then print how many items it has.",
    hint: "The sorting method from the Arrays class, then the array's length (no parentheses).",
  }),
  quiz("java-koleksi-01", 2, {
    title: "Tipe koleksi",
    prompt: "Mana deklarasi ArrayList berisi bilangan bulat yang benar?",
    hint: "Koleksi hanya menyimpan objek.",
    options: [
      ["`ArrayList<int> xs = new ArrayList<>();`", "int adalah primitif, ditolak di dalam < >."],
      ["`ArrayList xs<Integer> = new ArrayList();`", "Letak < > salah."],
      ["`ArrayList<Integer> xs = new ArrayList<>();`", "Betul. Pakai wrapper Integer."],
      ["`int[] xs = new ArrayList<>();`", "Array dan ArrayList adalah dua hal berbeda."],
    ],
  }, {
    title: "Collection type",
    prompt: "Which is a correct ArrayList of whole numbers?",
    hint: "Collections only hold objects.",
    options: [
      ["`ArrayList<int> xs = new ArrayList<>();`", "int is primitive and not allowed inside < >."],
      ["`ArrayList xs<Integer> = new ArrayList();`", "The < > is in the wrong place."],
      ["`ArrayList<Integer> xs = new ArrayList<>();`", "Right. Use the Integer wrapper."],
      ["`int[] xs = new ArrayList<>();`", "Arrays and ArrayLists are different things."],
    ],
  }),
  blank("java-koleksi-02", "HashMap<String, Integer> hp = new HashMap<>();\nhp.[[0]](\"Bit\", 100);\nint x = hp.[[1]](\"Rani\", 0);", [["put"], ["getOrDefault"]], {
    title: "Isi dan ambil",
    prompt: "Simpan HP Bit, lalu ambil HP Rani dengan nilai cadangan 0 kalau Rani belum ada.",
    hint: "Method \"taruh\", lalu \"ambil atau pakai default\".",
  }, {
    title: "Put and get",
    prompt: "Store Bit's HP, then get Rani's HP with a fallback of 0 if Rani isn't there.",
    hint: "The \"put\" method, then \"get or use a default\".",
  }),
  quiz("java-class-01", 0, {
    title: "Ciri constructor",
    prompt: "Mana yang benar tentang constructor di Java?",
    hint: "Lihat nama dan tipe hasilnya.",
    options: [
      ["Namanya sama dengan class dan tidak punya tipe hasil", "Betul. Constructor dipanggil oleh new untuk mengisi data awal."],
      ["Harus bernama init", "Java tidak memakai nama init."],
      ["Harus bertipe void", "Kalau ditulis void, itu jadi method biasa, bukan constructor."],
      ["Wajib static", "Constructor tidak pernah static."],
    ],
  }, {
    title: "Spotting a constructor",
    prompt: "What's true about a constructor in Java?",
    hint: "Look at its name and result type.",
    options: [
      ["Same name as the class, and no result type", "Right. new calls it to fill in the starting data."],
      ["It must be named init", "Java doesn't use the name init."],
      ["It must be void", "Write void and it becomes a plain method, not a constructor."],
      ["It must be static", "Constructors are never static."],
    ],
  }),
  blank("java-class-02", "public class Player {\n    [[0]] int score;\n\n    public Player(int score) {\n        [[1]].score = score;\n    }\n}", [["private"], ["this"]], {
    title: "Lindungi skor",
    prompt: "Sembunyikan field score dari luar class, lalu isi field-nya (bukan parameternya) di constructor.",
    hint: "Kebalikan public, lalu kata yang berarti \"objek ini\".",
  }, {
    title: "Protect the score",
    prompt: "Hide the score field from outside the class, then set the field (not the parameter) in the constructor.",
    hint: "The opposite of public, then the word meaning \"this object\".",
  }),
  quiz("java-warisan-01", 3, {
    title: "Banyak kemampuan",
    prompt: "Class Drone harus bisa terbang (Flyable) dan bisa diisi daya (Chargeable). Cara yang sah di Java adalah...",
    hint: "Satu class hanya boleh punya satu induk, tapi...",
    options: [
      ["`class Drone extends Flyable, Chargeable`", "Java tidak mengizinkan dua induk class."],
      ["`class Drone extends Flyable implements Chargeable` (keduanya class)", "Kalau keduanya class, implements tidak bisa dipakai."],
      ["Tidak mungkin di Java", "Mungkin, lewat interface."],
      ["`class Drone implements Flyable, Chargeable` (keduanya interface)", "Betul. Satu class boleh memenuhi banyak interface."],
    ],
  }, {
    title: "Many abilities",
    prompt: "Class Drone must fly (Flyable) and be chargeable (Chargeable). The valid Java way is...",
    hint: "A class may have only one parent, but...",
    options: [
      ["`class Drone extends Flyable, Chargeable`", "Java doesn't allow two parent classes."],
      ["`class Drone extends Flyable implements Chargeable` (both classes)", "If both are classes, implements can't be used."],
      ["Impossible in Java", "It's possible, through interfaces."],
      ["`class Drone implements Flyable, Chargeable` (both interfaces)", "Right. A class may fulfil many interfaces."],
    ],
  }),
  blank("java-warisan-02", "class Dog [[0]] Animal {\n    Dog(String name) { [[1]](name); }\n\n    @Override\n    String sound() { return \"guk\"; }\n}", [["extends"], ["super"]], {
    title: "Anjing adalah hewan",
    prompt: "Turunkan Dog dari Animal dan panggil constructor induknya.",
    hint: "Kata kunci pewarisan class, lalu kata untuk memanggil induk.",
  }, {
    title: "A dog is an animal",
    prompt: "Derive Dog from Animal and call the parent constructor.",
    hint: "The class inheritance keyword, then the word that calls the parent.",
  }),
  quiz("java-exception-01", 2, {
    title: "Urutan jalan",
    prompt: "`try { print(\"A\"); int x = 1 / 0; print(\"B\"); } catch (ArithmeticException e) { print(\"C\"); } finally { print(\"D\"); }` Apa yang tampil?",
    hint: "Setelah error, sisa try dilewati.",
    options: [
      ["`ABCD`", "B tidak sempat jalan karena error terjadi sebelumnya."],
      ["`AD`", "Error ditangkap catch, jadi C juga tampil."],
      ["`ACD`", "Betul. A tampil, 1/0 error, lompat ke catch (C), lalu finally (D)."],
      ["`A`", "catch dan finally tetap dijalankan."],
    ],
  }, {
    title: "What runs",
    prompt: "`try { print(\"A\"); int x = 1 / 0; print(\"B\"); } catch (ArithmeticException e) { print(\"C\"); } finally { print(\"D\"); }` What is printed?",
    hint: "After an error, the rest of try is skipped.",
    options: [
      ["`ABCD`", "B never runs because the error happens first."],
      ["`AD`", "catch handles the error, so C is printed too."],
      ["`ACD`", "Right. A prints, 1/0 fails, jump to catch (C), then finally (D)."],
      ["`A`", "catch and finally still run."],
    ],
  }),
  blank("java-exception-02", "if (amount <= 0) {\n    [[0]] new IllegalArgumentException(\"Jumlah harus positif\");\n}", [["throw"]], {
    title: "Tolak input buruk",
    prompt: "Lempar error kalau jumlahnya tidak positif.",
    hint: "Kata kunci untuk melempar exception (tanpa s).",
  }, {
    title: "Reject bad input",
    prompt: "Throw an error when the amount isn't positive.",
    hint: "The keyword that throws an exception (no s).",
  }),
  quiz("java-stream-01", 1, {
    title: "Hasil stream",
    prompt: "`List.of(1, 2, 3, 4).stream().filter(n -> n % 2 == 0).map(n -> n * 10).collect(Collectors.toList())` menghasilkan...",
    hint: "Saring dulu, baru ubah.",
    options: [
      ["`[10, 20, 30, 40]`", "filter membuang yang ganjil lebih dulu."],
      ["`[20, 40]`", "Betul. Yang genap 2 dan 4, lalu dikali 10."],
      ["`[2, 4]`", "map mengalikan 10 setelah filter."],
      ["`[10, 30]`", "Itu yang ganjil; filter menyimpan yang genap."],
    ],
  }, {
    title: "Stream result",
    prompt: "`List.of(1, 2, 3, 4).stream().filter(n -> n % 2 == 0).map(n -> n * 10).collect(Collectors.toList())` gives...",
    hint: "Filter first, then transform.",
    options: [
      ["`[10, 20, 30, 40]`", "filter drops the odd ones first."],
      ["`[20, 40]`", "Right. The evens are 2 and 4, then times 10."],
      ["`[2, 4]`", "map multiplies by 10 after the filter."],
      ["`[10, 30]`", "Those are the odds; filter keeps the evens."],
    ],
  }),
  blank("java-stream-02", "List<String> longNames = names.stream()\n    .[[0]](n -> n.length() > 3)\n    .collect(Collectors.toList());\nnames.forEach(n [[1]] System.out.println(n));", [["filter"], ["->"]], {
    title: "Saring nama",
    prompt: "Ambil nama yang lebih dari 3 huruf, lalu tampilkan semua nama dengan lambda.",
    hint: "Langkah \"saring\", lalu panah lambda.",
  }, {
    title: "Filter names",
    prompt: "Keep names longer than 3 letters, then print every name with a lambda.",
    hint: "The \"filter\" step, then the lambda arrow.",
  }),
];
export default pack;

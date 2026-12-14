import { blank, quiz } from "@/lib/exercise-pack";

// c course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("c-halo-01", 3, {
    title: "Pintu masuk",
    prompt: "Dari fungsi mana program C mulai dijalankan?",
    hint: "Namanya berarti \"utama\".",
    options: [
      ["`start()`", "C tidak punya fungsi start bawaan."],
      ["`printf()`", "`printf` hanya menampilkan teks."],
      ["Baris paling atas file", "Baris atas biasanya `#include`, bukan tempat program mulai."],
      ["`main()`", "Betul. Setiap program C dimulai dari `main`."],
    ],
  }, {
    title: "The front door",
    prompt: "Which function does a C program start running from?",
    hint: "Its name means \"the most important one\".",
    options: [
      ["`start()`", "C has no built-in start function."],
      ["`printf()`", "`printf` only shows text."],
      ["The first line of the file", "The top lines are usually `#include`, not where the program starts."],
      ["`main()`", "Right. Every C program starts at `main`."],
    ],
  }),
  blank("c-halo-02", "#include <stdio.h>\n\nint main(void) {\n    printf(\"Halo\\n\")[[0]]\n    return [[1]];\n}", [[";"], ["0"]], {
    title: "Lengkapi program",
    prompt: "Lengkapi tanda yang hilang dan nilai kembali untuk \"selesai tanpa error\".",
    hint: "Bandingkan akhir baris printf dengan akhir baris return. Status sukses berbeda dari kode kegagalan.",
  }, {
    title: "Complete the program",
    prompt: "Fill in the missing symbol and the return value for \"finished without errors\".",
    hint: "Compare the end of printf with return. A successful exit has a special numeric status.",
  }),
  quiz("c-variabel-01", 1, {
    title: "Hasil pembagian",
    prompt: "`int a = 9, b = 2;` Apa yang tampil dari `printf(\"%d\", a / b);`?",
    hint: "Dua int dibagi tetap int.",
    options: [
      ["4.5", "Hasil pecahan butuh casting ke float."],
      ["4", "Betul. Pembagian dua int membuang sisanya."],
      ["5", "C tidak membulatkan ke atas; sisanya dibuang."],
      ["1", "1 adalah sisa bagi (`a % b`)."],
    ],
  }, {
    title: "Division result",
    prompt: "`int a = 9, b = 2;` What does `printf(\"%d\", a / b);` print?",
    hint: "Two ints divided stay an int.",
    options: [
      ["4.5", "A decimal needs a cast to float."],
      ["4", "Right. Dividing two ints drops the remainder."],
      ["5", "C doesn't round up; it drops the remainder."],
      ["1", "1 is the remainder (`a % b`)."],
    ],
  }),
  blank("c-variabel-02", "char grade = 'B';\nfloat price = 2.5f;\nprintf(\"%[[0]] %.1[[1]]\\n\", grade, price);", [["c"], ["f"]], {
    title: "Format specifier",
    prompt: "Pilih format specifier untuk char dan float.",
    hint: "Huruf pertama dari nama tipenya.",
  }, {
    title: "Format specifiers",
    prompt: "Pick the format specifiers for a char and a float.",
    hint: "The first letter of each type's name.",
  }),
  quiz("c-input-01", 0, {
    title: "Tanda & di scanf",
    prompt: "Kenapa `scanf(\"%d\", &age);` memakai `&`?",
    hint: "scanf perlu tahu di mana harus menaruh nilainya.",
    options: [
      ["Supaya scanf tahu alamat memori variabel", "Betul. `&` memberi alamat, jadi scanf bisa mengisi variabelnya."],
      ["Supaya angkanya jadi positif", "`&` tidak mengubah tanda angka."],
      ["Karena age bertipe teks", "age bertipe int; justru array teks yang tidak pakai `&`."],
      ["Hanya gaya penulisan, boleh dihapus", "Tanpa `&`, program bisa crash atau nilainya tidak masuk."],
    ],
  }, {
    title: "The & in scanf",
    prompt: "Why does `scanf(\"%d\", &age);` use `&`?",
    hint: "scanf needs to know where to put the value.",
    options: [
      ["So scanf knows the variable's memory address", "Right. `&` gives the address so scanf can fill the variable."],
      ["To make the number positive", "`&` doesn't change the sign."],
      ["Because age is text", "age is an int; it's text arrays that skip `&`."],
      ["Just style, it can be removed", "Without `&` the program may crash or never get the value."],
    ],
  }),
  blank("c-input-02", "int lives = 3;\nlives[[0]];\nprintf(\"%d\", lives); // 2", [["--"]], {
    title: "Kurangi satu",
    prompt: "Kurangi nyawa sebanyak satu dengan operator singkat.",
    hint: "Kebalikan dari `++`.",
  }, {
    title: "Minus one",
    prompt: "Take one life away with the short operator.",
    hint: "The opposite of `++`.",
  }),
  quiz("c-if-01", 2, {
    title: "Lupa break",
    prompt: "Di `switch`, apa yang terjadi kalau sebuah `case` tidak diakhiri `break`?",
    hint: "Bayangkan air yang jatuh ke anak tangga berikutnya.",
    options: [
      ["Compiler menolak program", "Program tetap bisa di-compile."],
      ["Switch langsung berhenti", "Justru `break` yang menghentikan switch."],
      ["Case berikutnya ikut dijalankan", "Betul. Ini disebut fall-through."],
      ["Langsung lompat ke default", "Eksekusi lanjut ke case tepat di bawahnya, bukan ke default."],
    ],
  }, {
    title: "Missing break",
    prompt: "In a `switch`, what happens when a `case` has no `break`?",
    hint: "Picture water spilling onto the next step.",
    options: [
      ["The compiler rejects it", "It still compiles."],
      ["The switch stops right away", "It's `break` that stops a switch."],
      ["The next case runs too", "Right. This is called fall-through."],
      ["It jumps to default", "Execution continues into the case right below, not default."],
    ],
  }),
  blank("c-if-02", "int age = 20;\nprintf(\"%s\", age >= 17 [[0]] \"dewasa\" [[1]] \"remaja\");", [["?"], [":"]], {
    title: "Operator ternary",
    prompt: "Lengkapi operator ternary yang memilih teks berdasarkan umur.",
    hint: "Tanda tanya untuk \"kalau benar\", lalu satu tanda untuk \"kalau salah\".",
  }, {
    title: "Ternary operator",
    prompt: "Complete the ternary operator that picks a text based on age.",
    hint: "A question mark for \"if true\", then one symbol for \"otherwise\".",
  }),
  quiz("c-loop-01", 3, {
    title: "Minimal sekali",
    prompt: "Perulangan mana yang isinya selalu jalan minimal satu kali?",
    hint: "Perulangan yang mengecek syarat di bagian akhir.",
    options: [
      ["`for`", "for mengecek syarat sebelum putaran pertama."],
      ["`while`", "while juga mengecek dulu, jadi bisa tidak jalan."],
      ["`switch`", "switch bukan perulangan."],
      ["`do-while`", "Betul. Isinya dijalankan dulu, baru syaratnya dicek."],
    ],
  }, {
    title: "At least once",
    prompt: "Which loop always runs its body at least once?",
    hint: "The loop that checks its condition at the end.",
    options: [
      ["`for`", "for checks before the first round."],
      ["`while`", "while also checks first, so it may never run."],
      ["`switch`", "switch isn't a loop."],
      ["`do-while`", "Right. It runs the body first, then checks."],
    ],
  }),
  blank("c-loop-02", "for (int i = 0; i [[0]] 3; i++) {\n    printf(\"%d \", i);\n}\n// output: 0 1 2", [["<"]], {
    title: "Batas loop",
    prompt: "Lengkapi syarat supaya outputnya 0 1 2.",
    hint: "3 tidak boleh ikut tercetak.",
  }, {
    title: "Loop limit",
    prompt: "Complete the condition so the output is 0 1 2.",
    hint: "3 must not be printed.",
  }),
  quiz("c-array-01", 0, {
    title: "Index terakhir",
    prompt: "`int nums[4];` Index terakhir yang aman dipakai adalah...",
    hint: "Index dimulai dari 0.",
    options: [
      ["3", "Betul. Empat kotak: 0, 1, 2, 3."],
      ["4", "`nums[4]` sudah di luar array dan membaca memori sembarangan."],
      ["5", "Itu jauh di luar batas array."],
      ["Tergantung isi array", "Batasnya ditentukan ukuran, bukan isinya."],
    ],
  }, {
    title: "Last index",
    prompt: "`int nums[4];` The last safe index is...",
    hint: "Indexes start at 0.",
    options: [
      ["3", "Right. Four boxes: 0, 1, 2, 3."],
      ["4", "`nums[4]` is outside the array and reads random memory."],
      ["5", "That's far beyond the array."],
      ["It depends on the contents", "The size sets the limit, not the contents."],
    ],
  }),
  blank("c-array-02", "char a[] = \"kopi\", b[] = \"kopi\";\nif ([[0]](a, b) == 0) {\n    printf(\"sama\");\n}", [["strcmp"]], {
    title: "Bandingkan string",
    prompt: "Bandingkan dua string dengan fungsi dari string.h.",
    hint: "Singkatan dari \"string compare\".",
  }, {
    title: "Compare strings",
    prompt: "Compare two strings with a function from string.h.",
    hint: "Short for \"string compare\".",
  }),
  quiz("c-fungsi-01", 1, {
    title: "Kasus dasar",
    prompt: "Apa yang terjadi pada fungsi rekursif tanpa kasus dasar?",
    hint: "Siapa yang menyuruhnya berhenti?",
    options: [
      ["Langsung mengembalikan 0", "Tidak ada yang mengembalikan nilai kalau tidak pernah berhenti."],
      ["Memanggil dirinya terus sampai memori stack habis (crash)", "Betul. Tanpa kasus dasar, panggilan tidak pernah berhenti."],
      ["Compiler menambahkan kasus dasar otomatis", "Compiler tidak menebak logika programmu."],
      ["Hanya jalan sekali", "Fungsi rekursif memanggil dirinya lagi, jadi tidak berhenti sekali."],
    ],
  }, {
    title: "Base case",
    prompt: "What happens to a recursive function with no base case?",
    hint: "Who tells it to stop?",
    options: [
      ["It returns 0 right away", "Nothing returns if it never stops."],
      ["It calls itself until the stack memory runs out (crash)", "Right. With no base case the calls never stop."],
      ["The compiler adds one", "The compiler doesn't guess your logic."],
      ["It runs only once", "It keeps calling itself, so it doesn't stop after one."],
    ],
  }),
  blank("c-fungsi-02", "[[0]] beep(void) {\n    printf(\"beep\\n\");\n}", [["void"]], {
    title: "Tanpa nilai kembali",
    prompt: "Tulis tipe kembali untuk fungsi yang tidak mengembalikan apa-apa.",
    hint: "Kata Inggris yang berarti \"kosong\".",
  }, {
    title: "No return value",
    prompt: "Write the return type for a function that returns nothing.",
    hint: "The English word for \"empty\".",
  }),
  quiz("c-pointer-01", 2, {
    title: "Membaca lewat pointer",
    prompt: "`int x = 9; int *p = &x;` Ekspresi mana yang bernilai 9?",
    hint: "Tanda bintang saat dipakai berarti \"isi di alamat itu\".",
    options: [
      ["`p`", "`p` berisi alamat, bukan 9."],
      ["`&p`", "Itu alamat milik pointer p sendiri."],
      ["`*p`", "Betul. `*p` membuka alamat yang disimpan p, isinya 9."],
      ["`&x`", "Itu alamat x, sama dengan isi p."],
    ],
  }, {
    title: "Reading through a pointer",
    prompt: "`int x = 9; int *p = &x;` Which expression equals 9?",
    hint: "A star in use means \"what's at that address\".",
    options: [
      ["`p`", "`p` holds an address, not 9."],
      ["`&p`", "That's the address of p itself."],
      ["`*p`", "Right. `*p` opens the address stored in p, which holds 9."],
      ["`&x`", "That's x's address, the same as what p holds."],
    ],
  }),
  blank("c-pointer-02", "void reset(int *n) {\n    [[0]]n = 0;\n}\n\nint score = 50;\nreset([[1]]score);", [["*"], ["&"]], {
    title: "Ubah lewat fungsi",
    prompt: "Lengkapi supaya fungsi reset benar-benar mengubah score jadi 0.",
    hint: "Di dalam fungsi: buka isi alamatnya. Saat memanggil: kirim alamatnya.",
  }, {
    title: "Change it from a function",
    prompt: "Complete the code so reset really sets score to 0.",
    hint: "Inside the function: open the address. When calling: send the address.",
  }),
  quiz("c-struct-01", 3, {
    title: "Panah atau titik",
    prompt: "`Point *p = &hero;` Cara mengakses kolom x lewat p adalah...",
    hint: "Lewat pointer, bukan lewat variabel langsung.",
    options: [
      ["`p.x`", "Titik dipakai untuk variabel struct, bukan pointer."],
      ["`*p.x`", "Urutannya salah: titik dikerjakan lebih dulu daripada bintang."],
      ["`&p.x`", "Itu alamat, bukan nilai x."],
      ["`p->x`", "Betul. Panah mengakses kolom lewat pointer."],
    ],
  }, {
    title: "Arrow or dot",
    prompt: "`Point *p = &hero;` How do you reach the x field through p?",
    hint: "Through a pointer, not a variable.",
    options: [
      ["`p.x`", "The dot is for struct variables, not pointers."],
      ["`*p.x`", "Wrong order: the dot binds before the star."],
      ["`&p.x`", "That's an address, not the value of x."],
      ["`p->x`", "Right. The arrow reaches a field through a pointer."],
    ],
  }),
  blank("c-struct-02", "[[0]] Color { RED, GREEN, BLUE };\nprintf(\"%d\", BLUE);  // 2", [["enum"]], {
    title: "Pilihan bernama",
    prompt: "Buat tipe yang memberi nama pada angka 0, 1, 2.",
    hint: "Singkatan dari enumeration.",
  }, {
    title: "Named choices",
    prompt: "Make a type that names the numbers 0, 1, 2.",
    hint: "Short for enumeration.",
  }),
  quiz("c-memori-01", 0, {
    title: "Pasangan malloc",
    prompt: "Setiap memori dari `malloc` harus dikembalikan dengan...",
    hint: "Kata Inggris yang berarti \"bebaskan\".",
    options: [
      ["`free()`", "Betul. `free` mengembalikan memori ke sistem."],
      ["`delete`", "`delete` milik C++, bukan C."],
      ["`fclose()`", "fclose untuk menutup file."],
      ["Tidak perlu, otomatis", "C tidak punya garbage collector. Lupa free = memory leak."],
    ],
  }, {
    title: "malloc's partner",
    prompt: "Memory from `malloc` must be given back with...",
    hint: "The English word for \"release\".",
    options: [
      ["`free()`", "Right. `free` returns the memory to the system."],
      ["`delete`", "`delete` is C++, not C."],
      ["`fclose()`", "fclose closes files."],
      ["Nothing, it's automatic", "C has no garbage collector. Forgetting free is a leak."],
    ],
  }),
  blank("c-memori-02", "FILE *f = fopen(\"log.txt\", \"[[0]]\");\nfprintf(f, \"baris baru\\n\");\n[[1]](f);", [["a"], ["fclose"]], {
    title: "Tambah ke file",
    prompt: "Buka file untuk menambah di akhir, lalu tutup file-nya.",
    hint: "Mode untuk append, lalu fungsi penutup file.",
  }, {
    title: "Append to a file",
    prompt: "Open the file to add at the end, then close it.",
    hint: "The append mode, then the function that closes a file.",
  }),
];
export default pack;

import { blank, quiz } from "@/lib/exercise-pack";

// rust course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("rust-halo-01", 0, {
    title: "Tanda seru",
    prompt: "Tanda `!` pada `println!` menunjukkan bahwa itu adalah...",
    hint: "Bukan fungsi biasa.",
    options: [
      ["Macro", "Betul. Macro diakhiri `!` dan diproses saat compile."],
      ["Perintah wajib", "`!` tidak berarti wajib."],
      ["Fungsi yang bisa error", "Error di Rust ditangani dengan Result, bukan `!`."],
      ["Negasi (bukan)", "`!` di depan nilai bool berarti bukan, tapi di belakang nama berarti macro."],
    ],
  }, {
    title: "The exclamation mark",
    prompt: "The `!` in `println!` shows that it's a...",
    hint: "Not a plain function.",
    options: [
      ["Macro", "Right. Macros end in `!` and are processed at compile time."],
      ["Required command", "`!` doesn't mean required."],
      ["Function that can fail", "Rust handles errors with Result, not `!`."],
      ["Negation (not)", "`!` before a bool means not, but after a name it means macro."],
    ],
  }),
  blank("rust-halo-02", "[[0]] main() {\n    let city = \"Malang\";\n    println!(\"Aku dari [[1]]\");\n}", [["fn"], ["{city}"]], {
    title: "Tampilkan kota",
    prompt: "Lengkapi kata kunci fungsi, lalu sisipkan variabel city langsung di dalam teks.",
    hint: "Kata kunci dua huruf, lalu nama variabel di dalam kurung kurawal.",
  }, {
    title: "Print the city",
    prompt: "Fill in the function keyword, then put the city variable straight into the text.",
    hint: "A two-letter keyword, then the variable name in curly braces.",
  }),
  quiz("rust-variabel-01", 2, {
    title: "Kenapa error",
    prompt: "`let score = 10; score += 5;` gagal compile. Perbaikannya...",
    hint: "Variabel Rust tetap secara default.",
    options: [
      ["Ganti `+=` dengan `=+`", "Bukan masalah operator."],
      ["Tambah `const` di depan", "const juga tidak bisa diubah."],
      ["Tulis `let mut score = 10;`", "Betul. `mut` mengizinkan variabel diubah."],
      ["Beri tipe `: i32`", "Tipe tidak membuat variabel bisa diubah."],
    ],
  }, {
    title: "Why the error",
    prompt: "`let score = 10; score += 5;` fails to compile. The fix is...",
    hint: "Rust variables are fixed by default.",
    options: [
      ["Swap `+=` for `=+`", "It isn't an operator problem."],
      ["Add `const` in front", "const can't change either."],
      ["Write `let mut score = 10;`", "Right. `mut` lets the variable change."],
      ["Add the type `: i32`", "A type doesn't make a variable changeable."],
    ],
  }),
  blank("rust-variabel-02", "let [[0]] coins = 0;\ncoins += 10;\nlet big = coins [[1]] i64;", [["mut"], ["as"]], {
    title: "Ubah dan konversi",
    prompt: "Buat coins bisa diubah, lalu ubah jadi i64.",
    hint: "Kata kunci \"bisa berubah\", lalu kata konversi tipe.",
  }, {
    title: "Change and convert",
    prompt: "Make coins changeable, then convert it to i64.",
    hint: "The \"can change\" keyword, then the type conversion word.",
  }),
  quiz("rust-alur-01", 3, {
    title: "Rentang",
    prompt: "Berapa kali `for i in 0..5` berputar?",
    hint: "`..` tidak termasuk angka akhir.",
    options: [
      ["6", "Itu kalau memakai `0..=5`."],
      ["4", "Mulainya dari 0, jadi lebih dari 4."],
      ["Tak terbatas", "Rentang ini punya akhir."],
      ["5", "Betul. 0, 1, 2, 3, 4."],
    ],
  }, {
    title: "Ranges",
    prompt: "How many times does `for i in 0..5` loop?",
    hint: "`..` doesn't include the end number.",
    options: [
      ["6", "That's with `0..=5`."],
      ["4", "It starts at 0, so it's more than 4."],
      ["Forever", "This range has an end."],
      ["5", "Right. 0, 1, 2, 3, 4."],
    ],
  }),
  blank("rust-alur-02", "let hp = 12;\nlet label = [[0]] hp > 50 { \"sehat\" } else { \"lemah\" };\nlet mut n = 0;\nlet x = [[1]] {\n    n += 1;\n    if n == 4 { break n * 2; }\n};", [["if"], ["loop"]], {
    title: "Ekspresi",
    prompt: "Isi label dengan if sebagai ekspresi, lalu pakai loop yang mengembalikan nilai lewat break.",
    hint: "Kata kondisi, lalu loop tanpa syarat.",
  }, {
    title: "Expressions",
    prompt: "Fill label using if as an expression, then use a loop that returns a value through break.",
    hint: "The condition word, then the loop with no condition.",
  }),
  quiz("rust-fungsi-01", 1, {
    title: "Titik koma",
    prompt: "`fn double(x: i32) -> i32 { x * 2; }` gagal compile. Kenapa?",
    hint: "Perhatikan akhir baris.",
    options: [
      ["x harus mut", "x tidak diubah, jadi tidak perlu mut."],
      ["Titik koma membuat badan fungsi tidak menghasilkan i32", "Betul. Hapus titik komanya: `x * 2`."],
      ["Tipe hasil harus ditulis `: i32`", "Tipe hasil memang ditulis dengan `->`."],
      ["Fungsi wajib memakai return", "Ekspresi terakhir tanpa titik koma sudah cukup."],
    ],
  }, {
    title: "The semicolon",
    prompt: "`fn double(x: i32) -> i32 { x * 2; }` fails to compile. Why?",
    hint: "Look at the end of the line.",
    options: [
      ["x must be mut", "x isn't changed, so it doesn't need mut."],
      ["The semicolon means the body doesn't produce an i32", "Right. Remove the semicolon: `x * 2`."],
      ["The result type must be written `: i32`", "Result types are written with `->`."],
      ["Functions must use return", "A last expression without a semicolon is enough."],
    ],
  }),
  blank("rust-fungsi-02", "fn area(w: u32, h: u32) [[0]] u32 {\n    w * h\n}", [["->"]], {
    title: "Tipe hasil",
    prompt: "Tulis tanda yang menunjukkan tipe hasil fungsi.",
    hint: "Panah dari tanda minus dan lebih besar.",
  }, {
    title: "The result type",
    prompt: "Write the sign that shows the function's result type.",
    hint: "An arrow made of a minus and a greater-than sign.",
  }),
  quiz("rust-ownership-01", 0, {
    title: "Setelah move",
    prompt: "`let a = String::from(\"x\"); let b = a; println!(\"{a}\");` Apa yang terjadi?",
    hint: "String berpindah pemilik.",
    options: [
      ["Error compile: a sudah dipindahkan ke b", "Betul. Pakai `a.clone()` kalau butuh keduanya."],
      ["Tampil x", "a tidak lagi memiliki teks itu."],
      ["Tampil teks kosong", "Rust tidak membiarkan a dipakai sama sekali."],
      ["Program crash saat jalan", "Rust menangkapnya saat compile, sebelum program jalan."],
    ],
  }, {
    title: "After a move",
    prompt: "`let a = String::from(\"x\"); let b = a; println!(\"{a}\");` What happens?",
    hint: "The String changes owner.",
    options: [
      ["Compile error: a was moved to b", "Right. Use `a.clone()` if you need both."],
      ["It prints x", "a no longer owns that text."],
      ["It prints empty text", "Rust won't let a be used at all."],
      ["It crashes at runtime", "Rust catches it at compile time, before the program runs."],
    ],
  }),
  blank("rust-ownership-02", "let a = String::from(\"peta\");\nlet b = a.[[0]]();\nprintln!(\"{a} {b}\");", [["clone"]], {
    title: "Dua salinan",
    prompt: "Buat b sebagai salinan penuh supaya a tetap bisa dipakai.",
    hint: "Method untuk menggandakan.",
  }, {
    title: "Two copies",
    prompt: "Make b a full copy so a can still be used.",
    hint: "The duplicating method.",
  }),
  quiz("rust-borrow-01", 2, {
    title: "Aturan pinjam",
    prompt: "Mana yang diizinkan Rust pada saat yang sama?",
    hint: "Banyak pembaca atau satu penulis.",
    options: [
      ["Dua `&mut` ke variabel yang sama", "Hanya boleh satu peminjam yang mengubah."],
      ["Satu `&mut` dan satu `&` sekaligus", "Saat ada &mut, tidak boleh ada peminjam lain."],
      ["Tiga `&` ke variabel yang sama", "Betul. Banyak peminjam baca boleh bersamaan."],
      ["Tidak ada, Rust melarang semua peminjaman", "Peminjaman justru inti Rust."],
    ],
  }, {
    title: "Borrowing rules",
    prompt: "Which does Rust allow at the same time?",
    hint: "Many readers or one writer.",
    options: [
      ["Two `&mut` to the same variable", "Only one borrower may change it."],
      ["One `&mut` and one `&` together", "While a &mut exists, no other borrows are allowed."],
      ["Three `&` to the same variable", "Right. Many read-only borrows can coexist."],
      ["None, Rust bans all borrowing", "Borrowing is at the heart of Rust."],
    ],
  }),
  blank("rust-borrow-02", "fn shout(text: [[0]]String) {\n    text.push_str(\"!\");\n}\n\nlet mut s = String::from(\"halo\");\nshout([[1]]s);", [["&mut "], ["&mut "]], {
    title: "Pinjam untuk mengubah",
    prompt: "Buat shout meminjam teks dan boleh mengubahnya, di parameter dan saat memanggil.",
    hint: "Tanda pinjam diikuti kata \"bisa berubah\" (dan spasi).",
  }, {
    title: "Borrow to change",
    prompt: "Make shout borrow the text and be allowed to change it, in the parameter and the call.",
    hint: "The borrow sign followed by the \"changeable\" word (and a space).",
  }),
  quiz("rust-struct-01", 3, {
    title: "Memanggil new",
    prompt: "`impl Hero { fn new(name: &str) -> Self { ... } }` Cara memanggilnya adalah...",
    hint: "Fungsi tanpa self dipanggil lewat nama tipe.",
    options: [
      ["`Hero.new(\"Bit\")`", "Titik dipakai untuk method pada objek, bukan fungsi tipe."],
      ["`new Hero(\"Bit\")`", "Rust tidak punya kata kunci new."],
      ["`Hero->new(\"Bit\")`", "Rust tidak memakai panah untuk ini."],
      ["`Hero::new(\"Bit\")`", "Betul. Dua titik dua untuk fungsi milik tipe."],
    ],
  }, {
    title: "Calling new",
    prompt: "`impl Hero { fn new(name: &str) -> Self { ... } }` How do you call it?",
    hint: "Functions without self are called through the type name.",
    options: [
      ["`Hero.new(\"Bit\")`", "A dot is for methods on a value, not type functions."],
      ["`new Hero(\"Bit\")`", "Rust has no new keyword."],
      ["`Hero->new(\"Bit\")`", "Rust doesn't use an arrow for this."],
      ["`Hero::new(\"Bit\")`", "Right. Double colon for functions that belong to a type."],
    ],
  }),
  blank("rust-struct-02", "impl Counter {\n    fn bump([[0]] self) {\n        self.count += 1;\n    }\n}", [["&mut"]], {
    title: "Method pengubah",
    prompt: "Method ini mengubah count. Lengkapi jenis self-nya.",
    hint: "Pinjaman yang boleh mengubah.",
  }, {
    title: "A changing method",
    prompt: "This method changes count. Fill in the kind of self.",
    hint: "The borrow that's allowed to change things.",
  }),
  quiz("rust-enum-01", 1, {
    title: "Pengganti null",
    prompt: "Fungsi mencari pengguna, dan bisa saja tidak ketemu. Tipe hasil yang paling tepat di Rust adalah...",
    hint: "Ada isinya atau tidak.",
    options: [
      ["`User` dan kembalikan null kalau tidak ada", "Rust tidak punya null."],
      ["`Option<User>`", "Betul. Some(user) kalau ketemu, None kalau tidak."],
      ["`bool`", "bool tidak membawa data pengguna."],
      ["`String`", "Teks tidak cocok untuk data pengguna lengkap."],
    ],
  }, {
    title: "Instead of null",
    prompt: "A function looks up a user, who might not exist. The best result type in Rust is...",
    hint: "Either something or nothing.",
    options: [
      ["`User`, returning null when missing", "Rust has no null."],
      ["`Option<User>`", "Right. Some(user) when found, None when not."],
      ["`bool`", "A bool carries no user data."],
      ["`String`", "Text doesn't fit full user data."],
    ],
  }),
  blank("rust-enum-02", "[[0]] find(&bag, \"kunci\") {\n    [[1]](i) => println!(\"slot {i}\"),\n    None => println!(\"tidak ada\"),\n}", [["match"], ["Some"]], {
    title: "Periksa hasil",
    prompt: "Periksa Option hasil find dan tangani kasus ada isinya.",
    hint: "Kata kunci pemeriksa pola, lalu varian \"ada isinya\".",
  }, {
    title: "Check the result",
    prompt: "Check the Option from find and handle the case where there's a value.",
    hint: "The pattern-checking keyword, then the \"has a value\" variant.",
  }),
  quiz("rust-koleksi-01", 0, {
    title: "Ambil yang aman",
    prompt: "`let v = vec![1, 2, 3];` Mana yang tidak membuat program panik kalau indeksnya di luar batas?",
    hint: "Yang mengembalikan Option.",
    options: [
      ["`v.get(10)`", "Betul. Hasilnya None, bukan panik."],
      ["`v[10]`", "Indeks langsung di luar batas membuat panik."],
      ["`v.at(10)`", "Vec Rust tidak punya at."],
      ["`v.index(10)`", "Ini sama saja dengan v[10]."],
    ],
  }, {
    title: "The safe way",
    prompt: "`let v = vec![1, 2, 3];` Which won't panic when the index is out of range?",
    hint: "The one that returns an Option.",
    options: [
      ["`v.get(10)`", "Right. It gives None, not a panic."],
      ["`v[10]`", "Direct indexing out of range panics."],
      ["`v.at(10)`", "Rust's Vec has no at."],
      ["`v.index(10)`", "That's the same as v[10]."],
    ],
  }),
  blank("rust-koleksi-02", "let doubled: Vec<i32> = nums.iter()\n    .[[0]](|n| n * 2)\n    .[[1]]();", [["map"], ["collect"]], {
    title: "Kali dua",
    prompt: "Kalikan setiap angka dengan dua, lalu kumpulkan jadi Vec.",
    hint: "Langkah \"ubah\", lalu langkah \"kumpulkan\".",
  }, {
    title: "Times two",
    prompt: "Multiply every number by two, then gather them into a Vec.",
    hint: "The \"transform\" step, then the \"gather\" step.",
  }),
  quiz("rust-result-01", 2, {
    title: "Tanda tanya",
    prompt: "Di dalam fungsi yang mengembalikan Result, `let n: i32 = text.parse()?;` artinya...",
    hint: "Apa yang terjadi kalau parse gagal?",
    options: [
      ["Abaikan error dan pakai 0", "? tidak memberi nilai cadangan."],
      ["Panik kalau gagal", "Itu perilaku unwrap."],
      ["Kalau gagal, langsung kembalikan Err dari fungsi ini", "Betul. Kalau berhasil, n berisi angkanya."],
      ["Tanyakan ke pengguna", "? tidak berhubungan dengan input pengguna."],
    ],
  }, {
    title: "The question mark",
    prompt: "Inside a function that returns a Result, `let n: i32 = text.parse()?;` means...",
    hint: "What happens if parse fails?",
    options: [
      ["Ignore the error and use 0", "? gives no fallback value."],
      ["Panic on failure", "That's what unwrap does."],
      ["On failure, return the Err from this function right away", "Right. On success, n holds the number."],
      ["Ask the user", "? has nothing to do with user input."],
    ],
  }),
  blank("rust-result-02", "fn check_age(age: i32) -> Result<i32, String> {\n    if age < 0 {\n        return [[0]](\"umur negatif\".to_string());\n    }\n    [[1]](age)\n}", [["Err"], ["Ok"]], {
    title: "Berhasil atau gagal",
    prompt: "Kembalikan kegagalan untuk umur negatif, dan keberhasilan untuk sisanya.",
    hint: "Dua varian Result.",
  }, {
    title: "Success or failure",
    prompt: "Return a failure for negative ages, and a success otherwise.",
    hint: "The two variants of Result.",
  }),
];
export default pack;

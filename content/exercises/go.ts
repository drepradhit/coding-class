import { blank, quiz } from "@/lib/exercise-pack";

// go course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("go-halo-01", 1, {
    title: "Program gagal",
    prompt: "Kamu menulis `import \"os\"` tapi tidak memakai os di mana pun. Apa yang terjadi saat `go run`?",
    hint: "Go sangat tegas soal kode yang tidak terpakai.",
    options: [
      ["Jalan normal", "Go menolak import yang tidak dipakai."],
      ["Gagal compile", "Betul. Import yang tidak dipakai adalah error di Go."],
      ["Hanya muncul peringatan", "Di Go, ini bukan sekadar peringatan."],
      ["os dihapus otomatis saat jalan", "go run tidak mengubah kodemu. (Alat editor seperti goimports bisa, tapi itu terpisah.)"],
    ],
  }, {
    title: "A failed build",
    prompt: "You wrote `import \"os\"` but never use os. What happens on `go run`?",
    hint: "Go is very strict about unused code.",
    options: [
      ["It runs normally", "Go rejects unused imports."],
      ["The build fails", "Right. An unused import is an error in Go."],
      ["Just a warning", "In Go this is more than a warning."],
      ["os is removed automatically at runtime", "go run doesn't edit your code. (Editor tools like goimports can, but that's separate.)"],
    ],
  }),
  blank("go-halo-02", "package [[0]]\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.[[1]](\"Halo dari Go\")\n}", [["main"], ["Println"]], {
    title: "Lengkapi program",
    prompt: "Jadikan ini program yang bisa dijalankan, lalu tampilkan teks dengan baris baru.",
    hint: "Nama package untuk program, lalu fungsi cetak + line.",
  }, {
    title: "Complete the program",
    prompt: "Make this a runnable program, then print the text with a new line.",
    hint: "The package name for programs, then the print + line function.",
  }),
  quiz("go-variabel-01", 3, {
    title: "Zero value",
    prompt: "`var name string; var ok bool; var n int` lalu `fmt.Println(n, ok, name == \"\")`. Hasilnya...",
    hint: "Variabel tanpa nilai awal mendapat zero value.",
    options: [
      ["Error: belum diisi", "Go selalu memberi zero value, jadi tidak error."],
      ["`nil nil true`", "int dan bool punya zero value 0 dan false, bukan nil."],
      ["`0 true false`", "Zero value bool adalah false, dan string kosong sama dengan \"\"."],
      ["`0 false true`", "Betul. int → 0, bool → false, string → \"\"."],
    ],
  }, {
    title: "Zero values",
    prompt: "`var name string; var ok bool; var n int` then `fmt.Println(n, ok, name == \"\")`. The output is...",
    hint: "Variables with no starting value get a zero value.",
    options: [
      ["Error: not set", "Go always gives a zero value, so no error."],
      ["`nil nil true`", "int and bool have zero values 0 and false, not nil."],
      ["`0 true false`", "bool's zero value is false, and an empty string equals \"\"."],
      ["`0 false true`", "Right. int → 0, bool → false, string → \"\"."],
    ],
  }),
  blank("go-variabel-02", "price := 12000\ntax := 0.11\ntotal := [[0]](price) * (1 + tax)\nlevel [[1]] 5", [["float64"], [":="]], {
    title: "Konversi dan deklarasi",
    prompt: "Ubah price ke pecahan supaya bisa dikalikan, lalu buat variabel level dengan cara singkat.",
    hint: "Tipe pecahan Go, lalu operator deklarasi singkat.",
  }, {
    title: "Convert and declare",
    prompt: "Convert price to a decimal so it can be multiplied, then declare level the short way.",
    hint: "Go's decimal type, then the short declaration operator.",
  }),
  quiz("go-alur-01", 0, {
    title: "Pengganti while",
    prompt: "Bagaimana menulis \"ulang selama x < 10\" di Go?",
    hint: "Go hanya punya satu kata kunci loop.",
    options: [
      ["`for x < 10 { ... }`", "Betul. for dengan satu syarat bekerja seperti while."],
      ["`while x < 10 { ... }`", "Go tidak punya while."],
      ["`loop x < 10 { ... }`", "Go tidak punya kata kunci loop."],
      ["`for (x < 10) do { ... }`", "Tidak ada do, dan kurung biasa tidak dipakai."],
    ],
  }, {
    title: "Instead of while",
    prompt: "How do you write \"repeat while x < 10\" in Go?",
    hint: "Go has just one loop keyword.",
    options: [
      ["`for x < 10 { ... }`", "Right. for with one condition works like while."],
      ["`while x < 10 { ... }`", "Go has no while."],
      ["`loop x < 10 { ... }`", "Go has no loop keyword."],
      ["`for (x < 10) do { ... }`", "There's no do, and parentheses aren't used."],
    ],
  }),
  blank("go-alur-02", "names := []string{\"Ana\", \"Bo\"}\nfor [[0]], n := [[1]] names {\n    fmt.Println(n)\n}", [["_"], ["range"]], {
    title: "Tanpa indeks",
    prompt: "Telusuri semua nama, abaikan indeksnya.",
    hint: "Tanda \"abaikan\", lalu kata kunci penelusur koleksi.",
  }, {
    title: "No index",
    prompt: "Walk through every name and ignore the index.",
    hint: "The \"ignore\" sign, then the collection-walking keyword.",
  }),
  quiz("go-fungsi-01", 2, {
    title: "Cek error",
    prompt: "`n, err := strconv.Atoi(input)` Kapan konversinya berhasil?",
    hint: "Kosongnya error di Go punya nama khusus.",
    options: [
      ["Saat `n != 0`", "0 bisa jadi hasil yang sah, misalnya input \"0\"."],
      ["Saat `err == true`", "err bukan bool."],
      ["Saat `err == nil`", "Betul. nil berarti tidak ada error."],
      ["Selalu berhasil", "Input seperti \"abc\" akan gagal."],
    ],
  }, {
    title: "Checking the error",
    prompt: "`n, err := strconv.Atoi(input)` When did the conversion succeed?",
    hint: "Go has a special name for \"no error\".",
    options: [
      ["When `n != 0`", "0 can be a valid result, such as for input \"0\"."],
      ["When `err == true`", "err isn't a bool."],
      ["When `err == nil`", "Right. nil means no error."],
      ["It always succeeds", "Input like \"abc\" fails."],
    ],
  }),
  blank("go-fungsi-02", "func open(name string) (string, [[0]]) {\n    if name == \"\" {\n        return \"\", errors.New(\"nama kosong\")\n    }\n    return \"isi \" + name, [[1]]\n}", [["error"], ["nil"]], {
    title: "Kembalikan error",
    prompt: "Fungsi mengembalikan teks dan error. Lengkapi tipe kedua dan nilai \"tidak ada error\".",
    hint: "Tipe bawaan untuk kegagalan, lalu nilai kosong untuk error.",
  }, {
    title: "Return an error",
    prompt: "The function returns text and an error. Fill in the second type and the \"no error\" value.",
    hint: "The built-in type for failure, then the empty value for errors.",
  }),
  quiz("go-slice-01", 1, {
    title: "append yang hilang",
    prompt: "`xs := []int{1}; append(xs, 2); fmt.Println(len(xs))` Apa yang terjadi?",
    hint: "append mengembalikan slice baru.",
    options: [
      ["Tampil 2", "Hasil append tidak disimpan ke xs."],
      ["Gagal compile", "Betul. Hasil append yang tidak dipakai ditolak compiler Go. Tulis `xs = append(xs, 2)`."],
      ["Tampil 1 tanpa masalah", "Go tidak membiarkan hasil append dibuang begitu saja."],
      ["Program panik", "Masalahnya ketahuan saat compile, sebelum program jalan."],
    ],
  }, {
    title: "The lost append",
    prompt: "`xs := []int{1}; append(xs, 2); fmt.Println(len(xs))` What happens?",
    hint: "append returns a new slice.",
    options: [
      ["It prints 2", "The result of append isn't stored in xs."],
      ["The build fails", "Right. Go rejects an unused append result. Write `xs = append(xs, 2)`."],
      ["It prints 1, no problem", "Go doesn't let you throw away append's result."],
      ["The program panics", "It's caught at compile time, before the program runs."],
    ],
  }),
  blank("go-slice-02", "stock := map[string]int{\"teh\": 3}\nqty, [[0]] := stock[\"kopi\"]\nif !ok {\n    fmt.Println(\"kopi habis\")\n}\n[[1]](stock, \"teh\")", [["ok"], ["delete"]], {
    title: "Cek dan hapus",
    prompt: "Ambil nilai kedua untuk mengecek kunci ada atau tidak, lalu hapus teh dari map.",
    hint: "Nama variabel yang dipakai di if, lalu fungsi bawaan penghapus.",
  }, {
    title: "Check and remove",
    prompt: "Take the second value to check whether the key exists, then remove tea from the map.",
    hint: "The variable name used in the if, then the built-in removal function.",
  }),
  quiz("go-struct-01", 3, {
    title: "HP tidak berubah",
    prompt: "`func (h Hero) Hurt(n int) { h.HP -= n }` dipanggil, tapi HP pemain tidak berkurang. Kenapa?",
    hint: "Lihat receiver-nya.",
    options: [
      ["HP harus huruf kecil", "Huruf besar hanya soal ekspor, bukan soal perubahan."],
      ["Harus memakai return", "return tidak dibutuhkan untuk mengubah data asli."],
      ["Go tidak punya method", "Go punya method, dengan receiver."],
      ["Receiver-nya value, jadi yang diubah salinan", "Betul. Pakai `(h *Hero)` supaya aslinya berubah."],
    ],
  }, {
    title: "HP didn't change",
    prompt: "`func (h Hero) Hurt(n int) { h.HP -= n }` is called, but the player's HP doesn't drop. Why?",
    hint: "Look at the receiver.",
    options: [
      ["HP should be lowercase", "Capital letters are about exporting, not changing values."],
      ["It needs a return", "No return is needed to change the original."],
      ["Go has no methods", "Go does have methods, with receivers."],
      ["It's a value receiver, so a copy changes", "Right. Use `(h *Hero)` so the original changes."],
    ],
  }),
  blank("go-struct-02", "type Pet [[0]] {\n    Name string\n}\n\nfunc (p [[1]]Pet) Rename(n string) {\n    p.Name = n\n}", [["struct"], ["*"]], {
    title: "Ganti nama hewan",
    prompt: "Definisikan Pet sebagai struct, dan buat Rename benar-benar mengubah nama aslinya.",
    hint: "Kata kunci kumpulan data, lalu tanda pointer.",
  }, {
    title: "Rename a pet",
    prompt: "Define Pet as a struct, and make Rename really change the original name.",
    hint: "The data-bundle keyword, then the pointer sign.",
  }),
  quiz("go-interface-01", 0, {
    title: "Memenuhi interface",
    prompt: "`type Speaker interface { Speak() string }`. Bagaimana tipe Cat memenuhi Speaker?",
    hint: "Go tidak memakai kata implements.",
    options: [
      ["Cukup punya method `Speak() string`", "Betul. Interface di Go dipenuhi otomatis."],
      ["Menulis `type Cat implements Speaker`", "Go tidak punya implements."],
      ["Menulis `Cat extends Speaker`", "Go tidak punya pewarisan dengan extends."],
      ["Mendaftarkan Cat di dalam interface", "Interface tidak mendaftar tipe-tipe yang memenuhinya."],
    ],
  }, {
    title: "Satisfying an interface",
    prompt: "`type Speaker interface { Speak() string }`. How does type Cat satisfy Speaker?",
    hint: "Go doesn't use the word implements.",
    options: [
      ["It just has a `Speak() string` method", "Right. Go interfaces are satisfied automatically."],
      ["Write `type Cat implements Speaker`", "Go has no implements."],
      ["Write `Cat extends Speaker`", "Go has no extends-style inheritance."],
      ["Register Cat inside the interface", "Interfaces don't list the types that satisfy them."],
    ],
  }),
  blank("go-interface-02", "type Shape [[0]] {\n    Area() float64\n}\n\nfunc (s Square) [[1]]() float64 { return s.Side * s.Side }", [["interface"], ["Area"]], {
    title: "Persegi adalah Shape",
    prompt: "Definisikan Shape sebagai interface, lalu beri Square method yang membuatnya memenuhi Shape.",
    hint: "Kata kunci daftar kemampuan, lalu nama method yang diminta.",
  }, {
    title: "A square is a Shape",
    prompt: "Define Shape as an interface, then give Square the method that makes it a Shape.",
    hint: "The ability-list keyword, then the required method's name.",
  }),
  quiz("go-goroutine-01", 2, {
    title: "main selesai duluan",
    prompt: "`func main() { go fmt.Println(\"hai\") }` Kenapa \"hai\" sering tidak tampil?",
    hint: "Apa yang terjadi pada goroutine saat main selesai?",
    options: [
      ["fmt tidak bisa dipakai di goroutine", "fmt bisa dipakai di goroutine mana pun."],
      ["go hanya untuk fungsi buatan sendiri", "go bisa menjalankan fungsi apa pun."],
      ["main selesai sebelum goroutine sempat jalan, dan program berhenti", "Betul. Tunggu dengan WaitGroup atau channel."],
      ["Goroutine butuh kata kunci await", "Go tidak punya await."],
    ],
  }, {
    title: "main finishes first",
    prompt: "`func main() { go fmt.Println(\"hi\") }` Why does \"hi\" often not appear?",
    hint: "What happens to goroutines when main ends?",
    options: [
      ["fmt can't be used in goroutines", "fmt works in any goroutine."],
      ["go only works with your own functions", "go can run any function."],
      ["main ends before the goroutine runs, and the program stops", "Right. Wait with a WaitGroup or a channel."],
      ["Goroutines need an await keyword", "Go has no await."],
    ],
  }),
  blank("go-goroutine-02", "ch := make([[0]] string)\n[[1]] func() {\n    ch <- \"selesai\"\n}()\nfmt.Println(<-ch)", [["chan"], ["go"]], {
    title: "Kirim lewat pipa",
    prompt: "Buat channel teks, lalu jalankan fungsi sebagai goroutine yang mengirim pesan.",
    hint: "Kata kunci tipe channel, lalu kata untuk menjalankan goroutine.",
  }, {
    title: "Send through the pipe",
    prompt: "Make a channel of strings, then run a function as a goroutine that sends a message.",
    hint: "The channel type keyword, then the word that starts a goroutine.",
  }),
];
export default pack;

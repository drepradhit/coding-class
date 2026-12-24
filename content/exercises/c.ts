import type { Exercise } from "@/lib/exercise";
import { ask, gap, order } from "@/lib/exercise-pack";

export const c: Exercise[] = [
  gap(
    "c-halo-03",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["Salin program ini ke file baru, compile, lalu jalankan. Apa yang tampil di baris kedua?", "Copy this program into a new file, compile it and run it. What does the second line say?"],
      ["Hitung `\\n`-nya. Setiap `\\n` memindahkan tulisan berikutnya ke baris baru.", "Count the `\\n` marks. Each one moves the next text to a new line."],
      ["`Satu` dan `Dua` menempel karena tidak ada `\\n` di antaranya. `Tiga` turun ke baris kedua.", "`One` and `Two` stick together because there is no `\\n` between them. `Three` drops to the second line."],
    ],
    [
      '#include <stdio.h>\n\nint main(void) {\n    printf("Satu");\n    printf("Dua\\n");\n    printf("Tiga\\n");\n    return 0;\n}\n\n// Baris 1: SatuDua\n// Baris 2: [[0]]',
      '#include <stdio.h>\n\nint main(void) {\n    printf("One");\n    printf("Two\\n");\n    printf("Three\\n");\n    return 0;\n}\n\n// Line 1: OneTwo\n// Line 2: [[0]]',
    ],
    [["Tiga", "Three"]],
  ),
  order(
    "c-halo-04",
    [
      ["Dari kode sampai jalan", "From code to a running program"],
      ["Kamu baru membuka VS Code. Urutkan langkahnya sampai program tampil di terminal.", "You just opened VS Code. Order the steps until the program prints in the terminal."],
      ["Compiler membaca file dari disk, bukan dari layar VS Code.", "The compiler reads the file from disk, not from the VS Code window."],
      ["Kalau kamu lupa menyimpan, compiler memakai versi lama tanpa memberi tahu.", "If you forget to save, the compiler uses the old version without telling you."],
    ],
    ["Tulis kode di halo.c", "Simpan filenya", "gcc -Wall halo.c -o halo", "./halo"],
    ["Write code in hello.c", "Save the file", "gcc -Wall hello.c -o hello", "./hello"],
  ),
  ask("c-halo-05", ["Baca pesan errornya", "Read the error message"], ["Compiler menulis `halo.c:7:5: error: expected ';' after expression`. Apa yang kamu lakukan dulu?", "The compiler prints `hello.c:7:5: error: expected ';' after expression`. What do you do first?"], ["Angka pertama setelah nama file adalah nomor baris.", "The first number after the file name is the line."], [
    [["Buka baris 7, dan cek juga akhir baris di atasnya", "Open line 7, and check the end of the line above it too"], ["Betul. Titik koma yang hilang sering ada di akhir baris sebelumnya.", "Right. The missing semicolon is often at the end of the previous line."]],
    [["Hapus baris 5", "Delete line 5"], ["Angka 5 adalah posisi huruf, bukan nomor baris.", "The 5 is the character position, not a line number."]],
    [["Pasang ulang gcc", "Reinstall gcc"], ["Compiler-nya bekerja. Justru ia yang menemukan masalahnya.", "The compiler works. It is the one that found the problem."]],
    [["Jalankan `./halo` lagi", "Run `./hello` again"], ["Compile yang gagal tidak membuat program baru.", "A failed compile does not make a new program."]],
  ]),

  gap(
    "c-variabel-03",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["Jalankan program ini di laptopmu. Angka apa yang tampil?", "Run this program on your laptop. Which number does it print?"],
      ["Ikuti isi `stok` dari atas ke bawah.", "Follow the value of `stock` from top to bottom."],
      ["12 dikurangi 5 menjadi 7, lalu ditambah 3 menjadi 10.", "12 minus 5 is 7, then plus 3 makes 10."],
    ],
    [
      '#include <stdio.h>\n\nint main(void) {\n    int stok = 12;\n    stok = stok - 5;\n    stok = stok + 3;\n    printf("%d\\n", stok);\n    return 0;\n}\n\n// Output: [[0]]',
      '#include <stdio.h>\n\nint main(void) {\n    int stock = 12;\n    stock = stock - 5;\n    stock = stock + 3;\n    printf("%d\\n", stock);\n    return 0;\n}\n\n// Output: [[0]]',
    ],
    [["10"]],
  ),
  gap(
    "c-variabel-04",
    [
      ["Pasangkan tipe dan penanda", "Match types and markers"],
      ["Lengkapi tipe dan penanda `printf` supaya label raknya tampil dengan benar.", "Complete the types and `printf` markers so the shelf label prints correctly."],
      ["Berat punya pecahan. Rak hanya satu huruf.", "The weight has a fraction. The shelf is a single letter."],
      ["`double` memakai `%f`, dan `.1` membatasi satu angka di belakang koma. `char` memakai `%c`.", "`double` uses `%f`, and `.1` limits it to one decimal. `char` uses `%c`."],
    ],
    [
      '#include <stdio.h>\n\nint main(void) {\n    [[0]] berat = 1.5;\n    [[1]] rak = \'B\';\n    printf("%.1[[2]] kg di rak %[[3]]\\n", berat, rak);\n    return 0;\n}',
      '#include <stdio.h>\n\nint main(void) {\n    [[0]] weight = 1.5;\n    [[1]] shelf = \'B\';\n    printf("%.1[[2]] kg on shelf %[[3]]\\n", weight, shelf);\n    return 0;\n}',
    ],
    [["double", "float"], ["char"], ["f"], ["c"]],
  ),
  ask("c-variabel-05", ["Angka yang muncul tiba-tiba", "A number out of nowhere"], ["Program menampilkan `Stok: 32767`, padahal kamu belum pernah menulis angka itu. Penyebab yang paling mungkin?", "A program prints `Stock: 32767`, but you never wrote that number. What is the most likely cause?"], ["Apa isi sebuah variabel sebelum kamu mengisinya?", "What is in a variable before you give it a value?"], [
    [["`stok` dibaca sebelum diberi nilai", "`stock` was read before it had a value"], ["Betul. Isinya sisa dari pemakaian memori sebelumnya.", "Right. It holds whatever was left in that memory."]],
    [["`int` tidak bisa menyimpan angka kecil", "`int` cannot hold small numbers"], ["`int` menyimpan 0, 5, dan angka negatif dengan baik.", "`int` stores 0, 5 and negative numbers just fine."]],
    [["Nama `stok` tidak boleh dipakai", "The name `stock` is not allowed"], ["Nama yang dilarang membuat compile gagal, bukan angka aneh.", "A forbidden name makes the compile fail, it does not give odd numbers."]],
    [["`printf` membulatkan angkanya", "`printf` rounded the number"], ["`%d` menampilkan isi `int` apa adanya.", "`%d` prints an `int` exactly as it is."]],
  ]),

  gap(
    "c-input-03",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["17 roti dibagi ke 5 kotak. Jalankan programnya dan ketik kedua angkanya.", "17 rolls go into 5 boxes. Run the program and type both numbers."],
      ["`/` memberi hasil bagi bulat, `%` memberi sisanya.", "`/` gives the whole result, `%` gives the remainder."],
      ["Setiap kotak berisi 3 roti, jadi 15 roti masuk dan 2 tersisa.", "Each box gets 3 rolls, so 15 fit and 2 are left."],
    ],
    '#include <stdio.h>\n\nint main(void) {\n    printf("%d\\n", 17 / 5);\n    printf("%d\\n", 17 % 5);\n    return 0;\n}\n\n// Output: [[0]]\n// Output: [[1]]',
    [["3"], ["2"]],
  ),
  gap(
    "c-input-04",
    [
      ["Baca harga dari keyboard", "Read a price from the keyboard"],
      ["Lengkapi supaya program membaca angka dan berhenti kalau yang diketik bukan angka.", "Complete the program so it reads a number and stops if something else is typed."],
      ["`scanf` butuh tahu di mana angkanya disimpan, dan memberi tahu berapa angka yang terbaca.", "`scanf` must know where to store the number, and it reports how many it read."],
      ["`&harga` memberi alamatnya. Hasil `1` berarti satu angka berhasil dibaca.", "`&price` gives the address. A result of `1` means one number was read."],
    ],
    [
      '#include <stdio.h>\n\nint main(void) {\n    int harga;\n    if (scanf("%d", [[0]]harga) != [[1]]) {\n        printf("Ketik angka saja\\n");\n        return 1;\n    }\n    printf("%d\\n", harga);\n    return 0;\n}',
      '#include <stdio.h>\n\nint main(void) {\n    int price;\n    if (scanf("%d", [[0]]price) != [[1]]) {\n        printf("Numbers only\\n");\n        return 1;\n    }\n    printf("%d\\n", price);\n    return 0;\n}',
    ],
    [["&"], ["1"]],
  ),
  ask("c-input-05", ["Rata-rata yang salah", "The wrong average"], ["`int a = 7, b = 8;` lalu `double rata = (a + b) / 2;`. Hasilnya `7.0`, bukan `7.5`. Bagaimana memperbaikinya?", "`int a = 7, b = 8;` then `double average = (a + b) / 2;`. The result is `7.0`, not `7.5`. How do you fix it?"], ["Pembagiannya terjadi sebelum hasilnya disimpan ke `double`.", "The division happens before the result is stored in the `double`."], [
    [["Tulis `(a + b) / 2.0`", "Write `(a + b) / 2.0`"], ["Betul. Satu angka pecahan sudah cukup supaya pecahannya tidak dibuang.", "Right. One decimal number is enough to keep the fraction."]],
    [["Ganti `double` menjadi `int`", "Change `double` to `int`"], ["Itu membuang pecahannya dua kali.", "That drops the fraction twice."]],
    [["Tampilkan dengan `%.2f`", "Print it with `%.2f`"], ["Tampilannya menjadi `7.00`. Pecahannya sudah hilang sejak pembagian.", "It would print `7.00`. The fraction was already lost in the division."]],
    [["Hapus kurungnya", "Remove the parentheses"], ["Sekarang hanya `b` yang dibagi 2, dan hasilnya `11`.", "Now only `b` is divided by 2, and the result is `11`."]],
  ]),

  gap(
    "c-if-03",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["Belanja 250 seharusnya mendapat diskon terbesar. Jalankan program ini dan lihat berapa yang keluar.", "A purchase of 250 should get the biggest discount. Run this program and see what comes out."],
      ["Program berhenti di syarat pertama yang benar.", "The program stops at the first condition that is true."],
      ["250 sudah memenuhi `>= 100`, jadi syarat kedua tidak pernah dicek. Tulis yang paling ketat dulu.", "250 already meets `>= 100`, so the second condition is never checked. Put the strictest one first."],
    ],
    '#include <stdio.h>\n\nint main(void) {\n    int total = 250, percent = 0;\n    if (total >= 100) percent = 10;\n    else if (total >= 200) percent = 20;\n    printf("%d\\n", percent);\n    return 0;\n}\n\n// Output: [[0]]',
    [["10"]],
  ),
  gap(
    "c-if-04",
    [
      ["Lengkapi menu warung", "Complete the shop menu"],
      ["Lengkapi `switch` ini supaya setiap pilihan hanya menampilkan satu harga.", "Complete this `switch` so each choice prints exactly one price."],
      ["Pilihan yang tidak ada di menu juga butuh jawaban.", "Choices that are not on the menu need an answer as well."],
      ["`break` menghentikan `switch`, dan `default` menangani semua pilihan lain.", "`break` ends the `switch`, and `default` handles every other choice."],
    ],
    [
      '#include <stdio.h>\n\nint main(void) {\n    int menu = 1;\n    switch (menu) {\n        [[0]] 1:\n            printf("Kopi 15000\\n");\n            [[1]];\n        [[2]]:\n            printf("Menu tidak ada\\n");\n    }\n    return 0;\n}',
      '#include <stdio.h>\n\nint main(void) {\n    int choice = 1;\n    switch (choice) {\n        [[0]] 1:\n            printf("Coffee 15\\n");\n            [[1]];\n        [[2]]:\n            printf("Not on the menu\\n");\n    }\n    return 0;\n}',
    ],
    [["case"], ["break"], ["default"]],
  ),
  ask("c-if-05", ["Selalu dianggap benar", "Always true"], ["Kode `if (stok = 0) { ... } else { printf(\"Ada\"); }` selalu menampilkan `Ada`, dan stoknya menjadi 0. Kenapa?", "The code `if (stock = 0) { ... } else { printf(\"Available\"); }` always prints `Available`, and the stock becomes 0. Why?"], ["Satu tanda `=` punya tugas lain.", "A single `=` has a different job."], [
    [["`=` mengisi `stok` dengan 0. Untuk membandingkan, pakai `==`", "`=` stores 0 in `stock`. Use `==` to compare"], ["Betul. Nilai 0 dianggap salah, jadi `else` yang jalan.", "Right. The value 0 counts as false, so the `else` runs."]],
    [["`stok` harus bertipe `double`", "`stock` must be a `double`"], ["Tipenya tidak bermasalah.", "The type is not the problem."]],
    [["`else` harus ditulis sebelum `if`", "`else` must come before `if`"], ["`else` selalu mengikuti `if`.", "`else` always follows an `if`."]],
    [["`if` tidak bisa memeriksa angka 0", "`if` cannot check for 0"], ["Bisa, dengan `if (stok == 0)`.", "It can, with `if (stock == 0)`."]],
  ]),

  gap(
    "c-loop-03",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["Jalankan program ini. Berapa totalnya?", "Run this program. What is the total?"],
      ["Tulis nilai `i` di setiap putaran: 1, lalu berapa?", "Write down `i` for each round: 1, then what?"],
      ["`i` bernilai 1, 3, dan 5, jadi totalnya 9. Setelah itu `i` menjadi 7 dan perulangan berhenti.", "`i` is 1, 3 and 5, so the total is 9. Then `i` becomes 7 and the loop stops."],
    ],
    '#include <stdio.h>\n\nint main(void) {\n    int total = 0;\n    for (int i = 1; i <= 6; i += 2) {\n        total += i;\n    }\n    printf("%d\\n", total);\n    return 0;\n}\n\n// Output: [[0]]',
    [["9"]],
  ),
  order(
    "c-loop-04",
    [
      ["Kasir yang berhenti di angka 0", "A cashier that stops at 0"],
      ["Susun program yang menjumlahkan harga sampai kasir mengetik `0`.", "Build a program that adds up prices until the cashier types `0`."],
      ["Variabel dibuat dulu. Total ditampilkan setelah perulangan selesai.", "Create the variables first. Print the total after the loop ends."],
      ["Penjumlahan ada di dalam perulangan, dan `printf` di luarnya, supaya total hanya tampil sekali.", "The addition is inside the loop and `printf` is outside, so the total prints only once."],
    ],
    ["#include <stdio.h>", "int main(void) {", "    int total = 0, price;", '    while (scanf("%d", &price) == 1 && price != 0) {', "        total += price;", "    }", '    printf("%d\\n", total);', "    return 0;", "}"],
  ),
  ask("c-loop-05", ["Program tidak mau berhenti", "The program will not stop"], ["`int i = 3; while (i > 0) { printf(\"%d\\n\", i); }` terus menampilkan `3`. Apa yang kurang?", "`int i = 3; while (i > 0) { printf(\"%d\\n\", i); }` keeps printing `3`. What is missing?"], ["Apakah syaratnya bisa menjadi salah?", "Can the condition ever become false?"], [
    [["`i--` di dalam perulangan", "`i--` inside the loop"], ["Betul. Tekan `Ctrl` + `C` untuk menghentikannya, lalu tambahkan `i--`.", "Right. Press `Ctrl` + `C` to stop it, then add `i--`."]],
    [["Titik koma setelah `while (i > 0)`", "A semicolon after `while (i > 0)`"], ["Itu membuat perulangan kosong yang juga tidak berhenti.", "That makes an empty loop that never stops either."]],
    [["`return 0;` setelah perulangan", "`return 0;` after the loop"], ["Program tidak pernah sampai ke sana.", "The program never gets there."]],
    [["`break` sebelum perulangan", "`break` before the loop"], ["`break` hanya berlaku di dalam perulangan atau `switch`.", "`break` only works inside a loop or a `switch`."]],
  ]),

  gap(
    "c-array-03",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["Jalankan program ini. Dua angka apa yang tampil?", "Run this program. Which two numbers does it print?"],
      ["Nomor array mulai dari 0. `strlen` tidak menghitung penanda akhir.", "Array numbers start at 0. `strlen` does not count the end marker."],
      ["`harga[1]` adalah isi kedua, yaitu 8. `Kopi` punya 4 huruf, walau memakai 5 tempat.", "`prices[1]` is the second value, 8. `Kopi` has 4 letters, though it takes 5 places."],
    ],
    '#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    int prices[] = {15, 8, 12};\n    char name[] = "Kopi";\n    printf("%d\\n", prices[1]);\n    printf("%zu\\n", strlen(name));\n    return 0;\n}\n\n// Output: [[0]]\n// Output: [[1]]',
    [["8"], ["4"]],
  ),
  gap(
    "c-array-04",
    [
      ["Cari harga tertinggi", "Find the highest price"],
      ["Lengkapi perulangan yang mencari angka terbesar di array.", "Complete the loop that finds the largest number in the array."],
      ["Mulai dari isi pertama, lalu bandingkan dengan yang lain.", "Start with the first value, then compare it with the others."],
      ["Nomor terakhir adalah `n - 1`, jadi syaratnya `i < n`. Kalau ada yang lebih besar, simpan.", "The last number is `n - 1`, so the condition is `i < n`. Store a value when it is larger."],
    ],
    '#include <stdio.h>\n\nint main(void) {\n    int prices[] = {15, 8, 12};\n    int n = 3;\n    int highest = prices[[[0]]];\n    for (int i = 1; i [[1]] n; i++) {\n        if (prices[i] [[2]] highest) highest = prices[i];\n    }\n    printf("%d\\n", highest);\n    return 0;\n}',
    [["0"], ["<"], [">"]],
  ),
  ask("c-array-05", ["Nama yang tidak pernah cocok", "A name that never matches"], ["Kamu mengetik `Rani`, tapi `if (nama == \"Rani\")` tidak pernah benar. Kenapa?", "You type `Rani`, but `if (name == \"Rani\")` is never true. Why?"], ["Apa yang sebenarnya dibandingkan oleh `==` pada array?", "What does `==` really compare for arrays?"], [
    [["`==` membandingkan alamat. Pakai `strcmp(nama, \"Rani\") == 0`", "`==` compares addresses. Use `strcmp(name, \"Rani\") == 0`"], ["Betul. `strcmp` membandingkan hurufnya satu per satu.", "Right. `strcmp` compares the letters one by one."]],
    [["Huruf besar tidak boleh dipakai di C", "C does not allow capital letters"], ["Boleh. Huruf besar dan kecil hanya dianggap berbeda.", "It does. Upper and lower case just count as different."]],
    [["Teks harus memakai kutip tunggal", "Text must use single quotes"], ["Kutip tunggal hanya untuk satu huruf.", "Single quotes are only for one letter."]],
    [["`if` tidak bisa dipakai untuk teks", "`if` cannot be used with text"], ["Bisa, asalkan syaratnya memakai `strcmp`.", "It can, as long as the condition uses `strcmp`."]],
  ]),

  gap(
    "c-fungsi-03",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["Fungsi ini menaikkan harga. Jalankan programnya. Berapa yang tampil?", "This function raises a price. Run the program. What does it print?"],
      ["Yang dikirim ke fungsi adalah salinan.", "The function receives a copy."],
      ["`add_five` hanya mengubah salinannya, jadi `price` di `main` tetap 15.", "`add_five` only changes its own copy, so `price` in `main` stays 15."],
    ],
    '#include <stdio.h>\n\nvoid add_five(int price) {\n    price = price + 5;\n}\n\nint main(void) {\n    int price = 15;\n    add_five(price);\n    printf("%d\\n", price);\n    return 0;\n}\n\n// Output: [[0]]',
    [["15"]],
  ),
  gap(
    "c-fungsi-04",
    [
      ["Fungsi yang mengirim hasil", "A function that sends a result"],
      ["Lengkapi fungsi yang menghitung total, termasuk pengenalannya di atas `main`.", "Complete the function that works out a total, including its introduction above `main`."],
      ["Hasilnya bilangan bulat, dan harus dikirim kembali.", "The result is a whole number, and it must be sent back."],
      ["Prototype diakhiri titik koma. `return` mengirim hasilnya ke `main`.", "A prototype ends with a semicolon. `return` sends the result to `main`."],
    ],
    '#include <stdio.h>\n\nint get_total(int amount, int price)[[0]]\n\nint main(void) {\n    printf("%d\\n", get_total(3, 15));\n    return 0;\n}\n\n[[1]] get_total(int amount, int price) {\n    [[2]] amount * price;\n}',
    [[";"], ["int"], ["return"]],
  ),
  ask("c-fungsi-05", ["Fungsi belum dikenal", "An unknown function"], ["Compiler menulis `call to undeclared function 'cetak_struk'`, padahal fungsinya ada di bawah `main`. Solusinya?", "The compiler prints `call to undeclared function 'print_receipt'`, but the function is right there below `main`. What fixes it?"], ["C membaca file dari atas ke bawah.", "C reads a file from top to bottom."], [
    [["Tulis prototype-nya di atas `main`", "Write its prototype above `main`"], ["Betul. Dengan itu compiler tahu nama, isian, dan hasilnya sebelum dipakai.", "Right. The compiler then knows its name, inputs and result before it is used."]],
    [["Ganti namanya menjadi `main2`", "Rename it to `main2`"], ["Namanya tidak bermasalah. Letaknya yang belum terbaca.", "The name is fine. The compiler has just not read it yet."]],
    [["Hapus isi fungsinya", "Delete the function's body"], ["Tanpa isi, tidak ada yang bisa dijalankan.", "Without a body there is nothing to run."]],
    [["Panggil dua kali", "Call it twice"], ["Panggilan kedua mendapat pesan yang sama.", "The second call gets the same message."]],
  ]),

  gap(
    "c-pointer-03",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["Jalankan program ini. Berapa nilai `stock` di akhir?", "Run this program. What is `stock` at the end?"],
      ["`p` menyimpan alamat `stock`, jadi `*p` adalah `stock` itu sendiri.", "`p` holds the address of `stock`, so `*p` is `stock` itself."],
      ["`*p = 9` mengisi `stock` dengan 9, lalu `stock` ditambah 1 menjadi 10.", "`*p = 9` stores 9 in `stock`, then `stock` goes up by 1 to 10."],
    ],
    '#include <stdio.h>\n\nint main(void) {\n    int stock = 5;\n    int *p = &stock;\n    *p = 9;\n    stock++;\n    printf("%d\\n", *p);\n    return 0;\n}\n\n// Output: [[0]]',
    [["10"]],
  ),
  gap(
    "c-pointer-04",
    [
      ["Fungsi yang mengubah stok", "A function that changes the stock"],
      ["Lengkapi supaya `take` benar-benar mengurangi stok milik `main`.", "Complete the code so `take` really lowers the stock in `main`."],
      ["Fungsi menerima alamat, lalu membukanya.", "The function receives an address, then opens it."],
      ["`int *stock` menerima alamat, `*stock` membukanya, dan `&coffee` mengirimkannya.", "`int *stock` receives an address, `*stock` opens it and `&coffee` sends it."],
    ],
    '#include <stdio.h>\n\nvoid take(int [[0]]stock, int amount) {\n    [[1]]stock -= amount;\n}\n\nint main(void) {\n    int coffee = 12;\n    take([[2]]coffee, 5);\n    printf("%d\\n", coffee);\n    return 0;\n}',
    [["*"], ["*"], ["&"]],
  ),
  ask("c-pointer-05", ["Segmentation fault", "Segmentation fault"], ["`int *p = NULL; *p = 5;` berhenti dengan `segmentation fault`. Apa sebabnya?", "`int *p = NULL; *p = 5;` stops with a `segmentation fault`. What went wrong?"], ["Ke loker nomor berapa angka 5 itu harus disimpan?", "Which locker is the 5 supposed to go into?"], [
    [["`p` belum menunjuk ke variabel mana pun", "`p` does not point at any variable yet"], ["Betul. Isi dulu dengan alamat yang ada, misalnya `p = &stok`.", "Right. Give it a real address first, such as `p = &stock`."]],
    [["Angka 5 terlalu kecil untuk pointer", "5 is too small for a pointer"], ["Ukuran angkanya tidak bermasalah.", "The size of the number is fine."]],
    [["Pointer hanya untuk teks", "Pointers are only for text"], ["Pointer bisa menunjuk ke tipe apa pun.", "A pointer can point at any type."]],
    [["`*` harus ditulis dua kali", "`*` must be written twice"], ["`**` berarti pointer ke pointer, bukan solusinya.", "`**` means a pointer to a pointer, which does not help."]],
  ]),

  gap(
    "c-struct-03",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["Jalankan program ini. Dua angka apa yang tampil?", "Run this program. Which two numbers does it print?"],
      ["Enum mulai menghitung dari 0.", "An enum starts counting at 0."],
      ["`sell` menerima alamat, jadi stoknya benar-benar berkurang menjadi 9. `LOW` adalah pilihan kedua, jadi nilainya 1.", "`sell` receives an address, so the stock really drops to 9. `LOW` is the second choice, so its value is 1."],
    ],
    '#include <stdio.h>\n\ntypedef struct { int price; int stock; } Item;\ntypedef enum { SOLD_OUT, LOW, ENOUGH } Status;\n\nvoid sell(Item *item) {\n    item->stock -= 3;\n}\n\nint main(void) {\n    Item coffee = {15, 12};\n    sell(&coffee);\n    printf("%d\\n", coffee.stock);\n    printf("%d\\n", LOW);\n    return 0;\n}\n\n// Output: [[0]]\n// Output: [[1]]',
    [["9"], ["1"]],
  ),
  gap(
    "c-struct-04",
    [
      ["Titik atau panah?", "Dot or arrow?"],
      ["Lengkapi struct ini, lalu baca harganya dari variabel dan dari pointer.", "Complete this struct, then read the price from the variable and from a pointer."],
      ["Titik untuk struct-nya langsung, panah untuk pointer.", "A dot for the struct itself, an arrow for a pointer."],
      ["`typedef struct { ... } Item;` membuat nama tipe `Item`. `p->price` sama dengan `(*p).price`.", "`typedef struct { ... } Item;` creates the type name `Item`. `p->price` equals `(*p).price`."],
    ],
    '#include <stdio.h>\n\ntypedef [[0]] {\n    char name[20];\n    int price;\n} Item;\n\nint main(void) {\n    Item tea = {"Teh", 8};\n    Item *p = &tea;\n    printf("%d\\n", tea[[1]]price);\n    printf("%d\\n", p[[2]]price);\n    return 0;\n}',
    [["struct"], ["."], ["->"]],
  ),
  ask("c-struct-05", ["Mengganti nama barang", "Renaming an item"], ["`barang.nama = \"Teh\";` ditolak compiler, padahal `nama` adalah `char[20]`. Cara yang benar?", "`item.name = \"Tea\";` is rejected, although `name` is a `char[20]`. What is the right way?"], ["Isi array harus disalin.", "The content of an array has to be copied."], [
    [["`snprintf(barang.nama, sizeof barang.nama, \"Teh\");`", "`snprintf(item.name, sizeof item.name, \"Tea\");`"], ["Betul. Teksnya disalin dan tidak pernah melebihi tempatnya.", "Right. The text is copied and never goes past its space."]],
    [["`barang.nama == \"Teh\";`", "`item.name == \"Tea\";`"], ["`==` membandingkan, tidak mengubah apa pun.", "`==` compares, it changes nothing."]],
    [["`barang->nama = 'Teh';`", "`item->name = 'Tea';`"], ["Panah hanya untuk pointer, dan kutip tunggal hanya untuk satu huruf.", "The arrow is only for pointers, and single quotes hold one letter."]],
    [["`int barang.nama = \"Teh\";`", "`int item.name = \"Tea\";`"], ["Ini seperti membuat variabel baru, dan namanya tidak sah.", "This looks like creating a new variable, and the name is invalid."]],
  ]),

  gap(
    "c-memori-03",
    [
      ["Jalankan dan ketik hasilnya", "Run it and type the result"],
      ["Program ini membuat daftar berisi 4 angka saat berjalan. Jalankan dan ketik totalnya.", "This program creates a list of 4 numbers while it runs. Run it and type the total."],
      ["Isinya `i * 10` untuk `i` dari 0 sampai 3.", "It stores `i * 10` for `i` from 0 to 3."],
      ["Isinya 0, 10, 20, dan 30, jadi totalnya 60.", "The values are 0, 10, 20 and 30, so the total is 60."],
    ],
    '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n = 4, total = 0;\n    int *list = malloc(n * sizeof *list);\n    if (list == NULL) return 1;\n    for (int i = 0; i < n; i++) list[i] = i * 10;\n    for (int i = 0; i < n; i++) total += list[i];\n    printf("%d\\n", total);\n    free(list);\n    return 0;\n}\n\n// Output: [[0]]',
    [["60"]],
  ),
  order(
    "c-memori-04",
    [
      ["Catat penjualan ke file", "Log a sale to a file"],
      ["Susun fungsi yang menambah satu baris ke `sales.txt` tanpa menghapus isi lamanya.", "Build a function that adds one line to `sales.txt` without erasing what is there."],
      ["Buka, periksa, tulis, tutup.", "Open, check, write, close."],
      ["`fopen` diperiksa sebelum dipakai, dan `fclose` memastikan isinya benar-benar tersimpan.", "Check `fopen` before you use it, and `fclose` makes sure the content is really saved."],
    ],
    ["int save(const char *name) {", '    FILE *f = fopen("sales.txt", "a");', "    if (f == NULL) return 1;", '    fprintf(f, "%s\\n", name);', "    fclose(f);", "    return 0;", "}"],
  ),
  ask("c-memori-05", ["Data kemarin hilang", "Yesterday's data is gone"], ["Setiap kali kasir dijalankan, `penjualan.txt` hanya berisi penjualan hari ini. Apa yang harus diganti?", "Each time the register runs, `sales.txt` holds only today's sales. What should change?"], ["Lihat mode yang dipakai saat membuka file.", "Look at the mode used to open the file."], [
    [["Mode `\"w\"` menjadi `\"a\"`", "Mode `\"w\"` to `\"a\"`"], ["Betul. `\"w\"` mengosongkan file, `\"a\"` menambah di akhir.", "Right. `\"w\"` empties the file, `\"a\"` adds to the end."]],
    [["`fclose` menjadi `free`", "`fclose` to `free`"], ["`free` untuk memori dari `malloc`, bukan untuk file.", "`free` is for memory from `malloc`, not for files."]],
    [["Mode `\"w\"` menjadi `\"r\"`", "Mode `\"w\"` to `\"r\"`"], ["`\"r\"` hanya membaca, jadi penjualannya tidak tersimpan.", "`\"r\"` only reads, so nothing would be saved."]],
    [["`fprintf` menjadi `printf`", "`fprintf` to `printf`"], ["`printf` menampilkan ke layar, bukan ke file.", "`printf` writes to the screen, not to the file."]],
  ]),
];

import { lab, quiz } from "./lab";

const izin = "Pemilik: Toko Kita\nPenguji: Budi\nBoleh diuji: toko.lab, aman.lab\nTidak boleh: bayar.lab\nWaktu: 1-7 Januari 2027, 09.00-17.00\nKontak darurat: Rina, 0800-000-333\n";
const akses = "09.01 10.10.0.31 GET /produk 200\n09.02 10.10.0.44 POST /login 401\n09.02 10.10.0.44 POST /login 401\n09.02 10.10.0.44 POST /login 401\n09.03 10.10.0.31 GET /cari 200\n09.03 10.10.0.44 POST /login 401\n09.04 10.10.0.44 POST /login 200\n";

export const foundation = [
  lab(
    "p1-l01",
    {
      title: ["Baca surat izin sebelum menguji", "Read the permission letter before testing"],
      prompt: ["Kamu diminta mengecek keamanan Toko Kita. Sebelum menyentuh apa pun, pastikan apa yang boleh dan tidak boleh kamu uji.", "You were asked to check the security of Toko Kita. Before touching anything, find out what you may and may not test."],
      hint: ["Jawabannya ada di `izin.txt`, bukan di tebakanmu.", "The answer is in `izin.txt`, not in a guess."],
      explain: ["Izin menyebut target satu per satu. Yang tidak disebut berarti tidak boleh, sampai pemiliknya menjawab.", "Permission names each target. Anything not named is off limits until the owner says otherwise."],
    },
    [
      [["Baca isi `izin.txt`.", "Read `izin.txt`. *Boleh diuji* means allowed, *Tidak boleh* means forbidden."], [{ saw: "Kontak darurat" }], [["Kamu perlu menampilkan isi sebuah file.", "You need to show what is inside a file."], ["Pakai `cat`, diikuti nama filenya.", "Use `cat` followed by the file name."], ["Untuk membaca `catatan.txt`, perintahnya `cat catatan.txt`. Ganti nama filenya.", "To read `catatan.txt`, type `cat catatan.txt`. Change the file name."]], "cat izin.txt"],
      [["Baca `permintaan.txt`, daftar pekerjaan yang diminta kepadamu.", "Read `permintaan.txt`, the list of jobs you were given."], [{ saw: "Cek halaman pembayaran" }], [["Caranya sama dengan langkah pertama.", "Same as the first step."], ["`cat` lagi, dengan nama file yang berbeda.", "`cat` again, with a different file name."], ["Kalau lupa nama filenya, ketik `ls` untuk melihat daftarnya.", "If you forgot the file name, type `ls` to list them."]], "cat permintaan.txt"],
      [["Satu pekerjaan di daftar itu menyangkut alamat yang dilarang. Tulis alamatnya ke file `tanya-dulu.txt`.", "One job in that list involves a forbidden address. Write that address to a file named `tanya-dulu.txt`."], [{ file: "tanya-dulu.txt", has: "bayar.lab" }], [["Bandingkan baris `Tidak boleh` dengan daftar pekerjaannya.", "Compare the `Tidak boleh` line with the job list."], ["Pakai `echo` untuk menulis teks, lalu `>` untuk menyimpannya ke file.", "Use `echo` to write text and `>` to save it to a file."], ["Contoh menyimpan nama `contoh.lab`: `echo contoh.lab > tanya-dulu.txt`. Ganti alamatnya.", "Example saving `contoh.lab`: `echo contoh.lab > tanya-dulu.txt`. Change the address."]], "echo bayar.lab > tanya-dulu.txt"],
      [["Sekarang kirim satu kunjungan biasa ke target yang diizinkan: `http://toko.lab/`. Harus muncul judul Toko Kita.", "Now make one ordinary visit to an allowed target: `http://toko.lab/`. The title Toko Kita should appear."], [{ saw: "<h1>Toko Kita</h1>" }], [["Ada perintah yang membuka halaman web dari terminal.", "There is a command that opens a web page from the terminal."], ["Pakai `curl`, diikuti alamat lengkapnya.", "Use `curl` followed by the full address."], ["Untuk `http://aman.lab/`, perintahnya `curl http://aman.lab/`. Ganti alamatnya.", "For `http://aman.lab/` it is `curl http://aman.lab/`. Change the address."]], "curl http://toko.lab/"],
    ],
    { "izin.txt": izin, "permintaan.txt": "1. Cek halaman login toko.lab\n2. Cek halaman pembayaran bayar.lab\n3. Cek pencarian aman.lab\n" },
  ),
  quiz("p1-l01", { title: ["Kapan pengujian itu sah?", "When is testing legitimate?"], prompt: ["Raka menemukan celah di web sekolahnya. Niatnya baik, dan akunnya sendiri memang terdaftar di sana. Apa yang membuat pengujiannya sah?", "Raka found a weakness in a school website. Raka means well and has an account there. What would make the testing legitimate?"], hint: ["Niat baik dan punya akun belum cukup.", "Good intentions and an account are not enough."] }, [
    [["Izin tertulis dari pemilik yang menyebut apa yang boleh diuji", "Written permission from the owner that names what may be tested"], ["Betul. Izin dari pemilik yang membedakan pengujian sah dari pelanggaran.", "Right. The owner's permission is what separates testing from trespassing."]],
    [["Punya akun di web itu", "Having an account on the site"], ["Akun memberi hak memakai layanan, bukan hak menguji keamanannya.", "An account lets you use the service, not test its security."]],
    [["Niatnya membantu", "Wanting to help"], ["Niat baik tidak menggantikan izin. Pemilik tetap bisa dirugikan.", "Good intentions do not replace permission. The owner can still be harmed."]],
    [["Tidak mengambil data apa pun", "Taking no data"], ["Mengurangi kerugian itu baik, tapi pengujiannya tetap tanpa izin.", "Limiting harm is good, but the testing is still unauthorised."]],
  ]),

  lab(
    "p1-l02",
    {
      title: ["Satu kejadian, dua pekerjaan", "One event, two jobs"],
      prompt: ["File `akses.log` mencatat kunjungan ke toko pagi ini. Kerjakan dulu sebagai SOC yang membaca catatan, lalu sebagai penguji yang mengecek satu halaman.", "The file `akses.log` records this morning's visits to the shop. First work as the SOC reading records, then as the tester checking one page."],
      hint: ["SOC mencari pola di catatan. Penguji mengirim request sendiri.", "The SOC looks for patterns in records. The tester sends requests."],
      explain: ["SOC menemukan percobaan login beruntun dari satu alamat. Penguji memastikan halaman admin memang tertutup untuk umum.", "The SOC found repeated logins from one address. The tester confirmed that the admin page is closed to the public."],
    },
    [
      [["Sebagai SOC, baca seluruh `akses.log`. Urutannya: jam, alamat pengunjung, method, halaman, kode hasil.", "As the SOC, read all of `akses.log`. The order is time, visitor address, method, page, result code."], [{ saw: "GET /cari 200" }], [["Tampilkan isi filenya dulu.", "Show the file first."], ["Pakai `cat`.", "Use `cat`."], ["Bentuknya `cat nama-file`.", "The form is `cat file-name`."]], "cat akses.log"],
      [["Kode `401` berarti login ditolak. Tampilkan hanya baris yang memuat `401`.", "Code `401` means the login was refused. Show only the lines containing `401`."], [{ saw: "10.10.0.44 POST /login 401" }, { ran: "grep" }], [["Kamu butuh perintah yang menyaring baris.", "You need a command that filters lines."], ["Pakai `grep`, lalu kata yang dicari, lalu nama file.", "Use `grep`, then the word to find, then the file name."], ["Mencari `200` di `akses.log` ditulis `grep 200 akses.log`. Ganti kodenya.", "Finding `200` in `akses.log` is `grep 200 akses.log`. Change the code."]], "grep 401 akses.log"],
      [["Simpan baris-baris itu ke `laporan-soc.txt` sebagai bukti.", "Save those lines to `laporan-soc.txt` as evidence."], [{ file: "laporan-soc.txt", has: "10.10.0.44 POST /login 401" }], [["Perintahnya sama, tapi hasilnya diarahkan ke file.", "Same command, but send its result to a file."], ["Tambahkan `>` dan nama file di akhir.", "Add `>` and a file name at the end."], ["Polanya `grep kata sumber.log > hasil.txt`.", "The pattern is `grep word source.log > result.txt`."]], "grep 401 akses.log > laporan-soc.txt"],
      [["Sekarang sebagai penguji berizin. Buka `http://toko.lab/admin` beserta kode hasilnya. Orang tanpa login seharusnya ditolak.", "Now as the authorised tester. Open `http://toko.lab/admin` including its result code. Someone who is not logged in should be refused."], [{ saw: "HTTP/1.1 401 Unauthorized" }], [["`curl` biasa hanya menampilkan isi halaman, tanpa kodenya.", "Plain `curl` shows only the page, without the code."], ["Tambahkan `-i` supaya kode dan header ikut tampil.", "Add `-i` to include the code and headers."], ["Untuk halaman depan: `curl -i http://toko.lab/`. Ganti jalurnya.", "For the home page: `curl -i http://toko.lab/`. Change the path."]], "curl -i http://toko.lab/admin"],
    ],
    { "akses.log": akses },
  ),
  quiz("p1-l02", { title: ["Siapa yang menangani?", "Who handles it?"], prompt: ["Jam 2 pagi muncul peringatan: 300 login gagal dari satu alamat dalam 5 menit. Siapa yang menangani pertama kali?", "At 2 a.m. an alert appears: 300 failed logins from one address in 5 minutes. Who handles it first?"], hint: ["Siapa yang berjaga memantau peringatan setiap saat?", "Who watches alerts around the clock?"] }, [
    [["SOC, karena ini sinyal yang sedang terjadi", "The SOC, because this is happening right now"], ["Betul. SOC memantau, memeriksa, dan merespons kejadian yang berjalan.", "Right. The SOC monitors, investigates and responds to live events."]],
    [["Pentester, karena ini soal login", "The pentester, because it concerns logins"], ["Pentester menguji sesuai jadwal dan izin, bukan berjaga menunggu peringatan.", "Pentesters work to a schedule and scope; they do not watch alerts."]],
    [["Tidak ada, karena loginnya gagal semua", "Nobody, since every login failed"], ["Percobaan beruntun bisa berhasil di percobaan berikutnya. Tetap harus diperiksa.", "The next attempt might succeed. It still needs checking."]],
    [["Pelanggan yang akunnya dicoba", "The customer whose account was tried"], ["Pelanggan biasanya tidak tahu dan tidak punya catatan servernya.", "Customers usually do not know and cannot see server records."]],
  ]),

  lab(
    "p1-l03",
    {
      title: ["Urutkan risiko dari yang paling mendesak", "Rank risks from most urgent"],
      prompt: ["Tim menemukan empat kelemahan. File `risiko.txt` berisi skor (kemungkinan kali dampak), lalu kelemahannya. Tentukan mana yang dibereskan lebih dulu.", "The team found four weaknesses. `risiko.txt` holds a score (likelihood times impact), then the weakness. Decide what to fix first."],
      hint: ["Skor terbesar dibereskan lebih dulu.", "The highest score is fixed first."],
      explain: ["Kelemahan yang sama bisa punya risiko berbeda. Yang menentukan adalah seberapa mungkin terjadi dan seberapa besar kerugiannya.", "The same weakness can carry different risk. What matters is how likely it is and how much harm it does."],
    },
    [
      [["Baca `risiko.txt`.", "Read `risiko.txt`."], [{ saw: "Halaman promo lama" }], [["Tampilkan isi filenya.", "Show the file."], ["Pakai `cat`.", "Use `cat`."], ["Bentuknya `cat nama-file`.", "The form is `cat file-name`."]], "cat risiko.txt"],
      [["Tampilkan daftarnya terurut dari skor terbesar.", "Show the list sorted from the highest score."], [{ saw: "20 Data pelanggan bisa dibaca akun lain\n12 " }], [["Kamu butuh perintah pengurut, bukan mengurutkan dengan tangan.", "You need a sorting command, not sorting by hand."], ["Pakai `sort` dengan `-n` (sebagai angka) dan `-r` (dibalik, besar ke kecil).", "Use `sort` with `-n` (as numbers) and `-r` (reversed, high to low)."], ["Untuk `harga.txt`: `sort -nr harga.txt`. Ganti nama filenya.", "For `harga.txt`: `sort -nr harga.txt`. Change the file name."]], "sort -nr risiko.txt"],
      [["Simpan hasil urutan itu ke `urutan.txt`.", "Save that order to `urutan.txt`."], [{ file: "urutan.txt", has: "20 Data pelanggan bisa dibaca akun lain\n12 " }], [["Perintahnya sama, hasilnya diarahkan ke file.", "Same command, with the result sent to a file."], ["Tambahkan `>` dan nama filenya.", "Add `>` and the file name."], ["Polanya `sort -nr sumber.txt > hasil.txt`.", "The pattern is `sort -nr source.txt > result.txt`."]], "sort -nr risiko.txt > urutan.txt"],
      [["Ambil baris pertama `urutan.txt` saja. Itu yang harus dibereskan hari ini.", "Show only the first line of `urutan.txt`. That is today's job."], [{ ran: "head" }, { saw: "20 Data pelanggan" }], [["Ada perintah yang menampilkan bagian atas file.", "One command shows the top of a file."], ["Pakai `head -n`, lalu jumlah baris, lalu nama file.", "Use `head -n`, then how many lines, then the file name."], ["Tiga baris pertama: `head -n 3 urutan.txt`. Ganti jumlahnya.", "First three lines: `head -n 3 urutan.txt`. Change the number."]], "head -n 1 urutan.txt"],
    ],
    { "risiko.txt": "4 Halaman promo lama masih bisa dibuka\n20 Data pelanggan bisa dibaca akun lain\n12 Kupon bisa dipakai dua kali\n6 Versi server terlihat di halaman depan\n" },
  ),
  quiz("p1-l03", { title: ["Mana yang vulnerability?", "Which one is the vulnerability?"], prompt: ["Pintu gudang tidak punya kunci. Ada pencuri di lingkungan itu. Gudangnya berisi laptop. Mana yang disebut vulnerability?", "A warehouse door has no lock. There is a thief in the area. The warehouse holds laptops. Which one is the vulnerability?"], hint: ["Vulnerability adalah kelemahan di sisi kita.", "A vulnerability is a weakness on our side."] }, [
    [["Pintu tanpa kunci", "The door without a lock"], ["Betul. Itu kelemahannya, dan bagian yang bisa kita perbaiki.", "Right. That is the weakness, and the part we can fix."]],
    [["Pencuri", "The thief"], ["Pencuri adalah threat: pihak yang bisa memanfaatkan kelemahan.", "The thief is the threat: someone who could use the weakness."]],
    [["Kehilangan laptop", "Losing the laptops"], ["Itu dampaknya, salah satu bahan menghitung risk.", "That is the impact, one part of working out risk."]],
    [["Cara pencuri membuka pintu", "How the thief opens the door"], ["Cara memanfaatkan kelemahan disebut exploit.", "The way a weakness is used is the exploit."]],
  ]),

  lab(
    "p1-l04",
    {
      title: ["Cek C, I, dan A satu per satu", "Check C, I and A one by one"],
      prompt: ["Pemilik toko bertanya: datanya masih rahasia, masih benar, dan masih bisa diakses? Buktikan ketiganya.", "The shop owner asks: is the data still private, still correct, and still reachable? Prove all three."],
      hint: ["Rahasia: coba buka tanpa login. Benar: bandingkan dengan salinan asli. Bisa diakses: lihat kode hasilnya.", "Private: try without logging in. Correct: compare with the original. Reachable: look at the result code."],
      explain: ["Harga nastar berubah tanpa izin, jadi integrity yang terganggu. Dua yang lain masih aman.", "The nastar price changed without approval, so integrity is what broke. The other two still hold."],
    },
    [
      [["Confidentiality: buka `http://toko.lab/akun` tanpa login, sertakan kode hasilnya. Harus ditolak dengan `401`.", "Confidentiality: open `http://toko.lab/akun` without logging in and include the result code. It must be refused with `401`."], [{ saw: "HTTP/1.1 401 Unauthorized" }], [["Yang dicari adalah kode hasil, bukan cuma isi halaman.", "You want the result code, not just the page."], ["Pakai `curl -i` dan alamatnya.", "Use `curl -i` and the address."], ["Untuk halaman produk: `curl -i http://toko.lab/produk`. Ganti jalurnya.", "For the products page: `curl -i http://toko.lab/produk`. Change the path."]], "curl -i http://toko.lab/akun"],
      [["Integrity: bandingkan `harga-asli.txt` dengan `harga-sekarang.txt`. Baris `<` dari file pertama, baris `>` dari file kedua.", "Integrity: compare `harga-asli.txt` with `harga-sekarang.txt`. Lines with `<` come from the first file, lines with `>` from the second."], [{ saw: "> Nastar 4500" }], [["Ada perintah yang menampilkan perbedaan dua file.", "One command shows the difference between two files."], ["Pakai `diff`, lalu file pertama, lalu file kedua.", "Use `diff`, then the first file, then the second."], ["Polanya `diff lama.txt baru.txt`.", "The pattern is `diff old.txt new.txt`."]], "diff harga-asli.txt harga-sekarang.txt"],
      [["Availability: cek halaman depan toko, `http://toko.lab/`, dengan kode hasilnya. `200 OK` berarti layanannya hidup.", "Availability: check the shop's home page, `http://toko.lab/`, with its result code. `200 OK` means the service is up."], [{ saw: "HTTP/1.1 200 OK" }], [["Caranya sama dengan langkah pertama.", "Same as the first step."], ["`curl -i` lagi, tanpa `/akun`.", "`curl -i` again, without `/akun`."], ["Alamat halaman depan berakhir dengan satu garis miring.", "The home page address ends in a single slash."]], "curl -i http://toko.lab/"],
      [["Bagian mana yang terganggu? Tulis satu katanya (`confidentiality`, `integrity`, atau `availability`) ke `terganggu.txt`.", "Which part is broken? Write the one word (`confidentiality`, `integrity` or `availability`) to `terganggu.txt`."], [{ file: "terganggu.txt", has: "integrity" }], [["Lihat lagi langkah mana yang hasilnya tidak seharusnya.", "Look back at which step gave a result it should not have."], ["Harga yang berubah berarti datanya tidak lagi benar.", "A changed price means the data is no longer correct."], ["Tulis dengan `echo kata > terganggu.txt`.", "Write it with `echo word > terganggu.txt`."]], "echo integrity > terganggu.txt"],
    ],
    { "harga-asli.txt": "Nastar 45000\nBolu Pandan 38000\nKastengel 52000\n", "harga-sekarang.txt": "Nastar 4500\nBolu Pandan 38000\nKastengel 52000\n" },
  ),
  quiz("p1-l04", { title: ["Bagian CIA mana?", "Which part of CIA?"], prompt: ["Server toko mati selama 3 jam. Tidak ada data yang bocor atau berubah. Bagian mana yang terganggu?", "The shop server is down for 3 hours. No data leaked or changed. Which part is affected?"], hint: ["Apakah pelanggan bisa memakai layanannya?", "Can customers use the service?"] }, [
    [["Availability", "Availability"], ["Betul. Layanan tidak bisa dipakai saat dibutuhkan.", "Right. The service cannot be used when it is needed."]],
    [["Confidentiality", "Confidentiality"], ["Itu soal kerahasiaan, dan tidak ada data yang bocor.", "That is about secrecy, and no data leaked."]],
    [["Integrity", "Integrity"], ["Itu soal kebenaran data, dan tidak ada yang berubah.", "That is about correctness, and nothing changed."]],
    [["Tidak ada, karena datanya aman", "None, since the data is safe"], ["Layanan yang mati juga masalah keamanan.", "A dead service is a security problem too."]],
  ]),

  lab(
    "p1-l05",
    {
      title: ["Ikuti perjalanan satu halaman", "Follow one page's journey"],
      prompt: ["Kamu mengetik `toko.lab` di browser. Lakukan sendiri tiap tahapnya lewat terminal.", "You type `toko.lab` in a browser. Do each stage yourself from the terminal."],
      hint: ["Urutannya: cari alamat, cek jalurnya, minta halamannya.", "The order: find the address, check the path, ask for the page."],
      explain: ["Browser melakukan tiga tahap ini setiap kali kamu membuka web, hanya saja kamu tidak melihatnya.", "A browser does these three stages every time you open a site; you just do not see them."],
    },
    [
      [["Tahap 1: tanyakan ke DNS, berapa alamat IP milik `toko.lab`. Pakai versi jawaban singkat.", "Stage 1: ask DNS for the IP address of `toko.lab`. Use the short answer."], [{ saw: "10.10.0.5" }, { ran: "dig" }], [["Kamu perlu alat untuk bertanya ke DNS.", "You need a tool that asks DNS."], ["Pakai `dig +short`, lalu nama webnya.", "Use `dig +short`, then the site name."], ["Untuk `aman.lab`: `dig +short aman.lab`. Ganti namanya.", "For `aman.lab`: `dig +short aman.lab`. Change the name."]], "dig +short toko.lab"],
      [["Tahap 2: cek apakah server itu menjawab. Kirim 2 paket ke `toko.lab`.", "Stage 2: check that the server answers. Send 2 packets to `toko.lab`."], [{ saw: "2 packets received" }], [["Ada perintah untuk mengetuk sebuah server dan menunggu balasan.", "One command knocks on a server and waits for a reply."], ["Pakai `ping`, dengan `-c` untuk jumlah paket.", "Use `ping`, with `-c` for the number of packets."], ["Lima paket ke `aman.lab`: `ping -c 5 aman.lab`. Ganti jumlah dan namanya.", "Five packets to `aman.lab`: `ping -c 5 aman.lab`. Change the number and name."]], "ping -c 2 toko.lab"],
      [["Tahap 3: minta halaman depannya, `http://toko.lab/`.", "Stage 3: ask for the home page, `http://toko.lab/`."], [{ saw: "<h1>Toko Kita</h1>" }], [["Sekarang baru minta isi webnya.", "Now ask for the page itself."], ["Pakai `curl` dan alamat lengkap yang diawali `http://`.", "Use `curl` and the full address starting with `http://`."], ["Contoh untuk web lain: `curl http://aman.lab/`.", "Example for another site: `curl http://aman.lab/`."]], "curl http://toko.lab/"],
      [["Lihat ketiga tahap sekaligus dengan mode cerewet. Cari baris `Trying` dan `Connected`.", "See all three stages at once in verbose mode. Look for the `Trying` and `Connected` lines."], [{ saw: "* Connected to toko.lab" }], [["`curl` punya pilihan untuk menceritakan semua yang dilakukannya.", "`curl` has an option to describe everything it does."], ["Pilihannya `-v`, singkatan dari verbose.", "The option is `-v`, short for verbose."], ["Letaknya sebelum alamat: `curl -v http://aman.lab/`. Ganti namanya.", "It goes before the address: `curl -v http://aman.lab/`. Change the name."]], "curl -v http://toko.lab/"],
    ],
  ),
  quiz("p1-l05", { title: ["Kenapa DNS dilewati?", "Why is DNS skipped?"], prompt: ["Kamu membuka toko.lab dua kali berturut-turut. Kunjungan kedua tidak bertanya ke DNS lagi. Kenapa?", "You open toko.lab twice in a row. The second visit does not ask DNS again. Why?"], hint: ["Apa yang disimpan komputermu setelah kunjungan pertama?", "What did your computer keep after the first visit?"] }, [
    [["Alamat IP-nya masih tersimpan sementara (cache)", "Its IP address is still stored temporarily (cached)"], ["Betul. Selama simpanannya belum kedaluwarsa, komputer langsung memakainya.", "Right. Until the stored answer expires, the computer reuses it."]],
    [["Web itu tidak lagi memakai alamat IP", "The site no longer uses an IP address"], ["Paket selalu butuh alamat IP tujuan.", "Packets always need a destination IP."]],
    [["Halamannya dikirim lewat DNS", "The page was sent through DNS"], ["DNS hanya memberi alamat. Halaman dikirim oleh web server.", "DNS only gives addresses. The web server sends the page."]],
    [["Router menghafal isi halamannya", "The router memorised the page"], ["Router meneruskan paket, bukan menyimpan halaman web.", "Routers forward packets; they do not keep web pages."]],
  ]),

  lab(
    "p1-l06",
    {
      title: ["Cari alamat komputermu di jaringan lab", "Find your computer's addresses in the lab"],
      prompt: ["Komputer lab punya alamat IP dan MAC. Temukan keduanya, lalu lihat siapa saja tetangganya.", "The lab computer has an IP address and a MAC address. Find both, then see who its neighbours are."],
      hint: ["Kartu jaringan aslinya bernama `en0`. `lo0` hanya untuk bicara dengan diri sendiri.", "The real network card is `en0`. `lo0` is only for talking to itself."],
      explain: ["Untuk ke tetangga, paket memakai MAC tetangga itu. Untuk ke luar jaringan, paket memakai MAC router, sedangkan IP tujuannya tetap.", "To reach a neighbour, a packet uses that neighbour's MAC. To leave the network it uses the router's MAC, while the destination IP stays the same."],
    },
    [
      [["Tampilkan daftar kartu jaringan komputer ini.", "List this computer's network cards."], [{ saw: "ether 02:42:0a:0a:00:14" }], [["Perintahnya singkatan dari interface configuration.", "The command is short for interface configuration."], ["Pakai `ifconfig`, tersedia di macOS dan banyak Linux.", "Use `ifconfig`, available on macOS and many Linux systems."], ["Ketik perintahnya saja, tanpa tambahan.", "Type the command on its own."]], "ifconfig"],
      [["Di bagian `en0`, alamat IP ada setelah kata `inet`. Simpan alamat itu ke `ip-saya.txt`.", "Under `en0`, the IP address follows the word `inet`. Save it to `ip-saya.txt`."], [{ file: "ip-saya.txt", has: "10.10.0.20" }], [["Jangan ambil yang `127.0.0.1`. Itu alamat untuk diri sendiri.", "Do not take `127.0.0.1`. That address means the computer itself."], ["Tulis dengan `echo`, simpan dengan `>`.", "Write with `echo`, save with `>`."], ["Contoh untuk alamat lain: `echo 10.10.0.99 > ip-saya.txt`.", "Example with another address: `echo 10.10.0.99 > ip-saya.txt`."]], "echo 10.10.0.20 > ip-saya.txt"],
      [["Tampilkan tabel tetangga: pasangan IP dan MAC di jaringan yang sama.", "Show the neighbour table: pairs of IP and MAC on the same network."], [{ saw: "[router]" }], [["Tabel ini bernama ARP.", "This table is called ARP."], ["Perintahnya `arp`, dengan `-a` untuk menampilkan semuanya.", "The command is `arp`, with `-a` to show everything."], ["Ketik nama perintahnya, spasi, lalu `-a`.", "Type the command name, a space, then `-a`."]], "arp -a"],
      [["Paket ke internet lewat router dulu. Simpan **MAC** router ke `mac-router.txt`.", "Packets to the internet go through the router first. Save the router's **MAC** to `mac-router.txt`."], [{ file: "mac-router.txt", has: "02:42:0a:0a:00:01" }], [["Cari baris yang bertanda `[router]`.", "Find the line marked `[router]`."], ["MAC berbentuk enam pasang huruf dan angka, dipisah titik dua.", "A MAC is six pairs of letters and digits separated by colons."], ["Contoh: `echo 02:42:0a:0a:00:99 > mac-router.txt`. Ganti alamatnya.", "Example: `echo 02:42:0a:0a:00:99 > mac-router.txt`. Change the address."]], "echo 02:42:0a:0a:00:01 > mac-router.txt"],
    ],
  ),
  quiz("p1-l06", { title: ["Apa yang berubah di tiap jaringan?", "What changes at each network?"], prompt: ["Sebuah paket dari laptopmu melewati tiga router sebelum sampai ke server. Di jaringan tanpa NAT, apa yang berganti di setiap router?", "A packet from your laptop passes three routers on its way to a server. On a network without NAT, what changes at every router?"], hint: ["Alamat mana yang hanya berlaku di satu jaringan lokal?", "Which address is only valid on one local network?"] }, [
    [["MAC pengirim dan penerimanya", "The sender and receiver MAC"], ["Betul. MAC hanya untuk satu lompatan, jadi ditulis ulang tiap kali.", "Right. A MAC covers one hop, so it is rewritten each time."]],
    [["IP server tujuan", "The destination server's IP"], ["IP tujuan harus tetap supaya semua router tahu arahnya.", "It must stay the same so every router knows the direction."]],
    [["Isi halamannya", "The page content"], ["Router tidak mengubah isi yang dibawa paket.", "Routers do not change what a packet carries."]],
    [["Tidak ada yang berganti", "Nothing changes"], ["Ada satu yang selalu berganti: alamat untuk lompatan berikutnya.", "One thing always changes: the address for the next hop."]],
  ]),

  lab(
    "p1-l07",
    {
      title: ["Lihat pintu mana yang terbuka", "See which doors are open"],
      prompt: ["Pemilik memberi izin mengecek port di `toko.lab`. Cari tahu layanan apa yang aktif, lalu pastikan sendiri.", "The owner allows a port check on `toko.lab`. Find which services are running, then confirm it yourself."],
      hint: ["`nmap` melihat banyak port sekaligus, `nc` mengecek satu port.", "`nmap` looks at many ports, `nc` checks one."],
      explain: ["Port 80 dan 443 terbuka karena ini web server. Port terbuka bukan celah, hanya pintu yang memang ada layanannya.", "Ports 80 and 443 are open because this is a web server. An open port is not a weakness, only a door with a service behind it."],
    },
    [
      [["Tampilkan port yang terbuka di `toko.lab`.", "Show the open ports on `toko.lab`."], [{ saw: "443/tcp   open" }], [["Kamu butuh alat pemindai port.", "You need a port scanner."], ["Pakai `nmap`, diikuti nama targetnya.", "Use `nmap` followed by the target."], ["Untuk `aman.lab`: `nmap aman.lab`. Ganti namanya.", "For `aman.lab`: `nmap aman.lab`. Change the name."]], "nmap toko.lab"],
      [["Pastikan port 443 benar menerima sambungan TCP. Cari kata `succeeded`.", "Confirm that port 443 accepts a TCP connection. Look for `succeeded`."], [{ saw: "port 443 [tcp/https] succeeded" }], [["Cukup coba menyambung ke satu port, tanpa mengirim apa-apa.", "Just try connecting to one port without sending anything."], ["Pakai `nc -vz`, lalu nama, lalu nomor port.", "Use `nc -vz`, then the name, then the port number."], ["Untuk port 80: `nc -vz toko.lab 80`. Ganti nomornya.", "For port 80: `nc -vz toko.lab 80`. Change the number."]], "nc -vz toko.lab 443"],
      [["Sekarang coba port 22, yang biasanya dipakai SSH. Lihat bedanya.", "Now try port 22, usually used by SSH. Notice the difference."], [{ saw: "port 22 (tcp) failed: Connection refused" }], [["Perintahnya sama, hanya nomor port yang berubah.", "Same command, only the port number changes."], ["`Connection refused` berarti servernya ada, tapi tidak ada layanan di port itu.", "`Connection refused` means the server is there but nothing listens on that port."], ["Polanya `nc -vz nama port`.", "The pattern is `nc -vz name port`."]], "nc -vz toko.lab 22"],
      [["Minta `nmap` menebak nama dan versi layanannya.", "Ask `nmap` to identify each service's name and version."], [{ saw: "TokoLab 1.4" }], [["Ada pilihan tambahan untuk mendeteksi versi.", "There is an extra option for version detection."], ["Pilihannya `-sV`, dengan V besar.", "The option is `-sV`, with a capital V."], ["Letaknya sebelum target: `nmap -sV aman.lab`. Ganti targetnya.", "It goes before the target: `nmap -sV aman.lab`. Change the target."]], "nmap -sV toko.lab"],
    ],
  ),
  quiz("p1-l07", { title: ["TCP atau UDP?", "TCP or UDP?"], prompt: ["Kamu mengirim file kontrak. Satu bagian pun tidak boleh hilang atau tertukar urutannya. Mana yang cocok, dan kenapa?", "You are sending a contract file. No part may go missing or arrive out of order. Which fits, and why?"], hint: ["Mana yang mengirim ulang bagian yang hilang?", "Which one resends lost parts?"] }, [
    [["TCP, karena bagian yang hilang dikirim ulang dan urutannya dijaga", "TCP, because lost parts are resent and order is kept"], ["Betul. Itu jaminan yang diberikan TCP.", "Right. That is what TCP guarantees."]],
    [["UDP, karena lebih cepat", "UDP, because it is faster"], ["UDP tidak mengirim ulang bagian yang hilang.", "UDP does not resend lost parts."]],
    [["UDP, karena memakai port", "UDP, because it uses ports"], ["TCP dan UDP sama-sama memakai port.", "Both TCP and UDP use ports."]],
    [["TCP, karena isinya otomatis terenkripsi", "TCP, because it encrypts the content"], ["TCP tidak mengenkripsi. Itu tugas TLS.", "TCP does not encrypt. TLS does that."]],
  ]),

  lab(
    "p1-l08",
    {
      title: ["Tanya DNS seperti teknisi", "Ask DNS like a technician"],
      prompt: ["Toko Kita punya beberapa catatan DNS. Baca satu per satu dan kenali jenisnya.", "Toko Kita has several DNS records. Read them one by one and recognise their types."],
      hint: ["Jenis catatan ditulis setelah nama: `dig nama JENIS`.", "The record type goes after the name: `dig name TYPE`."],
      explain: ["Nama yang sama bisa punya banyak catatan. Jenisnya menentukan pertanyaan apa yang dijawab.", "One name can hold many records. The type decides which question is answered."],
    },
    [
      [["Minta catatan A milik `toko.lab`, dengan jawaban lengkap. Cari bagian `ANSWER SECTION`.", "Ask for the A record of `toko.lab` with the full answer. Find the `ANSWER SECTION`."], [{ saw: "ANSWER SECTION" }, { saw: "IN\tA\t10.10.0.5" }], [["Tanpa menyebut jenis, `dig` otomatis meminta catatan A.", "Without a type, `dig` asks for the A record."], ["Cukup `dig` dan namanya, tanpa `+short`.", "Just `dig` and the name, without `+short`."], ["Untuk `aman.lab`: `dig aman.lab`. Ganti namanya.", "For `aman.lab`: `dig aman.lab`. Change the name."]], "dig toko.lab"],
      [["Ke mana email untuk `toko.lab` dikirim? Minta catatan MX.", "Where does email for `toko.lab` go? Ask for the MX record."], [{ saw: "surat.toko.lab." }], [["MX singkatan dari mail exchange.", "MX stands for mail exchange."], ["Tulis jenisnya setelah nama.", "Put the type after the name."], ["Untuk catatan TXT: `dig toko.lab TXT`. Ganti jenisnya.", "For the TXT record: `dig toko.lab TXT`. Change the type."]], "dig toko.lab MX"],
      [["`www.toko.lab` ternyata nama lain. Buktikan dengan meminta catatan CNAME-nya.", "`www.toko.lab` is only another name. Prove it by asking for its CNAME record."], [{ saw: "CNAME\ttoko.lab." }], [["CNAME berarti: nama ini mengikuti nama lain.", "CNAME means this name follows another name."], ["Polanya sama, jenisnya `CNAME`.", "Same pattern, with type `CNAME`."], ["Jangan lupa `www.` di depan namanya.", "Remember the `www.` in front of the name."]], "dig www.toko.lab CNAME"],
      [["Tanyakan nama yang tidak ada: `hilang.lab`. Perhatikan statusnya.", "Ask for a name that does not exist: `hilang.lab`. Look at the status."], [{ saw: "NXDOMAIN" }], [["Perintahnya sama seperti langkah pertama.", "Same command as the first step."], ["`NXDOMAIN` berarti nama itu tidak terdaftar.", "`NXDOMAIN` means the name is not registered."], ["Cukup `dig` diikuti nama yang ditanyakan.", "Just `dig` followed by the name."]], "dig hilang.lab"],
    ],
  ),
  quiz("p1-l08", { title: ["Baca jenis catatan", "Read the record type"], prompt: ["Hasil dig: `blog.toko.lab. 300 IN CNAME toko.lab.` Apa artinya?", "dig prints: `blog.toko.lab. 300 IN CNAME toko.lab.` What does it mean?"], hint: ["CNAME menunjuk ke nama, bukan ke angka.", "A CNAME points to a name, not a number."] }, [
    [["blog.toko.lab adalah nama lain dari toko.lab", "blog.toko.lab is another name for toko.lab"], ["Betul. Alamat IP-nya mengikuti toko.lab.", "Right. Its IP address follows toko.lab."]],
    [["Alamat IP blog.toko.lab adalah 300", "The IP address of blog.toko.lab is 300"], ["300 adalah TTL: jawaban boleh disimpan 300 detik.", "300 is the TTL: the answer may be kept for 300 seconds."]],
    [["Email blog dikirim ke toko.lab", "Email for the blog goes to toko.lab"], ["Tujuan email ada di catatan MX.", "Email destinations are in MX records."]],
    [["blog.toko.lab tidak terdaftar", "blog.toko.lab is not registered"], ["Kalau tidak terdaftar, statusnya NXDOMAIN dan tidak ada jawaban.", "An unregistered name gives NXDOMAIN and no answer."]],
  ]),

  lab(
    "p1-l09",
    {
      title: ["Dengarkan percakapan client dan server", "Listen to client and server talk"],
      prompt: ["Kamu akan menjadi client. Lihat apa yang kamu kirim, apa yang dibalas server, dan apa yang terjadi kalau aturannya dilanggar.", "You are the client. See what you send, what the server replies, and what happens when a rule is broken."],
      hint: ["Dalam mode `-v`, `>` berarti kamu yang bicara dan `<` berarti server yang menjawab.", "In `-v` mode, `>` is you talking and `<` is the server answering."],
      explain: ["Client selalu bicara duluan, server menjawab. Protokol HTTP mengatur bentuk kalimat keduanya.", "The client always speaks first and the server answers. The HTTP protocol sets the shape of both."],
    },
    [
      [["Minta `http://toko.lab/produk` dalam mode cerewet. Cari baris yang diawali `>` dan `<`.", "Ask for `http://toko.lab/produk` in verbose mode. Find the lines starting with `>` and `<`."], [{ saw: "> GET /produk HTTP/1.1" }], [["Mode ini menampilkan seluruh percakapan.", "This mode shows the whole conversation."], ["Pilihannya `-v`.", "The option is `-v`."], ["Untuk halaman depan: `curl -v http://toko.lab/`. Tambahkan jalurnya.", "For the home page: `curl -v http://toko.lab/`. Add the path."]], "curl -v http://toko.lab/produk"],
      [["Client bebas menyebut dirinya siapa saja. Ulangi dengan nama client `HP-Budi`, tetap dalam mode cerewet.", "A client can call itself anything. Repeat with the client name `HP-Budi`, still in verbose mode."], [{ saw: "> User-Agent: HP-Budi" }], [["Nama client dikirim di baris `User-Agent`.", "The client's name travels in the `User-Agent` line."], ["Pilihan `-A` mengganti isinya.", "The `-A` option replaces it."], ["Contoh: `curl -v -A Robot http://toko.lab/`. Ganti nama dan jalurnya.", "Example: `curl -v -A Robot http://toko.lab/`. Change the name and path."]], "curl -v -A HP-Budi http://toko.lab/produk"],
      [["Langgar aturan: kirim perintah `DELETE` ke halaman depan, sertakan kode hasilnya. Server menjawab `405`.", "Break a rule: send `DELETE` to the home page and include the result code. The server answers `405`."], [{ saw: "405 Method Not Allowed" }], [["Halaman depan hanya melayani `GET`.", "The home page only serves `GET`."], ["Pilihan `-X` mengganti method.", "The `-X` option changes the method."], ["Contoh: `curl -i -X POST http://toko.lab/`. Ganti methodnya.", "Example: `curl -i -X POST http://toko.lab/`. Change the method."]], "curl -i -X DELETE http://toko.lab/"],
    ],
  ),
  quiz("p1-l09", { title: ["Siapa client-nya?", "Who is the client?"], prompt: ["Server toko meminta data ongkir ke server kurir. Dalam percakapan ini, siapa client-nya?", "The shop's server asks the courier's server for shipping costs. Who is the client here?"], hint: ["Lihat siapa yang memulai percakapan.", "See who starts the conversation."] }, [
    [["Server toko, karena dia yang meminta", "The shop's server, because it is asking"], ["Betul. Client dan server itu peran, bukan jenis komputer.", "Right. Client and server are roles, not kinds of computer."]],
    [["Server kurir, karena dia punya datanya", "The courier's server, because it has the data"], ["Yang menyediakan data berperan sebagai server.", "The one providing data plays the server."]],
    [["Tidak ada, karena keduanya server", "Nobody, because both are servers"], ["Komputer yang sama bisa berganti peran di tiap percakapan.", "One computer can change role in each conversation."]],
    [["Pembeli yang membuka toko", "The buyer who opened the shop"], ["Pembeli client dari server toko, tapi tidak ikut dalam percakapan ini.", "The buyer is the shop's client but is not part of this conversation."]],
  ]),

  lab(
    "p1-l10",
    {
      title: ["Cari bukti di folder kasus", "Find evidence in a case folder"],
      prompt: ["Ada folder `kasus` berisi catatan akses. Masuk ke sana, lalu hitung kejadian yang mencurigakan tanpa membaca satu per satu.", "A folder named `kasus` holds access records. Go in and count the suspicious events without reading every line."],
      hint: ["Tanda `|` menyerahkan hasil perintah kiri ke perintah kanan.", "The `|` sign hands the left command's result to the right command."],
      explain: ["Perintah kecil yang disambung dengan pipe bisa menjawab pertanyaan besar dalam satu baris.", "Small commands joined by a pipe can answer a big question in one line."],
    },
    [
      [["Masuk ke folder `kasus`.", "Go into the `kasus` folder."], [{ cwd: "kasus" }], [["Kamu perlu pindah folder.", "You need to change folder."], ["Pakai `cd`.", "Use `cd`."], ["Untuk folder `foto`: `cd foto`. Ganti namanya.", "For a folder `foto`: `cd foto`. Change the name."]], "cd kasus"],
      [["Lihat isi folder ini.", "List what is in this folder."], [{ saw: "akses.log" }], [["Perintahnya dua huruf.", "The command has two letters."], ["Pakai `ls`.", "Use `ls`."], ["Ketik `ls` lalu Enter.", "Type `ls` and press Enter."]], "ls"],
      [["Tampilkan `akses.log`, lalu saring yang memuat `401` memakai pipe.", "Print `akses.log`, then filter the lines containing `401` using a pipe."], [{ ran: "cat" }, { ran: "grep" }, { saw: "POST /login 401" }], [["Dua perintah disambung: menampilkan, lalu menyaring.", "Two commands joined: print, then filter."], ["Bentuknya `cat file | grep kata`.", "The form is `cat file | grep word`."], ["Mencari `200`: `cat akses.log | grep 200`. Ganti kodenya.", "Finding `200`: `cat akses.log | grep 200`. Change the code."]], "cat akses.log | grep 401"],
      [["Berapa barisnya? Sambungkan lagi ke `wc -l` supaya dihitung otomatis.", "How many lines? Join it to `wc -l` to count them."], [{ ran: "wc" }, { saw: "       4" }], [["Tambahkan satu pipe lagi di ujung perintah tadi.", "Add one more pipe to the end of that command."], ["`wc -l` menghitung baris yang diterimanya.", "`wc -l` counts the lines it receives."], ["Panah atas memunculkan perintah terakhir, jadi kamu tinggal menambah ujungnya.", "The up arrow brings back the last command, so you only add the end."]], "cat akses.log | grep 401 | wc -l"],
    ],
    { kasus: { "akses.log": akses, "catatan.txt": "Laporan pelanggan: akun siti tidak bisa masuk.\n" } },
  ),
  quiz("p1-l10", { title: ["Apa yang dikirim pipe?", "What does the pipe send?"], prompt: ["Apa yang dilakukan `grep admin akses.log | wc -l`?", "What does `grep admin akses.log | wc -l` do?"], hint: ["Baca dari kiri ke kanan.", "Read it left to right."] }, [
    [["Menghitung baris yang memuat kata admin", "Counts the lines containing admin"], ["Betul. grep menyaring, lalu wc -l menghitung hasil saringannya.", "Right. grep filters, then wc -l counts what is left."]],
    [["Menghitung semua baris di akses.log", "Counts every line in akses.log"], ["wc hanya menerima baris yang lolos dari grep.", "wc only receives the lines grep let through."]],
    [["Menyimpan hasilnya ke file bernama wc", "Saves the result to a file named wc"], ["Menyimpan ke file memakai `>`, bukan `|`.", "Saving to a file uses `>`, not `|`."]],
    [["Menghapus baris yang memuat admin", "Deletes the lines containing admin"], ["Kedua perintah ini hanya membaca.", "Both commands only read."]],
  ]),

  lab(
    "p1-l11",
    {
      title: ["Webnya mati, atau cuma ping-nya?", "Is the site down, or just ping?"],
      prompt: ["Rekanmu bilang `kedaluwarsa.lab` mati karena tidak bisa di-ping. Periksa tiga lapisnya sebelum percaya.", "A colleague says `kedaluwarsa.lab` is down because it does not answer ping. Check three layers before believing it."],
      hint: ["DNS, ping, dan HTTP menjawab pertanyaan yang berbeda.", "DNS, ping and HTTP each answer a different question."],
      explain: ["Nama terdaftar, ping diblokir, web tetap menjawab 200. Jadi webnya hidup, hanya ping yang tidak dilayani.", "The name exists, ping is blocked, and the site still answers 200. So the site is up; only ping is not served."],
    },
    [
      [["Lapis 1, nama: apakah `kedaluwarsa.lab` punya alamat IP? Pakai jawaban singkat.", "Layer 1, the name: does `kedaluwarsa.lab` have an IP address? Use the short answer."], [{ saw: "10.10.0.7" }, { ran: "dig" }], [["Pertanyaan soal nama dijawab oleh DNS.", "Questions about names go to DNS."], ["Pakai `dig +short`.", "Use `dig +short`."], ["Untuk `toko.lab`: `dig +short toko.lab`. Ganti namanya.", "For `toko.lab`: `dig +short toko.lab`. Change the name."]], "dig +short kedaluwarsa.lab"],
      [["Lapis 2, ping: ulangi temuan rekanmu dengan 2 paket.", "Layer 2, ping: repeat your colleague's finding with 2 packets."], [{ saw: "100.0% packet loss" }], [["Pakai perintah yang mengirim paket lalu menunggu balasan.", "Use the command that sends packets and waits."], ["`ping` dengan `-c 2`.", "`ping` with `-c 2`."], ["Untuk `toko.lab`: `ping -c 2 toko.lab`. Ganti namanya.", "For `toko.lab`: `ping -c 2 toko.lab`. Change the name."]], "ping -c 2 kedaluwarsa.lab"],
      [["Lapis 3, web: minta `http://kedaluwarsa.lab/` dengan kode hasilnya.", "Layer 3, the web: request `http://kedaluwarsa.lab/` with its result code."], [{ saw: "HTTP/1.1 200 OK" }], [["Tanya langsung ke web servernya.", "Ask the web server directly."], ["Pakai `curl -i`.", "Use `curl -i`."], ["Untuk `toko.lab`: `curl -i http://toko.lab/`. Ganti namanya.", "For `toko.lab`: `curl -i http://toko.lab/`. Change the name."]], "curl -i http://kedaluwarsa.lab/"],
      [["Tulis kesimpulanmu ke `kesimpulan.txt`: `web hidup` atau `web mati`.", "Write your conclusion to `kesimpulan.txt`: `web hidup` (site up) or `web mati` (site down)."], [{ file: "kesimpulan.txt", has: "web hidup" }], [["Lapis mana yang paling langsung menjawab soal webnya?", "Which layer speaks most directly about the site?"], ["Kode `200` berarti web server melayani halamannya.", "Code `200` means the web server delivered the page."], ["Polanya `echo dua kata > kesimpulan.txt`.", "The pattern is `echo two words > kesimpulan.txt`."]], "echo web hidup > kesimpulan.txt"],
    ],
  ),
  quiz("p1-l11", { title: ["Pilih alat yang tepat", "Choose the right tool"], prompt: ["Kamu ingin tahu apakah halaman login benar-benar bisa dibuka. Alat mana yang paling langsung menjawab?", "You want to know whether the login page really opens. Which tool answers that most directly?"], hint: ["Halaman login dilayani lewat HTTP.", "The login page is served over HTTP."] }, [
    [["curl, karena meminta halamannya lewat HTTP", "curl, because it requests the page over HTTP"], ["Betul. Kode hasilnya langsung menjawab.", "Right. Its result code answers directly."]],
    [["ping, karena mengecek servernya hidup", "ping, because it checks the server is alive"], ["Server bisa menjawab ping padahal webnya mati, dan sebaliknya.", "A server can answer ping while its site is down, and the reverse."]],
    [["dig, karena mencari alamatnya", "dig, because it finds the address"], ["dig hanya membuktikan namanya terdaftar.", "dig only proves that the name exists."]],
    [["ifconfig, karena melihat jaringan", "ifconfig, because it shows the network"], ["ifconfig hanya menampilkan kartu jaringan komputermu.", "ifconfig only shows your own network cards."]],
  ]),
];

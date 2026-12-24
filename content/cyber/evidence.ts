import { lab, quiz } from "./lab";

const budi = (host: string) => `${host}\tFALSE\t/\tFALSE\t0\tsesi\t7f3a-budi\n`;

export const evidence = [
  lab(
    "p3-l01",
    {
      title: ["Pastikan targetnya benar", "Make sure it is the right target"],
      prompt: ["Kelas menyediakan server latihan di komputer ini, port 8765. Cocokkan dengan surat izinnya sebelum menguji.", "The class runs a practice server on this computer, port 8765. Match it with the permission letter before testing."],
      hint: ["Port yang terbuka belum membuktikan servernya milik kelas. Baca halamannya.", "An open port does not prove whose server it is. Read the page."],
      explain: ["Alamat cocok, port cocok, dan halamannya menyebut pemiliknya. Baru setelah itu pengujian boleh dimulai.", "The address matches, the port matches, and the page names its owner. Only then may testing start."],
    },
    [
      [["Baca `scope.txt`.", "Read `scope.txt` (*Boleh* means allowed, *Tidak boleh* means not allowed)."], [{ saw: "localhost:8765" }], [["Mulai dari dokumen izinnya.", "Start with the permission document."], ["Pakai `cat`.", "Use `cat`."], ["Bentuknya `cat nama-file`.", "The form is `cat file-name`."]], "cat scope.txt"],
      [["Cek apakah port 8765 di `localhost` menerima sambungan.", "Check whether port 8765 on `localhost` accepts connections."], [{ saw: "port 8765 [tcp/http] succeeded" }], [["Kamu pernah mengetuk satu port di materi TCP.", "You knocked on a single port in the TCP lesson."], ["Pakai `nc -vz`.", "Use `nc -vz`."], ["Contoh: `nc -vz toko.lab 80`. Ganti nama dan port.", "Example: `nc -vz toko.lab 80`. Change the name and port."]], "nc -vz localhost 8765"],
      [["Baca halaman depannya untuk memastikan siapa pemiliknya.", "Read its home page to confirm who owns it."], [{ saw: "milik kelas pentest" }], [["Alamat dengan port ditulis `http://nama:port/`.", "An address with a port is written `http://name:port/`."], ["Pakai `curl`.", "Use `curl`."], ["Contoh untuk port lain: `curl http://localhost:3000/`.", "Example with another port: `curl http://localhost:3000/`."]], "curl http://localhost:8765/"],
      [["Catat target yang sudah dipastikan ke `target.txt`, lengkap dengan port-nya.", "Write the confirmed target to `target.txt`, including its port."], [{ file: "target.txt", has: "localhost:8765" }], [["Catatan ini akan masuk ke laporanmu nanti.", "This note goes into your report later."], ["Pakai `echo` dan `>`.", "Use `echo` and `>`."], ["Contoh: `echo contoh.lab:80 > target.txt`.", "Example: `echo contoh.lab:80 > target.txt`."]], "echo localhost:8765 > target.txt"],
    ],
    { "scope.txt": "Pemilik: Kelas Pentest\nBoleh: localhost:8765\nTidak boleh: semua alamat lain\n" },
  ),
  quiz("p3-l01", { title: ["localhost milik siapa?", "Whose localhost?"], prompt: ["Kamu membuka http://localhost:3000 di laptopmu dan muncul sebuah web. Apa yang sudah pasti?", "You open http://localhost:3000 on your laptop and a site appears. What is certain?"], hint: ["localhost selalu berarti komputer yang sedang dipakai.", "localhost always means the computer you are using."] }, [
    [["Ada program di laptopmu yang melayani port 3000", "A program on your laptop is serving port 3000"], ["Betul. Program yang mana, masih harus dicek dari isinya.", "Right. Which program it is still has to be checked from its content."]],
    [["Itu pasti Juice Shop", "It must be Juice Shop"], ["Banyak program lain juga memakai port 3000.", "Many other programs use port 3000 too."]],
    [["Orang lain di internet bisa membukanya", "Anyone on the internet can open it"], ["localhost di komputer mereka berarti komputer mereka sendiri.", "localhost on their computer means their own computer."]],
    [["Web itu aman", "The site is safe"], ["Alamat lokal tidak mengatakan apa pun soal keamanannya.", "A local address says nothing about security."]],
  ]),

  lab(
    "p3-l02",
    {
      title: ["Ubah request sebelum sampai", "Change a request before it arrives"],
      prompt: ["Proxy menahan request supaya kamu bisa mengubahnya. Lakukan hal yang sama dengan `curl`: kirim yang asli, lalu versi yang diubah. Cookie Budi ada di `sesi.txt`.", "A proxy holds a request so you can edit it. Do the same with `curl`: send the original, then an edited version. Budi's cookie is in `sesi.txt`."],
      hint: ["Ubah satu nilai saja supaya akibatnya jelas.", "Change only one value so the effect is clear."],
      explain: ["Server tidak tahu apakah request datang dari tombol di halaman atau dari tanganmu. Karena itu server harus memeriksa sendiri semua nilainya.", "The server cannot tell whether a request came from a button or from your hands. So it must check every value itself."],
    },
    [
      [["`riwayat.txt` berisi catatan proxy. Tampilkan hanya yang masih `DITAHAN` (belum terkirim).", "`riwayat.txt` is a proxy record. Show only those still `DITAHAN` (held, not sent yet)."], [{ saw: "4 POST /checkout DITAHAN" }, { ran: "grep" }], [["Saring barisnya.", "Filter the lines."], ["Pakai `grep` dan perhatikan huruf besar.", "Use `grep` and mind the capitals."], ["Mencari yang terkirim: `grep TERKIRIM riwayat.txt`. Ganti katanya.", "Finding the sent ones: `grep TERKIRIM riwayat.txt`. Change the word."]], "grep DITAHAN riwayat.txt"],
      [["Teruskan request itu apa adanya: POST `id=1&jumlah=2` ke `http://aman.lab/checkout` dengan cookie. Totalnya harus 90000.", "Forward it unchanged: POST `id=1&jumlah=2` (*jumlah* = quantity) to `http://aman.lab/checkout` with the cookie. The total must be 90000."], [{ saw: '"total":90000' }], [["Body dikirim dengan `-d`, cookie dengan `-b`.", "Send the body with `-d` and the cookie with `-b`."], ["Bungkus body dengan tanda kutip karena ada `&`.", "Quote the body because it contains `&`."], ["Bentuknya `curl -b file -d \"a=1&b=2\" alamat`.", "The form is `curl -b file -d \"a=1&b=2\" address`."]], 'curl -b sesi.txt -d "id=1&jumlah=2" http://aman.lab/checkout'],
      [["Kirim lagi, kali ini `jumlah` diubah menjadi `3` sebelum sampai ke server.", "Send it again, this time with `jumlah` changed to `3` before it reaches the server."], [{ saw: '"total":135000' }], [["Panah atas, lalu ubah satu angka.", "Press the up arrow, then change one digit."], ["Hanya nilai `jumlah` yang berubah.", "Only the `jumlah` value changes."], ["Di Burp, ini sama dengan mengedit di tab Intercept lalu menekan Forward.", "In Burp this equals editing in the Intercept tab and pressing Forward."]], 'curl -b sesi.txt -d "id=1&jumlah=3" http://aman.lab/checkout'],
    ],
    { "sesi.txt": budi("aman.lab"), "riwayat.txt": "1 GET / TERKIRIM\n2 GET /produk TERKIRIM\n3 POST /login TERKIRIM\n4 POST /checkout DITAHAN\n" },
  ),
  quiz("p3-l02", { title: ["Halaman tidak kunjung muncul", "The page never loads"], prompt: ["Kamu membuka web lewat browser Burp, dan halamannya terus memuat tanpa selesai. Apa penyebab yang paling mungkin?", "You open a site in Burp's browser and the page keeps loading forever. What is the most likely cause?"], hint: ["Cek tombol di tab Proxy > Intercept.", "Check the toggle in Proxy > Intercept."] }, [
    [["Intercept masih menyala, jadi request-nya tertahan", "Intercept is still on, so the request is being held"], ["Betul. Tekan Forward, atau ubah ke Intercept off.", "Right. Press Forward, or switch to Intercept off."]],
    [["Webnya memblokir Burp", "The site blocks Burp"], ["Bisa terjadi, tapi biasanya muncul pesan, bukan memuat terus.", "It can happen, but you usually get a message rather than endless loading."]],
    [["Burp Community tidak bisa membuka web", "Burp Community cannot open websites"], ["Bisa. Proxy tersedia di versi gratis.", "It can. The proxy is part of the free edition."]],
    [["Project-nya belum disimpan", "The project was not saved"], ["Menyimpan project tidak memengaruhi lalu lintas.", "Saving a project does not affect traffic."]],
  ]),

  lab(
    "p3-l03",
    {
      title: ["Temukan yang penting di riwayat", "Find what matters in the history"],
      prompt: ["Ini riwayat dari sepuluh menit memakai toko: nomor, method, path, status, dan ukuran. Temukan baris yang layak diperiksa.", "This is the history of ten minutes in the shop: number, method, path, status and size. Find the lines worth checking."],
      hint: ["Request yang mengubah data dan yang membawa nomor biasanya paling menarik.", "Requests that change data and those carrying an ID are usually the most interesting."],
      explain: ["Filter hanya mengubah tampilan. Data aslinya tetap ada, jadi kamu bebas menyaring berkali-kali.", "A filter only changes what you see. The original data stays, so filter as often as you like."],
    },
    [
      [["Berapa request yang tercatat? Hitung barisnya.", "How many requests were recorded? Count the lines."], [{ ran: "wc" }, { saw: "       8 riwayat.txt" }], [["Kamu pernah menghitung baris di area Fondasi.", "You counted lines in the Foundation area."], ["Pakai `wc -l`.", "Use `wc -l`."], ["Bentuknya `wc -l nama-file`.", "The form is `wc -l file-name`."]], "wc -l riwayat.txt"],
      [["Tampilkan hanya request yang mengirim data: method `POST`.", "Show only the requests that send data: method `POST`."], [{ ran: "grep" }, { saw: "7 POST /akun/email 200 58" }], [["Saring berdasarkan method.", "Filter by method."], ["Pakai `grep` dengan huruf besar.", "Use `grep` with capitals."], ["Yang membaca data: `grep GET riwayat.txt`. Ganti method-nya.", "The reading ones: `grep GET riwayat.txt`. Change the method."]], "grep POST riwayat.txt"],
      [["Cari halaman yang membawa nomor pesanan, lalu simpan barisnya ke `periksa.txt`.", "Find the page that carries an order number (*pesanan* = order) and save its line to `periksa.txt`."], [{ file: "periksa.txt", has: "/pesanan/1001" }], [["Kata kuncinya ada di path.", "The keyword is in the path."], ["Saring kata `pesanan`, lalu arahkan ke file.", "Filter the word `pesanan`, then send it to a file."], ["Polanya `grep kata riwayat.txt > periksa.txt`.", "The pattern is `grep word riwayat.txt > periksa.txt`."]], "grep pesanan riwayat.txt > periksa.txt"],
    ],
    { "riwayat.txt": "1 GET / 200 120\n2 GET /produk 200 310\n3 GET /gaya.css 200 5120\n4 GET /logo.png 200 20480\n5 POST /login 200 22\n6 GET /pesanan/1001 200 160\n7 POST /akun/email 200 58\n8 GET /diskon 404 60\n" },
  ),
  quiz("p3-l03", { title: ["Apa arti baris ini?", "What does this line mean?"], prompt: ["Di HTTP history ada `POST /akun/email` dengan status 200. Apa yang bisa kamu simpulkan?", "HTTP history shows `POST /akun/email` with status 200. What can you conclude?"], hint: ["Status 200 adalah pendapat server tentang request itu.", "Status 200 is the server's opinion of that request."] }, [
    [["Server memproses request-nya. Perubahannya masih perlu dicek", "The server processed it. The change still needs checking"], ["Betul. Buka halaman akun untuk memastikan emailnya berubah.", "Right. Open the account page to confirm the email changed."]],
    [["Email pasti sudah berubah", "The email has certainly changed"], ["Halaman gagal pun bisa berstatus 200.", "Even a failure page can have status 200."]],
    [["Ada celah keamanan", "There is a security weakness"], ["Mengganti email sendiri adalah fungsi yang normal.", "Changing your own email is normal behaviour."]],
    [["Request-nya belum dikirim", "The request was not sent"], ["Kalau sudah ada status, berarti sudah dijawab.", "If there is a status, it was answered."]],
  ]),

  lab(
    "p3-l04",
    {
      title: ["Simpan baseline, ubah satu hal", "Save a baseline, change one thing"],
      prompt: ["Cari tahu bagaimana halaman pencarian bereaksi terhadap input yang berbeda, dengan cara yang bisa dibuktikan.", "Find out how the search page reacts to different input, in a way you can prove."],
      hint: ["Tanpa hasil awal, kamu tidak punya pembanding.", "Without a first result you have nothing to compare with."],
      explain: ["Dua baris berubah: teks yang dipantulkan dan hasil pencariannya. Hanya baris kedua yang menunjukkan perbedaan perilaku.", "Two lines changed: the reflected text and the search result. Only the second shows a difference in behaviour."],
    },
    [
      [["Simpan hasil pencarian `nastar` di `http://toko.lab/cari` ke `awal.txt`.", "Save the search for `nastar` at `http://toko.lab/cari` to `awal.txt`."], [{ file: "awal.txt", has: "Hasil untuk: nastar" }], [["Ini baseline-mu, jadi harus disimpan.", "This is your baseline, so save it."], ["Gabungkan `curl` dan `>`.", "Combine `curl` and `>`."], ["Contoh: `curl \"http://toko.lab/cari?q=bolu\" > bolu.txt`.", "Example: `curl \"http://toko.lab/cari?q=bolu\" > bolu.txt`."]], 'curl "http://toko.lab/cari?q=nastar" > awal.txt'],
      [["Ubah **satu** hal: cari `brownies`, simpan ke `ubah.txt`.", "Change **one** thing: search for `brownies` and save to `ubah.txt`."], [{ file: "ubah.txt", has: "Hasil untuk: brownies" }], [["Alamat dan method tetap sama.", "The address and method stay the same."], ["Hanya nilai `q` dan nama file yang berubah.", "Only the `q` value and file name change."], ["Pakai panah atas lalu edit.", "Use the up arrow and edit."]], 'curl "http://toko.lab/cari?q=brownies" > ubah.txt'],
      [["Bandingkan kedua file.", "Compare the two files."], [{ ran: "diff" }, { saw: "> <p>Tidak ada produk yang cocok.</p>" }], [["Biarkan komputer yang mencari bedanya.", "Let the computer find the difference."], ["Pakai `diff`, baseline ditulis dulu.", "Use `diff`, baseline first."], ["Bentuknya `diff file1 file2`.", "The form is `diff file1 file2`."]], "diff awal.txt ubah.txt"],
    ],
  ),
  quiz("p3-l04", { title: ["Kenapa satu perubahan saja?", "Why only one change?"], prompt: ["Raka mengganti method, cookie, dan parameter sekaligus. Responsnya berubah dari 200 ke 403. Apa masalahnya?", "Raka changed the method, the cookie and a parameter all at once. The response went from 200 to 403. What is the problem?"], hint: ["Perubahan mana yang menyebabkan 403?", "Which change caused the 403?"] }, [
    [["Tidak bisa diketahui perubahan mana penyebabnya", "There is no way to tell which change caused it"], ["Betul. Ulangi dengan mengubah satu hal setiap kali.", "Right. Repeat, changing one thing each time."]],
    [["403 berarti servernya rusak", "403 means the server is broken"], ["403 adalah penolakan yang disengaja.", "403 is a deliberate refusal."]],
    [["Cookie tidak boleh diubah", "Cookies must not be changed"], ["Boleh, selama itu akun uji yang diizinkan.", "It is fine, as long as it is an approved test account."]],
    [["Tidak ada masalah, hasilnya sudah jelas", "No problem, the result is clear"], ["Hasilnya jelas, sebabnya tidak.", "The result is clear, the cause is not."]],
  ]),

  lab(
    "p3-l05",
    {
      title: ["Bongkar request mentah", "Take a raw request apart"],
      prompt: ["`request.txt` adalah request yang disalin dari Burp. Temukan tiap nilainya, lalu kirim ulang dengan `curl`.", "`request.txt` is a request copied from Burp. Find each value, then resend it with `curl`."],
      hint: ["Baris pertama memuat path dan query. Cookie ada di header.", "The first line holds the path and query. The cookie is in a header."],
      explain: ["Setiap bagian request punya padanan di `curl`: path di alamat, header di `-H`, cookie di `-b`, body di `-d`.", "Every part of a request has a `curl` equivalent: path in the address, headers with `-H`, cookies with `-b`, body with `-d`."],
    },
    [
      [["Tampilkan baris cookie dari `request.txt`.", "Show the cookie line of `request.txt`."], [{ ran: "grep" }, { saw: "Cookie: sesi=7f3a-budi" }], [["Saring nama header-nya.", "Filter by the header's name."], ["Pakai `grep` dengan kata `Cookie`.", "Use `grep` with the word `Cookie`."], ["Baris Host: `grep Host request.txt`. Ganti katanya.", "The Host line: `grep Host request.txt`. Change the word."]], "grep Cookie request.txt"],
      [["Tampilkan baris pertama saja, tempat method dan path berada.", "Show only the first line, where the method and path are."], [{ ran: "head" }, { saw: "PATCH /api/saya HTTP/1.1" }], [["Ambil satu baris teratas.", "Take the top line."], ["Pakai `head -n`.", "Use `head -n`."], ["Tiga baris: `head -n 3 request.txt`. Ganti angkanya.", "Three lines: `head -n 3 request.txt`. Change the number."]], "head -n 1 request.txt"],
      [["Kirim ulang request itu ke `http://aman.lab`: method, path, cookie, dan body yang sama persis.", "Resend that request to `http://aman.lab` with exactly the same method, path, cookie and body."], [{ saw: '"email":"budi.baru@toko.lab"' }], [["Lihat body-nya di baris terakhir dengan `cat request.txt`.", "See the body on the last line with `cat request.txt`."], ["Pakai `-X PATCH`, `-b \"sesi=...\"`, dan `-d '...'`.", "Use `-X PATCH`, `-b \"sesi=...\"` and `-d '...'`."], ["Bentuknya `curl -X METHOD -b \"nama=nilai\" -d '{\"a\":\"b\"}' alamat`.", "The form is `curl -X METHOD -b \"name=value\" -d '{\"a\":\"b\"}' address`."]], `curl -X PATCH -b "sesi=7f3a-budi" -d '{"email":"budi.baru@toko.lab"}' http://aman.lab/api/saya`],
    ],
    { "request.txt": 'PATCH /api/saya HTTP/1.1\nHost: aman.lab\nCookie: sesi=7f3a-budi\nContent-Type: application/json\n\n{"email":"budi.baru@toko.lab"}\n' },
  ),
  quiz("p3-l05", { title: ["Nama sama, tempat berbeda", "Same name, different place"], prompt: ["Sebuah request punya `id=1` di query dan `id=2` di body. Nilai mana yang dipakai server?", "A request has `id=1` in the query and `id=2` in the body. Which one does the server use?"], hint: ["Apakah ada aturan HTTP soal ini?", "Does HTTP have a rule about this?"] }, [
    [["Tergantung programnya, jadi harus diuji", "It depends on the program, so test it"], ["Betul. Ubah satu per satu dan lihat mana yang berpengaruh.", "Right. Change one at a time and see which matters."]],
    [["Selalu yang di query", "Always the query"], ["Tidak ada aturan seperti itu di HTTP.", "HTTP has no such rule."]],
    [["Selalu yang di body", "Always the body"], ["Tidak ada aturan seperti itu di HTTP.", "HTTP has no such rule."]],
    [["Server pasti menolak", "The server must refuse"], ["Banyak server menerimanya tanpa keluhan.", "Many servers accept it without complaint."]],
  ]),

  lab(
    "p3-l06",
    {
      title: ["Baca teks yang tersandi", "Read encoded text"],
      prompt: ["Kamu menemukan beberapa nilai aneh di cookie dan URL. Ubah ke bentuk aslinya, lalu coba arah sebaliknya.", "You found some odd values in cookies and URLs. Turn them back into plain text, then try the other direction."],
      hint: ["Base64 dibaca dengan `base64 -d`.", "Read Base64 with `base64 -d`."],
      explain: ["Tidak ada kunci yang dibutuhkan untuk membacanya. Jadi encoding bukan perlindungan.", "Reading them needed no key. So encoding is not protection."],
    },
    [
      [["Sebuah cookie berisi `cGVyYW49cGVsYW5nZ2Fu`. Baca isinya.", "A cookie contains `cGVyYW49cGVsYW5nZ2Fu`. Read it."], [{ saw: "peran=pelanggan" }], [["Hanya huruf dan angka, panjangnya kelipatan empat: ciri Base64.", "Only letters and digits, length a multiple of four: typical Base64."], ["Kirim teksnya ke `base64 -d` lewat pipe.", "Pipe the text into `base64 -d`."], ["Contoh: `echo aGFsbw== | base64 -d`. Ganti teksnya.", "Example: `echo aGFsbw== | base64 -d`. Change the text."]], "echo cGVyYW49cGVsYW5nZ2Fu | base64 -d"],
      [["Sekarang sebaliknya: ubah teks `kelas:rahasia` menjadi Base64. Pakai `echo -n` supaya baris baru tidak ikut.", "Now the reverse: turn `kelas:rahasia` into Base64. Use `echo -n` so no line break is included."], [{ saw: "a2VsYXM6cmFoYXNpYQ==" }], [["Tanpa `-d`, `base64` akan menyandikan.", "Without `-d`, `base64` encodes."], ["Mulai dengan `echo -n`.", "Start with `echo -n`."], ["Contoh: `echo -n halo | base64`. Ganti teksnya.", "Example: `echo -n halo | base64`. Change the text."]], "echo -n kelas:rahasia | base64"],
      [["Nilai ini disandikan **dua kali**: `YUdGc2J3PT0=`. Baca sampai jadi kata biasa.", "This value was encoded **twice**: `YUdGc2J3PT0=`. Decode it down to an ordinary word."], [{ saw: "halo" }], [["Hasil pertama masih terlihat seperti Base64.", "The first result still looks like Base64."], ["Sambungkan `base64 -d` dua kali.", "Chain `base64 -d` twice."], ["Polanya `echo teks | base64 -d | base64 -d`.", "The pattern is `echo text | base64 -d | base64 -d`."]], "echo YUdGc2J3PT0= | base64 -d | base64 -d"],
      [["Encoding URL: kirim teks `kue & teh` ke pencarian `http://aman.lab/cari` tanpa menghitung kodenya sendiri.", "URL encoding: send the text `kue & teh` to the search at `http://aman.lab/cari` without working out the codes yourself."], [{ saw: "Hasil untuk: kue &amp; teh" }], [["`curl` punya pilihan yang menyandikan nilai untukmu.", "`curl` has an option that encodes values for you."], ["Pakai `-G --data-urlencode \"q=...\"`.", "Use `-G --data-urlencode \"q=...\"`."], ["Contoh: `curl -G --data-urlencode \"q=bolu pandan\" http://aman.lab/cari`.", "Example: `curl -G --data-urlencode \"q=bolu pandan\" http://aman.lab/cari`."]], 'curl -G --data-urlencode "q=kue & teh" http://aman.lab/cari'],
    ],
  ),
  quiz("p3-l06", { title: ["Aman atau tidak?", "Safe or not?"], prompt: ["Sebuah aplikasi menyimpan password dalam bentuk Base64. Apa pendapatmu?", "An application stores passwords as Base64. What do you say?"], hint: ["Apa yang dibutuhkan untuk membacanya kembali?", "What do you need to read it back?"] }, [
    [["Tidak aman, siapa pun bisa membacanya tanpa kunci", "Unsafe, anyone can read it without a key"], ["Betul. Password harus disimpan sebagai hash khusus password.", "Right. Passwords belong in a hash made for passwords."]],
    [["Aman, karena tidak terbaca manusia", "Safe, because humans cannot read it"], ["Satu perintah sudah cukup untuk membacanya.", "One command is enough to read it."]],
    [["Aman kalau disandikan dua kali", "Safe if encoded twice"], ["Dua kali encoding berarti dua kali decoding, tetap tanpa kunci.", "Encoding twice means decoding twice, still with no key."]],
    [["Aman kalau webnya memakai HTTPS", "Safe if the site uses HTTPS"], ["HTTPS melindungi perjalanan, bukan penyimpanan.", "HTTPS protects the trip, not storage."]],
  ]),

  lab(
    "p3-l07",
    {
      title: ["Dua pesan gagal yang tidak sama", "Two failures that are not the same"],
      prompt: ["Login gagal seharusnya tidak membocorkan apakah sebuah akun ada. Bandingkan balasan dua toko.", "A failed login should not reveal whether an account exists. Compare the replies of two shops."],
      hint: ["Password-nya sama-sama salah. Yang berbeda hanya nama akunnya.", "The password is wrong both times. Only the account name differs."],
      explain: ["`toko.lab` membedakan akun yang ada dan tidak ada, jadi orang bisa mengumpulkan nama akun. `aman.lab` menjawab sama persis.", "`toko.lab` tells existing and missing accounts apart, so someone could collect account names. `aman.lab` answers identically."],
    },
    [
      [["Login ke `http://toko.lab/login` sebagai `budi` dengan password `x`. Simpan ke `ada.txt`.", "Log in at `http://toko.lab/login` as `budi` with password `x`. Save to `ada.txt`."], [{ file: "ada.txt", has: "Password salah" }], [["Login yang sengaja gagal, hasilnya disimpan.", "A login that fails on purpose, with the result saved."], ["Pakai `-d` dan `>`.", "Use `-d` and `>`."], ["Bentuknya `curl -d \"user=nama&password=x\" alamat > file.txt`.", "The form is `curl -d \"user=name&password=x\" address > file.txt`."]], 'curl -d "user=budi&password=x" http://toko.lab/login > ada.txt'],
      [["Ulangi dengan akun yang tidak ada, `joko`. Simpan ke `tidak-ada.txt`.", "Repeat with an account that does not exist, `joko`. Save to `tidak-ada.txt`."], [{ file: "tidak-ada.txt", has: "User tidak ditemukan" }], [["Hanya nama user dan nama file yang berubah.", "Only the user name and file name change."], ["Password tetap `x` supaya adil.", "Keep the password `x` to be fair."], ["Panah atas lalu edit.", "Up arrow, then edit."]], 'curl -d "user=joko&password=x" http://toko.lab/login > tidak-ada.txt'],
      [["Bandingkan `ada.txt` dan `tidak-ada.txt`. Pesannya berbeda: itu temuanmu.", "Compare `ada.txt` and `tidak-ada.txt`. The messages differ (*wrong password* and *user not found*): that is your finding."], [{ ran: "diff" }, { saw: "> <p>User tidak ditemukan.</p>" }], [["Di Burp, ini pekerjaan Comparer.", "In Burp this is Comparer's job."], ["Pakai `diff`.", "Use `diff`."], ["Bentuknya `diff file1 file2`.", "The form is `diff file1 file2`."]], "diff ada.txt tidak-ada.txt"],
      [["Cek toko yang sudah diperbaiki: login sebagai `joko` / `x` ke `http://aman.lab/login`. Pesannya tidak menyebut akunnya ada atau tidak.", "Check the fixed shop: log in as `joko` / `x` at `http://aman.lab/login`. The message does not say whether the account exists."], [{ saw: "User atau password salah." }], [["Hanya nama webnya yang berubah.", "Only the site name changes."], ["Tidak perlu disimpan ke file.", "No need to save it."], ["Pakai `curl -d` seperti langkah 2.", "Use `curl -d` as in step 2."]], 'curl -d "user=joko&password=x" http://aman.lab/login'],
    ],
  ),
  quiz("p3-l07", { title: ["Perbedaan yang tidak berarti", "A difference that means nothing"], prompt: ["Dua response berbeda hanya di `Date: 10:00:01` dan `Date: 10:00:02`. Apa artinya?", "Two responses differ only in `Date: 10:00:01` and `Date: 10:00:02`. What does it mean?"], hint: ["Apakah nilai itu bergantung pada inputmu?", "Does that value depend on your input?"] }, [
    [["Wajar, karena waktunya memang berubah sendiri", "Normal, since time changes by itself"], ["Betul. Abaikan nilai yang berubah tanpa pengaruh inputmu.", "Right. Ignore values that change regardless of your input."]],
    [["Ada celah di server", "The server has a weakness"], ["Jam yang berjalan bukan celah.", "A ticking clock is not a weakness."]],
    [["Request kedua gagal", "The second request failed"], ["Gagal atau tidak dilihat dari status dan isinya.", "Look at the status and content for that."]],
    [["Inputmu diproses berbeda", "Your input was processed differently"], ["Perbedaannya tidak menyangkut input sama sekali.", "The difference has nothing to do with input."]],
  ]),

  lab(
    "p3-l08",
    {
      title: ["Satu request, banyak nilai", "One request, many values"],
      prompt: ["Cek produk nomor 1 sampai 5 tanpa mengetik lima kali, lalu hitung hasilnya.", "Check products 1 to 5 without typing five times, then count the results."],
      hint: ["`[1-5]` di alamat berarti satu request untuk tiap angka.", "`[1-5]` in an address means one request per number."],
      explain: ["Tiga produk ada, dua tidak. Lima request sudah cukup, dan jumlah kecil seperti ini tidak membebani server.", "Three products exist and two do not. Five requests are enough, and a small number like this does not strain the server."],
    },
    [
      [["Minta produk 1 sampai 5 dari `http://toko.lab/produk/` dalam satu perintah.", "Request products 1 to 5 from `http://toko.lab/produk/` with one command."], [{ saw: "Kastengel" }, { saw: "Produk tidak ada" }], [["`curl` bisa mengulang sendiri kalau diberi rentang angka.", "`curl` repeats by itself when given a range."], ["Tulis `[1-5]` di tempat nomornya, dan bungkus alamat dengan kutip.", "Write `[1-5]` where the number goes and quote the address."], ["Untuk 1 sampai 3: `curl \"http://toko.lab/produk/[1-3]\"`.", "For 1 to 3: `curl \"http://toko.lab/produk/[1-3]\"`."]], 'curl "http://toko.lab/produk/[1-5]"'],
      [["Buat tabel ringkas: hanya alamat dan kodenya. Buang isinya ke `/dev/null`, cetak dengan `-w \"%{url} %{http_code}\\n\"`. Simpan ke `hasil.txt`.", "Make a short table: only address and code. Send the content to `/dev/null` and print with `-w \"%{url} %{http_code}\\n\"`. Save to `hasil.txt`."], [{ file: "hasil.txt", has: "/produk/5 404" }, { file: "hasil.txt", has: "/produk/1 200" }], [["Ada tiga pilihan: diam, buang isi, dan cetak ringkasan.", "Three options: silent, discard content, print a summary."], ["Pakai `-s -o /dev/null -w \"...\"`, lalu `> hasil.txt` di akhir.", "Use `-s -o /dev/null -w \"...\"`, then `> hasil.txt` at the end."], ["Urutannya: `curl -s -o /dev/null -w \"format\" \"alamat\" > file`.", "The order: `curl -s -o /dev/null -w \"format\" \"address\" > file`."]], 'curl -s -o /dev/null -w "%{url} %{http_code}\\n" "http://toko.lab/produk/[1-5]" > hasil.txt'],
      [["Hitung berapa yang berstatus `200`.", "Count how many have status `200`."], [{ ran: "grep" }, { saw: "3" }], [["`grep` bisa langsung menghitung.", "`grep` can count directly."], ["Pakai `-c`.", "Use `-c`."], ["Yang 404: `grep -c 404 hasil.txt`. Ganti kodenya.", "The 404s: `grep -c 404 hasil.txt`. Change the code."]], "grep -c 200 hasil.txt"],
    ],
  ),
  quiz("p3-l08", { title: ["Berapa banyak itu terlalu banyak?", "How many is too many?"], prompt: ["Scope mengizinkan pengujian, tapi melarang gangguan layanan. Mana yang paling tepat untuk mengecek apakah pesanan orang lain bisa dibuka?", "The scope allows testing but forbids disrupting the service. What is the best way to check whether someone else's order can be opened?"], hint: ["Berapa request yang dibutuhkan untuk membuktikannya?", "How many requests does the proof need?"] }, [
    [["Coba satu pesanan milik akun uji kedua", "Try one order that belongs to a second test account"], ["Betul. Satu bukti sudah cukup, dan tidak menyentuh data orang sungguhan.", "Right. One proof is enough and touches no real person's data."]],
    [["Kirim 100.000 nomor secepat mungkin", "Send 100,000 numbers as fast as possible"], ["Itu bisa mengganggu layanan dan membuka data orang lain.", "That can disrupt the service and expose other people's data."]],
    [["Unduh semua pesanan sebagai bukti", "Download every order as proof"], ["Mengambil data berlebih melanggar batas pengujian.", "Taking more data than needed breaks the limits of testing."]],
    [["Tidak perlu diuji, cukup diduga", "No test needed, just assume"], ["Laporan butuh bukti yang bisa diulang.", "A report needs repeatable proof."]],
  ]),

  lab(
    "p3-l09",
    {
      title: ["Layanan apa yang hidup di sini?", "What is running here?"],
      prompt: ["Periksa layanan di komputer lab sendiri (`localhost`) dan cocokkan dengan catatan pengelolanya.", "Check the services on the lab computer itself (`localhost`) and match them with the administrator's notes."],
      hint: ["Bandingkan yang seharusnya hidup dengan yang benar-benar hidup.", "Compare what should be running with what is."],
      explain: ["Hanya server kelas yang hidup. Database di catatan ternyata mati, dan itu perlu ditanyakan, bukan disimpulkan sebagai serangan.", "Only the class server is up. The database in the notes is down, which is worth asking about, not calling an attack."],
    },
    [
      [["Baca `catatan.txt` dari pengelola.", "Read `catatan.txt` from the administrator."], [{ saw: "3306 database" }], [["Mulai dari yang seharusnya.", "Start with what should be."], ["Pakai `cat`.", "Use `cat`."], ["Bentuknya `cat nama-file`.", "The form is `cat file-name`."]], "cat catatan.txt"],
      [["Cek kedua port itu di `localhost` dengan `nmap -p`.", "Check both ports on `localhost` with `nmap -p`."], [{ saw: "8765/tcp  open" }, { saw: "3306/tcp  closed" }], [["Sebutkan port yang ingin dicek, dipisahkan koma.", "Name the ports to check, separated by a comma."], ["Bentuknya `nmap -p port1,port2 target`.", "The form is `nmap -p port1,port2 target`."], ["Contoh: `nmap -p 80,443 toko.lab`.", "Example: `nmap -p 80,443 toko.lab`."]], "nmap -p 8765,3306 localhost"],
      [["Tulis port yang tidak sesuai catatan ke `tanya.txt`.", "Write the port that does not match the notes to `tanya.txt`."], [{ file: "tanya.txt", has: "3306" }], [["Port mana yang seharusnya hidup tapi `closed`?", "Which port should be up but is `closed`?"], ["Pakai `echo` dan `>`.", "Use `echo` and `>`."], ["Contoh: `echo 9999 > tanya.txt`. Ganti nomornya.", "Example: `echo 9999 > tanya.txt`. Change the number."]], "echo 3306 > tanya.txt"],
    ],
    { "catatan.txt": "Layanan yang seharusnya hidup di komputer lab:\n8765 web kelas\n3306 database\n" },
  ),
  quiz("p3-l09", { title: ["Alamat 0.0.0.0", "Address 0.0.0.0"], prompt: ["Program latihanmu mendengarkan di `0.0.0.0:3000`, bukan `127.0.0.1:3000`. Apa akibatnya?", "Your practice app listens on `0.0.0.0:3000` instead of `127.0.0.1:3000`. What follows?"], hint: ["0.0.0.0 berarti semua kartu jaringan.", "0.0.0.0 means every network card."] }, [
    [["Orang lain di jaringan yang sama mungkin bisa membukanya", "Others on the same network may be able to open it"], ["Betul. Untuk aplikasi yang sengaja lemah, pakai 127.0.0.1.", "Right. For a deliberately weak app, use 127.0.0.1."]],
    [["Tidak ada yang bisa membukanya", "Nobody can open it"], ["Justru lebih banyak yang bisa.", "The opposite: more people can."]],
    [["Programnya jadi lebih cepat", "The app gets faster"], ["Alamat ini tidak memengaruhi kecepatan.", "The address does not affect speed."]],
    [["Otomatis memakai HTTPS", "It uses HTTPS automatically"], ["HTTPS perlu sertifikat dan pengaturan sendiri.", "HTTPS needs a certificate and its own setup."]],
  ]),

  lab(
    "p3-l10",
    {
      title: ["Baca rekaman paket", "Read a packet capture"],
      prompt: ["`rekaman.txt` adalah ringkasan yang diekspor dari Wireshark. Temukan perkenalan TCP dan pesan HTTP-nya.", "`rekaman.txt` is a summary exported from Wireshark. Find the TCP introduction and the HTTP messages."],
      hint: ["Kolomnya: nomor, asal, tujuan, protokol, keterangan.", "The columns: number, source, destination, protocol, details."],
      explain: ["Tiga paket pertama membuka sambungan, baru setelah itu HTTP lewat. Satu response bisa terpecah ke beberapa paket TCP.", "The first three packets open the connection, and only then does HTTP pass. One response can be split over several TCP packets."],
    },
    [
      [["Tampilkan tiga paket pertama: perkenalan TCP.", "Show the first three packets: the TCP introduction."], [{ ran: "head" }, { saw: "[SYN, ACK]" }], [["Ambil bagian atas filenya.", "Take the top of the file."], ["Pakai `head -n`.", "Use `head -n`."], ["Lima baris: `head -n 5 rekaman.txt`. Ganti jumlahnya.", "Five lines: `head -n 5 rekaman.txt`. Change the number."]], "head -n 3 rekaman.txt"],
      [["Saring hanya paket `HTTP`, seperti filter tampilan di Wireshark.", "Show only `HTTP` packets, like a display filter in Wireshark."], [{ ran: "grep" }, { saw: "HTTP/1.1 200 OK" }, { saw: "GET /produk" }], [["Filter tampilan sama dengan menyaring baris.", "A display filter is the same as filtering lines."], ["Pakai `grep` dengan huruf besar.", "Use `grep` with capitals."], ["Paket TCP: `grep TCP rekaman.txt`. Ganti protokolnya.", "TCP packets: `grep TCP rekaman.txt`. Change the protocol."]], "grep HTTP rekaman.txt"],
      [["Ada paket yang harus dikirim ulang karena hilang. Cari kata `Retransmission` dan simpan barisnya ke `hilang.txt`.", "One packet had to be resent because it was lost. Find the word `Retransmission` and save the line to `hilang.txt`."], [{ file: "hilang.txt", has: "7 10.10.0.5" }], [["Saring, lalu arahkan ke file.", "Filter, then send it to a file."], ["Perhatikan huruf R besar.", "Mind the capital R."], ["Polanya `grep Kata rekaman.txt > hilang.txt`.", "The pattern is `grep Word rekaman.txt > hilang.txt`."]], "grep Retransmission rekaman.txt > hilang.txt"],
    ],
    { "rekaman.txt": "1 10.10.0.20 10.10.0.5 TCP [SYN]\n2 10.10.0.5 10.10.0.20 TCP [SYN, ACK]\n3 10.10.0.20 10.10.0.5 TCP [ACK]\n4 10.10.0.20 10.10.0.5 HTTP GET /produk HTTP/1.1\n5 10.10.0.5 10.10.0.20 TCP segment 1 of 2\n6 10.10.0.5 10.10.0.20 HTTP HTTP/1.1 200 OK\n7 10.10.0.5 10.10.0.20 TCP [Retransmission] segment 1 of 2\n8 10.10.0.20 10.10.0.5 TCP [FIN, ACK]\n" },
  ),
  quiz("p3-l10", { title: ["Kenapa isinya tidak terbaca?", "Why is it unreadable?"], prompt: ["Kamu merekam kunjungan ke sebuah web HTTPS dengan Wireshark, tapi isi halamannya tidak terlihat. Kenapa?", "You capture a visit to an HTTPS site with Wireshark but cannot see the page content. Why?"], hint: ["Apa yang dilakukan TLS sebelum data keluar dari komputer?", "What does TLS do before data leaves the computer?"] }, [
    [["Isinya dienkripsi TLS, jadi hanya kedua ujung yang bisa membaca", "TLS encrypts it, so only the two ends can read it"], ["Betul. Wireshark tetap melihat alamat, port, dan ukurannya.", "Right. Wireshark still sees addresses, ports and sizes."]],
    [["Wireshark tidak bisa merekam HTTPS", "Wireshark cannot capture HTTPS"], ["Paketnya terekam, hanya isinya terkunci.", "The packets are captured; only the content is locked."]],
    [["Webnya mati", "The site is down"], ["Kalau mati, tidak ada paket balasan.", "If it were down there would be no reply packets."]],
    [["Filter tampilannya menghapus isinya", "The display filter deleted the content"], ["Filter tampilan tidak menghapus apa pun.", "A display filter deletes nothing."]],
  ]),

  lab(
    "p3-l11",
    {
      title: ["Dari DevTools ke terminal", "From DevTools to the terminal"],
      prompt: ["Kamu memakai Copy as cURL di DevTools dan menyimpannya di `salinan.txt`. Cari tahu bagian mana yang benar-benar dibutuhkan server.", "You used Copy as cURL in DevTools and saved it to `salinan.txt`. Find out which parts the server really needs."],
      hint: ["Buang satu bagian, kirim lagi, lihat apakah hasilnya berubah.", "Drop one part, send again, and see whether the result changes."],
      explain: ["Tanpa `User-Agent` hasilnya sama. Tanpa cookie hasilnya 401. Jadi cookie yang menentukan.", "Without `User-Agent` the result is the same. Without the cookie it is 401. So the cookie is what matters."],
    },
    [
      [["Baca `salinan.txt`.", "Read `salinan.txt`."], [{ saw: "Mozilla/5.0" }], [["Lihat dulu perintah yang disalin.", "Look at the copied command first."], ["Pakai `cat`.", "Use `cat`."], ["Bentuknya `cat nama-file`.", "The form is `cat file-name`."]], "cat salinan.txt"],
      [["Jalankan versi tanpa `User-Agent`: hanya alamat dan cookie, tampilkan kodenya.", "Run it without `User-Agent`: only the address and cookie, showing the code."], [{ saw: "200 OK" }, { saw: "budi@toko.lab" }], [["Buang satu `-H` saja, sisanya tetap.", "Drop only one `-H`; keep the rest."], ["Cookie bisa dikirim dengan `-H \"Cookie: ...\"` atau `-b`.", "Send the cookie with `-H \"Cookie: ...\"` or `-b`."], ["Bentuknya `curl -i -b \"sesi=nilai\" alamat`.", "The form is `curl -i -b \"sesi=value\" address`."]], 'curl -i -b "sesi=7f3a-budi" http://aman.lab/akun'],
      [["Sekarang jalankan tanpa cookie. Lihat kodenya berubah.", "Now run it without the cookie. Watch the code change."], [{ saw: "401 Unauthorized" }], [["Tinggal alamat dan `-i`.", "Only the address and `-i` remain."], ["Hapus bagian `-b`.", "Remove the `-b` part."], ["Alamatnya `http://aman.lab/akun`.", "The address is `http://aman.lab/akun`."]], "curl -i http://aman.lab/akun"],
      [["Tulis bagian yang menentukan ke `penting.txt`: `cookie` atau `user-agent`.", "Write the part that matters to `penting.txt`: `cookie` or `user-agent`."], [{ file: "penting.txt", has: "cookie" }], [["Bagian mana yang mengubah hasilnya?", "Which part changed the result?"], ["Bandingkan langkah 2 dan 3.", "Compare steps 2 and 3."], ["Polanya `echo kata > penting.txt`.", "The pattern is `echo word > penting.txt`."]], "echo cookie > penting.txt"],
    ],
    { "salinan.txt": "curl 'http://aman.lab/akun' \\\n  -H 'User-Agent: Mozilla/5.0' \\\n  -H 'Cookie: sesi=7f3a-budi'\n" },
  ),
  quiz("p3-l11", { title: ["Alat untuk pertanyaan ini", "The tool for this question"], prompt: ["Kamu ingin tahu kenapa browser menolak membaca response dari domain lain. Alat mana yang memberi alasannya?", "You want to know why the browser refuses to read a response from another domain. Which tool gives the reason?"], hint: ["Keputusan itu dibuat oleh browser.", "The browser makes that decision."] }, [
    [["DevTools, di tab Console dan Network", "DevTools, in the Console and Network tabs"], ["Betul. Aturan browser seperti CORS hanya dijelaskan oleh browser.", "Right. Browser rules such as CORS are only explained by the browser."]],
    [["curl", "curl"], ["curl tidak menerapkan aturan browser, jadi tidak akan menolak.", "curl does not apply browser rules, so it will not refuse."]],
    [["Wireshark", "Wireshark"], ["Wireshark melihat paket, bukan keputusan browser.", "Wireshark sees packets, not browser decisions."]],
    [["dig", "dig"], ["dig hanya soal nama domain.", "dig is only about domain names."]],
  ]),

  lab(
    "p3-l12",
    {
      title: ["Investigasi pertamamu", "Your first investigation"],
      prompt: ["Pertanyaannya: bisakah Budi membaca pesanan Siti (nomor 1002)? Uji di `toko.lab` dan `aman.lab`, lalu tulis kesimpulannya. Cookie ada di `sesi.txt`.", "The question: can Budi read Siti's order (number 1002)? Test it on `toko.lab` and `aman.lab`, then write the conclusion. The cookies are in `sesi.txt`."],
      hint: ["Mulai dari pesanan Budi sendiri sebagai baseline.", "Start with Budi's own order as the baseline."],
      explain: ["Di `toko.lab` alamat Siti terbaca oleh Budi: temuan. Di `aman.lab` ditolak. Bukti keduanya memakai akun dan request yang sama.", "On `toko.lab` Budi can read Siti's address: a finding. On `aman.lab` it is refused. Both proofs use the same account and request."],
    },
    [
      [["Baseline: buka pesanan milik Budi, `http://toko.lab/pesanan/1001`, dengan cookie. Pemiliknya harus `budi`.", "Baseline: open Budi's own order, `http://toko.lab/pesanan/1001`, with the cookie. The owner (*Pemilik*) must be `budi`."], [{ saw: "Pemilik: budi" }], [["Pastikan dulu yang normal berjalan.", "First confirm that normal use works."], ["Pakai `curl -b sesi.txt`.", "Use `curl -b sesi.txt`."], ["Bentuknya `curl -b file alamat`.", "The form is `curl -b file address`."]], "curl -b sesi.txt http://toko.lab/pesanan/1001"],
      [["Ubah satu hal: nomornya menjadi 1002. Simpan response lengkapnya ke `bukti-toko.txt`.", "Change one thing: the number becomes 1002. Save the full response to `bukti-toko.txt`."], [{ file: "bukti-toko.txt", has: "Pemilik: siti" }, { file: "bukti-toko.txt", has: "200 OK" }], [["Bukti yang baik memuat status dan isinya.", "Good evidence includes the status and content."], ["Tambahkan `-i` dan `>`.", "Add `-i` and `>`."], ["Bentuknya `curl -i -b file alamat > bukti.txt`.", "The form is `curl -i -b file address > evidence.txt`."]], "curl -i -b sesi.txt http://toko.lab/pesanan/1002 > bukti-toko.txt"],
      [["Ulangi langkah 2 di `aman.lab`, simpan ke `bukti-aman.txt`.", "Repeat step 2 on `aman.lab` and save to `bukti-aman.txt`."], [{ file: "bukti-aman.txt", has: "404 Not Found" }], [["Request-nya sama, hanya webnya yang berbeda.", "Same request, different site."], ["Ganti nama host dan nama file.", "Change the host and file name."], ["Panah atas lalu edit.", "Up arrow, then edit."]], "curl -i -b sesi.txt http://aman.lab/pesanan/1002 > bukti-aman.txt"],
      [["Tulis kesimpulan di `kesimpulan.txt` dengan menyebut web yang bermasalah dan nomor pesanannya.", "Write a conclusion in `kesimpulan.txt` naming the site with the problem and the order number."], [{ file: "kesimpulan.txt", has: "toko.lab" }, { file: "kesimpulan.txt", has: "1002" }], [["Satu kalimat: siapa, bisa apa, di mana.", "One sentence: who, can do what, where."], ["Bungkus kalimatnya dengan kutip dua.", "Wrap the sentence in double quotes."], ["Contoh bentuk: `echo \"Budi bisa membaca ... di ...\" > kesimpulan.txt`.", "Example shape: `echo \"Budi can read ... on ...\" > kesimpulan.txt`."]], 'echo "Budi bisa membaca pesanan 1002 milik Siti di toko.lab" > kesimpulan.txt'],
    ],
    { "sesi.txt": budi("toko.lab") + budi("aman.lab") },
  ),
  quiz("p3-l12", { title: ["Kesimpulan yang jujur", "An honest conclusion"], prompt: ["Kamu menguji satu akun dan satu pesanan di toko.lab, dan berhasil membaca pesanan orang lain. Kesimpulan mana yang didukung bukti?", "You tested one account and one order on toko.lab and could read someone else's order. Which conclusion does the evidence support?"], hint: ["Jangan mengklaim lebih dari yang diuji.", "Do not claim more than you tested."] }, [
    [["Akun budi bisa membaca pesanan 1002 yang bukan miliknya", "Account budi can read order 1002, which is not theirs"], ["Betul. Tepat sesuai yang diuji, dan bisa diulang orang lain.", "Right. Exactly what was tested, and others can repeat it."]],
    [["Semua data toko sudah bocor", "All of the shop's data has leaked"], ["Hanya satu pesanan yang diuji.", "Only one order was tested."]],
    [["Database toko diretas", "The shop's database was hacked"], ["Tidak ada bukti soal database.", "There is no evidence about the database."]],
    [["Siti memberi izin", "Siti gave permission"], ["Tidak ada bukti soal itu.", "There is no evidence of that."]],
  ]),
];

import { lab, quiz } from "./lab";

const row = (host: string, id: string) => `${host}\tFALSE\t/\tFALSE\t0\tsesi\t${id}\n`;
/** Budi, already logged in to both shops. */
const sesi = { "sesi.txt": row("toko.lab", "7f3a-budi") + row("aman.lab", "7f3a-budi") };
const asli = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiYnVkaSIsInBlcmFuIjoicGVsYW5nZ2FuIn0.";
const palsu = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiYnVkaSIsInBlcmFuIjoiYWRtaW4ifQ.";

/** The lab shop's signature for the original token. */
const sah = "bGFiMjYzNjUwODkxOQ";

export const defense = [
  lab(
    "p4-l01",
    {
      title: ["Dua cara melewati izin", "Two ways past a permission check"],
      prompt: ["Kamu login sebagai Budi (`sesi.txt`). Buktikan dua kelemahan izin di `toko.lab`, lalu pastikan `aman.lab` menutupnya.", "You are logged in as Budi (`sesi.txt`). Prove two permission weaknesses on `toko.lab`, then confirm `aman.lab` closes them."],
      hint: ["Yang diubah hanya nomor pesanan, dan satu cookie buatan sendiri.", "You only change an order number and add one cookie of your own."],
      explain: ["Toko lemah tidak mengecek pemilik pesanan dan percaya pada peran yang ditulis browser. Toko aman mengecek keduanya di server.", "The weak shop does not check who owns an order and trusts a role written by the browser. The safe shop checks both on the server."],
    },
    [
      [["Buka pesanan 1002 milik Siti di `http://toko.lab/pesanan/1002` dengan sesi Budi.", "Open Siti's order 1002 at `http://toko.lab/pesanan/1002` with Budi's session."], [{ saw: "Pemilik: siti" }], [["Pakai sesi Budi, tapi nomor milik orang lain.", "Use Budi's session with someone else's number."], ["`curl -b sesi.txt` dan alamatnya.", "`curl -b sesi.txt` and the address."], ["Pesanan Budi sendiri: `curl -b sesi.txt http://toko.lab/pesanan/1001`. Ganti nomornya.", "Budi's own order: `curl -b sesi.txt http://toko.lab/pesanan/1001`. Change the number."]], "curl -b sesi.txt http://toko.lab/pesanan/1002"],
      [["Buka `http://toko.lab/admin` sambil mengaku admin: kirim cookie `sesi=7f3a-budi; peran=admin`.", "Open `http://toko.lab/admin` while claiming to be an admin: send the cookie `sesi=7f3a-budi; peran=admin`."], [{ saw: "Panel admin" }], [["Cookie bisa ditulis langsung, tidak harus dari file.", "Cookies can be typed directly instead of read from a file."], ["Pakai `-b \"...\"` dengan tanda kutip karena ada titik koma.", "Use `-b \"...\"` with quotes because of the semicolon."], ["Bentuknya `curl -b \"a=1; b=2\" alamat`.", "The form is `curl -b \"a=1; b=2\" address`."]], 'curl -b "sesi=7f3a-budi; peran=admin" http://toko.lab/admin'],
      [["Ulangi langkah 1 di `aman.lab`, tampilkan kodenya. Harus `404`.", "Repeat step 1 on `aman.lab` and show the code. It must be `404`."], [{ saw: "404 Not Found" }], [["Hanya nama webnya yang berubah.", "Only the site name changes."], ["Tambahkan `-i`.", "Add `-i`."], ["Panah atas lalu edit.", "Up arrow, then edit."]], "curl -i -b sesi.txt http://aman.lab/pesanan/1002"],
      [["Ulangi langkah 2 di `aman.lab`. Harus `403`.", "Repeat step 2 on `aman.lab`. It must be `403`."], [{ saw: "403 Forbidden" }], [["Cookie `peran=admin` tetap dikirim.", "Still send the `peran=admin` cookie."], ["Pakai `-i` supaya kodenya terlihat.", "Use `-i` to see the code."], ["Kalau dapat `401`, cek apakah `sesi=7f3a-budi` ikut tertulis.", "If you get `401`, check that `sesi=7f3a-budi` is included."]], 'curl -i -b "sesi=7f3a-budi; peran=admin" http://aman.lab/admin'],
    ],
    sesi,
  ),
  quiz("p4-l01", { title: ["Perbaikan yang benar", "The right fix"], prompt: ["Pelanggan bisa membuka pesanan orang lain dengan mengganti nomor di URL. Perbaikan mana yang menutup celahnya?", "Customers can open other people's orders by changing the number in the URL. Which fix closes the hole?"], hint: ["Pemeriksaannya harus terjadi di mana?", "Where must the check happen?"] }, [
    [["Server mengecek bahwa pesanan itu milik akun yang login", "The server checks that the order belongs to the logged-in account"], ["Betul. Pemeriksaan pemilik dilakukan di setiap request.", "Right. Ownership is checked on every request."]],
    [["Mengganti nomor urut dengan kode acak", "Replacing sequential numbers with random codes"], ["Menebak jadi lebih sulit, tapi siapa pun yang tahu kodenya tetap bisa masuk.", "Guessing gets harder, but anyone who learns the code still gets in."]],
    [["Menyembunyikan tautan pesanan orang lain", "Hiding links to other people's orders"], ["Alamatnya tetap bisa diketik.", "The address can still be typed."]],
    [["Memakai HTTPS", "Using HTTPS"], ["HTTPS melindungi perjalanan, bukan memeriksa pemilik.", "HTTPS protects the trip; it does not check ownership."]],
  ]),

  lab(
    "p4-l02",
    {
      title: ["Saat input menjadi perintah SQL", "When input becomes SQL"],
      prompt: ["Buktikan bahwa form login `toko.lab` mencampur input dengan perintah database, lalu bandingkan dengan `aman.lab`.", "Prove that the login form on `toko.lab` mixes input with database commands, then compare with `aman.lab`."],
      hint: ["Mulai dari satu tanda kutip tunggal. Lihat apakah server bingung.", "Start with a single quote. See whether the server gets confused."],
      explain: ["Tanda kutip menutup teks lebih awal, dan `-- ` membuat sisa perintah diabaikan. Di `aman.lab`, kutip itu hanya huruf biasa di dalam nama.", "The quote ends the text early, and `-- ` makes the rest of the command ignored. On `aman.lab` the quote is just another character in the name."],
    },
    [
      [["Kirim nama `budi'` (dengan kutip tunggal) dan password `x` ke `http://toko.lab/login`. Baca pesan error-nya.", "Send the name `budi'` (with a single quote) and password `x` to `http://toko.lab/login`. Read the error."], [{ saw: "SQL error di dekat" }], [["Tanda kutip perlu disandikan supaya aman dikirim.", "The quote must be encoded to travel safely."], ["Pakai `--data-urlencode \"user=...\"` dan `-d \"password=x\"`.", "Use `--data-urlencode \"user=...\"` and `-d \"password=x\"`."], ["Tanpa kutip: `curl --data-urlencode \"user=budi\" -d \"password=x\" http://toko.lab/login`. Tambahkan kutipnya setelah nama.", "Without the quote: `curl --data-urlencode \"user=budi\" -d \"password=x\" http://toko.lab/login`. Add the quote after the name."]], `curl --data-urlencode "user=budi'" -d "password=x" http://toko.lab/login`],
      [["Sekarang nama `admin'-- ` (akhiri dengan spasi), password tetap `x`. Kamu masuk tanpa tahu passwordnya.", "Now the name `admin'-- ` (end with a space), password still `x`. You get in without knowing the password."], [{ saw: "Halo, admin" }], [["`-- ` adalah tanda komentar di SQL. Semua setelahnya diabaikan.", "`-- ` starts a comment in SQL. Everything after it is ignored."], ["Ganti nilai `user` saja.", "Only change the `user` value."], ["Pastikan ada spasi di antara `--` dan tanda kutip dua penutup.", "Make sure there is a space between `--` and the closing double quote."]], `curl --data-urlencode "user=admin'-- " -d "password=x" http://toko.lab/login`],
      [["Kirim hal yang sama persis ke `http://aman.lab/login`.", "Send exactly the same to `http://aman.lab/login`."], [{ saw: "User atau password salah." }], [["Ganti nama webnya saja.", "Only change the site name."], ["Panah atas lalu edit `toko` menjadi `aman`.", "Up arrow, then change `toko` to `aman`."], ["Hasil yang benar adalah penolakan biasa, bukan error.", "The right result is an ordinary refusal, not an error."]], `curl --data-urlencode "user=admin'-- " -d "password=x" http://aman.lab/login`],
      [["Pastikan pengguna sah tetap bisa masuk di `aman.lab`: `budi` / `budi123`.", "Make sure a real user can still log in on `aman.lab`: `budi` / `budi123`."], [{ saw: "Halo, budi" }], [["Perbaikan yang baik tidak merusak pemakaian normal.", "A good fix does not break normal use."], ["Login biasa memakai `-d`.", "An ordinary login uses `-d`."], ["Bentuknya `curl -d \"user=nama&password=sandi\" alamat`.", "The form is `curl -d \"user=name&password=word\" address`."]], 'curl -d "user=budi&password=budi123" http://aman.lab/login'],
    ],
  ),
  quiz("p4-l02", { title: ["Perbaiki query-nya", "Fix the query"], prompt: ["Kode ini lemah: `\"SELECT * FROM pengguna WHERE user='\" + nama + \"'\"`. Perbaikan mana yang paling tepat?", "This code is weak: `\"SELECT * FROM users WHERE user='\" + name + \"'\"`. Which fix is best?"], hint: ["Pisahkan perintah dari data.", "Keep the command separate from the data."] }, [
    [["Pakai parameter: `WHERE user = ?` dan kirim nama terpisah", "Use a parameter: `WHERE user = ?` and send the name separately"], ["Betul. Database menerima nama sebagai data, apa pun isinya.", "Right. The database treats the name as data whatever it contains."]],
    [["Hapus semua tanda kutip dari input", "Remove all quotes from the input"], ["Nama seperti O'Brien jadi rusak, dan masih ada cara lain untuk menyisipkan perintah.", "Names like O'Brien break, and there are other ways to inject."]],
    [["Sembunyikan pesan error SQL", "Hide the SQL error message"], ["Itu perlu juga, tapi celahnya tetap ada.", "Worth doing too, but the hole is still there."]],
    [["Batasi panjang nama 20 karakter", "Limit names to 20 characters"], ["`admin'-- ` hanya 9 karakter.", "`admin'-- ` is only 9 characters."]],
  ]),

  lab(
    "p4-l03",
    {
      title: ["Teks yang berubah jadi kode", "Text that turns into code"],
      prompt: ["Cek apakah input ditampilkan sebagai teks atau sebagai HTML, di halaman pencarian dan di komentar.", "Check whether input is shown as text or as HTML, on the search page and in comments."],
      hint: ["Lihat hasil mentahnya: apakah `<` tetap `<`, atau berubah menjadi `&lt;`?", "Look at the raw result: does `<` stay `<`, or become `&lt;`?"],
      explain: ["Kalau tanda `<` keluar apa adanya, browser akan menjalankannya. Kalau keluar sebagai `&lt;`, browser hanya menampilkannya.", "If `<` comes out unchanged, a browser runs it. If it comes out as `&lt;`, the browser only displays it."],
    },
    [
      [["Cari teks `<script>alert(1)</script>` di `http://toko.lab/cari`. Perhatikan apakah tag-nya muncul utuh.", "Search for `<script>alert(1)</script>` at `http://toko.lab/cari`. See whether the tag appears intact."], [{ saw: "Hasil untuk: <script>alert(1)</script>" }], [["Tanda `<` dan `>` perlu disandikan saat dikirim.", "`<` and `>` must be encoded when sent."], ["Pakai `-G --data-urlencode \"q=...\"`.", "Use `-G --data-urlencode \"q=...\"`."], ["Contoh: `curl -G --data-urlencode \"q=<b>halo</b>\" http://toko.lab/cari`. Ganti isinya.", "Example: `curl -G --data-urlencode \"q=<b>halo</b>\" http://toko.lab/cari`. Change the content."]], 'curl -G --data-urlencode "q=<script>alert(1)</script>" http://toko.lab/cari'],
      [["Lakukan yang sama di `http://aman.lab/cari`.", "Do the same at `http://aman.lab/cari`."], [{ saw: "&lt;script&gt;" }], [["Ganti nama webnya saja.", "Only change the site name."], ["Panah atas lalu edit.", "Up arrow, then edit."], ["Cari `&lt;` di hasilnya.", "Look for `&lt;` in the result."]], 'curl -G --data-urlencode "q=<script>alert(1)</script>" http://aman.lab/cari'],
      [["Yang lebih berbahaya adalah yang tersimpan. Kirim komentar `<b>enak</b>` ke `http://toko.lab/komentar` dengan `sesi.txt`. Nama kolomnya `isi`.", "Stored input is worse. Post the comment `<b>enak</b>` to `http://toko.lab/komentar` with `sesi.txt`. The field is named `isi`."], [{ saw: "Komentar disimpan" }], [["Kali ini dikirim sebagai body, jadi tanpa `-G`.", "This goes in the body, so no `-G`."], ["Pakai `-b sesi.txt` dan `--data-urlencode \"isi=...\"`.", "Use `-b sesi.txt` and `--data-urlencode \"isi=...\"`."], ["Bentuknya `curl -b file --data-urlencode \"isi=teks\" alamat`.", "The form is `curl -b file --data-urlencode \"isi=text\" address`."]], 'curl -b sesi.txt --data-urlencode "isi=<b>enak</b>" http://toko.lab/komentar'],
      [["Buka `http://toko.lab/komentar` sebagai pengunjung biasa. Tag itu sekarang dikirim ke semua orang.", "Open `http://toko.lab/komentar` as an ordinary visitor. That tag is now sent to everyone."], [{ saw: "<li><b>enak</b></li>" }], [["Tidak perlu login untuk membaca.", "No login needed to read."], ["`curl` dan alamatnya saja.", "Just `curl` and the address."], ["Alamatnya sama dengan langkah 3, tanpa data.", "Same address as step 3, without data."]], "curl http://toko.lab/komentar"],
    ],
    sesi,
  ),
  quiz("p4-l03", { title: ["Pertahanan utama XSS", "The main defence against XSS"], prompt: ["Kamu menampilkan komentar pengguna di halaman. Apa pertahanan utamanya?", "You show user comments on a page. What is the main defence?"], hint: ["Kapan teks berubah menjadi HTML?", "When does text turn into HTML?"] }, [
    [["Escape saat menampilkan, supaya `<` keluar sebagai `&lt;`", "Escape on output, so `<` comes out as `&lt;`"], ["Betul. React melakukannya otomatis selama kamu tidak memakai dangerouslySetInnerHTML.", "Right. React does this for you unless you use dangerouslySetInnerHTML."]],
    [["Menolak komentar yang memuat kata script", "Rejecting comments containing the word script"], ["Masih banyak tag lain yang bisa menjalankan kode.", "Many other tags can run code."]],
    [["Memeriksa komentar dengan JavaScript di browser", "Checking comments with JavaScript in the browser"], ["Request bisa dikirim tanpa melewati browser.", "Requests can be sent without the browser."]],
    [["Memakai cookie HttpOnly", "Using HttpOnly cookies"], ["Itu mengurangi dampak, tapi kodenya tetap berjalan.", "That limits the damage, but the code still runs."]],
  ]),

  lab(
    "p4-l04",
    {
      title: ["Request titipan dari web lain", "A request planted by another site"],
      prompt: ["Bayangkan Budi sedang login lalu membuka `jahat.lab`. Web itu membuat browser Budi mengirim request ke toko. Tiru request-nya.", "Imagine Budi is logged in and opens `jahat.lab`. That site makes Budi's browser send a request to the shop. Imitate it."],
      hint: ["Header `Origin` memberi tahu dari web mana request berasal.", "The `Origin` header says which site a request came from."],
      explain: ["Toko lemah hanya melihat cookie. Toko aman juga meminta token rahasia yang tidak diketahui web lain.", "The weak shop only looks at the cookie. The safe shop also wants a secret token that other sites do not know."],
    },
    [
      [["Kirim perubahan email ke `http://toko.lab/akun/email`: sesi Budi, header `Origin: http://jahat.lab`, data `email=x@jahat.lab`.", "Send an email change to `http://toko.lab/akun/email`: Budi's session, header `Origin: http://jahat.lab`, data `email=x@jahat.lab`."], [{ saw: "Email diubah" }], [["Ada tiga bagian: cookie, header, dan data.", "Three parts: cookie, header and data."], ["Pakai `-b`, `-H`, dan `-d`.", "Use `-b`, `-H` and `-d`."], ["Bentuknya `curl -b file -H \"Origin: http://web\" -d \"kolom=nilai\" alamat`.", "The form is `curl -b file -H \"Origin: http://site\" -d \"field=value\" address`."]], 'curl -b sesi.txt -H "Origin: http://jahat.lab" -d "email=x@jahat.lab" http://toko.lab/akun/email'],
      [["Kirim request yang sama ke `aman.lab`. Harus ditolak karena token CSRF tidak ada.", "Send the same request to `aman.lab`. It must be refused because the CSRF token is missing."], [{ saw: "Token CSRF tidak ada atau salah" }], [["Ganti nama webnya saja.", "Only change the site name."], ["Header `Origin` tetap `jahat.lab`.", "Keep the `Origin` header as `jahat.lab`."], ["Panah atas lalu edit.", "Up arrow, then edit."]], 'curl -b sesi.txt -H "Origin: http://jahat.lab" -d "email=x@jahat.lab" http://aman.lab/akun/email'],
      [["Sekarang sebagai halaman `aman.lab` yang asli, yang tahu tokennya: tanpa `Origin`, data `email=baru@toko.lab&csrf=t0k3n-budi`.", "Now as the real `aman.lab` page, which knows the token: no `Origin`, data `email=baru@toko.lab&csrf=t0k3n-budi`."], [{ saw: "Email baru: baru@toko.lab" }], [["Pengguna sah harus tetap bisa mengubah emailnya.", "The real user must still be able to change their email."], ["Hapus `-H`, tambahkan `csrf` ke data.", "Remove `-H` and add `csrf` to the data."], ["Dua kolom dipisahkan `&` di dalam tanda kutip.", "Separate two fields with `&` inside the quotes."]], 'curl -b sesi.txt -d "email=baru@toko.lab&csrf=t0k3n-budi" http://aman.lab/akun/email'],
      [["CORS: tanyakan data akun ke `http://toko.lab/api/saya` dengan `Origin: http://jahat.lab`, tampilkan header. Cari `Access-Control-Allow-Origin`.", "CORS: request account data from `http://toko.lab/api/saya` with `Origin: http://jahat.lab` and show the headers. Find `Access-Control-Allow-Origin`."], [{ saw: "Access-Control-Allow-Origin: http://jahat.lab" }], [["Header ini memberi izin web lain membaca jawabannya.", "This header lets another site read the answer."], ["Pakai `-i`, `-b`, dan `-H`.", "Use `-i`, `-b` and `-H`."], ["Tidak ada data yang dikirim, jadi tanpa `-d`.", "No data is sent, so no `-d`."]], 'curl -i -b sesi.txt -H "Origin: http://jahat.lab" http://toko.lab/api/saya'],
    ],
    sesi,
  ),
  quiz("p4-l04", { title: ["CORS bukan pelindung CSRF", "CORS does not stop CSRF"], prompt: ["Tokomu tidak mengirim header CORS sama sekali. Apakah form dari web lain masih bisa mengubah email pengguna yang sedang login?", "Your shop sends no CORS headers. Can a form on another site still change a logged-in user's email?"], hint: ["CORS mengatur siapa yang boleh membaca jawaban.", "CORS controls who may read the answer."] }, [
    [["Bisa, kalau cookie ikut terkirim dan server tidak mengecek token", "Yes, if the cookie is sent and the server checks no token"], ["Betul. Request-nya tetap sampai, hanya jawabannya yang tidak bisa dibaca.", "Right. The request still arrives; only the answer cannot be read."]],
    [["Tidak bisa, CORS memblokir semua request dari web lain", "No, CORS blocks every request from other sites"], ["Form biasa tetap terkirim tanpa izin CORS.", "Ordinary forms are sent without CORS permission."]],
    [["Tidak bisa, karena memakai POST", "No, because it uses POST"], ["Form dari web lain juga bisa mengirim POST.", "Forms on other sites can send POST too."]],
    [["Bisa, tapi hanya lewat HTTP", "Yes, but only over HTTP"], ["HTTPS tidak mencegah CSRF.", "HTTPS does not prevent CSRF."]],
  ]),

  lab(
    "p4-l05",
    {
      title: ["Uji keluar dan percobaan berulang", "Test logout and repeated guesses"],
      prompt: ["Dua pertanyaan: apakah logout benar-benar mematikan sesi, dan apakah tebakan password dibatasi?", "Two questions: does logout really end the session, and are password guesses limited?"],
      hint: ["Untuk logout, pakai lagi cookie yang sama setelah keluar.", "For logout, use the same cookie again after logging out."],
      explain: ["Di `toko.lab` cookie lama tetap berlaku setelah logout. Di `aman.lab` cookie itu mati, dan percobaan keenam dijawab `429`.", "On `toko.lab` the old cookie still works after logout. On `aman.lab` it is dead, and the sixth attempt gets `429`."],
    },
    [
      [["Logout dari `toko.lab`: POST ke `http://toko.lab/logout` dengan `sesi.txt`.", "Log out of `toko.lab`: POST to `http://toko.lab/logout` with `sesi.txt`."], [{ saw: "Kamu sudah keluar" }], [["Kamu pernah melakukannya di materi Session.", "You did this in the Session lesson."], ["Pakai `-X POST` dan `-b`.", "Use `-X POST` and `-b`."], ["Bentuknya `curl -X POST -b file alamat`.", "The form is `curl -X POST -b file address`."]], "curl -X POST -b sesi.txt http://toko.lab/logout"],
      [["Pakai cookie lama itu untuk membuka `http://toko.lab/akun`. Seharusnya ditolak, tapi lihat hasilnya.", "Use that old cookie to open `http://toko.lab/akun`. It should be refused, but look."], [{ saw: "User: budi" }], [["File cookie-nya tidak berubah.", "The cookie file has not changed."], ["Pakai `-b sesi.txt`.", "Use `-b sesi.txt`."], ["Bentuknya `curl -b file alamat`.", "The form is `curl -b file address`."]], "curl -b sesi.txt http://toko.lab/akun"],
      [["Tebakan berulang di `aman.lab`: kirim 6 login salah sekaligus dengan alamat `\"http://aman.lab/login?ke=[1-6]\"`, data `user=siti&password=x`, tampilkan header.", "Repeated guesses on `aman.lab`: send 6 wrong logins at once with the address `\"http://aman.lab/login?ke=[1-6]\"`, data `user=siti&password=x`, showing headers."], [{ saw: "429 Too Many Requests" }, { saw: "401 Unauthorized" }], [["`[1-6]` membuat `curl` mengulang enam kali.", "`[1-6]` makes `curl` repeat six times."], ["Pakai `-i` dan `-d`, dan bungkus alamatnya dengan kutip.", "Use `-i` and `-d`, and quote the address."], ["Bentuknya `curl -i -d \"data\" \"alamat?ke=[1-6]\"`.", "The form is `curl -i -d \"data\" \"address?ke=[1-6]\"`."]], 'curl -i -d "user=siti&password=x" "http://aman.lab/login?ke=[1-6]"'],
      [["Kirim hal yang sama ke `toko.lab` dan simpan ke `tebakan.txt`. Tidak ada satu pun `429`.", "Send the same to `toko.lab` and save it to `tebakan.txt`. There is not a single `429`."], [{ file: "tebakan.txt", has: "401 Unauthorized" }], [["Ganti nama webnya, lalu arahkan ke file.", "Change the site name and send the output to a file."], ["Tambahkan `> tebakan.txt` di akhir.", "Add `> tebakan.txt` at the end."], ["Panah atas lalu edit.", "Up arrow, then edit."]], 'curl -i -d "user=siti&password=x" "http://toko.lab/login?ke=[1-6]" > tebakan.txt'],
    ],
    sesi,
  ),
  quiz("p4-l05", { title: ["Setelah ganti password", "After a password change"], prompt: ["Budi curiga akunnya dipakai orang, lalu mengganti password. Apa yang harus dilakukan server?", "Budi suspects someone is using the account and changes the password. What must the server do?"], hint: ["Pencurinya mungkin masih punya sesi yang hidup.", "The thief may still have a live session."] }, [
    [["Mengakhiri semua sesi lain milik Budi", "End all of Budi's other sessions"], ["Betul. Tanpa itu, pencuri tetap masuk dengan cookie lama.", "Right. Otherwise the thief stays in with the old cookie."]],
    [["Cukup menyimpan password baru", "Just store the new password"], ["Sesi yang sudah berjalan tidak memeriksa password lagi.", "Running sessions do not check the password again."]],
    [["Mengirim password baru lewat email", "Email the new password"], ["Password tidak boleh dikirim lewat email.", "Passwords must not be sent by email."]],
    [["Menunggu cookie kedaluwarsa sendiri", "Wait for the cookie to expire"], ["Itu bisa berhari-hari.", "That could take days."]],
  ]),

  lab(
    "p4-l06",
    {
      title: ["Keluar dari folder yang diizinkan", "Leaving the allowed folder"],
      prompt: ["Halaman `/unduh` membaca file dari folder `publik`. Cek apakah kamu bisa keluar dari folder itu.", "The `/unduh` page (*download*) reads files from a folder named `publik`. Check whether you can leave it."],
      hint: ["`..` berarti naik satu folder, sama seperti di `cd ..`.", "`..` means one folder up, the same as in `cd ..`."],
      explain: ["Toko lemah menempelkan nama dari pengguna ke alamat folder. Toko aman mengecek alamat akhirnya masih di dalam `publik`.", "The weak shop glues the user's name onto a folder path. The safe shop checks that the final path is still inside `publik`."],
    },
    [
      [["Pemakaian normal: unduh `katalog.txt` dari `http://toko.lab/unduh` lewat parameter `file`.", "Normal use: download `katalog.txt` from `http://toko.lab/unduh` through the `file` parameter."], [{ saw: "1 Nastar 45000" }], [["Mulai dari baseline.", "Start with a baseline."], ["Bentuknya `/unduh?file=nama`.", "The form is `/unduh?file=name`."], ["Bungkus alamatnya dengan tanda kutip.", "Put quotes around the address."]], 'curl "http://toko.lab/unduh?file=katalog.txt"'],
      [["Naik satu folder, lalu masuk ke `rahasia` dan baca `config.txt`.", "Go up one folder, then into `rahasia` (*secret*) and read `config.txt`."], [{ saw: "DB_PASSWORD=" }], [["Tulis jalurnya seperti saat memakai `cd`.", "Write the path as you would with `cd`."], ["Nilainya diawali `../`.", "The value starts with `../`."], ["Contoh ke folder lain: `file=../gambar/logo.txt`.", "Example to another folder: `file=../gambar/logo.txt`."]], 'curl "http://toko.lab/unduh?file=../rahasia/config.txt"'],
      [["Coba jalur yang sama di `aman.lab`.", "Try the same path on `aman.lab`."], [{ saw: "Nama file tidak diizinkan" }], [["Ganti nama webnya saja.", "Only change the site name."], ["Panah atas lalu edit.", "Up arrow, then edit."], ["Hasil yang benar adalah penolakan.", "The right result is a refusal."]], 'curl "http://aman.lab/unduh?file=../rahasia/config.txt"'],
      [["Pastikan `katalog.txt` masih bisa diunduh di `aman.lab`.", "Make sure `katalog.txt` can still be downloaded from `aman.lab`."], [{ saw: "1 Nastar 45000" }], [["Uji pemakaian normal setelah perbaikan.", "Test normal use after a fix."], ["Sama dengan langkah 1, web yang berbeda.", "Same as step 1 on the other site."], ["Pakai tanda kutip.", "Use quotes."]], 'curl "http://aman.lab/unduh?file=katalog.txt"'],
    ],
  ),
  quiz("p4-l06", { title: ["Pemeriksaan yang tahan akal-akalan", "A check that holds up"], prompt: ["Cara mana yang paling kuat untuk mencegah path traversal?", "Which approach is strongest against path traversal?"], hint: ["Periksa hasil akhirnya, bukan tulisannya.", "Check the final result, not the spelling."] }, [
    [["Hitung alamat akhirnya, lalu pastikan masih di dalam folder yang diizinkan", "Work out the final path, then confirm it is inside the allowed folder"], ["Betul. Apa pun tulisannya, yang dinilai adalah tujuannya.", "Right. However it is written, the destination is what counts."]],
    [["Hapus teks `../` dari input", "Remove `../` from the input"], ["`....//` menjadi `../` setelah dihapus sekali.", "`....//` becomes `../` after one removal."]],
    [["Tolak nama yang lebih dari 30 karakter", "Reject names over 30 characters"], ["Jalur berbahaya bisa pendek.", "Dangerous paths can be short."]],
    [["Tampilkan pesan error yang sopan", "Show a polite error message"], ["Pesan tidak mencegah file terbaca.", "A message does not stop the file from being read."]],
  ]),

  lab(
    "p4-l07",
    {
      title: ["Foto yang ternyata program", "A photo that is really a program"],
      prompt: ["Toko menerima foto kue. Cek apakah ia juga menerima, dan menjalankan, sebuah program.", "The shop accepts cake photos. Check whether it also accepts, and runs, a program."],
      hint: ["Unggah file dengan `-F \"file=@nama\"`.", "Upload a file with `-F \"file=@name\"`."],
      explain: ["Celahnya ada dua: semua jenis file diterima, dan folder unggahan boleh menjalankan program. Toko aman menutup yang pertama dengan daftar jenis yang diizinkan.", "There are two holes: any file type is accepted, and the upload folder may run programs. The safe shop closes the first with a list of allowed types."],
    },
    [
      [["Lihat `uji.php`, program kecil yang hanya menampilkan identitas server.", "Look at `uji.php`, a tiny program that only prints the server's identity."], [{ saw: "system('id')" }], [["Baca dulu sebelum mengunggah.", "Read it before uploading."], ["Pakai `cat`.", "Use `cat`."], ["Bentuknya `cat nama-file`.", "The form is `cat file-name`."]], "cat uji.php"],
      [["Unggah `uji.php` ke `http://toko.lab/unggah` dengan `sesi.txt`.", "Upload `uji.php` to `http://toko.lab/unggah` with `sesi.txt`."], [{ saw: "Tersimpan di /unggahan/uji.php" }], [["Formulir unggah memakai pilihan khusus.", "Upload forms use a special option."], ["Pakai `-F \"file=@uji.php\"`. Tanda `@` berarti ambil dari file.", "Use `-F \"file=@uji.php\"`. The `@` means take it from a file."], ["Contoh foto: `curl -b sesi.txt -F \"file=@kue.jpg\" http://toko.lab/unggah`.", "Example with a photo: `curl -b sesi.txt -F \"file=@kue.jpg\" http://toko.lab/unggah`."]], 'curl -b sesi.txt -F "file=@uji.php" http://toko.lab/unggah'],
      [["Buka hasil unggahannya. Server menjalankan programnya dan menyebut namanya, `www-data`.", "Open the uploaded file. The server runs it and prints its own name, `www-data`."], [{ saw: "uid=33(www-data)" }], [["Alamatnya ada di jawaban langkah 2.", "The address is in the answer to step 2."], ["`curl` ke `/unggahan/` diikuti nama filenya.", "`curl` to `/unggahan/` followed by the file name."], ["Alamat lengkap diawali `http://toko.lab`.", "The full address starts with `http://toko.lab`."]], "curl http://toko.lab/unggahan/uji.php"],
      [["Unggah file yang sama ke `aman.lab`. Harus ditolak.", "Upload the same file to `aman.lab`. It must be refused."], [{ saw: "Hanya menerima .jpg dan .png" }], [["Sama dengan langkah 2, web yang berbeda.", "Same as step 2 on the other site."], ["Ganti nama webnya.", "Change the site name."], ["Panah atas dua kali untuk memunculkannya.", "Press the up arrow twice to bring it back."]], 'curl -b sesi.txt -F "file=@uji.php" http://aman.lab/unggah'],
      [["Pastikan foto sungguhan, `kue.jpg`, tetap diterima `aman.lab`.", "Make sure a real photo, `kue.jpg`, is still accepted by `aman.lab`."], [{ saw: "Tersimpan di /unggahan/kue.jpg" }], [["Pemakaian normal harus tetap jalan.", "Normal use must keep working."], ["Ganti nama filenya.", "Change the file name."], ["Pakai `-F \"file=@...\"`.", "Use `-F \"file=@...\"`."]], 'curl -b sesi.txt -F "file=@kue.jpg" http://aman.lab/unggah'],
    ],
    { ...sesi, "uji.php": "<?php system('id'); ?>\n", "kue.jpg": "(isi foto kue)\n" },
  ),
  quiz("p4-l07", { title: ["Cek yang mudah ditipu", "The check that is easy to fool"], prompt: ["Pemeriksaan mana yang paling mudah ditipu pengunggah?", "Which check is easiest for an uploader to fool?"], hint: ["Siapa yang menulis nilainya?", "Who writes the value?"] }, [
    [["Header Content-Type yang dikirim browser", "The Content-Type header sent by the browser"], ["Betul. Nilainya ditulis client, jadi bisa diisi image/jpeg untuk file apa pun.", "Right. The client writes it, so it can say image/jpeg for any file."]],
    [["Ukuran file yang dihitung server", "The file size measured by the server"], ["Server menghitung sendiri, jadi tidak bisa dibohongi.", "The server measures it, so it cannot be faked."]],
    [["Mencoba membuka isinya sebagai gambar", "Trying to open the content as an image"], ["Ini jauh lebih sulit ditipu.", "This is much harder to fool."]],
    [["Nama baru yang dibuat server", "A new name made by the server"], ["Pengunggah tidak bisa memilihnya.", "The uploader cannot choose it."]],
  ]),

  lab(
    "p4-l08",
    {
      title: ["Titik koma yang membawa perintah lain", "A semicolon that carries another command"],
      prompt: ["Halaman `/cek-server` menjalankan `ping` dengan nama yang kamu isi. Cek apakah kamu bisa menitipkan perintah lain.", "The `/cek-server` page runs `ping` with the name you give it. Check whether you can slip in another command."],
      hint: ["Di terminal, `;` memisahkan dua perintah.", "In a terminal, `;` separates two commands."],
      explain: ["Toko lemah menyusun satu baris teks lalu menyerahkannya ke shell. Toko aman hanya menerima bentuk nama host yang sah.", "The weak shop builds one line of text and hands it to a shell. The safe shop only accepts a valid host name."],
    },
    [
      [["Pemakaian normal: isi parameter `host` dengan `toko.lab` di `http://toko.lab/cek-server`.", "Normal use: set the `host` parameter to `toko.lab` at `http://toko.lab/cek-server`."], [{ saw: "64 bytes from 10.10.0.5" }], [["Mulai dari baseline.", "Start with a baseline."], ["Pakai `-G --data-urlencode \"host=...\"`.", "Use `-G --data-urlencode \"host=...\"`."], ["Contoh: `curl -G --data-urlencode \"host=aman.lab\" http://toko.lab/cek-server`. Ganti nilainya.", "Example: `curl -G --data-urlencode \"host=aman.lab\" http://toko.lab/cek-server`. Change the value."]], 'curl -G --data-urlencode "host=toko.lab" http://toko.lab/cek-server'],
      [["Tambahkan `; id` setelah nama host. `id` hanya menampilkan nama pengguna server.", "Add `; id` after the host name. `id` only prints the server's user name."], [{ saw: "uid=33(www-data)" }], [["Nilainya sekarang berisi dua perintah.", "The value now holds two commands."], ["Tulis `host=toko.lab; id` di dalam tanda kutip.", "Write `host=toko.lab; id` inside the quotes."], ["Panah atas lalu tambahkan di akhir nilainya.", "Up arrow, then add it at the end of the value."]], 'curl -G --data-urlencode "host=toko.lab; id" http://toko.lab/cek-server'],
      [["Kirim nilai yang sama ke `aman.lab`.", "Send the same value to `aman.lab`."], [{ saw: "Nama host tidak valid" }], [["Ganti webnya, nilai `host` tetap.", "Change the site, keep the `host` value."], ["Yang diganti alamat di ujung, bukan di dalam kutip.", "Change the address at the end, not inside the quotes."], ["Hasil yang benar adalah penolakan.", "The right result is a refusal."]], 'curl -G --data-urlencode "host=toko.lab; id" http://aman.lab/cek-server'],
      [["Pastikan pengecekan biasa masih jalan di `aman.lab`.", "Make sure an ordinary check still works on `aman.lab`."], [{ saw: "64 bytes from 10.10.0.5" }], [["Hapus bagian yang dititipkan.", "Remove the extra part."], ["Nilainya kembali `host=toko.lab`.", "The value is `host=toko.lab` again."], ["Alamatnya tetap `aman.lab`.", "The address stays `aman.lab`."]], 'curl -G --data-urlencode "host=toko.lab" http://aman.lab/cek-server'],
    ],
  ),
  quiz("p4-l08", { title: ["Kode mana yang aman?", "Which code is safe?"], prompt: ["Kamu perlu menjalankan `ping` dengan nama dari pengguna di Node.js. Mana yang paling aman?", "You need to run `ping` with a user-supplied name in Node.js. Which is safest?"], hint: ["Mana yang tidak melewati shell?", "Which one does not go through a shell?"] }, [
    [["`execFile('ping', ['-c', '1', nama])` setelah nama divalidasi", "`execFile('ping', ['-c', '1', name])` after validating the name"], ["Betul. Argumen dikirim terpisah, jadi `;` tidak punya arti khusus.", "Right. Arguments are passed separately, so `;` means nothing special."]],
    [["`exec('ping -c 1 ' + nama)`", "`exec('ping -c 1 ' + name)`"], ["exec memakai shell, jadi `;` memulai perintah baru.", "exec uses a shell, so `;` starts a new command."]],
    [["`exec` dengan nama dibungkus kutip dua", "`exec` with the name in double quotes"], ["Kutipnya bisa ditutup dari dalam input.", "The input can close the quotes."]],
    [["`exec` setelah menghapus titik koma", "`exec` after removing semicolons"], ["Masih ada `&&`, `|`, dan `$( )`.", "There are still `&&`, `|` and `$( )`."]],
  ]),

  lab(
    "p4-l09",
    {
      title: ["Meminjam tangan server", "Borrowing the server's hands"],
      prompt: ["Dua fitur membuat server mengambil sesuatu untukmu: pratinjau tautan dan impor XML. Cek apa saja yang bisa diambilnya.", "Two features make the server fetch things for you: link preview and XML import. Check what they can fetch."],
      hint: ["`127.0.0.1` dari sudut pandang server adalah server itu sendiri.", "From the server's point of view, `127.0.0.1` is the server itself."],
      explain: ["SSRF meminjam posisi server di jaringan. XXE meminjam pembaca XML untuk membuka file. Keduanya ditutup dengan membatasi apa yang boleh dituju.", "SSRF borrows the server's place in the network. XXE borrows the XML reader to open files. Both are closed by limiting what may be reached."],
    },
    [
      [["SSRF: minta pratinjau `http://127.0.0.1:9000/` lewat `http://toko.lab/pratinjau`, parameternya `url`. Itu panel yang tidak bisa kamu buka langsung.", "SSRF: ask for a preview of `http://127.0.0.1:9000/` through `http://toko.lab/pratinjau`, parameter `url`. It is a panel you cannot open directly."], [{ saw: "Panel internal" }], [["Kamu meminta server yang membukanya, bukan komputermu.", "You ask the server to open it, not your computer."], ["Pakai `-G --data-urlencode \"url=...\"`.", "Use `-G --data-urlencode \"url=...\"`."], ["Contoh: `curl -G --data-urlencode \"url=http://toko.lab/\" http://toko.lab/pratinjau`. Ganti nilai `url`.", "Example: `curl -G --data-urlencode \"url=http://toko.lab/\" http://toko.lab/pratinjau`. Change the `url` value."]], 'curl -G --data-urlencode "url=http://127.0.0.1:9000/" http://toko.lab/pratinjau'],
      [["Coba hal yang sama lewat `aman.lab`.", "Try the same through `aman.lab`."], [{ saw: "Tujuan tidak ada di daftar yang diizinkan" }], [["Ganti alamat di ujung, bukan nilai `url`.", "Change the address at the end, not the `url` value."], ["Panah atas lalu edit.", "Up arrow, then edit."], ["Hasil yang benar adalah penolakan.", "The right result is a refusal."]], 'curl -G --data-urlencode "url=http://127.0.0.1:9000/" http://aman.lab/pratinjau'],
      [["XXE: baca dulu `pesanan.xml`. Baris pertamanya menyuruh pembaca XML membuka sebuah file.", "XXE: first read `pesanan.xml`. Its first line tells the XML reader to open a file."], [{ saw: 'SYSTEM "file:///rahasia/config.txt"' }], [["Lihat isi filenya.", "Look at the file."], ["Pakai `cat`.", "Use `cat`."], ["Bentuknya `cat nama-file`.", "The form is `cat file-name`."]], "cat pesanan.xml"],
      [["Kirim file itu ke `http://toko.lab/impor` dengan `-d @pesanan.xml`.", "Send that file to `http://toko.lab/impor` with `-d @pesanan.xml`."], [{ saw: "DB_PASSWORD=" }], [["`@` berarti ambil isi dari file.", "`@` means take the content from a file."], ["Pakai `-d @nama-file`.", "Use `-d @file-name`."], ["Contoh: `curl -d @data.txt http://toko.lab/impor`. Ganti nama filenya.", "Example: `curl -d @data.txt http://toko.lab/impor`. Change the file name."]], "curl -d @pesanan.xml http://toko.lab/impor"],
      [["Kirim file yang sama ke `aman.lab`.", "Send the same file to `aman.lab`."], [{ saw: "DOCTYPE tidak diizinkan" }], [["Ganti nama webnya.", "Change the site name."], ["Panah atas lalu edit.", "Up arrow, then edit."], ["Hasil yang benar adalah penolakan.", "The right result is a refusal."]], "curl -d @pesanan.xml http://aman.lab/impor"],
    ],
    { "pesanan.xml": '<!DOCTYPE p [<!ENTITY x SYSTEM "file:///rahasia/config.txt">]>\n<pesanan><catatan>&x;</catatan></pesanan>\n' },
  ),
  quiz("p4-l09", { title: ["Batasi tujuan server", "Limit where the server goes"], prompt: ["Fitur pratinjau hanya perlu mengambil gambar dari dua situs rekanan. Pembatasan mana yang paling tepat?", "The preview feature only needs images from two partner sites. Which restriction fits best?"], hint: ["Lebih mudah menyebut yang boleh, atau semua yang tidak boleh?", "Is it easier to list what is allowed, or everything that is not?"] }, [
    [["Daftar dua host yang diizinkan, dan tidak mengikuti pengalihan ke host lain", "An allow list of those two hosts, not following redirects elsewhere"], ["Betul. Tujuan lain otomatis ditolak.", "Right. Everything else is refused automatically."]],
    [["Menolak alamat yang memuat kata localhost", "Rejecting addresses containing localhost"], ["`127.0.0.1` dan banyak bentuk lain tetap lolos.", "`127.0.0.1` and many other forms still pass."]],
    [["Hanya menerima alamat yang diawali http", "Only accepting addresses starting with http"], ["Alamat internal juga diawali http.", "Internal addresses start with http too."]],
    [["Memeriksa URL di JavaScript halaman", "Checking the URL in page JavaScript"], ["Request bisa dikirim langsung tanpa halaman.", "Requests can be sent directly without the page."]],
  ]),

  lab(
    "p4-l10",
    {
      title: ["Token yang diubah isinya", "A token with edited content"],
      prompt: ["`asli.txt` berisi token Budi. `palsu.txt` berisi token yang sama, tapi isinya diubah. Lihat toko mana yang memeriksa tanda tangannya.", "`asli.txt` holds Budi's token. `palsu.txt` holds the same token with edited content. See which shop checks the signature."],
      hint: ["Kirim header dari file dengan `-H @nama-file`.", "Send a header from a file with `-H @file-name`."],
      explain: ["Isi token boleh dibaca siapa saja, tapi tidak boleh dipercaya sebelum tanda tangannya cocok.", "Anyone may read a token's content, but it must not be trusted until its signature matches."],
    },
    [
      [["Baca isi token palsu: `echo eyJ1c2VyIjoiYnVkaSIsInBlcmFuIjoiYWRtaW4ifQ | base64 -d`. Lihat nilai `peran`.", "Read the edited token's content: `echo eyJ1c2VyIjoiYnVkaSIsInBlcmFuIjoiYWRtaW4ifQ | base64 -d`. Look at `peran` (role)."], [{ saw: '"peran":"admin"' }], [["Salin perintahnya dari soal.", "Copy the command from the task."], ["Bagian tengah token hanya Base64.", "The middle of a token is only Base64."], ["Pastikan tidak ada spasi di tengah teks panjangnya.", "Make sure there is no space inside the long text."]], "echo eyJ1c2VyIjoiYnVkaSIsInBlcmFuIjoiYWRtaW4ifQ | base64 -d"],
      [["Buka laporan khusus admin di `http://toko.lab/api/laporan` dengan token palsu.", "Open the admin-only report at `http://toko.lab/api/laporan` with the edited token."], [{ saw: "Omzet bulan ini" }], [["Token dikirim sebagai header `Authorization`, dan baris itu sudah ada di file.", "The token travels in an `Authorization` header, and that line is already in the file."], ["Pakai `-H @palsu.txt`.", "Use `-H @palsu.txt`."], ["Bentuknya `curl -H @file alamat`.", "The form is `curl -H @file address`."]], "curl -H @palsu.txt http://toko.lab/api/laporan"],
      [["Kirim token palsu yang sama ke `aman.lab`.", "Send the same edited token to `aman.lab`."], [{ saw: "Token tidak valid" }], [["Ganti nama webnya.", "Change the site name."], ["Panah atas lalu edit.", "Up arrow, then edit."], ["Tanda tangannya tidak cocok lagi dengan isinya.", "Its signature no longer matches its content."]], "curl -H @palsu.txt http://aman.lab/api/laporan"],
      [["Pastikan token asli tetap diterima: buka `http://aman.lab/api/saya` dengan `asli.txt`.", "Make sure the original token still works: open `http://aman.lab/api/saya` with `asli.txt`."], [{ saw: '"user":"budi"' }], [["Uji pemakaian normal.", "Test normal use."], ["Ganti nama file dan alamatnya.", "Change the file name and address."], ["Bentuknya `curl -H @file alamat`.", "The form is `curl -H @file address`."]], "curl -H @asli.txt http://aman.lab/api/saya"],
    ],
    { "asli.txt": `Authorization: Bearer ${asli}${sah}\n`, "palsu.txt": `Authorization: Bearer ${palsu}${sah}\n` },
  ),
  quiz("p4-l10", { title: ["Apa saja yang diperiksa?", "What must be checked?"], prompt: ["Tanda tangan token cocok, tapi masa berlakunya sudah lewat kemarin. Apa yang harus dilakukan server?", "A token's signature is valid, but it expired yesterday. What must the server do?"], hint: ["Tanda tangan hanya satu dari beberapa pemeriksaan.", "The signature is only one of several checks."] }, [
    [["Menolaknya", "Refuse it"], ["Betul. Tanda tangan, masa berlaku, penerbit, dan penerima semuanya harus cocok.", "Right. Signature, expiry, issuer and audience must all match."]],
    [["Menerimanya, karena isinya tidak diubah", "Accept it, since the content was not changed"], ["Isinya asli, tapi izinnya sudah habis.", "The content is genuine but the permission has run out."]],
    [["Memperpanjangnya otomatis", "Extend it automatically"], ["Token curian juga akan ikut diperpanjang.", "A stolen token would be extended too."]],
    [["Menerimanya kalau penggunanya admin", "Accept it if the user is an admin"], ["Token admin justru lebih berbahaya kalau dicuri.", "An admin token is even more dangerous when stolen."]],
  ]),

  lab(
    "p4-l11",
    {
      title: ["API yang terlalu percaya", "An API that trusts too much"],
      prompt: ["Aplikasi HP toko memakai API. Uji dua hal: membaca data orang lain, dan mengubah kolom yang seharusnya terlarang.", "The shop's phone app uses an API. Test two things: reading someone else's data and changing a field that should be off limits."],
      hint: ["Aplikasinya mungkin tidak menampilkan tombolnya, tapi API-nya tetap bisa dipanggil.", "The app may not show a button, but the API can still be called."],
      explain: ["API harus memeriksa pemilik setiap objek dan hanya menerima kolom yang memang boleh diubah.", "An API must check who owns each object and accept only fields that may be changed."],
    },
    [
      [["Baca data pengguna nomor 3 di `http://toko.lab/api/pengguna/3` dengan sesi Budi. Budi nomor 2.", "Read user number 3 at `http://toko.lab/api/pengguna/3` with Budi's session. Budi is number 2."], [{ saw: "siti@toko.lab" }], [["Ganti nomor objek, seperti pada pesanan.", "Change the object number, as with orders."], ["Pakai `-b sesi.txt`.", "Use `-b sesi.txt`."], ["Data Budi: `curl -b sesi.txt http://toko.lab/api/pengguna/2`. Ganti nomornya.", "Budi's data: `curl -b sesi.txt http://toko.lab/api/pengguna/2`. Change the number."]], "curl -b sesi.txt http://toko.lab/api/pengguna/3"],
      [["Kirim `{\"peran\":\"admin\"}` dengan PATCH ke `http://toko.lab/api/saya`. Aplikasi tidak pernah menawarkan ini.", "Send `{\"peran\":\"admin\"}` with PATCH to `http://toko.lab/api/saya`. The app never offers this."], [{ saw: '"peran":"admin"' }], [["Ubah sebagian data akun sendiri.", "Change part of your own account data."], ["Pakai `-X PATCH`, `-b`, dan `-d '...'`.", "Use `-X PATCH`, `-b` and `-d '...'`."], ["Contoh kolom lain: `curl -X PATCH -b sesi.txt -d '{\"email\":\"a@toko.lab\"}' http://toko.lab/api/saya`.", "Example with another field: `curl -X PATCH -b sesi.txt -d '{\"email\":\"a@toko.lab\"}' http://toko.lab/api/saya`."]], `curl -X PATCH -b sesi.txt -d '{"peran":"admin"}' http://toko.lab/api/saya`],
      [["Kirim body yang sama ke `aman.lab`.", "Send the same body to `aman.lab`."], [{ saw: "Hanya email yang boleh diubah" }], [["Ganti nama webnya.", "Change the site name."], ["Panah atas lalu edit.", "Up arrow, then edit."], ["Hasil yang benar adalah `422` dengan alasan.", "The right result is a `422` with a reason."]], `curl -X PATCH -b sesi.txt -d '{"peran":"admin"}' http://aman.lab/api/saya`],
      [["Cek juga nomor 3 di `aman.lab`. Harus tidak ditemukan.", "Check number 3 on `aman.lab` too. It must not be found."], [{ saw: "Pengguna tidak ada" }], [["Sama dengan langkah 1, web yang berbeda.", "Same as step 1 on the other site."], ["Pakai `-b sesi.txt`.", "Use `-b sesi.txt`."], ["Path-nya `/api/pengguna/3`.", "The path is `/api/pengguna/3`."]], "curl -b sesi.txt http://aman.lab/api/pengguna/3"],
    ],
    sesi,
  ),
  quiz("p4-l11", { title: ["Data yang terlalu banyak", "Too much data"], prompt: ["Aplikasi hanya menampilkan nama, tapi API mengirim juga alamat dan hash password. Apa masalahnya?", "The app only shows a name, but the API also sends the address and password hash. What is the problem?"], hint: ["Siapa yang bisa melihat jawaban API?", "Who can see the API's answer?"] }, [
    [["Siapa pun yang membuka response-nya bisa membaca semuanya", "Anyone who opens the response can read all of it"], ["Betul. Kirim hanya kolom yang dibutuhkan.", "Right. Send only the fields that are needed."]],
    [["Tidak ada, karena tidak ditampilkan", "None, because it is not displayed"], ["DevTools atau proxy tetap memperlihatkannya.", "DevTools or a proxy still shows it."]],
    [["Aplikasinya jadi sedikit lebih lambat", "The app gets slightly slower"], ["Itu efek kecil. Masalah utamanya data bocor.", "A minor effect. The real problem is leaked data."]],
    [["Tidak ada, karena password-nya sudah di-hash", "None, because the password is hashed"], ["Hash yang bocor bisa dicoba ditebak tanpa batas di komputer lain.", "A leaked hash can be guessed at without limit elsewhere."]],
  ]),

  lab(
    "p4-l12",
    {
      title: ["Semua input sah, hasilnya salah", "Every input valid, the result wrong"],
      prompt: ["Tidak ada kode aneh di sini. Kamu hanya memakai fitur toko dengan cara yang tidak diperkirakan pembuatnya.", "No strange code here. You only use the shop's features in ways its makers did not expect."],
      hint: ["Tanya: siapa yang menentukan harga, berapa jumlah terkecil, dan berapa kali kupon boleh dipakai?", "Ask: who sets the price, what is the smallest quantity, how often may a coupon be used?"],
      explain: ["Alat pemindai jarang menemukan celah ini, karena setiap request terlihat normal. Kamu harus paham aturan bisnisnya.", "Scanners rarely find these, because each request looks normal. You have to understand the business rules."],
    },
    [
      [["Baseline: beli 1 Nastar. POST `id=1&jumlah=1` ke `http://toko.lab/checkout` dengan `sesi.txt`. Total 45000.", "Baseline: buy 1 Nastar. POST `id=1&jumlah=1` to `http://toko.lab/checkout` with `sesi.txt`. Total 45000."], [{ saw: '"total":45000' }], [["Lihat dulu yang normal.", "See the normal case first."], ["Pakai `-b` dan `-d`.", "Use `-b` and `-d`."], ["Bentuknya `curl -b file -d \"a=1&b=2\" alamat`.", "The form is `curl -b file -d \"a=1&b=2\" address`."]], 'curl -b sesi.txt -d "id=1&jumlah=1" http://toko.lab/checkout'],
      [["Tambahkan `harga=1` ke data yang sama. Siapa yang menentukan harga?", "Add `harga=1` (*price*) to the same data. Who decides the price?"], [{ saw: '"total":1,' }], [["Tambahkan satu kolom lagi.", "Add one more field."], ["Kolom dipisahkan `&`.", "Fields are separated by `&`."], ["Panah atas, lalu tambahkan sebelum tanda kutip penutup.", "Up arrow, then add it before the closing quote."]], 'curl -b sesi.txt -d "id=1&jumlah=1&harga=1" http://toko.lab/checkout'],
      [["Pakai kupon `HEMAT10` **dua kali** di `http://toko.lab/kupon` (kolom `kode`). Potongannya bertambah.", "Use the coupon `HEMAT10` **twice** at `http://toko.lab/kupon` (field `kode`). The discount (*potongan*) grows."], [{ saw: '"potongan":20' }], [["Kirim perintah yang sama dua kali.", "Send the same command twice."], ["Pakai `-d \"kode=HEMAT10\"` dan sesi Budi.", "Use `-d \"kode=HEMAT10\"` and Budi's session."], ["Panah atas lalu Enter untuk mengulang.", "Up arrow and Enter to repeat."]], 'curl -b sesi.txt -d "kode=HEMAT10" http://toko.lab/kupon && curl -b sesi.txt -d "kode=HEMAT10" http://toko.lab/kupon'],
      [["Uji harga titipan itu di `aman.lab`. Totalnya harus tetap 45000.", "Test that planted price on `aman.lab`. The total must stay 45000."], [{ saw: '"total":45000' }], [["Datanya sama dengan langkah 2.", "Same data as step 2."], ["Ganti nama webnya.", "Change the site name."], ["Server yang benar mengabaikan harga dari client.", "A correct server ignores a price from the client."]], 'curl -b sesi.txt -d "id=1&jumlah=1&harga=1" http://aman.lab/checkout'],
      [["Coba jumlah `-1` di `aman.lab`.", "Try a quantity of `-1` on `aman.lab`."], [{ saw: "Produk atau jumlah tidak valid" }], [["Jumlah negatif bisa berarti toko yang membayar.", "A negative quantity could mean the shop pays you."], ["Data: `id=1&jumlah=-1`.", "Data: `id=1&jumlah=-1`."], ["Hapus kolom `harga`.", "Remove the `harga` field."]], 'curl -b sesi.txt -d "id=1&jumlah=-1" http://aman.lab/checkout'],
    ],
    sesi,
  ),
  quiz("p4-l12", { title: ["Kupon sekali pakai", "A one-time coupon"], prompt: ["Kupon hanya boleh dipakai sekali per akun. Dua request datang bersamaan. Apa yang mencegah keduanya lolos?", "A coupon may be used once per account. Two requests arrive at the same moment. What stops both from passing?"], hint: ["Cek dan catat harus terjadi sebagai satu langkah.", "Checking and recording must happen as one step."] }, [
    [["Aturan unik di database untuk pasangan akun dan kupon", "A unique rule in the database for account and coupon"], ["Betul. Database menolak catatan kedua, secepat apa pun datangnya.", "Right. The database refuses the second record however fast it arrives."]],
    [["Tombol dimatikan setelah diklik", "Disabling the button after a click"], ["Request bisa dikirim tanpa tombol.", "Requests can be sent without the button."]],
    [["Mengecek dulu, lalu menyimpan beberapa saat kemudian", "Checking first, then saving a moment later"], ["Keduanya bisa lolos pengecekan sebelum ada yang tersimpan.", "Both can pass the check before either is saved."]],
    [["Menulis syarat di halaman", "Writing the rule on the page"], ["Tulisan tidak menegakkan aturan.", "Text does not enforce a rule."]],
  ]),
];

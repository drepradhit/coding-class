import { lab, quiz } from "./lab";

export const web = [
  lab(
    "p2-l01",
    {
      title: ["Kirim request, baca response", "Send a request, read the response"],
      prompt: ["Lihat pesan HTTP apa adanya: yang kamu kirim dan yang dibalas server. Lalu simpan sebagai bukti.", "See HTTP messages as they are: what you send and what the server replies. Then save one as evidence."],
      hint: ["`-v` untuk seluruh percakapan, `-i` untuk response lengkap.", "`-v` for the whole conversation, `-i` for the full response."],
      explain: ["Setiap response punya tiga bagian: baris status, header, dan body yang dipisahkan satu baris kosong.", "Every response has three parts: the status line, the headers, and the body after an empty line."],
    },
    [
      [["Minta `http://toko.lab/produk/1` dengan percakapan lengkap. Temukan baris `> GET /produk/1`.", "Request `http://toko.lab/produk/1` with the full conversation. Find the line `> GET /produk/1`."], [{ saw: "> GET /produk/1 HTTP/1.1" }], [["Kamu ingin melihat request dan response sekaligus.", "You want to see the request and the response."], ["Pakai `curl -v`.", "Use `curl -v`."], ["Untuk produk 2: `curl -v http://toko.lab/produk/2`. Ganti nomornya.", "For product 2: `curl -v http://toko.lab/produk/2`. Change the number."]], "curl -v http://toko.lab/produk/1"],
      [["Sekarang kirim request yang membawa body: login sebagai `budi` dengan password `budi123` ke `http://toko.lab/login`. Balasannya `Halo, budi`.", "Now send a request with a body: log in as `budi` with password `budi123` at `http://toko.lab/login`. The reply is `Halo, budi` (hello)."], [{ saw: "Halo, budi" }], [["Data formulir dikirim sebagai body, bukan di alamat.", "Form data travels in the body, not the address."], ["Pakai `-d` dengan isi `user=...&password=...` di dalam tanda kutip.", "Use `-d` with `user=...&password=...` inside quotes."], ["Contoh akun lain: `curl -d \"user=siti&password=rahasia\" http://toko.lab/login`.", "Example with another account: `curl -d \"user=siti&password=rahasia\" http://toko.lab/login`."]], 'curl -d "user=budi&password=budi123" http://toko.lab/login'],
      [["Simpan response produk 1, lengkap dengan status dan header, ke `bukti.txt`.", "Save the response for product 1, with its status and headers, to `bukti.txt`."], [{ file: "bukti.txt", has: "HTTP/1.1 200 OK" }, { file: "bukti.txt", has: "Nastar" }], [["Response lengkap memakai pilihan lain, bukan `-v`.", "The full response uses a different option from `-v`."], ["Gabungkan `curl -i` dengan `>` di akhir.", "Combine `curl -i` with `>` at the end."], ["Contoh: `curl -i http://toko.lab/ > depan.txt`. Ganti alamat dan nama filenya.", "Example: `curl -i http://toko.lab/ > depan.txt`. Change the address and file name."]], "curl -i http://toko.lab/produk/1 > bukti.txt"],
      [["Tampilkan hanya baris pertama `bukti.txt`, yaitu baris statusnya.", "Show only the first line of `bukti.txt`, the status line."], [{ ran: "head" }, { saw: "HTTP/1.1 200 OK" }], [["Kamu pernah mengambil baris teratas sebuah file.", "You have taken the top line of a file before."], ["Pakai `head -n`.", "Use `head -n`."], ["Dua baris pertama: `head -n 2 bukti.txt`. Ganti jumlahnya.", "First two lines: `head -n 2 bukti.txt`. Change the number."]], "head -n 1 bukti.txt"],
    ],
  ),
  quiz("p2-l01", { title: ["Di mana hasilnya?", "Where is the outcome?"], prompt: ["Response diawali `HTTP/1.1 404 Not Found`. Bagian mana yang memberi tahu hasil permintaanmu?", "A response starts with `HTTP/1.1 404 Not Found`. Which part tells you the outcome?"], hint: ["Selalu ada di baris pertama response.", "It is always on the first line of the response."] }, [
    [["Baris status, yaitu 404", "The status line, 404"], ["Betul. Kode status merangkum hasilnya sebelum kamu membaca isinya.", "Right. The status code sums up the outcome before you read the rest."]],
    [["Method di request", "The method in the request"], ["Method adalah permintaanmu, bukan hasilnya.", "The method is what you asked, not what happened."]],
    [["Header Content-Length", "The Content-Length header"], ["Itu hanya panjang body.", "That is only the body's length."]],
    [["Alamat yang diketik", "The address you typed"], ["Alamat menunjukkan tujuan, bukan hasil.", "The address is the destination, not the outcome."]],
  ]),

  lab(
    "p2-l02",
    {
      title: ["Bongkar sebuah URL", "Take a URL apart"],
      prompt: ["Cari kue lewat URL, lalu buktikan bagian mana yang benar-benar sampai ke server.", "Search for cakes through the URL, then prove which parts really reach the server."],
      hint: ["Bungkus URL dengan tanda kutip kalau ada `?` atau `&`.", "Put quotes around a URL that contains `?` or `&`."],
      explain: ["Path dan query terkirim. Bagian setelah `#` tidak pernah keluar dari komputermu.", "The path and query are sent. The part after `#` never leaves your computer."],
    },
    [
      [["Cari `nastar` lewat halaman `/cari` di `toko.lab`. Nama parameternya `q`.", "Search for `nastar` through the `/cari` page on `toko.lab`. The parameter is named `q`."], [{ saw: "<li>Nastar Rp45000</li>" }, { saw: "Hasil untuk: nastar" }], [["Query dimulai dengan tanda tanya setelah path.", "A query starts with a question mark after the path."], ["Bentuknya `/cari?nama=nilai`.", "The form is `/cari?name=value`."], ["Mencari bolu: `curl \"http://toko.lab/cari?q=bolu\"`. Ganti nilainya.", "Searching for bolu: `curl \"http://toko.lab/cari?q=bolu\"`. Change the value."]], 'curl "http://toko.lab/cari?q=nastar"'],
      [["Cari `bolu pandan`. Spasi tidak boleh ada di URL, jadi tulis sebagai `%20`.", "Search for `bolu pandan`. A URL cannot contain spaces, so write the space as `%20`."], [{ saw: "Hasil untuk: bolu pandan" }], [["Hanya nilainya yang berubah dari langkah pertama.", "Only the value changes from the first step."], ["`%20` menggantikan satu spasi.", "`%20` stands for one space."], ["Contoh: `kue enak` menjadi `kue%20enak`.", "Example: `kue enak` becomes `kue%20enak`."]], 'curl "http://toko.lab/cari?q=bolu%20pandan"'],
      [["Buktikan bahwa bagian `#harga` tidak dikirim. Minta `http://toko.lab/produk#harga` dengan percakapan lengkap, lalu lihat baris `> GET`.", "Prove that `#harga` is not sent. Request `http://toko.lab/produk#harga` with the full conversation and read the `> GET` line."], [{ saw: "> GET /produk HTTP/1.1" }], [["Kamu perlu melihat apa yang keluar dari komputermu.", "You need to see what leaves your computer."], ["Pakai `-v` dan bungkus alamatnya dengan tanda kutip.", "Use `-v` and quote the address."], ["Contoh: `curl -v \"http://toko.lab/cari#atas\"`. Ganti path dan bagian akhirnya.", "Example: `curl -v \"http://toko.lab/cari#atas\"`. Change the path and ending."]], 'curl -v "http://toko.lab/produk#harga"'],
    ],
  ),
  quiz("p2-l02", { title: ["Baca URL ini", "Read this URL"], prompt: ["Di `https://toko.lab/produk?id=2#ulasan`, bagian mana yang TIDAK dikirim ke server?", "In `https://toko.lab/produk?id=2#ulasan`, which part is NOT sent to the server?"], hint: ["Satu bagian hanya dipakai browser untuk menggulir halaman.", "One part is only used by the browser to scroll."] }, [
    [["#ulasan", "#ulasan"], ["Betul. Fragment diproses browser sendiri.", "Right. The browser handles the fragment itself."]],
    [["?id=2", "?id=2"], ["Query dikirim, karena server butuh tahu produk mana.", "The query is sent; the server needs to know which product."]],
    [["/produk", "/produk"], ["Path selalu dikirim di baris pertama request.", "The path is always sent on the request's first line."]],
    [["toko.lab", "toko.lab"], ["Nama host dikirim di header Host.", "The host name is sent in the Host header."]],
  ]),

  lab(
    "p2-l03",
    {
      title: ["Ubah harga dengan empat method", "Change a price with four methods"],
      prompt: ["Kamu mengelola produk nomor 1. Baca, ubah sebagian, lalu ganti seluruhnya, dan lihat bedanya. Kunci latihannya `-b lab=1`.", "You manage product number 1. Read it, change part of it, then replace all of it, and see the difference. The practice key is `-b lab=1`."],
      hint: ["PATCH mengubah yang disebut saja. PUT mengganti semuanya.", "PATCH changes only what you name. PUT replaces everything."],
      explain: ["Setelah PUT tanpa nama, namanya menjadi `null`. Itu bukan error, karena PUT memang mengganti seluruh isi.", "After a PUT without a name, the name becomes `null`. That is not an error; PUT replaces the whole thing."],
    },
    [
      [["Baca produk 1: `http://toko.lab/produk/1`.", "Read product 1: `http://toko.lab/produk/1`."], [{ saw: '"nama":"Nastar","harga":45000' }], [["Membaca memakai GET, method bawaan `curl`.", "Reading uses GET, which is `curl`'s default."], ["Cukup `curl` dan alamatnya.", "Just `curl` and the address."], ["Produk 3: `curl http://toko.lab/produk/3`. Ganti nomornya.", "Product 3: `curl http://toko.lab/produk/3`. Change the number."]], "curl http://toko.lab/produk/1"],
      [["Ubah harganya saja menjadi `47000` dengan PATCH. Body-nya JSON: `{\"harga\":47000}`.", "Change only its price to `47000` with PATCH. The body is JSON: `{\"harga\":47000}`."], [{ saw: '"nama":"Nastar","harga":47000' }], [["Kamu perlu mengganti method, mengirim body, dan menyertakan kunci latihan.", "You need to set the method, send a body and include the practice key."], ["Pakai `-X PATCH`, `-b lab=1`, dan `-d '...'` dengan kutip satu di luar.", "Use `-X PATCH`, `-b lab=1` and `-d '...'` with single quotes outside."], ["Contoh untuk produk 2: `curl -X PATCH -b lab=1 -d '{\"harga\":40000}' http://toko.lab/produk/2`.", "Example for product 2: `curl -X PATCH -b lab=1 -d '{\"harga\":40000}' http://toko.lab/produk/2`."]], `curl -X PATCH -b lab=1 -d '{"harga":47000}' http://toko.lab/produk/1`],
      [["Kirim body yang sama, tapi dengan PUT. Lihat apa yang terjadi pada namanya.", "Send the same body, but with PUT. See what happens to the name."], [{ saw: '"nama":null,"harga":47000' }], [["Hanya satu kata yang berubah dari perintah tadi.", "Only one word changes from the last command."], ["Ganti method menjadi `PUT`.", "Change the method to `PUT`."], ["Tekan panah atas untuk memunculkan perintah terakhir, lalu edit.", "Press the up arrow to bring back the last command, then edit it."]], `curl -X PUT -b lab=1 -d '{"harga":47000}' http://toko.lab/produk/1`],
      [["Kembalikan lengkap dengan PUT: `{\"nama\":\"Nastar\",\"harga\":45000}`.", "Restore it fully with PUT: `{\"nama\":\"Nastar\",\"harga\":45000}`."], [{ saw: '"nama":"Nastar","harga":45000' }], [["Karena PUT mengganti semuanya, sebutkan semua kolomnya.", "PUT replaces everything, so name every field."], ["Perintahnya sama, body-nya yang lebih lengkap.", "Same command with a fuller body."], ["Dua kolom JSON dipisahkan koma: `{\"a\":1,\"b\":2}`.", "Two JSON fields are separated by a comma: `{\"a\":1,\"b\":2}`."]], `curl -X PUT -b lab=1 -d '{"nama":"Nastar","harga":45000}' http://toko.lab/produk/1`],
    ],
  ),
  quiz("p2-l03", { title: ["Method yang tepat", "The right method"], prompt: ["Kamu hanya ingin mengganti nomor telepon di profil, tanpa menyentuh kolom lain. Method mana yang tepat?", "You only want to change the phone number on a profile and leave other fields alone. Which method fits?"], hint: ["Mana yang mengubah sebagian?", "Which one changes part of something?"] }, [
    [["PATCH", "PATCH"], ["Betul. Kolom yang tidak disebut dibiarkan.", "Right. Fields you do not name stay as they are."]],
    [["PUT", "PUT"], ["PUT mengganti seluruh isi, jadi kolom lain bisa hilang.", "PUT replaces everything, so other fields may be lost."]],
    [["GET", "GET"], ["GET hanya membaca.", "GET only reads."]],
    [["DELETE", "DELETE"], ["DELETE meminta profilnya dihapus.", "DELETE asks for the profile to be removed."]],
  ]),

  lab(
    "p2-l04",
    {
      title: ["Kumpulkan lima kode status", "Collect five status codes"],
      prompt: ["Buat server menjawab dengan lima kode berbeda. Pakai `curl -i` di setiap langkah.", "Make the server answer with five different codes. Use `curl -i` in every step."],
      hint: ["Angka pertama kodenya sudah memberi tahu kelompoknya.", "The first digit already tells you the group."],
      explain: ["2 berhasil, 3 pindah alamat, 4 ada yang salah di permintaan atau hakmu, 5 server yang gagal.", "2 worked, 3 moved, 4 something is wrong with your request or rights, 5 the server failed."],
    },
    [
      [["`302`: buka alamat lama `http://toko.lab/lama`. Cari header `Location`.", "`302`: open the old address `http://toko.lab/lama`. Find the `Location` header."], [{ saw: "302 Found" }], [["Sertakan header supaya kodenya terlihat.", "Include the headers so the code is visible."], ["`curl -i` dan alamatnya.", "`curl -i` and the address."], ["Contoh: `curl -i http://toko.lab/produk`.", "Example: `curl -i http://toko.lab/produk`."]], "curl -i http://toko.lab/lama"],
      [["Ikuti pengalihannya sampai halaman tujuan, dengan pilihan `-L`.", "Follow the redirect to its destination with the `-L` option."], [{ saw: "302 Found" }, { saw: "200 OK" }], [["Tambahkan satu pilihan ke perintah tadi.", "Add one option to the last command."], ["`-L` singkatan dari location.", "`-L` is short for location."], ["Pilihan bisa digabung: `-iL`.", "Options can be combined: `-iL`."]], "curl -iL http://toko.lab/lama"],
      [["`404`: minta halaman yang tidak ada, `http://toko.lab/diskon`.", "`404`: ask for a page that does not exist, `http://toko.lab/diskon`."], [{ saw: "404 Not Found" }], [["Caranya sama seperti langkah pertama.", "Same as the first step."], ["Ganti path-nya saja.", "Only change the path."], ["Contoh path lain: `/apa-saja`.", "Any path that does not exist works the same way."]], "curl -i http://toko.lab/diskon"],
      [["`401`: buka `/akun` tanpa login.", "`401`: open `/akun` without logging in."], [{ saw: "401 Unauthorized" }], [["`401` muncul saat server belum tahu siapa kamu.", "`401` appears when the server does not know who you are."], ["Minta halaman akun seperti biasa.", "Request the account page as usual."], ["Alamat lengkapnya diawali `http://toko.lab`.", "The full address starts with `http://toko.lab`."]], "curl -i http://toko.lab/akun"],
      [["`500`: buka `/rusak`, halaman yang programnya gagal.", "`500`: open `/rusak`, a page whose program fails."], [{ saw: "500 Internal Server Error" }], [["Kegagalan ini terjadi di sisi server.", "This failure is on the server's side."], ["Ganti path menjadi `/rusak`.", "Change the path to `/rusak`."], ["Tetap pakai `-i`.", "Keep using `-i`."]], "curl -i http://toko.lab/rusak"],
    ],
  ),
  quiz("p2-l04", { title: ["401 atau 403?", "401 or 403?"], prompt: ["Budi sudah login, lalu membuka halaman admin. Server tahu dia Budi, tapi menolak. Kode mana yang tepat?", "Budi is logged in and opens the admin page. The server knows it is Budi but refuses. Which code fits?"], hint: ["Masalahnya identitas, atau hak?", "Is the problem identity, or rights?"] }, [
    [["403 Forbidden", "403 Forbidden"], ["Betul. Identitasnya dikenal, haknya tidak ada.", "Right. The identity is known, the right is missing."]],
    [["401 Unauthorized", "401 Unauthorized"], ["401 dipakai saat server belum bisa memastikan siapa kamu.", "401 is for when the server cannot tell who you are."]],
    [["404 Not Found", "404 Not Found"], ["Halamannya ada. Beberapa web memang sengaja menjawab 404 untuk menyembunyikannya, tapi artinya bukan itu.", "The page exists. Some sites answer 404 on purpose to hide it, but that is not its meaning."]],
    [["500 Internal Server Error", "500 Internal Server Error"], ["Servernya tidak rusak. Ia menolak dengan sengaja.", "The server is not broken. It refused on purpose."]],
  ]),

  lab(
    "p2-l05",
    {
      title: ["Baca header, lalu tulis sendiri", "Read headers, then write your own"],
      prompt: ["Server memberi petunjuk tentang isi pesannya lewat header. Baca dua jenis, lalu kirim header buatanmu.", "The server describes its message through headers. Read two kinds, then send one of your own."],
      hint: ["`-I` hanya meminta header. `-H` menambahkan header ke request.", "`-I` asks for headers only. `-H` adds a header to the request."],
      explain: ["Header adalah label di luar kotak, body adalah isinya. Label bisa ditulis siapa saja, jadi server tidak boleh percaya begitu saja.", "Headers are the label on the box, the body is what is inside. Anyone can write a label, so servers must not simply trust them."],
    },
    [
      [["Minta header saja dari `http://toko.lab/`. Cari `Content-Type`.", "Ask only for the headers of `http://toko.lab/`. Find `Content-Type`."], [{ saw: "Content-Type: text/html" }], [["Kamu tidak butuh isi halamannya.", "You do not need the page itself."], ["Pakai `-I` dengan huruf i besar.", "Use `-I`, a capital i."], ["Contoh: `curl -I http://aman.lab/`. Ganti namanya.", "Example: `curl -I http://aman.lab/`. Change the name."]], "curl -I http://toko.lab/"],
      [["Bandingkan dengan `http://toko.lab/produk/1`, lengkap dengan isinya. Jenis isinya berbeda.", "Compare with `http://toko.lab/produk/1`, including its body. The content type is different."], [{ saw: "Content-Type: application/json" }, { saw: "Nastar" }], [["Kali ini header dan body dua-duanya.", "This time you want headers and body."], ["Pakai `-i` dengan huruf kecil.", "Use a small `-i`."], ["Contoh: `curl -i http://toko.lab/produk/2`. Ganti nomornya.", "Example: `curl -i http://toko.lab/produk/2`. Change the number."]], "curl -i http://toko.lab/produk/1"],
      [["Kirim header buatan sendiri, `X-Kelas: Pentest`, ke `http://toko.lab/`. Buktikan dengan `-v` bahwa ia ikut terkirim.", "Send your own header, `X-Kelas: Pentest`, to `http://toko.lab/`. Prove with `-v` that it was sent."], [{ saw: "> X-Kelas: Pentest" }], [["Header ditambahkan satu per satu dengan sebuah pilihan.", "Headers are added one at a time with an option."], ["Pakai `-H \"Nama: nilai\"`.", "Use `-H \"Name: value\"`."], ["Contoh: `curl -v -H \"X-Tim: Merah\" http://toko.lab/`. Ganti nama dan nilainya.", "Example: `curl -v -H \"X-Tim: Merah\" http://toko.lab/`. Change the name and value."]], 'curl -v -H "X-Kelas: Pentest" http://toko.lab/'],
    ],
  ),
  quiz("p2-l05", { title: ["Label atau isi?", "Label or content?"], prompt: ["Server mengirim data produk dalam bentuk JSON. Bagian mana yang memberi tahu browser bahwa itu JSON?", "A server sends product data as JSON. What tells the browser that it is JSON?"], hint: ["Informasinya ada di luar isi.", "The information sits outside the content."] }, [
    [["Header Content-Type di response", "The Content-Type header in the response"], ["Betul. Nilainya application/json.", "Right. Its value is application/json."]],
    [["Header Accept di request", "The Accept header in the request"], ["Accept adalah format yang diinginkan client, belum tentu yang diterima.", "Accept is what the client would like, not necessarily what it gets."]],
    [["Akhiran nama filenya", "The file name ending"], ["Alamat web tidak harus punya akhiran, dan browser mengikuti header.", "Web addresses need no ending, and browsers follow the header."]],
    [["User-Agent", "User-Agent"], ["Itu nama client, bukan jenis isi.", "That is the client's name, not the content type."]],
  ]),

  lab(
    "p2-l06",
    {
      title: ["Periksa sertifikat dua web", "Check two sites' certificates"],
      prompt: ["Satu web punya sertifikat yang sah, satunya sudah kedaluwarsa. Periksa keduanya, lalu putuskan mana yang aman dilanjutkan.", "One site has a valid certificate and one has expired. Check both and decide which is safe to continue with."],
      hint: ["`-v` pada alamat `https://` menampilkan detail sertifikat.", "`-v` on an `https://` address shows certificate details."],
      explain: ["Sertifikat kedaluwarsa berarti identitas server tidak bisa dipastikan. Keputusan yang benar adalah berhenti dan melapor.", "An expired certificate means the server's identity cannot be confirmed. The right decision is to stop and report."],
    },
    [
      [["Buka `https://toko.lab/` dengan percakapan lengkap. Cari `certificate verify ok`.", "Open `https://toko.lab/` with the full conversation. Find `certificate verify ok`."], [{ saw: "SSL certificate verify ok." }], [["Pastikan alamatnya diawali `https`, bukan `http`.", "Make sure the address starts with `https`, not `http`."], ["Pakai `-v`.", "Use `-v`."], ["Contoh: `curl -v https://aman.lab/`. Ganti namanya.", "Example: `curl -v https://aman.lab/`. Change the name."]], "curl -v https://toko.lab/"],
      [["Coba `curl https://kedaluwarsa.lab/`. Ia akan menolak. Untuk melihat alasannya, ulangi dengan `-v` dan `-k`. Pilihan `-k` mengabaikan sertifikat, jadi hanya boleh di lab.", "Try `curl https://kedaluwarsa.lab/`. It refuses. To see why, repeat with `-v` and `-k`. The `-k` option ignores the certificate, so use it only in a lab."], [{ saw: "certificate has expired" }], [["Kamu ingin tetap melihat detailnya walau sertifikatnya ditolak.", "You want the details even though the certificate is rejected."], ["Gabungkan dua pilihan: `-v -k`.", "Combine two options: `-v -k`."], ["Letakkan keduanya sebelum alamat `https://kedaluwarsa.lab/`.", "Put both before the address `https://kedaluwarsa.lab/`."]], "curl -v -k https://kedaluwarsa.lab/"],
      [["Tulis keputusanmu untuk `kedaluwarsa.lab` ke `keputusan.txt`: `lanjut` atau `berhenti`.", "Write your decision for `kedaluwarsa.lab` to `keputusan.txt`: `lanjut` (continue) or `berhenti` (stop)."], [{ file: "keputusan.txt", has: "berhenti" }], [["Apakah kamu yakin server itu benar miliknya?", "Are you sure that server is who it claims to be?"], ["Kalau identitasnya tidak pasti, jangan kirim data apa pun.", "If its identity is uncertain, do not send it anything."], ["Polanya `echo kata > keputusan.txt`.", "The pattern is `echo word > keputusan.txt`."]], "echo berhenti > keputusan.txt"],
    ],
  ),
  quiz("p2-l06", { title: ["Arti gembok", "What the padlock means"], prompt: ["Sebuah web penipuan memakai HTTPS dengan sertifikat yang sah. Apa yang dijamin HTTPS di situ?", "A scam site uses HTTPS with a valid certificate. What does HTTPS guarantee there?"], hint: ["HTTPS melindungi perjalanan datanya, bukan niat pemiliknya.", "HTTPS protects the trip, not the owner's intentions."] }, [
    [["Data terkirim aman ke domain itu, tapi pemiliknya belum tentu jujur", "Data travels safely to that domain, but its owner may not be honest"], ["Betul. Gembok berarti salurannya aman, bukan webnya baik.", "Right. A padlock means a safe channel, not a good site."]],
    [["Web itu sudah diperiksa dan aman", "The site was checked and is safe"], ["Tidak ada yang memeriksa isi web saat memberi sertifikat.", "Nobody reviews a site's content when issuing a certificate."]],
    [["Datanya disimpan terenkripsi di server", "Data is stored encrypted on the server"], ["HTTPS hanya melindungi saat dikirim.", "HTTPS only protects data in transit."]],
    [["Web itu bebas dari SQL injection", "The site is free of SQL injection"], ["Celah di aplikasi tetap bisa ada di balik HTTPS.", "Application weaknesses can still exist behind HTTPS."]],
  ]),

  lab(
    "p2-l07",
    {
      title: ["Ikuti cookie dari login", "Follow a cookie from login"],
      prompt: ["Login, simpan cookie-nya, lalu pakai lagi. Akun: `budi`, password: `budi123`.", "Log in, save the cookie, then use it again. Account: `budi`, password: `budi123`."],
      hint: ["`-c` menyimpan cookie, `-b` mengirimnya kembali.", "`-c` saves cookies, `-b` sends them back."],
      explain: ["Server memberi cookie sekali lewat `Set-Cookie`. Setelah itu client yang membawanya di setiap request.", "The server gives the cookie once through `Set-Cookie`. After that the client carries it in every request."],
    },
    [
      [["Login ke `http://toko.lab/login`, tampilkan header, dan simpan cookie ke `sesi.txt`. Cari `Set-Cookie`.", "Log in at `http://toko.lab/login`, show the headers, and save the cookie to `sesi.txt`. Find `Set-Cookie`."], [{ saw: "Set-Cookie: sesi=" }, { file: "sesi.txt", has: "sesi" }], [["Ada tiga hal: data login, tampilan header, dan tempat menyimpan cookie.", "Three things: login data, showing headers, and where to save the cookie."], ["Pakai `-i`, `-c sesi.txt`, dan `-d \"user=...&password=...\"`.", "Use `-i`, `-c sesi.txt` and `-d \"user=...&password=...\"`."], ["Contoh: `curl -i -c kue.txt -d \"user=siti&password=rahasia\" http://toko.lab/login`.", "Example: `curl -i -c kue.txt -d \"user=siti&password=rahasia\" http://toko.lab/login`."]], 'curl -i -c sesi.txt -d "user=budi&password=budi123" http://toko.lab/login'],
      [["Buka `/akun` **tanpa** cookie. Server lupa siapa kamu.", "Open `/akun` **without** the cookie. The server has forgotten you."], [{ saw: "Masuk dulu." }], [["Request ini sengaja dibiarkan polos.", "Keep this request plain on purpose."], ["`curl` dan alamatnya saja.", "Just `curl` and the address."], ["Alamatnya `http://toko.lab/akun`.", "The address is `http://toko.lab/akun`."]], "curl http://toko.lab/akun"],
      [["Buka lagi **dengan** cookie dari `sesi.txt`, dalam mode `-v`. Cari baris `> Cookie`.", "Open it again **with** the cookie from `sesi.txt`, in `-v` mode. Find the `> Cookie` line."], [{ saw: "> Cookie: sesi=" }, { saw: "budi@toko.lab" }], [["Cookie yang disimpan perlu dibacakan kembali.", "The saved cookie has to be read back."], ["Pakai `-b sesi.txt`.", "Use `-b sesi.txt`."], ["Contoh: `curl -v -b kue.txt http://toko.lab/produk`. Ganti file dan path-nya.", "Example: `curl -v -b kue.txt http://toko.lab/produk`. Change the file and path."]], "curl -v -b sesi.txt http://toko.lab/akun"],
      [["Bandingkan dengan toko yang lebih aman. Login yang sama ke `https://aman.lab/login`, tampilkan header. Cari `HttpOnly; Secure`.", "Compare with a safer shop. Make the same login at `https://aman.lab/login` and show the headers. Find `HttpOnly; Secure`."], [{ saw: "HttpOnly; Secure; SameSite=Lax" }], [["Perintahnya mirip langkah pertama, tanpa menyimpan cookie.", "Like the first step, without saving the cookie."], ["Perhatikan `https` dan nama webnya.", "Mind the `https` and the site name."], ["Pakai `-i` dan `-d` seperti sebelumnya.", "Use `-i` and `-d` as before."]], 'curl -i -d "user=budi&password=budi123" https://aman.lab/login'],
    ],
  ),
  quiz("p2-l07", { title: ["Gunanya HttpOnly", "What HttpOnly does"], prompt: ["Cookie sesi diberi atribut HttpOnly. Apa yang dicegahnya?", "A session cookie has the HttpOnly attribute. What does it prevent?"], hint: ["Siapa selain browser yang bisa membaca cookie di halaman?", "Who else on a page could read cookies besides the browser?"] }, [
    [["JavaScript di halaman membaca cookie itu", "JavaScript on the page reading the cookie"], ["Betul. Browser tetap mengirimnya, tapi script tidak bisa mengambilnya.", "Right. The browser still sends it, but scripts cannot read it."]],
    [["Cookie dikirim lewat HTTP tanpa enkripsi", "The cookie being sent over unencrypted HTTP"], ["Itu tugas atribut Secure.", "That is the Secure attribute's job."]],
    [["Cookie dikirim ke server", "The cookie being sent to the server"], ["Cookie tetap dikirim. Kalau tidak, loginnya tidak berguna.", "It is still sent, otherwise the login would be useless."]],
    [["Pengguna melihat cookie di DevTools", "The user seeing it in DevTools"], ["Pemilik browser tetap bisa melihatnya di DevTools.", "The browser's owner can still see it in DevTools."]],
  ]),

  lab(
    "p2-l08",
    {
      title: ["Session yang mati dan token yang terbaca", "A session that ends and a token you can read"],
      prompt: ["Lihat session berakhir setelah logout, lalu bongkar isi sebuah token. Pakai toko `aman.lab` dengan akun `budi` / `budi123`.", "Watch a session end after logout, then open up a token. Use the `aman.lab` shop with account `budi` / `budi123`."],
      hint: ["Session disimpan di server. Token membawa isinya sendiri.", "Sessions live on the server. Tokens carry their own content."],
      explain: ["Session yang benar mati di server saat logout. Isi token bisa dibaca siapa saja, jadi jangan menaruh rahasia di dalamnya.", "A proper session ends on the server at logout. Anyone can read a token's content, so never put secrets in it."],
    },
    [
      [["Login ke `http://aman.lab/login` dan simpan cookie ke `sesi.txt`.", "Log in at `http://aman.lab/login` and save the cookie to `sesi.txt`."], [{ file: "sesi.txt", has: "aman.lab" }], [["Sama seperti materi cookie, tapi ke web yang berbeda.", "Same as the cookie lesson, on a different site."], ["Pakai `-c` dan `-d`.", "Use `-c` and `-d`."], ["Bentuk datanya `\"user=...&password=...\"`.", "The data looks like `\"user=...&password=...\"`."]], 'curl -c sesi.txt -d "user=budi&password=budi123" http://aman.lab/login'],
      [["Logout: kirim POST ke `http://aman.lab/logout` dengan cookie itu.", "Log out: send a POST to `http://aman.lab/logout` with that cookie."], [{ saw: "Kamu sudah keluar" }], [["Logout mengubah keadaan di server, jadi memakai POST.", "Logout changes something on the server, so it uses POST."], ["Pakai `-X POST` dan `-b sesi.txt`.", "Use `-X POST` and `-b sesi.txt`."], ["Polanya `curl -X POST -b file alamat`.", "The pattern is `curl -X POST -b file address`."]], "curl -X POST -b sesi.txt http://aman.lab/logout"],
      [["Pakai cookie lama itu untuk membuka `/akun`. Harus ditolak `401`, karena server sudah menghapus sesinya.", "Use that old cookie to open `/akun`. It must be refused with `401`, because the server removed the session."], [{ saw: "401 Unauthorized" }], [["Cookie-nya masih ada di file, tapi apa masih berlaku?", "The cookie is still in the file, but is it still valid?"], ["Pakai `-i` dan `-b sesi.txt`.", "Use `-i` and `-b sesi.txt`."], ["Alamatnya `http://aman.lab/akun`.", "The address is `http://aman.lab/akun`."]], "curl -i -b sesi.txt http://aman.lab/akun"],
      [["Sekarang token. Kirim data login yang sama ke `http://aman.lab/api/token`. Tokennya punya tiga bagian yang dipisah titik.", "Now tokens. Send the same login data to `http://aman.lab/api/token`. The token has three parts separated by dots."], [{ saw: '"token":"eyJ' }], [["Datanya sama dengan saat login.", "The data is the same as for logging in."], ["Pakai `-d`, tanpa cookie.", "Use `-d`, without a cookie."], ["Ganti `/login` menjadi `/api/token`.", "Change `/login` to `/api/token`."]], 'curl -d "user=budi&password=budi123" http://aman.lab/api/token'],
      [["Salin bagian **tengah** token (di antara dua titik), lalu baca dengan `base64 -d`. Isinya nama dan peran.", "Copy the **middle** part of the token (between the two dots) and read it with `base64 -d`. It holds the name and role (*peran*)."], [{ saw: '{"user":"budi","peran":"pelanggan"}' }], [["Kirim teksnya ke perintah pembaca Base64 lewat pipe.", "Send the text to the Base64 reader through a pipe."], ["Bentuknya `echo teks | base64 -d`.", "The form is `echo text | base64 -d`."], ["Bagian tengahnya berawalan `eyJ1c2Vy`. Jangan ikutkan titiknya.", "The middle part starts with `eyJ1c2Vy`. Leave the dots out."]], "echo eyJ1c2VyIjoiYnVkaSIsInBlcmFuIjoicGVsYW5nZ2FuIn0 | base64 -d"],
    ],
  ),
  quiz("p2-l08", { title: ["Cookie dicuri, lalu logout", "Stolen cookie, then logout"], prompt: ["Cookie sesi Budi tercuri. Budi menekan logout. Kapan pencurinya tidak bisa lagi memakai cookie itu?", "Budi's session cookie was stolen. Budi logs out. When can the thief no longer use it?"], hint: ["Di mana keputusan 'masih berlaku' dibuat?", "Where is 'still valid' decided?"] }, [
    [["Kalau server menghapus sesinya saat logout", "If the server deletes the session at logout"], ["Betul. Cookie yang tercuri lalu menunjuk ke sesi yang sudah tidak ada.", "Right. The stolen cookie then points to a session that no longer exists."]],
    [["Kalau browser Budi menghapus cookie-nya", "If Budi's browser deletes the cookie"], ["Pencuri punya salinannya sendiri, jadi tidak terpengaruh.", "The thief has a copy, so that changes nothing."]],
    [["Kalau Budi menutup browser", "If Budi closes the browser"], ["Menutup browser tidak memberi tahu server apa pun.", "Closing a browser tells the server nothing."]],
    [["Kalau cookie-nya memakai Base64", "If the cookie uses Base64"], ["Base64 hanya mengubah bentuk teks.", "Base64 only changes how text looks."]],
  ]),

  lab(
    "p2-l09",
    {
      title: ["Dikenal belum tentu diizinkan", "Known does not mean allowed"],
      prompt: ["Buka halaman admin `http://aman.lab/admin` sebagai tiga orang berbeda: tamu, Budi, dan admin. File `akun.txt` berisi akunnya.", "Open the admin page `http://aman.lab/admin` as three different people: a guest, Budi and the admin. `akun.txt` holds the accounts."],
      hint: ["Tamu 401, pelanggan 403, admin 200.", "Guest 401, customer 403, admin 200."],
      explain: ["401 datang dari authentication, 403 dari authorization. Dua pemeriksaan yang terpisah.", "401 comes from authentication, 403 from authorization. Two separate checks."],
    },
    [
      [["Sebagai tamu: buka halaman admin tanpa cookie, tampilkan kodenya.", "As a guest: open the admin page without a cookie and show the code."], [{ saw: "401 Unauthorized" }], [["Tidak perlu login dulu.", "No need to log in."], ["Pakai `curl -i`.", "Use `curl -i`."], ["Alamatnya ada di soal.", "The address is in the task."]], "curl -i http://aman.lab/admin"],
      [["Login sebagai `budi` di `http://aman.lab/login`, simpan cookie ke `budi.txt`. Password ada di `akun.txt`.", "Log in as `budi` at `http://aman.lab/login` and save the cookie to `budi.txt`. The password is in `akun.txt`."], [{ file: "budi.txt", has: "sesi" }], [["Baca dulu passwordnya dengan `cat akun.txt`.", "First read the password with `cat akun.txt`."], ["Login memakai `-d`, menyimpan cookie memakai `-c`.", "Log in with `-d`, save the cookie with `-c`."], ["Bentuknya `curl -c file.txt -d \"user=nama&password=sandi\" alamat`.", "The form is `curl -c file.txt -d \"user=name&password=word\" address`."]], 'curl -c budi.txt -d "user=budi&password=budi123" http://aman.lab/login'],
      [["Sebagai Budi: buka halaman admin dengan cookie `budi.txt`.", "As Budi: open the admin page with the `budi.txt` cookie."], [{ saw: "403 Forbidden" }], [["Sekarang server tahu siapa kamu.", "Now the server knows who you are."], ["Tambahkan `-b budi.txt`.", "Add `-b budi.txt`."], ["Tetap pakai `-i` supaya kodenya terlihat.", "Keep `-i` so the code shows."]], "curl -i -b budi.txt http://aman.lab/admin"],
      [["Login sebagai `admin`, simpan cookie ke `admin.txt`.", "Log in as `admin` and save the cookie to `admin.txt`."], [{ file: "admin.txt", has: "sesi" }], [["Caranya sama dengan login Budi.", "Same as Budi's login."], ["Ganti nama, password, dan nama filenya.", "Change the name, password and file name."], ["Panah atas memunculkan perintah lama untuk diedit.", "The up arrow brings back earlier commands to edit."]], 'curl -c admin.txt -d "user=admin&password=kue-admin-2026" http://aman.lab/login'],
      [["Sebagai admin: buka halaman yang sama.", "As the admin: open the same page."], [{ saw: "Panel admin" }], [["Tinggal ganti file cookie-nya.", "Only the cookie file changes."], ["Pakai `-b admin.txt`.", "Use `-b admin.txt`."], ["Selain itu sama dengan langkah 3.", "The rest matches step 3."]], "curl -i -b admin.txt http://aman.lab/admin"],
    ],
    { "akun.txt": "budi budi123\nadmin kue-admin-2026\n" },
  ),
  quiz("p2-l09", { title: ["Pemeriksaan yang mana?", "Which check?"], prompt: ["Password Budi benar dan ia berhasil masuk. Lalu ia ditolak saat menghapus produk. Pemeriksaan mana yang menolaknya?", "Budi's password is correct and the login works. Then deleting a product is refused. Which check refused it?"], hint: ["Soal siapa, atau soal boleh apa?", "Is it about who, or about what is allowed?"] }, [
    [["Authorization", "Authorization"], ["Betul. Identitasnya sah, haknya tidak cukup.", "Right. The identity is fine, the rights are not enough."]],
    [["Authentication", "Authentication"], ["Itu sudah lolos saat passwordnya diterima.", "That passed when the password was accepted."]],
    [["Enkripsi", "Encryption"], ["Enkripsi melindungi isi pesan, bukan menentukan hak.", "Encryption protects messages; it does not decide rights."]],
    [["DNS", "DNS"], ["DNS hanya mencari alamat server.", "DNS only finds the server's address."]],
  ]),

  lab(
    "p2-l10",
    {
      title: ["Terlihat berubah, atau benar-benar berubah?", "Looks changed, or really changed?"],
      prompt: ["Kamu melihat tulisan `admin` di layar. Buktikan apakah hakmu benar berubah. Cookie Budi sudah ada di `sesi.txt`.", "You see the word `admin` on screen. Prove whether your rights really changed. Budi's cookie is already in `sesi.txt`."],
      hint: ["Teks yang dipantulkan bukan bukti. Tanyakan keadaannya langsung ke server.", "Reflected text is not proof. Ask the server for the real state."],
      explain: ["Halaman pencarian hanya mengulang ketikanmu. Bukti perubahan adalah membaca ulang datanya dari server.", "The search page only repeats what you typed. Proof of change comes from reading the data again from the server."],
    },
    [
      [["Cari teks `admin` lewat `http://aman.lab/cari` dengan parameter `q`. Kata itu muncul di halaman.", "Search for the text `admin` through `http://aman.lab/cari` with parameter `q`. The word shows up on the page."], [{ saw: "Hasil untuk: admin" }], [["Ini pencarian biasa.", "This is an ordinary search."], ["Bentuknya `/cari?q=kata`.", "The form is `/cari?q=word`."], ["Bungkus alamatnya dengan tanda kutip.", "Put quotes around the address."]], 'curl "http://aman.lab/cari?q=admin"'],
      [["Tanya server siapa kamu sebenarnya: `http://aman.lab/api/saya` dengan cookie `sesi.txt`. Lihat nilai `peran`.", "Ask the server who you really are: `http://aman.lab/api/saya` with the `sesi.txt` cookie. Read the `peran` (role) value."], [{ saw: '"peran":"pelanggan"' }], [["Request ini harus membawa cookie.", "This request must carry the cookie."], ["Pakai `-b sesi.txt`.", "Use `-b sesi.txt`."], ["Bentuknya `curl -b file alamat`.", "The form is `curl -b file address`."]], "curl -b sesi.txt http://aman.lab/api/saya"],
      [["Sekarang lakukan perubahan sungguhan: ubah email dengan PATCH ke alamat yang sama. Body: `{\"email\":\"baru@toko.lab\"}`.", "Now make a real change: update the email with PATCH to the same address. Body: `{\"email\":\"baru@toko.lab\"}`."], [{ ran: "curl" }, { saw: "baru@toko.lab" }], [["Mengubah sebagian data memakai method yang kamu pelajari di materi 3.", "Changing part of the data uses the method from lesson 3."], ["Pakai `-X PATCH`, `-b sesi.txt`, dan `-d '...'`.", "Use `-X PATCH`, `-b sesi.txt` and `-d '...'`."], ["JSON dibungkus kutip satu supaya kutip duanya aman.", "Wrap the JSON in single quotes so its double quotes survive."]], `curl -X PATCH -b sesi.txt -d '{"email":"baru@toko.lab"}' http://aman.lab/api/saya`],
      [["Buktikan perubahannya tersimpan: baca ulang dengan GET dan simpan ke `sesudah.txt`.", "Prove the change was stored: read it again with GET and save it to `sesudah.txt`."], [{ file: "sesudah.txt", has: "baru@toko.lab" }], [["Sama seperti langkah 2, hasilnya disimpan.", "Same as step 2, with the result saved."], ["Tambahkan `>` dan nama file.", "Add `>` and the file name."], ["Bentuknya `curl -b file alamat > hasil.txt`.", "The form is `curl -b file address > result.txt`."]], "curl -b sesi.txt http://aman.lab/api/saya > sesudah.txt"],
    ],
    { "sesi.txt": "aman.lab\tFALSE\t/\tFALSE\t0\tsesi\t7f3a-budi\n" },
  ),
  quiz("p2-l10", { title: ["Bukti yang cukup", "Enough proof"], prompt: ["Setelah mengirim `peran=admin`, halaman menampilkan tulisan 'peran=admin'. Apa kesimpulan yang bisa dibuat?", "After sending `peran=admin`, the page shows the text 'peran=admin'. What can you conclude?"], hint: ["Apakah halamannya hanya mengulang ketikanmu?", "Is the page only repeating what you typed?"] }, [
    [["Input ditampilkan kembali. Haknya belum terbukti berubah", "The input was shown back. No change of rights is proven"], ["Betul. Buka halaman yang butuh hak admin untuk membuktikannya.", "Right. Open something that needs admin rights to prove it."]],
    [["Akunmu sekarang admin", "Your account is now admin"], ["Tulisan di layar bukan keadaan di server.", "Text on screen is not the state on the server."]],
    [["Server pasti punya celah SQL injection", "The server must have SQL injection"], ["Tidak ada tanda yang menyangkut database di sini.", "Nothing here points to the database."]],
    [["Tidak ada yang bisa diamati", "Nothing was observed"], ["Ada satu pengamatan: input dipantulkan. Itu patut dicatat.", "There is one observation: the input is reflected. Note it down."]],
  ]),
];

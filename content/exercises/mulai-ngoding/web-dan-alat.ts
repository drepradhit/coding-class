import { ask, challenge, gap, order, terminal } from "@/lib/exercise-pack";

/** Modules 3 and 4: how the web works, and the tools on your laptop. */
export const webDanAlat = [
  gap(
    "mulai-ngoding-web-04",
    [
      ["Bongkar sebuah URL", "Take a URL apart"],
      ["Isi bagian yang diminta dari alamat `https://tokorani.id/menu/bolu`.", "Fill in the parts of the address `https://tokorani.id/menu/bolu`."],
      ["Domain adalah nama webnya. Path dimulai dari garis miring setelah domain.", "The domain is the site's name. The path starts at the slash after the domain."],
      ["Protokolnya `https`, domainnya `tokorani.id`, path-nya `/menu/bolu`.", "The protocol is `https`, the domain `tokorani.id`, the path `/menu/bolu`."],
    ],
    ["Protokol : [[0]]\nDomain   : [[1]]\nPath     : [[2]]", "Protocol : [[0]]\nDomain   : [[1]]\nPath     : [[2]]"],
    [["https", "https://", "https:"], ["tokorani.id"], ["/menu/bolu", "menu/bolu"]],
  ),
  order(
    "mulai-ngoding-web-05",
    [
      ["Setelah menekan Enter", "After you press Enter"],
      ["Urutkan yang terjadi setelah kamu membuka sebuah alamat web.", "Put in order what happens after you open a web address."],
      ["Browser butuh alamat angka sebelum bisa meminta. CSS baru diminta setelah HTML-nya dibaca.", "The browser needs a number address before it can ask. CSS is requested after the HTML is read."],
      ["Cari alamat, minta, terima HTML, minta file lainnya, lalu gambar.", "Find the address, ask, receive HTML, ask for the other files, then draw."],
    ],
    ["Browser mencari alamat angka dari domainnya", "Browser meminta halaman ke server", "Server mengirim HTML", "Browser meminta CSS dan gambar yang disebut di HTML", "Halaman lengkap tampil di layar"],
    ["The browser finds the number address of the domain", "The browser asks the server for the page", "The server sends HTML", "The browser asks for the CSS and images named in the HTML", "The complete page shows on the screen"],
  ),
  ask(
    "mulai-ngoding-web-06",
    ["Link yang mencurigakan", "A suspicious link"],
    ["Kamu menerima link `https://bank-aman.login-cepat.xyz/masuk`. Siapa pemilik web itu?", "You receive the link `https://bank-aman.login-cepat.xyz/login`. Who owns that site?"],
    ["Baca domain dari kanan: bagian terakhir sebelum garis miring yang menentukan.", "Read the domain from the right: the last part before the slash decides."],
    [
      [["Pemilik `login-cepat.xyz`", "The owner of `login-cepat.xyz`"], ["Bagian di depannya bebas diisi oleh pemilik domain itu. Jangan masukkan password di sini.", "They can put anything they like in front of it. Do not enter a password here."]],
      [["Bank Aman, karena namanya ada di depan", "Bank Aman, since its name comes first"], ["Nama di depan bisa dibuat siapa pun. Inilah cara penipu mengecoh.", "Anyone can add a name in front. This is how scammers trick people."]],
      [["Pasti aman karena memakai `https`", "It must be safe because it uses `https`"], ["`https` hanya berarti koneksinya dienkripsi. Penipu juga bisa memakainya.", "`https` only means the connection is encrypted. Scammers use it too."]],
      [["Pemilik halaman `/masuk`", "The owner of the `/login` page"], ["Itu hanya path, yaitu nama halaman di dalam webnya.", "That is only the path, a page inside the site."]],
    ],
  ),

  terminal(
    "mulai-ngoding-klien-04",
    [
      ["Jadi browser selama lima menit", "Be the browser for five minutes"],
      ["Minta halaman ke server `toko.lab` dengan `curl`, lalu baca jawabannya. Servernya hanya ada di latihan ini.", "Ask the server `toko.lab` for pages with `curl` and read the answers. The server only exists in this exercise."],
      ["Bentuknya selalu `curl`, spasi, lalu alamatnya.", "The shape is always `curl`, a space, then the address."],
      ["Kamu adalah client dan `toko.lab` adalah server. Server menjawab setiap permintaan, juga saat halamannya tidak ada.", "You were the client and `toko.lab` the server. It answers every request, even when a page does not exist."],
    ],
    [
      [
        ["Minta halaman utama `http://toko.lab/`. Harus muncul judul `Toko Kita`.", "Ask for the home page `http://toko.lab/`. You should see the title `Toko Kita`."],
        [{ saw: "Toko Kita" }],
        [
          ["Kamu butuh perintah yang meminta halaman, diikuti alamatnya.", "You need the command that asks for a page, followed by its address."],
          ["Pakai `curl`, lalu tulis alamat lengkapnya.", "Use `curl`, then write the full address."],
          ["Untuk web lain, contohnya `curl http://contoh.lab/`. Ganti alamatnya.", "For another site it would be `curl http://example.lab/`. Change the address."],
        ],
        "curl http://toko.lab/",
      ],
      [
        ["Di jawaban tadi ada link ke `/produk`. Minta halaman itu, dan temukan harga Nastar.", "That answer has a link to `/produk` (products). Ask for that page and find the price of Nastar."],
        [{ saw: "Nastar" }],
        [
          ["Alamatnya sama, hanya bagian path yang berubah.", "The address is the same, only the path changes."],
          ["Pakai `curl` lagi, dengan `/produk` setelah `toko.lab`.", "Use `curl` again, with `/produk` after `toko.lab`."],
          ["Untuk halaman kontak, contohnya `curl http://toko.lab/kontak`. Ganti path-nya.", "For a contact page it would be `curl http://toko.lab/kontak`. Change the path."],
        ],
        "curl http://toko.lab/produk",
      ],
      [
        ["Sekarang minta halaman yang tidak ada: `/resep-rahasia`. Baca jawaban servernya.", "Now ask for a page that does not exist: `/resep-rahasia` (secret recipe). Read the server's answer."],
        [{ saw: "404 Not Found" }],
        [
          ["Pakai cara yang sama. Server tetap akan menjawab.", "Do the same as before. The server will still answer."],
          ["Pakai `curl` dengan path `/resep-rahasia`.", "Use `curl` with the path `/resep-rahasia`."],
          ["Contoh dengan path lain: `curl http://toko.lab/halaman-hilang`.", "With another path: `curl http://toko.lab/missing-page`."],
        ],
        "curl http://toko.lab/resep-rahasia",
      ],
    ],
  ),
  ask(
    "mulai-ngoding-klien-05",
    ["Siapa client-nya?", "Who is the client?"],
    ["Kamu membuka aplikasi cuaca di HP. Aplikasi itu mengambil suhu hari ini dari internet. Mana client-nya?", "You open a weather app on your phone. It gets today's temperature from the internet. Which one is the client?"],
    ["Client adalah yang meminta.", "The client is the one that asks."],
    [
      [["Aplikasi cuaca di HP-mu", "The weather app on your phone"], ["Aplikasi itu yang meminta data. Client tidak harus browser.", "The app asks for the data. A client does not have to be a browser."]],
      [["Komputer yang menyimpan data cuaca", "The computer that stores the weather data"], ["Komputer itu menjawab permintaan, jadi ia adalah server.", "That computer answers requests, so it is the server."]],
      [["Kabel dan WiFi di rumahmu", "The cables and WiFi in your home"], ["Itu hanya jalan yang dilewati datanya.", "That is only the road the data travels on."]],
      [["Tidak ada, karena bukan browser", "None, because it is not a browser"], ["Aplikasi apa pun yang meminta data ke server adalah client.", "Any app that asks a server for data is a client."]],
    ],
  ),
  order(
    "mulai-ngoding-klien-06",
    [
      ["Percakapan client dan server", "A client and server conversation"],
      ["Urutkan percakapan saat kamu membuka daftar produk.", "Put the conversation in order when you open the product list."],
      ["Server tidak pernah mulai duluan.", "The server never starts."],
      ["Request datang dari client, response datang dari server.", "A request comes from the client, a response comes from the server."],
    ],
    ["Server menyala dan menunggu", "Client mengirim request untuk /produk", "Server mencari halaman /produk", "Server mengirim response berisi HTML", "Client menampilkan daftar produk"],
    ["The server is on and waiting", "The client sends a request for /produk", "The server looks up the page /produk", "The server sends a response with HTML", "The client shows the product list"],
  ),

  terminal(
    "mulai-ngoding-protokol-04",
    [
      ["Kumpulkan tiga kode status", "Collect three status codes"],
      ["Buat server `toko.lab` menjawab dengan tiga kode yang berbeda, lalu baca baris pertamanya.", "Make the server `toko.lab` answer with three different codes and read the first line each time."],
      ["Tambahkan `-i` supaya kodenya terlihat.", "Add `-i` to see the code."],
      ["200 berhasil, 404 halamannya tidak ada, 401 halamannya ada tapi kamu belum login.", "200 worked, 404 means the page does not exist, 401 means it exists but you are not logged in."],
    ],
    [
      [
        ["Minta `http://toko.lab/` beserta header-nya. Baris pertama harus `HTTP/1.1 200 OK`.", "Ask for `http://toko.lab/` with its headers. The first line should be `HTTP/1.1 200 OK`."],
        [{ saw: "200 OK" }],
        [
          ["`curl` biasa hanya menampilkan isinya. Ada pilihan untuk menampilkan bagian atasnya juga.", "Plain `curl` only shows the content. There is an option that also shows the top part."],
          ["Tulis `-i` di antara `curl` dan alamatnya.", "Write `-i` between `curl` and the address."],
          ["Untuk halaman lain, contohnya `curl -i http://toko.lab/produk`.", "For another page it would be `curl -i http://toko.lab/produk`."],
        ],
        "curl -i http://toko.lab/",
      ],
      [
        ["Dapatkan kode `404` dengan meminta halaman yang tidak ada.", "Get the code `404` by asking for a page that does not exist."],
        [{ saw: "404 Not Found" }],
        [
          ["Halaman apa pun yang tidak dibuat akan menghasilkan 404.", "Any page that was never made gives a 404."],
          ["Pakai `curl -i` dengan path karanganmu sendiri.", "Use `curl -i` with a path you make up."],
          ["Contohnya `curl -i http://toko.lab/kue-terbang`.", "For example `curl -i http://toko.lab/flying-cake`."],
        ],
        "curl -i http://toko.lab/tidak-ada",
      ],
      [
        ["Halaman `/admin` ada, tapi hanya untuk pemilik toko. Minta halaman itu dan lihat kodenya.", "The page `/admin` exists, but only for the shop owner. Ask for it and look at the code."],
        [{ saw: "401 Unauthorized" }],
        [
          ["Kali ini path-nya benar. Yang kurang adalah izinmu.", "This time the path is right. What you lack is permission."],
          ["Pakai `curl -i` dengan path `/admin`.", "Use `curl -i` with the path `/admin`."],
          ["Bentuknya sama dengan `curl -i http://toko.lab/produk`, hanya path-nya diganti.", "It looks like `curl -i http://toko.lab/produk` with a different path."],
        ],
        "curl -i http://toko.lab/admin",
      ],
      [
        ["Lihat header halaman utama **saja**, tanpa HTML-nya.", "Show **only** the headers of the home page, without the HTML."],
        [{ ran: "curl" }, { saw: "200 OK" }],
        [
          ["Pilihannya masih huruf i, tapi bentuknya berbeda.", "The option is still the letter i, but written differently."],
          ["Pakai `-I`, huruf i besar.", "Use `-I`, a capital i."],
          ["Untuk halaman produk, contohnya `curl -I http://toko.lab/produk`.", "For the product page it would be `curl -I http://toko.lab/produk`."],
        ],
        "curl -I http://toko.lab/",
      ],
    ],
  ),
  ask(
    "mulai-ngoding-protokol-05",
    ["Kode 500 di webmu", "Code 500 on your site"],
    ["Web buatanmu menampilkan `500 Internal Server Error` setelah kamu mengubah kode server. Apa yang dicek duluan?", "Your site shows `500 Internal Server Error` after you changed the server code. What do you check first?"],
    ["Angka depannya 5. Siapa yang bermasalah?", "The code starts with 5. Who has the problem?"],
    [
      [["Pesan error di log server dan kode yang baru diubah", "The error in the server log and the code you changed"], ["Angka 5 berarti server gagal. Log-nya menyebut di mana.", "A 5 means the server failed. Its log says where."]],
      [["Ejaan alamat yang diketik pengunjung", "The spelling of the address visitors typed"], ["Alamat yang salah menghasilkan 404, bukan 500.", "A wrong address gives 404, not 500."]],
      [["Koneksi internet pengunjung", "The visitor's internet connection"], ["Kalau koneksinya putus, tidak ada kode status sama sekali.", "With no connection there would be no status code at all."]],
      [["Password pengunjung", "The visitor's password"], ["Masalah login menghasilkan 401 atau 403.", "A login problem gives 401 or 403."]],
    ],
  ),
  gap(
    "mulai-ngoding-protokol-06",
    [
      ["Pilih metode dan kodenya", "Choose the method and code"],
      ["Isi metode atau kode status yang sesuai.", "Fill in the matching method or status code."],
      ["Membuka halaman berarti meminta data. Mengirim form berarti mengirim data.", "Opening a page asks for data. Sending a form sends data."],
      ["`GET` meminta, `POST` mengirim, `200` berhasil, `404` tidak ditemukan.", "`GET` asks, `POST` sends, `200` worked, `404` was not found."],
    ],
    ["Membuka halaman menu    : [[0]]\nMengirim form pesanan   : [[1]]\nBerhasil                : [[2]]\nHalaman tidak ditemukan : [[3]]", "Opening the menu page : [[0]]\nSending an order form : [[1]]\nIt worked             : [[2]]\nPage not found        : [[3]]"],
    [["GET", "get"], ["POST", "post"], ["200"], ["404"]],
  ),

  terminal(
    "mulai-ngoding-domain-04",
    [
      ["Cari alamat asli sebuah domain", "Find a domain's real address"],
      ["Tanya DNS, lalu buktikan bahwa nama dan angkanya menuju server yang sama.", "Ask DNS, then prove that the name and the number lead to the same server."],
      ["`dig` bertanya ke DNS, `ping` memeriksa apakah servernya menjawab.", "`dig` asks DNS, `ping` checks whether the server answers."],
      ["Domain hanya nama yang mudah diingat. Yang dihubungi komputer adalah alamat IP-nya.", "A domain is only an easy name. What computers contact is the IP address."],
    ],
    [
      [
        ["Tanya DNS: berapa alamat IP `toko.lab`? Jawabannya harus `10.10.0.5`.", "Ask DNS for the IP address of `toko.lab`. The answer should be `10.10.0.5`."],
        [{ ran: "dig" }, { saw: "10.10.0.5" }],
        [
          ["Kamu butuh perintah yang bertanya ke DNS, diikuti nama domainnya.", "You need the command that asks DNS, followed by the domain."],
          ["Pakai `dig`. Tambahkan `+short` supaya jawabannya hanya angkanya.", "Use `dig`. Add `+short` to get only the number."],
          ["Untuk domain lain, contohnya `dig +short contoh.lab`.", "For another domain it would be `dig +short example.lab`."],
        ],
        "dig +short toko.lab",
      ],
      [
        ["Cek apakah server `toko.lab` menjawab, dengan `ping`.", "Check with `ping` whether the server `toko.lab` answers."],
        [{ ran: "ping" }, { saw: "0.0% packet loss" }],
        [
          ["`ping` mengirim pesan pendek dan menunggu balasan.", "`ping` sends a short message and waits for a reply."],
          ["Tulis `ping`, spasi, lalu domainnya.", "Write `ping`, a space, then the domain."],
          ["Untuk domain lain, contohnya `ping contoh.lab`.", "For another domain it would be `ping example.lab`."],
        ],
        "ping toko.lab",
      ],
      [
        ["Buka webnya memakai **alamat angkanya**, bukan namanya. Judulnya harus tetap `Toko Kita`.", "Open the site with its **number address** instead of the name. The title should still be `Toko Kita`."],
        [{ ran: "curl" }, { saw: "Toko Kita" }],
        [
          ["Browser juga melakukan ini setelah DNS menjawab.", "A browser does this too once DNS has answered."],
          ["Pakai `curl http://`, lalu angka dari langkah pertama.", "Use `curl http://` followed by the number from step one."],
          ["Untuk server lain, contohnya `curl http://10.10.0.9/`.", "For another server it would be `curl http://10.10.0.9/`."],
        ],
        "curl http://10.10.0.5/",
      ],
    ],
  ),
  gap(
    "mulai-ngoding-domain-05",
    [
      ["Domain, DNS, atau hosting?", "Domain, DNS or hosting?"],
      ["Isi dengan `domain`, `dns`, atau `hosting`.", "Fill in `domain`, `dns` or `hosting`."],
      ["Nama toko, buku telepon, dan bangunan tokonya.", "The shop's name, the phone book and the shop building."],
      ["Domain adalah nama, DNS mencari angkanya, hosting menyimpan filenya.", "A domain is the name, DNS finds the number, hosting stores the files."],
    ],
    ["Nama tokorani.id adalah [[0]].\nYang mengubah nama menjadi alamat IP adalah [[1]].\nYang menyimpan file webnya adalah [[2]].", "The name tokorani.id is a [[0]].\nThe service that turns a name into an IP address is [[1]].\nThe place that stores the site's files is [[2]]."],
    [["domain"], ["dns"], ["hosting"]],
  ),
  ask(
    "mulai-ngoding-domain-06",
    ["Domain sudah dibeli, web belum ada", "A domain but no website"],
    ["Rani membeli `tokorani.id`, tapi saat dibuka tidak ada apa-apa. Apa yang belum ia lakukan?", "Rani bought `tokorani.id`, but nothing shows when it opens. What has she not done yet?"],
    ["Domain hanya nama. Di mana file webnya?", "A domain is only a name. Where are the site's files?"],
    [
      [["Menaruh filenya di hosting dan mengarahkan DNS ke sana", "Put the files on hosting and point DNS to it"], ["Tanpa hosting, tidak ada komputer yang bisa mengirim halamannya.", "Without hosting there is no computer to send the page."]],
      [["Membeli domain kedua", "Buy a second domain"], ["Domain tambahan hanya menambah nama, bukan isi.", "Another domain adds a name, not content."]],
      [["Memasang VS Code di laptop pembeli", "Install VS Code on her customers' laptops"], ["Pengunjung hanya butuh browser.", "Visitors only need a browser."]],
      [["Mengganti `.id` menjadi `.com`", "Change `.id` to `.com`"], ["Akhiran domain tidak menentukan webnya ada atau tidak.", "The ending does not decide whether a site exists."]],
    ],
  ),

  gap(
    "mulai-ngoding-lapisan-04",
    [
      ["Bahasa untuk setiap tugas", "A language for each job"],
      ["Isi dengan `HTML`, `CSS`, atau `JavaScript`.", "Fill in `HTML`, `CSS` or `JavaScript`."],
      ["Isi, tampilan, lalu perilaku.", "Content, looks, then behaviour."],
      ["HTML menulis isinya, CSS mengatur tampilannya, JavaScript bereaksi saat dipakai.", "HTML writes the content, CSS sets the looks, JavaScript reacts when it is used."],
    ],
    ["Menulis judul \"Menu Hari Ini\"    : [[0]]\nMembuat judulnya merah            : [[1]]\nMenampilkan pesan saat diklik     : [[2]]", "Writing the title \"Today's Menu\"  : [[0]]\nMaking the title red              : [[1]]\nShowing a message on click        : [[2]]"],
    [["HTML", "html"], ["CSS", "css"], ["JavaScript", "javascript", "Javascript", "JS", "js"]],
  ),
  challenge(
    "mulai-ngoding-lapisan-05",
    "html",
    {
      starter: "<style>\n\n</style>\n\n<h1>Toko Kue Rani</h1>\n",
      solution: "<style>\n  h1 { color: red; }\n</style>\n\n<h1>Toko Kue Rani</h1>\n<button>Pesan</button>\n",
      checks: [{ dom: { selector: "button", text: "Pesan" } }, { dom: { selector: "h1", text: "Toko Kue Rani" } }, { dom: { selector: "h1", style: { color: "rgb(255, 0, 0)" } } }],
    },
    {
      title: "Tambah tombol dan warna",
      prompt: "Judulnya sudah ada. Tambahkan tombol bertulisan `Pesan` di bawahnya, lalu buat warna judulnya `red` di dalam `<style>`.",
      hint: "Tombol ditulis dengan `<button>...</button>`. Warna judul ditulis dengan `h1 { color: ...; }` di dalam `<style>`.",
      explain: "Tombol masuk ke HTML karena termasuk isi. Warna masuk ke CSS karena termasuk tampilan.",
      tests: ["Ada tombol bertulisan Pesan", "Judulnya tetap Toko Kue Rani", "Judulnya berwarna red"],
    },
    {
      title: "Add a button and a colour",
      prompt: "The title is there (*Toko Kue Rani* is Rani's Cake Shop). Add a button that says `Pesan` (order) below it, then make the title `red` inside `<style>`.",
      hint: "A button is written as `<button>...</button>`. The title's colour is `h1 { color: ...; }` inside `<style>`.",
      explain: "The button goes in HTML because it is content. The colour goes in CSS because it is looks.",
      tests: ["There is a button that says Pesan", "The title is still Toko Kue Rani", "The title is red"],
    },
  ),
  ask(
    "mulai-ngoding-lapisan-06",
    ["Tombolnya diam", "The button does nothing"],
    ["Halaman tampil rapi dan berwarna, tapi tombol **Pesan** tidak melakukan apa pun saat ditekan. Bagian mana yang dicek duluan?", "A page looks tidy and colourful, but the **Order** button does nothing when pressed. Which part do you check first?"],
    ["Isinya ada dan tampilannya benar. Lapisan mana yang tersisa?", "The content is there and it looks right. Which layer is left?"],
    [
      [["JavaScript", "JavaScript"], ["Reaksi terhadap klik adalah tugas JavaScript. Buka Console dan lihat errornya.", "Reacting to a click is JavaScript's job. Open the Console and look for an error."]],
      [["CSS", "CSS"], ["Tampilannya sudah benar. CSS tidak menjalankan pesanan.", "The looks are fine. CSS does not place orders."]],
      [["Domainnya", "The domain"], ["Halamannya sudah terbuka, jadi domainnya bekerja.", "The page opened, so the domain works."]],
      [["Ukuran layarnya", "The screen size"], ["Ukuran layar tidak menghentikan klik.", "Screen size does not stop a click."]],
    ],
  ),

  order(
    "mulai-ngoding-editor-04",
    [
      ["Dari folder ke browser", "From folder to browser"],
      ["Urutkan langkah membuat halaman pertamamu.", "Order the steps for making your first page."],
      ["Folder dulu, baru file. Simpan sebelum membuka browser.", "Folder first, then the file. Save before you open the browser."],
      ["Buka folder, buat file, tulis, simpan, lalu lihat hasilnya.", "Open the folder, create the file, write, save, then look."],
    ],
    ["Buka folder belajar-web di VS Code", "Buat file index.html", "Tulis kode HTML-nya", "Simpan dengan Ctrl + S", "Klik dua kali index.html untuk membukanya di browser"],
    ["Open the learn-web folder in VS Code", "Create the file index.html", "Write the HTML", "Save with Ctrl + S", "Double-click index.html to open it in a browser"],
  ),
  ask(
    "mulai-ngoding-editor-05",
    ["Perubahan tidak muncul", "The change does not show"],
    ["Kamu mengubah kalimat di `index.html`, lalu refresh browser. Yang tampil masih kalimat lama. Ada titik putih di sebelah nama filenya. Apa sebabnya?", "You change a sentence in `index.html` and refresh the browser. The old sentence is still there. A white dot sits next to the file name. Why?"],
    ["Apa arti titik putih di VS Code?", "What does the white dot in VS Code mean?"],
    [
      [["File belum disimpan", "The file is not saved"], ["Browser membaca file yang tersimpan. Tekan `Ctrl` + `S`, lalu refresh lagi.", "The browser reads the saved file. Press `Ctrl` + `S`, then refresh again."]],
      [["Browsernya harus dipasang ulang", "The browser must be reinstalled"], ["Browsernya bekerja. Ia hanya membaca isi file yang lama.", "The browser works. It is only reading the old file."]],
      [["HTML tidak bisa diubah setelah dibuka", "HTML cannot change once it is open"], ["Bisa diubah kapan saja, asal disimpan dan di-refresh.", "It can change at any time, as long as you save and refresh."]],
      [["Kalimatnya terlalu panjang", "The sentence is too long"], ["Panjang kalimat tidak berpengaruh.", "Its length does not matter."]],
    ],
  ),
  gap(
    "mulai-ngoding-editor-06",
    [
      ["Lengkapi halaman pertamamu", "Complete your first page"],
      ["Isi supaya tab browser bertulisan `Toko Kue Rani` dan judul besarnya `Menu`.", "Fill it in so the browser tab says `Toko Kue Rani` and the big title says `Menu`."],
      ["Tulisan di tab ada di `<head>`. Judul besar memakai huruf h dan angka 1.", "The tab's text is in `<head>`. The big title is the letter h and the number 1."],
      ["`<title>` tampil di tab, `<h1>` tampil di halaman.", "`<title>` shows in the tab, `<h1>` shows on the page."],
    ],
    "<head>\n  <[[0]]>Toko Kue Rani</title>\n</head>\n<body>\n  <h1>Menu</[[1]]>\n</body>",
    [["title"], ["h1"]],
  ),

  ask(
    "mulai-ngoding-ekstensi-04",
    ["Extension untuk refresh otomatis", "An extension for automatic refresh"],
    ["Kamu bosan menekan refresh setiap selesai menyimpan. Extension mana yang membantu?", "You are tired of refreshing after every save. Which extension helps?"],
    ["Cari yang membuka halaman lewat server di laptopmu.", "Look for the one that opens your page through a server on your laptop."],
    [
      [["Live Server", "Live Server"], ["Live Server memperbarui halaman setiap kali file disimpan.", "Live Server updates the page every time a file is saved."]],
      [["Prettier", "Prettier"], ["Prettier merapikan kode. Halamannya tetap harus di-refresh.", "Prettier tidies code. You would still have to refresh."]],
      [["Semua extension paling populer sekaligus", "Every popular extension at once"], ["Terlalu banyak extension membuat VS Code lambat dan membingungkan.", "Too many make VS Code slow and confusing."]],
      [["Extension tema warna", "A colour theme"], ["Tema hanya mengubah warna VS Code.", "A theme only changes the colours of VS Code."]],
    ],
  ),
  order(
    "mulai-ngoding-ekstensi-05",
    [
      ["Rapikan seperti Prettier", "Tidy it like Prettier"],
      ["Susun baris ini seperti hasil Prettier: daftar berisi Donat, lalu Bolu.", "Order these lines the way Prettier would leave them: a list with Donat, then Bolu."],
      ["`<ul>` membungkus isinya. Yang menjorok ada di dalamnya.", "`<ul>` wraps its content. Indented lines are inside it."],
      ["Baris yang menjorok menunjukkan apa ada di dalam apa.", "Indented lines show what is inside what."],
    ],
    ["<ul>", "  <li>Donat</li>", "  <li>Bolu</li>", "</ul>"],
  ),
  ask(
    "mulai-ngoding-ekstensi-06",
    ["Prettier tidak bekerja", "Prettier does nothing"],
    ["Format on save sudah aktif, tapi satu file tidak dirapikan. Di file itu ada `<ul>` tanpa `</ul>`. Kenapa?", "Format on save is on, but one file is not tidied. That file has a `<ul>` without `</ul>`. Why?"],
    ["Bisakah susunannya ditebak kalau ada yang belum ditutup?", "Can the structure be known when something is not closed?"],
    [
      [["Prettier tidak bisa membaca susunan yang belum lengkap", "Prettier cannot read an incomplete structure"], ["Tutup tag-nya, simpan lagi, dan kodenya akan rapi.", "Close the tag, save again and the code will be tidied."]],
      [["Prettier hanya bekerja sekali sehari", "Prettier works only once a day"], ["Prettier berjalan setiap kali kamu menyimpan.", "Prettier runs every time you save."]],
      [["Daftar tidak bisa dirapikan", "Lists cannot be tidied"], ["Daftar bisa dirapikan, asal tag-nya lengkap.", "Lists can be tidied when their tags are complete."]],
      [["Live Server harus dihapus dulu", "Live Server must be removed first"], ["Keduanya bisa dipakai bersamaan.", "Both can be used together."]],
    ],
  ),

  ask(
    "mulai-ngoding-inspect-04",
    ["Tab yang tepat", "The right tab"],
    ["Foto donat tidak muncul di halaman. Di tab DevTools mana kamu melihat file yang gagal dimuat beserta kodenya, misalnya 404?", "The donut photo is missing from the page. Which DevTools tab shows files that failed to load with their code, such as 404?"],
    ["Foto diminta lewat jaringan.", "Photos are requested over the network."],
    [
      [["Network", "Network"], ["Tab Network mencatat setiap file yang diminta dan kode jawabannya.", "Network lists every file that was requested and the answer's code."]],
      [["Styles di Elements", "Styles in Elements"], ["Di sana kamu melihat CSS, bukan daftar file.", "That shows CSS, not a list of files."]],
      [["Halaman pengaturan browser", "The browser's settings page"], ["Pengaturan tidak mencatat file sebuah halaman.", "Settings do not record a page's files."]],
      [["Mode tampilan HP", "The phone view"], ["Mode HP hanya mengubah ukuran layar.", "Phone view only changes the screen size."]],
    ],
  ),
  gap(
    "mulai-ngoding-inspect-05",
    [
      ["Baca pesan di Console", "Read the Console message"],
      ["Console menampilkan:\n\n```text\nUncaught ReferenceError: totl is not defined        script.js:8\n```\n\nIsi jawabannya.", "The Console shows:\n\n```text\nUncaught ReferenceError: totl is not defined        script.js:8\n```\n\nFill in the answers."],
      ["Nama file dan nomor baris ada di ujung kanan, dipisah titik dua.", "The file name and line number are at the far right, with a colon between them."],
      ["Buka `script.js` baris 8, lalu periksa ejaan `totl`.", "Open `script.js` at line 8 and check the spelling of `totl`."],
    ],
    ["Nama yang tidak dikenal : [[0]]\nNama file               : [[1]]\nNomor baris             : [[2]]", "The unknown name : [[0]]\nThe file name    : [[1]]\nThe line number  : [[2]]"],
    [["totl"], ["script.js"], ["8"]],
  ),
  ask(
    "mulai-ngoding-inspect-06",
    ["Warna kembali setelah refresh", "The colour comes back"],
    ["Kamu mengubah warna judul di panel **Styles**, dan hasilnya bagus. Setelah refresh, warnanya kembali. Apa yang harus dilakukan?", "You change the title's colour in the **Styles** panel and like it. After a refresh the old colour is back. What should you do?"],
    ["Di mana kode aslinya disimpan?", "Where is the real code kept?"],
    [
      [["Menulis warnanya di file CSS atau HTML-nya", "Write the colour in the CSS or HTML file"], ["DevTools hanya mengubah yang tampil di layarmu saat itu.", "DevTools only changes what is on your screen at that moment."]],
      [["Tidak pernah me-refresh lagi", "Never refresh again"], ["Pengunjung lain tetap melihat warna yang lama.", "Other visitors still see the old colour."]],
      [["Mengubahnya di DevTools dua kali", "Change it twice in DevTools"], ["Berapa kali pun diubah, DevTools tidak menyimpan ke file.", "However often you change it, DevTools does not save to the file."]],
      [["Memasang ulang browser", "Reinstall the browser"], ["Browsernya bekerja seperti seharusnya.", "The browser works as it should."]],
    ],
  ),

  ask(
    "mulai-ngoding-coba-04",
    ["Hasilnya belum berubah", "The result has not changed"],
    ["Kamu mengganti nama di kotak **Coba Sendiri**, tapi hasilnya masih yang lama. Apa langkah berikutnya?", "You change the name in a **Try it yourself** box, but the old result is still there. What is next?"],
    ["Kode baru dikerjakan setelah kamu memintanya.", "New code runs when you ask for it."],
    [
      [["Tekan **Jalankan**", "Press **Run**"], ["Hasil berubah setelah kode dijalankan lagi.", "The result changes once the code runs again."]],
      [["Tekan **Reset**", "Press **Reset**"], ["Reset menghapus perubahanmu dan kembali ke contoh awal.", "Reset removes your change and brings back the original example."]],
      [["Tutup halamannya", "Close the page"], ["Menutup halaman tidak menjalankan kode.", "Closing the page does not run code."]],
      [["Hapus semua kodenya", "Delete all the code"], ["Tidak perlu. Kodemu sudah benar, hanya belum dijalankan.", "No need. Your code is fine, it just has not run yet."]],
    ],
  ),
  challenge(
    "mulai-ngoding-coba-05",
    "html",
    {
      starter: "<h2>Kartu Nama</h2>\n<p>Nama: Budi</p>\n",
      solution: "<h2>Kartu Nama</h2>\n<p>Nama: Siti</p>\n<p>Kota: Medan</p>\n",
      checks: [{ dom: { selector: "h2", text: "Kartu Nama" } }, { dom: { selector: "p:nth-of-type(1)", text: "Nama: Siti" } }, { dom: { selector: "p:nth-of-type(2)", text: "Kota: Medan" } }],
    },
    {
      title: "Ubah kartu nama",
      prompt: "Ganti namanya menjadi `Siti`, lalu tambahkan paragraf kedua bertulisan `Kota: Medan`.",
      hint: "Paragraf ditulis dengan `<p>...</p>`. Tiru baris yang sudah ada, lalu ganti isinya.",
      explain: "Meniru satu baris lalu mengubahnya adalah cara tercepat mempelajari kode baru.",
      tests: ["Judulnya tetap Kartu Nama", "Paragraf pertama bertulisan Nama: Siti", "Paragraf kedua bertulisan Kota: Medan"],
    },
    {
      title: "Change the name card",
      prompt: "Change the name to `Siti`, then add a second paragraph that says `Kota: Medan`. (*Kartu Nama* is name card, *Nama* is name, *Kota* is city.)",
      hint: "A paragraph is written as `<p>...</p>`. Copy the line that is there and change its text.",
      explain: "Copying a line and changing it is the fastest way to learn new code.",
      tests: ["The title is still Kartu Nama", "The first paragraph says Nama: Siti", "The second paragraph says Kota: Medan"],
    },
  ),
  ask(
    "mulai-ngoding-coba-06",
    ["Membagikan kode", "Sharing code"],
    ["Kamu ingin membagikan link Playground ke grup belajar. Apa yang harus diperiksa dulu?", "You want to share a Playground link with your study group. What do you check first?"],
    ["Siapa saja yang bisa membaca kode lewat link itu?", "Who can read the code through that link?"],
    [
      [["Tidak ada password atau data pribadi di kodenya", "There is no password or personal data in the code"], ["Siapa pun yang punya link itu bisa membaca semua isinya.", "Anyone with the link can read everything in it."]],
      [["Kodenya harus lebih dari 100 baris", "The code must be over 100 lines"], ["Tidak ada batas minimal. Contoh pendek malah lebih mudah dibantu.", "There is no minimum. Short examples are easier to help with."]],
      [["Semua anggota grup sudah memasang VS Code", "Everyone has installed VS Code"], ["Link-nya terbuka di browser mana pun.", "The link opens in any browser."]],
      [["Kodenya harus sudah sempurna", "The code must be perfect"], ["Justru kode yang bermasalah yang perlu dibagikan saat meminta bantuan.", "Code with a problem is exactly what you share when asking for help."]],
    ],
  ),
];

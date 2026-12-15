// Each pair contrasts the rubric answer with a misconception and a coaching cue.
// Keep these out of the exam. The lesson order follows SceneData.questions.
export const practice: Record<string, [string, string][]> = {
  "p1-l01": [
    [
      "Pengujian dengan niat baik meski tanpa izin",
      "White hat meminta persetujuan pemilik sistem sebelum mulai. Niat baik saja belum cukup.",
    ],
    [
      "Ya, selama tujuannya membantu.",
      "Orang yang ingin membantu tetap perlu meminta izin pemilik situs.",
    ],
    [
      "Ya, selama teman punya akun di toko itu.",
      "Teman bisa memakai akunnya. Siapa yang berwenang menyetujui pengujian sistem toko?",
    ],
    [
      "Ya, B juga aplikasi di lab yang sama.",
      "Scope adalah batas izin. Kalau izin hanya menyebut A, aplikasi B berada di luar batas itu.",
    ],
  ],
  "p1-l02": [
    [
      "Merancang tampilan aplikasi",
      "SOC memantau peringatan dan mencari tahu apakah ada insiden.",
    ],
    [
      "Mengelola semua peringatan harian SOC",
      "Pentester bekerja sesuai batas pengujian yang disepakati pemilik sistem.",
    ],
    [
      "Judul masalah dan dugaan dampak saja.",
      "Tim perbaikan perlu bukti, cara memeriksa ulang yang disetujui, dampak, dan saran.",
    ],
    [
      "Tim desain antarmuka.",
      "Cari tim yang memantau peringatan dan menangani insiden.",
    ],
  ],
  "p1-l03": [
    [
      "Insiden yang sudah terjadi",
      "Kunci yang rusak adalah kelemahan. Belum tentu ada orang yang masuk.",
    ],
    [
      "Usia sistem dan jumlah menu",
      "Pertimbangkan seberapa mungkin kejadian itu terjadi dan seberapa besar akibatnya.",
    ],
    [
      "Ya, setiap kelemahan berarti sudah terjadi insiden.",
      "Bukti kelemahan hanya menunjukkan sesuatu bisa terjadi. Cari bukti bahwa itu benar-benar terjadi.",
    ],
    [
      "Risikonya sama karena jenis kelemahannya sama.",
      "Bayangkan akibat jika daftar harga publik dan alamat pelanggan masing-masing bocor.",
    ],
  ],
  "p1-l04": [
    [
      "Integrity",
      "Kebocoran menyangkut siapa yang dapat membaca data. Integrity menyangkut perubahan data.",
    ],
    [
      "Confidentiality",
      "Saat layanan mati, yang hilang adalah kemampuan menggunakannya.",
    ],
    [
      "Integrity atau keutuhan data.",
      "Data masih utuh. Masalahnya ada pada siapa yang dapat membacanya.",
    ],
    [
      "Integrity. Cadangan menjamin aplikasi tetap aktif.",
      "Cadangan membantu memulihkan layanan. Apakah pengguna sudah bisa membuka aplikasi sekarang?",
    ],
  ],
  "p1-l05": [
    [
      "Menerjemahkan nama domain",
      "Router menghubungkan jaringan. Penerjemahan nama adalah tugas DNS.",
    ],
    [
      "Router",
      "Router mengantar paket. Aplikasi di sisi penerima yang memproses permintaan.",
    ],
    [
      "Ya, 500 menandakan nama domain tidak ditemukan.",
      "Respons HTTP 500 berasal dari server yang sudah berhasil dihubungi.",
    ],
    [
      "Ya, setiap kunjungan wajib mengulang pencarian nama.",
      "Cache menyimpan hasil pencarian yang bisa dipakai lagi selama masih berlaku.",
    ],
  ],
  "p1-l06": [
    [
      "Nama fisik permanen perangkat",
      "IP membantu jaringan menentukan alamat tujuan pengiriman paket.",
    ],
    [
      "Ya, selalu tetap",
      "Perangkat bisa memakai alamat MAC acak untuk menjaga privasi.",
    ],
    [
      "Ya, alamat MAC laptop ikut melintasi semua jaringan.",
      "MAC dipakai untuk pengiriman di satu jaringan lokal. Setiap sambungan punya alamat lokalnya sendiri.",
    ],
    [
      "Alamat router rumah.",
      "Loopback berarti koneksi kembali ke perangkat yang sedang kamu gunakan.",
    ],
  ],
  "p1-l07": [
    [
      "Menjamin latensi paling rendah",
      "TCP mengurutkan data dan mengirim ulang bagian yang hilang. Itu bisa menambah waktu.",
    ],
    [
      "Mengubah domain menjadi alamat IP",
      "Satu alamat IP dapat melayani beberapa aplikasi. Port membedakan tujuan layanan.",
    ],
    [
      "Ya, angka 443 menjamin protokol HTTPS.",
      "Nomor port adalah kebiasaan penamaan layanan. Angka saja belum membuktikan protokol.",
    ],
    [
      "UDP selalu menjamin semua data sampai berurutan.",
      "Dalam panggilan suara, menunggu suara lama bisa lebih mengganggu daripada kehilangan satu potongan.",
    ],
  ],
  "p1-l08": [
    [
      "Mengenkripsi koneksi web",
      "DNS ibarat buku alamat. Ia mencari catatan berdasarkan nama.",
    ],
    [
      "IPv4",
      "Record A berisi alamat IPv4. AAAA dipakai untuk versi IP yang lebih baru.",
    ],
    ["IPv4.", "Ingat pasangannya. A untuk IPv4, AAAA untuk IPv6."],
    [
      "Ya, nama yang ditemukan pasti punya sertifikat valid.",
      "Menemukan alamat dan memvalidasi sertifikat adalah dua tahap berbeda.",
    ],
  ],
  "p1-l09": [
    [
      "Server",
      "Pihak yang meminta halaman memulai percakapan. Server mengirim respons.",
    ],
    [
      "Alamat perangkat",
      "Protokol menyepakati cara pesan ditulis dan dipahami kedua pihak.",
    ],
    [
      "Ya, hanya browser yang bisa mengirim permintaan HTTP.",
      "Aplikasi HP juga bisa meminta data dari server tanpa membuka browser.",
    ],
    [
      "Browser melalui tampilan tombol.",
      "Server perlu memeriksa identitas peminta dan haknya atas data tersebut.",
    ],
  ],
  "p1-l10": [
    [
      "Menampilkan isi direktori",
      "Bayangkan pertanyaan ‘sekarang aku ada di folder mana?’",
    ],
    [
      "Menyimpan hasil ke berkas",
      "Pipe menghubungkan keluaran perintah pertama ke masukan perintah kedua.",
    ],
    [
      "Menjalankan keduanya tanpa meneruskan data.",
      "Lihat arah aliran teks dari program pencetak ke program penghitung.",
    ],
    [
      "pwd menampilkan isi folder. ls menunjukkan lokasi aktif.",
      "pwd menjawab ‘di mana’, sedangkan ls menjawab ‘ada apa di sini’.",
    ],
  ],
  "p1-l11": [
    [
      "Ya",
      "Ping dan web memakai protokol berbeda. Salah satunya bisa tetap merespons.",
    ],
    [
      "Mengunduh seluruh isi halaman",
      "Huruf I besar meminta metadata lewat HEAD. Isi halaman tidak ikut ditampilkan.",
    ],
    [
      "Ya, hasil ping membatalkan respons HTTP.",
      "HTTP 200 menunjukkan web merespons meski ping tidak dijawab.",
    ],
    [
      "pwd.",
      "Pilih alat pencarian DNS. pwd hanya memberi tahu lokasi folder aktif.",
    ],
  ],
  "p2-l01": [
    [
      "Hanya status tanpa isi respons",
      "Opsi i kecil menyertakan header bersama isi respons.",
    ],
    ["POST", "Permintaan biasa tanpa data mengambil sumber daya."],
    [
      "-i menunjukkan detail koneksi. -v hanya menampilkan isi halaman.",
      "Ingat i untuk include dan v untuk verbose atau lebih rinci.",
    ],
    [
      "HEAD.",
      "Tanpa opsi khusus, permintaan biasa juga mengambil isi respons.",
    ],
  ],
  "p2-l02": [
    [
      "Ya",
      "Browser menggunakan bagian setelah tanda pagar untuk menuju bagian halaman.",
    ],
    [
      "Menentukan posisi gulir di halaman",
      "Bagian setelah tanda tanya membawa parameter. Tanda pagar menunjuk bagian halaman.",
    ],
    [
      "Ya, seluruh URL selalu masuk ke server.",
      "Browser menangani bagian #top secara lokal.",
    ],
    [
      "Ya, hanya pemegang kunci yang bisa membacanya.",
      "Mengubah cara menulis karakter tidak membutuhkan kunci rahasia.",
    ],
  ],
  "p2-l03": [
    [
      "PUT memperbarui sebagian, PATCH mengganti seluruhnya",
      "Patch berarti tambalan. Bayangkan hanya satu bagian yang diperbaiki.",
    ],
    [
      "Ya",
      "Metode HTTP memberi tahu maksud permintaan. TLS melindungi data saat dikirim.",
    ],
    [
      "Ya, hilangnya tombol sudah membatasi izin.",
      "Tampilan hanya mengatur apa yang terlihat. Keputusan izin ada di server.",
    ],
    [
      "Ya, karena password tidak tampak di URL.",
      "Isi pesan tetap perlu perlindungan selama perjalanan melalui jaringan.",
    ],
  ],
  "p2-l04": [
    [
      "Halaman tidak ditemukan",
      "403 berarti server menolak akses. 404 berarti tidak ditemukan.",
    ],
    [
      "Ya",
      "200 menyatakan permintaan berhasil diproses. Peran pengguna perlu bukti tersendiri.",
    ],
    [
      "401 pada skenario ini.",
      "Identitas sudah diketahui. Masalahnya ada pada hak membuka halaman.",
    ],
    [
      "Ya, status sukses menjamin data tersimpan.",
      "Baca isi respons dan lihat apakah kondisi data sesuai perubahan yang diharapkan.",
    ],
  ],
  "p2-l05": [
    [
      "Mengganti metode HTTP",
      "H merujuk ke header atau informasi tambahan pada pesan.",
    ],
    ["Ya", "Nilai ini berasal dari aplikasi peminta dan bisa berubah."],
    [
      "Karena User-Agent hanya terlihat oleh browser.",
      "Server menerima keterangan dari client. Keterangan itu belum membuktikan izin.",
    ],
    [
      "Accept menjelaskan isi saat ini. Content-Type meminta format balasan.",
      "Accept menyatakan format yang ingin diterima. Content-Type menjelaskan isi yang sudah dikirim.",
    ],
  ],
  "p2-l06": [
    [
      "Semua data setelah disimpan",
      "TLS melindungi jalur komunikasi di antara dua pihak.",
    ],
    [
      "Ya",
      "Koneksi terenkripsi tetap dapat membawa hasil dari logika aplikasi yang keliru.",
    ],
    [
      "Ya, enkripsi menentukan pengguna mana yang berhak.",
      "TLS menjaga pesan dalam perjalanan. Aplikasi yang memutuskan izin.",
    ],
    [
      "Tetap lanjut karena halaman masih terbuka.",
      "Peringatan sertifikat berarti identitas tujuan belum dapat dipastikan.",
    ],
  ],
  "p2-l07": [
    [
      "Browser",
      "Server meminta browser menyimpan cookie melalui header respons.",
    ],
    [
      "Mencegah seluruh pengiriman cookie",
      "HttpOnly membatasi pembacaan lewat skrip di halaman.",
    ],
    [
      "Cookie meminta penyimpanan. Set-Cookie mengirim nilai kembali ke server.",
      "Bayangkan respons pertama menyetel cookie, lalu permintaan berikutnya membawanya kembali.",
    ],
    [
      "Ya, semua pengiriman cookie diblokir.",
      "Akses melalui JavaScript dan pengiriman otomatis oleh browser adalah dua hal berbeda.",
    ],
  ],
  "p2-l08": [
    [
      "Sesi langsung kedaluwarsa",
      "Kebocoran tidak otomatis membatalkan sesi yang masih berlaku.",
    ],
    [
      "Nama halaman login",
      "Bearer menjelaskan cara token dipakai sebagai tanda akses.",
    ],
    [
      "Karena setiap token selalu berisi password asli.",
      "Token aktif bisa mewakili sesi pengguna meski tidak memuat password.",
    ],
    [
      "Karena standar Bearer mewajibkan nama halaman itu.",
      "Pengembang memilih nama rute. Aturan autentikasi mengatur cara membuktikan akses.",
    ],
  ],
  "p2-l09": [
    [
      "Hak akses versus identitas",
      "Autentikasi menjawab ‘siapa kamu’, otorisasi menjawab ‘apa yang boleh kamu lakukan’.",
    ],
    ["Ya", "Server memeriksa izin berdasarkan data tepercaya miliknya."],
    [
      "Karena setiap nilai role otomatis diterima setelah login.",
      "Pisahkan klaim yang dikirim pengguna dari keputusan izin yang dibuat server.",
    ],
    [
      "Authentication atau verifikasi identitas.",
      "Pengguna sudah dikenali. Yang perlu diperiksa adalah haknya atas data orang lain.",
    ],
  ],
  "p2-l10": [
    [
      "Ya",
      "Echo hanya mengulang masukan. Apakah ada tindakan admin yang benar-benar diizinkan?",
    ],
    [
      "Teks role yang sama di respons",
      "Cari perbedaan yang terkonfirmasi pada akses atau keadaan data.",
    ],
    [
      "Server sudah memberikan hak admin.",
      "Kolom args menampilkan masukan yang diterima. Itu belum menunjukkan keputusan izin.",
    ],
    [
      "Salinan parameter yang sama di dua respons.",
      "Bukti harus menunjukkan keputusan atau perubahan yang benar-benar terjadi di dalam batas lab.",
    ],
  ],
  "p3-l01": [
    [
      "Ya, akses publik otomatis berarti izin uji.",
      "Membaca halaman publik dan mendapat izin menguji sistem adalah dua kegiatan berbeda.",
    ],
    [
      "Ya, asal situsnya punya tampilan serupa.",
      "Persetujuan untuk satu lab hanya berlaku di lab itu. Gunakan rekaman offline saat lab mati.",
    ],
    [
      "Ya, port yang sama menjamin layanan yang sama.",
      "Layanan bisa berubah. Berhenti jika identitas lab belum jelas.",
    ],
  ],
  "p3-l02": [
    [
      "Ya, riwayat ikut berhenti.",
      "Menahan pesan dan mencatat pesan punya fungsi terpisah.",
    ],
    [
      "Warna tema aplikasi.",
      "Periksa apakah pesan masih menunggu di antrean sebelum menyimpulkan server gagal.",
    ],
    [
      "Ya, setiap catatan harus punya pesan tertunda.",
      "Pesan yang sudah diteruskan dapat tetap muncul di riwayat.",
    ],
  ],
  "p3-l03": [
    [
      "Mengubah semua status yang tampil menjadi 4xx.",
      "Filter hanya memilih baris yang terlihat dari catatan yang ada.",
    ],
    [
      "Ya, status yang sama berarti hasil identik.",
      "Dua respons sukses bisa membawa isi dan dampak berbeda.",
    ],
    [
      "Ya, filter ikut menghapus data server.",
      "Menyaring daftar di layar tidak mengubah kejadian yang sudah tercatat.",
    ],
  ],
  "p3-l04": [
    [
      "Agar semua percobaan menghasilkan respons identik.",
      "Jika dua hal diubah sekaligus, apa yang menyebabkan selisih hasil?",
    ],
    [
      "Ya, teks admin selalu berarti izin berubah.",
      "Bedakan salinan masukan dengan keputusan akses yang terverifikasi.",
    ],
    [
      "Status pengguna berubah menjadi admin.",
      "Kondisi akun tetap guest. Yang berubah hanya teks yang ditampilkan.",
    ],
  ],
  "p3-l05": [
    [
      "Ya, nama sama menjamin pemrosesan sama.",
      "Query dan body berasal dari bagian pesan berbeda. Aplikasi menentukan cara membacanya.",
    ],
    [
      "Di URL, untuk menentukan alamat server.",
      "Content-Type adalah metadata yang membantu penerima memahami isi pesan.",
    ],
    [
      "Nilai di query selalu menang.",
      "Urutan prioritas ditentukan oleh implementasi aplikasi.",
    ],
  ],
  "p3-l06": [
    [
      "Ya, Base64 memerlukan kunci rahasia.",
      "Base64 hanya mengganti bentuk penulisan data dan bisa dibaca kembali tanpa kunci.",
    ],
    [
      "Karena browser menghapus spasi tanpa menyimpan nilainya.",
      "Dalam URL, %20 adalah cara menuliskan karakter spasi.",
    ],
    [
      "Ya, tanda tangan membuat semua isi tidak terbaca.",
      "Tanda tangan membantu memeriksa keaslian. Kerahasiaan adalah tujuan enkripsi.",
    ],
  ],
  "p3-l07": [
    [
      "Ya, semua perbedaan berarti celah.",
      "Nomor pelacakan memang dapat berbeda untuk setiap permintaan.",
    ],
    [
      "Nama akun di penyimpanan pasti ikut berubah.",
      "Catat apa yang terlihat. Teks yang dipantulkan belum membuktikan perubahan data tersimpan.",
    ],
    [
      "Ya, ID seharusnya selalu sama.",
      "ID membedakan permintaan. Cari bukti dampak sebelum menarik kesimpulan keamanan.",
    ],
  ],
  "p3-l08": [
    ["Satu.", "Hitung satu respons untuk masing-masing dari tiga buah."],
    [
      "Karena status 200 berarti server gagal.",
      "Status sukses hanya menjelaskan pemrosesan permintaan. Apa dampak yang benar-benar terlihat?",
    ],
    [
      "Semua buah menunjukkan pelanggaran izin.",
      "Ketiga baris hanya memperlihatkan masukan yang dikembalikan.",
    ],
  ],
  "p3-l09": [
    [
      "Ya, semua layanan aktif memiliki celah yang terbukti.",
      "Status terbuka hanya menunjukkan ada layanan yang menerima koneksi.",
    ],
    [
      "Semua alamat jaringan berubah saat lab berhenti.",
      "Perhatikan layanan yang sebelumnya menunggu koneksi. Apa yang terjadi saat layanan itu berhenti?",
    ],
    [
      "Ya, status open sudah membuktikan dampak.",
      "Ketersediaan layanan bisa sesuai rancangan. Temuan memerlukan bukti masalah.",
    ],
  ],
  "p3-l10": [
    [
      "Setiap paket pasti berisi satu permintaan utuh.",
      "Satu pesan besar dapat dibawa dalam beberapa bagian jaringan.",
    ],
    [
      "Ya, paket lain terhapus permanen.",
      "Display berarti tampilan. Data asli tetap ada.",
    ],
    [
      "Ya, jumlah paket selalu sama dengan jumlah pesan.",
      "Dua potongan bisa menjadi bagian dari satu pesan yang sama.",
    ],
  ],
  "p3-l11": [
    [
      "Daftar bookmark browser.",
      "Kolom Initiator di panel Network menunjukkan asal permintaan jika informasinya tersedia.",
    ],
    [
      "Bandingkan nama tab browser saja.",
      "Cari metadata pada header kedua respons dan lihat bidang yang berbeda.",
    ],
    [
      "Riwayat unduhan browser.",
      "Initiator berarti pemicu. Cari informasi ini di catatan jaringan browser.",
    ],
  ],
  "p3-l12": [
    [
      "Perubahan izin sudah terkonfirmasi.",
      "Echo hanya menampilkan kembali data yang diterima. Periksa apa yang sungguh berubah.",
    ],
    [
      "Catat hasil pertama saja sebagai temuan pasti.",
      "Pembaca perlu mengetahui kondisi, perbedaan antarpercobaan, dan apa yang masih belum pasti.",
    ],
    [
      "Ya, cukup gunakan hasil yang paling mencolok.",
      "Hasil yang belum konsisten harus diberi catatan ketidakpastian.",
    ],
  ],
  "p4-l01": [
    [
      "Karena login hanya menentukan tampilan halaman.",
      "Login mengenali pengguna. Setiap tindakan tetap membutuhkan pemeriksaan hak atas data yang dituju.",
    ],
    [
      "Masalah tampilan saja karena tombol sudah hilang.",
      "Menyembunyikan tombol mengubah tampilan. Server tetap bertanggung jawab atas keputusan akses.",
    ],
  ],
  "p4-l02": [
    [
      "Semua parameter otomatis menjadi terenkripsi.",
      "Parameter memisahkan nilai data dari struktur perintah SQL.",
    ],
    [
      "Ya, semua teks query otomatis aman saat memakai ORM.",
      "ORM masih dapat menerima query mentah. Cara membentuk query tetap penting.",
    ],
  ],
  "p4-l03": [
    [
      "Karena semua bagian halaman dibaca dengan aturan identik.",
      "Browser membaca teks HTML, atribut, dan JavaScript dengan aturan masing-masing.",
    ],
    [
      "Ya, CSP membuat seluruh output aman.",
      "CSP membatasi sumber yang diizinkan. Data tetap perlu ditampilkan sesuai konteks.",
    ],
  ],
  "p4-l04": [
    [
      "Ya, semua pesan lintas origin pasti tertahan.",
      "Browser dapat mengirim pesan walau skrip tidak diizinkan membaca balasannya.",
    ],
    [
      "Agar ukuran respons lebih kecil.",
      "Token berguna jika pihak yang menerima tindakan memeriksa apakah permintaan mengikuti alur sah.",
    ],
  ],
  "p4-l05": [
    [
      "Agar alamat email berubah otomatis.",
      "Masa berlaku membatasi lamanya tautan reset bisa dipakai.",
    ],
    [
      "Sesi lama tetap berfungsi sampai login berikutnya.",
      "Logout harus mengakhiri kemampuan memakai sesi sesuai mekanisme pencabutan.",
    ],
  ],
  "p4-l06": [
    [
      "Karena awalan teks selalu sama dengan lokasi akhir.",
      "Bandingkan lokasi file yang sebenarnya dengan direktori yang diizinkan.",
    ],
    [
      "Menerima semua lokasi asalkan nama file pendek.",
      "Server bisa memetakan pilihan terbatas ke berkas yang memang boleh digunakan.",
    ],
  ],
  "p4-l07": [
    [
      "Ya, ekstensi selalu mengikuti isi file.",
      "Mengganti nama file tidak mengubah isinya. Periksa isi dan aturan unggahan.",
    ],
    [
      "Agar semua file otomatis menjadi lebih kecil.",
      "Berkas unggahan seharusnya diperlakukan sebagai data saat disimpan.",
    ],
  ],
  "p4-l08": [
    [
      "Karena ukuran semua input menjadi terbatas.",
      "Tanpa shell, teks data tidak dibaca sebagai bagian dari bahasa perintah shell.",
    ],
    [
      "Gunakan API pengaturan warna layar.",
      "Ukuran adalah metadata berkas. Cari fungsi sistem berkas yang membacanya langsung.",
    ],
  ],
  "p4-l09": [
    [
      "Karena redirect selalu mempertahankan tujuan yang sama.",
      "Pengalihan bisa membawa permintaan ke tujuan baru yang juga perlu diperiksa.",
    ],
    [
      "Mengubah font dokumen XML.",
      "Batasi kemampuan parser memuat sumber eksternal yang tidak diperlukan.",
    ],
  ],
  "p4-l10": [
    [
      "Ya, isi yang terbaca pasti asli.",
      "Membaca isi, memeriksa tanda tangan, dan memeriksa klaim punya fungsi berbeda.",
    ],
    [
      "Ya, OAuth sendiri selalu membuktikan identitas pengguna.",
      "OAuth mengatur delegasi akses. Lapisan OpenID Connect memberi informasi identitas.",
    ],
  ],
  "p4-l11": [
    [
      "Karena format yang benar selalu membuktikan identitas.",
      "Struktur pesan bisa benar walaupun pengirim tidak berhak melakukan tindakannya.",
    ],
    [
      "Terima setiap field selama tipe datanya cocok.",
      "Server perlu membatasi bidang yang boleh diubah sesuai hak pengguna.",
    ],
  ],
  "p4-l12": [
    [
      "Karena semua angka pasti sesuai aturan bisnis.",
      "Angka bisa bertipe benar tetapi melanggar batas saldo atau urutan transaksi.",
    ],
    [
      "Menyimpan bagian awal walaupun sisanya gagal.",
      "Bayangkan transfer saldo. Pengurangan dan penambahan harus berhasil bersama atau dibatalkan bersama.",
    ],
  ],
  "p5-l01": [
    [
      "Menjamin semua pengujian akan lulus.",
      "Kondisi awal memberi titik pembanding untuk menilai perubahan.",
    ],
    [
      "Lanjutkan semua bagian berdasarkan asumsi awal.",
      "Batas baru perlu dikonfirmasi sebelum pekerjaan terkait dilanjutkan.",
    ],
  ],
  "p5-l02": [
    [
      "Karena setiap aset terdaftar otomatis aman.",
      "Daftar aset menjawab apa yang ada. Untuk menyatakan kelemahan, perlu bukti lain.",
    ],
    [
      "Anggap semua endpoint terkait otomatis disetujui.",
      "Catat keberadaannya dan tunggu persetujuan sebelum memasukkannya dalam pekerjaan.",
    ],
  ],
  "p5-l03": [
    [
      "Ya, status 500 hanya punya satu penyebab.",
      "500 adalah kegagalan umum. Kode ini belum menjelaskan penyebab khusus.",
    ],
    [
      "Simpan seluruh data tanpa penyamaran.",
      "Pertahankan bukti seperlunya dan samarkan informasi pribadi atau rahasia.",
    ],
  ],
  "p5-l04": [
    [
      "Agar perilaku aktual selalu dianggap benar.",
      "Tuliskan dulu apa yang semestinya terjadi. Lalu bandingkan dengan hasil yang diamati.",
    ],
    [
      "Sebut sebagai temuan yang sudah pasti.",
      "Bedakan dugaan dari hasil yang telah dikonfirmasi. Jelaskan batas bukti yang ada.",
    ],
  ],
  "p5-l05": [
    [
      "Supaya semua pengguna akhirnya ditolak.",
      "Perbaikan yang memblokir semua orang juga merugikan pengguna yang berhak.",
    ],
    [
      "Pass karena belum terlihat kesalahan.",
      "Tanpa pelaksanaan tes, belum ada hasil yang dapat dinilai.",
    ],
  ],
  "p6-l01": [
    [
      "Karena token selalu membuat gambar terlalu besar.",
      "Token aktif dapat memberi akses. Gunakan contoh fiktif di materi publik.",
    ],
    [
      "Sebut sebagai audit pelanggan nyata.",
      "Pembaca perlu tahu bahwa latihan dilakukan di lingkungan simulasi.",
    ],
  ],
  "p6-l02": [
    [
      "Izin tindakan versus identitas.",
      "Urutkan dua pertanyaan ini. Siapa penggunanya? Apa yang boleh ia lakukan?",
    ],
    [
      "401 berarti akses ditolak karena hak kurang. 403 selalu berarti belum login.",
      "401 berkaitan dengan kredensial yang valid. 403 berarti server menolak memenuhi permintaan.",
    ],
  ],
  "p6-l03": [
    [
      "Ya, selama domain bisa dibuka siapa saja.",
      "Batas pengujian ditentukan oleh aturan program yang berlaku.",
    ],
    [
      "Lanjutkan dulu dan tanyakan setelah selesai.",
      "Jika izin belum jelas, tunggu penjelasan dari pihak yang berwenang.",
    ],
  ],
  "p6-l04": [
    [
      "Teks nama peran muncul di halaman.",
      "Bandingkan hak yang ditetapkan dengan akses aktual yang terkonfirmasi dalam catatan lab.",
    ],
    [
      "Tulis dampak nyata sebagai fakta yang sudah terbukti.",
      "Pisahkan hasil yang benar-benar terlihat di simulator dari dampak yang masih berupa dugaan.",
    ],
  ],
};

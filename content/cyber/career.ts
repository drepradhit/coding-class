import { lab, quiz } from "./lab";

const b = "sesi=7f3a-budi";

export const career = [
  // Assessment and reporting
  lab(
    "p5-l01",
    {
      title: ["Siapkan ruang kerja assessment", "Set up an assessment workspace"],
      prompt: ["Sebuah toko memintamu menguji webnya. Baca izinnya, siapkan folder kerja, dan tulis pertanyaan ujinya sebelum menyentuh target.", "A shop asks you to test its site. Read the permission, prepare a workspace and write the test question before touching the target."],
      hint: ["Baca dulu, siapkan tempat, baru bekerja.", "Read first, prepare the place, then work."],
      explain: ["Dengan urutan ini, setiap request yang kamu kirim punya alasan, dan setiap bukti punya tempat.", "In this order, every request you send has a reason and every piece of evidence has a place."],
    },
    [
      [["Baca `izin.txt`. Catat web mana yang boleh, dan apa yang dilarang.", "Read `izin.txt` (*permission*). Note which site is allowed and what is forbidden."], [{ saw: "Dilarang" }], [["Lihat isi file itu.", "Look at the file."], ["Pakai `cat`.", "Use `cat`."], ["Bentuknya `cat nama-file`.", "The form is `cat file-name`."]], "cat izin.txt"],
      [["Buat folder `assessment/bukti` sekaligus dalam satu perintah.", "Create the folder `assessment/bukti` (*evidence*) in one command."], [{ dir: "assessment/bukti" }], [["Folder di dalam folder yang belum ada.", "A folder inside a folder that does not exist yet."], ["Pakai `mkdir -p`.", "Use `mkdir -p`."], ["Contoh: `mkdir -p proyek/gambar`.", "Example: `mkdir -p project/images`."]], "mkdir -p assessment/bukti"],
      [["Salin `izin.txt` ke dalam `assessment` supaya batasnya selalu dekat.", "Copy `izin.txt` into `assessment` so the limits stay close."], [{ file: "assessment/izin.txt" }], [["Salin, jangan pindahkan.", "Copy, do not move."], ["Pakai `cp`.", "Use `cp`."], ["Bentuknya `cp file folder`.", "The form is `cp file folder`."]], "cp izin.txt assessment"],
      [["Tulis `Uji: apakah Budi bisa membaca pesanan Siti?` ke `assessment/rencana.txt`.", "Write `Uji: apakah Budi bisa membaca pesanan Siti?` (*Test: can Budi read Siti's order?*) to `assessment/rencana.txt`."], [{ file: "assessment/rencana.txt", has: "Uji: apakah Budi bisa membaca pesanan Siti?" }], [["Tulis teks ke file baru.", "Write text to a new file."], ["Pakai `echo \"...\" > file`.", "Use `echo \"...\" > file`."], ["Contoh: `echo \"Uji: logout\" > catatan.txt`.", "Example: `echo \"Uji: logout\" > notes.txt`."]], 'echo "Uji: apakah Budi bisa membaca pesanan Siti?" > assessment/rencana.txt'],
      [["Simpan baseline: request `http://toko.lab/pesanan/1001` dengan cookie `sesi=7f3a-budi`, lengkap dengan status, ke `assessment/bukti/baseline.txt`.", "Save a baseline: request `http://toko.lab/pesanan/1001` with the cookie `sesi=7f3a-budi`, status included, to `assessment/bukti/baseline.txt`."], [{ file: "assessment/bukti/baseline.txt", has: "200 OK" }, { file: "assessment/bukti/baseline.txt", has: "Pemilik: budi" }], [["Pesanan 1001 memang milik Budi.", "Order 1001 really is Budi's."], ["Pakai `-i`, `-b`, dan `>`.", "Use `-i`, `-b` and `>`."], ["Bentuknya `curl -i -b \"cookie\" alamat > file`.", "The form is `curl -i -b \"cookie\" address > file`."]], `curl -i -b "${b}" http://toko.lab/pesanan/1001 > assessment/bukti/baseline.txt`],
    ],
    { "izin.txt": "Klien: Toko Lab\nBoleh diuji: toko.lab\nAkun uji: budi, siti\nDilarang: aman.lab, request massal, mengubah data pelanggan\nKontak darurat: keamanan@toko.lab\n" },
  ),
  quiz("p5-l01", { title: ["Menemukan sesuatu di luar scope", "Finding something out of scope"], prompt: ["Saat menguji `toko.lab`, kamu melihat tautan ke `gudang.lab` yang tampak lemah. Web itu tidak disebut di izin. Apa yang kamu lakukan?", "While testing `toko.lab` you see a link to `gudang.lab`, which looks weak. The permission does not mention it. What do you do?"], hint: ["Izin hanya berlaku untuk yang tertulis.", "Permission covers only what is written."] }, [
    [["Berhenti di situ, catat, dan tanyakan ke klien", "Stop there, note it and ask the client"], ["Betul. Klien bisa menambah scope secara tertulis.", "Right. The client can extend the scope in writing."]],
    [["Uji sebentar supaya laporannya lebih lengkap", "Test it briefly to make the report fuller"], ["Itu akses tanpa izin, walau niatnya baik.", "That is access without permission, however good the intent."]],
    [["Uji hanya dengan request GET", "Test it with GET requests only"], ["Method-nya tidak mengubah soal izin.", "The method does not change the question of permission."]],
    [["Abaikan dan tidak memberi tahu siapa pun", "Ignore it and tell nobody"], ["Klien perlu tahu supaya bisa memutuskan.", "The client needs to know so they can decide."]],
  ]),

  lab(
    "p5-l02",
    {
      title: ["Buat inventaris dan temukan bedanya", "Build an inventory and find the difference"],
      prompt: ["Klien memberi daftar web di `aset.txt`. Kumpulkan alamat dan layanannya, lalu bandingkan dengan catatan mereka.", "The client gives you a list of sites in `aset.txt`. Collect their addresses and services, then compare with the client's notes."],
      hint: ["Hanya periksa yang bertanda `boleh`.", "Only check those marked `boleh` (*allowed*)."],
      explain: ["Inventaris yang dicek ulang memperlihatkan apa yang berubah. Di sini, catatan klien tertinggal satu versi.", "A re-checked inventory shows what changed. Here the client's notes are one version behind."],
    },
    [
      [["Tampilkan hanya aset yang boleh diuji dari `aset.txt`.", "Show only the assets that may be tested from `aset.txt`."], [{ saw: "aman.lab boleh" }], [["Saring barisnya.", "Filter the lines."], ["Pakai `grep` dengan kata `boleh`.", "Use `grep` with the word `boleh`."], ["Bentuknya `grep kata file`.", "The form is `grep word file`."]], "grep boleh aset.txt"],
      [["Cari alamat IP `toko.lab` dan `aman.lab` dengan `dig +short`.", "Find the IP addresses of `toko.lab` and `aman.lab` with `dig +short`."], [{ saw: "10.10.0.5" }, { saw: "10.10.0.6" }], [["Dua perintah, satu untuk tiap nama.", "Two commands, one per name."], ["Bisa disambung dengan `&&`.", "You can join them with `&&`."], ["Bentuknya `dig +short nama`.", "The form is `dig +short name`."]], "dig +short toko.lab && dig +short aman.lab"],
      [["Cek layanan dan versinya, simpan ke `sekarang.txt`: `toko.lab` lebih dulu, lalu tambahkan `aman.lab`.", "Check services and versions and save to `sekarang.txt` (*now*): `toko.lab` first, then append `aman.lab`."], [{ file: "sekarang.txt", has: "TokoLab 1.4" }, { file: "sekarang.txt", has: "TokoLab 2.0" }], [["Yang kedua harus ditambahkan, bukan menimpa.", "The second must be added, not overwrite."], ["Pakai `nmap -sV`, lalu `>` dan `>>`.", "Use `nmap -sV`, then `>` and `>>`."], ["Contoh: `nmap -sV a.lab > x.txt && nmap -sV b.lab >> x.txt`.", "Example: `nmap -sV a.lab > x.txt && nmap -sV b.lab >> x.txt`."]], "nmap -sV toko.lab > sekarang.txt && nmap -sV aman.lab >> sekarang.txt"],
      [["Tampilkan baris port 80 dari `sekarang.txt` dan dari catatan klien, `catatan.txt`. Versi mana yang berbeda?", "Show the port 80 lines from `sekarang.txt` and from the client's `catatan.txt`. Which version differs?"], [{ saw: "TokoLab 1.4" }, { saw: "TokoLab 1.3" }], [["Cari teks yang sama di dua file.", "Look for the same text in two files."], ["`grep` bisa menerima dua nama file.", "`grep` accepts two file names."], ["Contoh: `grep \"443/tcp\" a.txt b.txt`. Ganti port dan nama filenya.", "Example: `grep \"443/tcp\" a.txt b.txt`. Change the port and file names."]], 'grep "80/tcp" sekarang.txt catatan.txt'],
    ],
    {
      "aset.txt": "toko.lab boleh\naman.lab boleh\nkedaluwarsa.lab tidak (milik vendor)\n",
      "catatan.txt": "toko.lab  80/tcp http TokoLab 1.3\naman.lab  80/tcp http TokoLab 2.0\n",
    },
  ),
  quiz("p5-l02", { title: ["Aset yang tidak ada di daftar", "An asset missing from the list"], prompt: ["Kamu menemukan server yang jelas milik klien, tapi tidak ada di inventaris mereka. Apa yang paling berguna untuk dilaporkan?", "You find a server that clearly belongs to the client but is missing from their inventory. What is most useful to report?"], hint: ["Apa yang dibutuhkan supaya seseorang bisa bertindak?", "What does someone need in order to act?"] }, [
    [["Alamatnya, layanannya, bukti kepemilikannya, dan pertanyaan siapa penanggung jawabnya", "Its address, services, proof of ownership and the question of who is responsible"], ["Betul. Server tanpa penanggung jawab biasanya juga tidak diperbarui.", "Right. A server nobody owns usually is not updated either."]],
    [["Hanya bahwa ada server tidak dikenal", "Only that an unknown server exists"], ["Klien tidak tahu harus mulai dari mana.", "The client would not know where to start."]],
    [["Hasil uji lengkap terhadap server itu", "Full test results for that server"], ["Belum ada izin untuk mengujinya.", "There is no permission to test it yet."]],
    [["Tidak perlu dilaporkan karena bukan celah", "Nothing, since it is not a weakness"], ["Aset yang terlupakan sering menjadi pintu masuk.", "Forgotten assets are often the way in."]],
  ]),

  lab(
    "p5-l03",
    {
      title: ["Bukti yang cukup, tanpa data berlebih", "Enough evidence, no extra data"],
      prompt: ["Kumpulkan bukti bahwa Budi bisa membaca pesanan Siti, lalu buang data pribadi sebelum dimasukkan ke laporan.", "Collect evidence that Budi can read Siti's order, then remove personal data before it goes in a report."],
      hint: ["`grep -v` menampilkan semua baris **kecuali** yang cocok.", "`grep -v` prints every line **except** those that match."],
      explain: ["Status dan nama pemilik sudah membuktikan celahnya. Alamat dan telepon Siti tidak menambah bukti, hanya menambah risiko.", "The status and owner prove the weakness. Siti's address and phone add no proof, only risk."],
    },
    [
      [["Simpan response lengkap pesanan 1002 di `toko.lab` dengan cookie `sesi=7f3a-budi` ke `mentah.txt`.", "Save the full response for order 1002 on `toko.lab` with the cookie `sesi=7f3a-budi` to `mentah.txt` (*raw*)."], [{ file: "mentah.txt", has: "200 OK" }, { file: "mentah.txt", has: "Pemilik: siti" }], [["Status harus ikut tersimpan.", "The status must be saved too."], ["Pakai `-i`, `-b`, dan `>`.", "Use `-i`, `-b` and `>`."], ["Path-nya `/pesanan/1002`.", "The path is `/pesanan/1002`."]], `curl -i -b "${b}" http://toko.lab/pesanan/1002 > mentah.txt`],
      [["Buat `bukti.txt` dari `mentah.txt` tanpa baris yang memuat `Alamat`.", "Make `bukti.txt` from `mentah.txt` without the line containing `Alamat` (*address*)."], [{ file: "bukti.txt", has: "Pemilik: siti" }, { file: "bukti.txt", has: "200 OK" }], [["Buang satu baris, simpan sisanya.", "Drop one line, keep the rest."], ["Pakai `grep -v`, lalu `>`.", "Use `grep -v`, then `>`."], ["Contoh: `grep -v Server mentah.txt > x.txt`.", "Example: `grep -v Server mentah.txt > x.txt`."]], "grep -v Alamat mentah.txt > bukti.txt"],
      [["Pastikan tidak ada nomor telepon tersisa: hitung baris yang memuat `0800` di `bukti.txt`. Hasilnya harus `0`.", "Make sure no phone number remains: count the lines containing `0800` in `bukti.txt`. It must be `0`."], [{ ran: "grep" }, { saw: "0" }], [["Hitung, jangan hanya dilihat.", "Count instead of eyeballing."], ["Pakai `grep -c`.", "Use `grep -c`."], ["Bentuknya `grep -c teks file`.", "The form is `grep -c text file`."]], "grep -c 0800 bukti.txt"],
      [["Hapus `mentah.txt` karena memuat data pribadi yang tidak dibutuhkan lagi.", "Delete `mentah.txt`, since it holds personal data you no longer need."], [{ missing: "mentah.txt" }, { file: "bukti.txt", has: "Pemilik: siti" }], [["Hapus file mentahnya, bukan buktinya.", "Delete the raw file, not the evidence."], ["Pakai `rm`.", "Use `rm`."], ["Bentuknya `rm nama-file`.", "The form is `rm file-name`."]], "rm mentah.txt"],
    ],
  ),
  quiz("p5-l03", { title: ["Menilai tingkat bahaya", "Judging severity"], prompt: ["Dua temuan: (A) versi server terlihat di header, (B) setiap pelanggan bisa membaca alamat pelanggan lain. Mana yang didahulukan?", "Two findings: (A) the server version shows in a header, (B) every customer can read other customers' addresses. Which comes first?"], hint: ["Bandingkan dampak nyatanya.", "Compare the real impact."] }, [
    [["B, karena dampaknya langsung dan mudah dilakukan", "B, because the impact is direct and it is easy to do"], ["Betul. Tingkat bahaya datang dari dampak dan kemudahannya.", "Right. Severity comes from impact and ease."]],
    [["A, karena ditemukan lebih dulu", "A, because it was found first"], ["Urutan penemuan tidak menentukan prioritas.", "Order of discovery does not set priority."]],
    [["Sama saja, keduanya celah", "Equal, both are weaknesses"], ["Dampaknya jauh berbeda.", "Their impact is very different."]],
    [["A, karena lebih teknis", "A, because it is more technical"], ["Tingkat teknis bukan ukuran bahaya.", "Technical depth is not a measure of danger."]],
  ]),

  lab(
    "p5-l04",
    {
      title: ["Tulis laporan yang bisa ditindaklanjuti", "Write a report people can act on"],
      prompt: ["Susun `laporan.md` baris demi baris. Buktinya sudah ada di `bukti.txt`.", "Build `laporan.md` (*report*) line by line. The evidence is already in `bukti.txt`."],
      hint: ["`>` membuat file baru, `>>` menambahkan ke bawahnya.", "`>` creates a new file, `>>` adds to the end."],
      explain: ["Judul menyebut dampak, langkahnya bisa diulang, buktinya terlampir, dan perbaikannya jelas. Itu isi laporan yang baik.", "The title names the impact, the steps can be repeated, the evidence is attached and the fix is clear. That is a good report."],
    },
    [
      [["Mulai `laporan.md` dengan judul: `# Pelanggan bisa membaca pesanan orang lain`.", "Start `laporan.md` with the title `# Pelanggan bisa membaca pesanan orang lain` (*Customers can read other people's orders*)."], [{ file: "laporan.md", has: "# Pelanggan bisa membaca pesanan orang lain" }], [["Buat file baru.", "Create a new file."], ["Pakai `echo \"...\" >`.", "Use `echo \"...\" >`."], ["Tanda kutip wajib karena ada `#` dan spasi.", "The quotes are needed because of `#` and spaces."]], 'echo "# Pelanggan bisa membaca pesanan orang lain" > laporan.md'],
      [["Tambahkan: `Langkah: login sebagai budi, buka /pesanan/1002 milik siti`.", "Add: `Langkah: login sebagai budi, buka /pesanan/1002 milik siti` (*Steps: log in as budi, open siti's /pesanan/1002*)."], [{ file: "laporan.md", has: "# Pelanggan" }, { file: "laporan.md", has: "Langkah: login sebagai budi" }], [["Judulnya harus tetap ada.", "The title must stay."], ["Pakai `>>`, bukan `>`.", "Use `>>`, not `>`."], ["Kalau judulnya hilang, ulangi dari langkah 1.", "If the title vanished, redo step 1."]], 'echo "Langkah: login sebagai budi, buka /pesanan/1002 milik siti" >> laporan.md'],
      [["Tambahkan isi `bukti.txt` ke laporan.", "Add the content of `bukti.txt` to the report."], [{ file: "laporan.md", has: "Langkah:" }, { file: "laporan.md", has: "200 OK" }], [["Ambil isi satu file, tambahkan ke file lain.", "Take one file's content and add it to another."], ["Pakai `cat` dengan `>>`.", "Use `cat` with `>>`."], ["Bentuknya `cat sumber >> tujuan`.", "The form is `cat source >> target`."]], "cat bukti.txt >> laporan.md"],
      [["Tambahkan: `Perbaikan: server mencari pesanan berdasarkan nomor dan pemilik sesi`.", "Add: `Perbaikan: server mencari pesanan berdasarkan nomor dan pemilik sesi` (*Fix: look orders up by number and session owner*)."], [{ file: "laporan.md", has: "200 OK" }, { file: "laporan.md", has: "Perbaikan: server mencari pesanan" }], [["Sama seperti langkah 2.", "Same as step 2."], ["Pakai `>>`.", "Use `>>`."], ["Bentuknya `echo \"teks\" >> file`.", "The form is `echo \"text\" >> file`."]], 'echo "Perbaikan: server mencari pesanan berdasarkan nomor dan pemilik sesi" >> laporan.md'],
      [["Baca laporannya sekali lagi dari atas ke bawah.", "Read the report once more from top to bottom."], [{ ran: "cat" }, { saw: "Perbaikan: server mencari pesanan" }], [["Selalu baca ulang sebelum mengirim.", "Always reread before sending."], ["Pakai `cat`.", "Use `cat`."], ["Bentuknya `cat nama-file`.", "The form is `cat file-name`."]], "cat laporan.md"],
    ],
    { "bukti.txt": "GET /pesanan/1002 (sesi budi)\nHTTP/1.1 200 OK\nPemilik: siti\n" },
  ),
  quiz("p5-l04", { title: ["Judul temuan yang jelas", "A clear finding title"], prompt: ["Judul mana yang paling berguna untuk tim yang harus memperbaikinya?", "Which title is most useful to the team that must fix it?"], hint: ["Judul yang baik menjawab: siapa, bisa apa, di mana.", "A good title answers: who, can do what, where."] }, [
    [["Pelanggan bisa membaca pesanan orang lain lewat /pesanan/{nomor}", "Customers can read other people's orders through /pesanan/{number}"], ["Betul. Dampak dan tempatnya langsung terlihat.", "Right. Impact and location are clear at once."]],
    [["IDOR", "IDOR"], ["Tidak semua pembaca tahu istilahnya, dan tempatnya tidak disebut.", "Not every reader knows the term, and the location is missing."]],
    [["Masalah keamanan serius!!!", "Serious security problem!!!"], ["Tidak memberi tahu apa pun yang bisa dikerjakan.", "It says nothing anyone can act on."]],
    [["Website tidak aman", "The website is not secure"], ["Terlalu luas dan tidak bisa dibuktikan.", "Too broad to prove."]],
  ]),

  lab(
    "p5-l05",
    {
      title: ["Uji ulang setelah perbaikan", "Retest after a fix"],
      prompt: ["Tim klien bilang celahnya sudah diperbaiki. Anggap `toko.lab` sebagai versi lama dan `aman.lab` sebagai versi baru. Jalankan uji yang sama di keduanya.", "The client's team says the hole is fixed. Treat `toko.lab` as the old version and `aman.lab` as the new one. Run the same test on both."],
      hint: ["Format `-w` yang sama membuat dua hasil mudah dibandingkan.", "The same `-w` format makes two results easy to compare."],
      explain: ["Uji ulang yang baik punya dua sisi: serangan ditolak, dan pemakaian normal tetap berhasil.", "A good retest has two sides: the attack is refused and normal use still works."],
    },
    [
      [["Ambil kode status pesanan 1001 dan 1002 di versi lama dengan `-w \"%{http_code}\\n\"`, simpan ke `lama.txt`. Cookie: `sesi=7f3a-budi`.", "Get the status codes of orders 1001 and 1002 on the old version with `-w \"%{http_code}\\n\"` and save them to `lama.txt` (*old*). Cookie: `sesi=7f3a-budi`."], [{ file: "lama.txt", has: "200\n200" }], [["Dua nomor bisa ditulis sebagai rentang.", "Two numbers can be written as a range."], ["Pakai `-s -o /dev/null -w` dan `[1001-1002]`.", "Use `-s -o /dev/null -w` and `[1001-1002]`."], ["Bentuknya `curl -s -o /dev/null -w \"%{http_code}\\n\" -b \"cookie\" \"alamat/[1001-1002]\" > file`.", "The form is `curl -s -o /dev/null -w \"%{http_code}\\n\" -b \"cookie\" \"address/[1001-1002]\" > file`."]], `curl -s -o /dev/null -w "%{http_code}\\n" -b "${b}" "http://toko.lab/pesanan/[1001-1002]" > lama.txt`],
      [["Lakukan hal yang sama di `aman.lab`, simpan ke `baru.txt`.", "Do the same on `aman.lab` and save to `baru.txt` (*new*)."], [{ file: "baru.txt", has: "200\n404" }], [["Hanya nama web dan nama file yang berubah.", "Only the site and file name change."], ["Panah atas lalu edit.", "Up arrow, then edit."], ["Hasilnya harus `200` lalu `404`.", "It should give `200`, then `404`."]], `curl -s -o /dev/null -w "%{http_code}\\n" -b "${b}" "http://aman.lab/pesanan/[1001-1002]" > baru.txt`],
      [["Bandingkan keduanya. Hanya baris kedua yang seharusnya berubah.", "Compare the two. Only the second line should differ."], [{ saw: "> 404" }], [["Cari bedanya.", "Find the difference."], ["Pakai `diff`.", "Use `diff`."], ["Bentuknya `diff lama baru`.", "The form is `diff old new`."]], "diff lama.txt baru.txt"],
      [["Pastikan celahnya tidak pindah: cek `http://aman.lab/api/pengguna/3` dengan cookie yang sama.", "Make sure the hole did not just move: check `http://aman.lab/api/pengguna/3` with the same cookie."], [{ saw: "Pengguna tidak ada" }], [["Data yang sama sering bisa dijangkau lewat jalan lain.", "The same data can often be reached another way."], ["Pakai `-b`.", "Use `-b`."], ["Bentuknya `curl -b \"cookie\" alamat`.", "The form is `curl -b \"cookie\" address`."]], `curl -b "${b}" http://aman.lab/api/pengguna/3`],
    ],
  ),
  quiz("p5-l05", { title: ["Batas alat otomatis", "Limits of automated tools"], prompt: ["Alat pemindai selesai tanpa temuan. Kesimpulan mana yang jujur?", "A scanner finishes with no findings. Which conclusion is honest?"], hint: ["Alat hanya memeriksa apa yang ia kenal.", "A tool only checks what it knows."] }, [
    [["Alat ini tidak menemukan masalah pada halaman yang dijangkaunya", "This tool found no problems on the pages it reached"], ["Betul. Aturan bisnis dan izin tetap perlu diuji manusia.", "Right. Business rules and permissions still need a human."]],
    [["Aplikasinya aman", "The application is secure"], ["Tidak ada temuan bukan bukti tidak ada celah.", "No findings is not proof of no weaknesses."]],
    [["Alatnya rusak", "The tool is broken"], ["Bisa jadi memang tidak ada yang cocok dengan aturannya.", "Perhaps nothing matched its rules."]],
    [["Uji manual tidak diperlukan lagi", "Manual testing is no longer needed"], ["Justru celah logika hanya terlihat lewat uji manual.", "Logic flaws only show up in manual testing."]],
  ]),

  // Career and final project
  lab(
    "p6-l01",
    {
      title: ["Rapikan proyek sebelum dipamerkan", "Clean up a project before showing it"],
      prompt: ["Kamu mau mengunggah catatan lab ke GitHub. Cek dulu apakah ada rahasia yang ikut terbawa.", "You want to upload your lab notes to GitHub. First check that no secrets go along."],
      hint: ["Cari kata seperti `password` atau `sesi=` di semua catatan.", "Search all notes for words like `password` or `sesi=`."],
      explain: ["Sekali terunggah, rahasia harus dianggap bocor, walau filenya dihapus lagi. Memeriksa lebih dulu jauh lebih murah.", "Once uploaded, a secret counts as leaked even if you delete the file. Checking first is far cheaper."],
    },
    [
      [["Cari kata `password`, huruf besar atau kecil, di `catatan.md` dan `config.txt`.", "Search for `password`, in any letter case, in `catatan.md` and `config.txt`."], [{ saw: "DB_PASSWORD" }], [["Satu perintah bisa membaca dua file.", "One command can read two files."], ["Pakai `grep -i`.", "Use `grep -i`."], ["Bentuknya `grep -i kata file1 file2`.", "The form is `grep -i word file1 file2`."]], "grep -i password catatan.md config.txt"],
      [["Buat folder `portofolio` dan salin **hanya** `catatan.md` ke dalamnya.", "Create the folder `portofolio` and copy **only** `catatan.md` into it."], [{ file: "portofolio/catatan.md" }, { missing: "portofolio/config.txt" }], [["Pindahkan yang aman ke tempat baru, daripada menghapus satu per satu.", "Move safe files to a new place instead of deleting one by one."], ["Pakai `mkdir`, lalu `cp`.", "Use `mkdir`, then `cp`."], ["Contoh: `mkdir web && cp index.html web`.", "Example: `mkdir web && cp index.html web`."]], "mkdir portofolio && cp catatan.md portofolio"],
      [["Tulis `# Menguji akses pesanan di toko latihan` ke `portofolio/README.md`.", "Write `# Menguji akses pesanan di toko latihan` (*Testing order access in a practice shop*) to `portofolio/README.md`."], [{ file: "portofolio/README.md", has: "# Menguji akses pesanan di toko latihan" }], [["README adalah halaman pertama yang dibaca orang.", "The README is the first thing people read."], ["Pakai `echo \"...\" >`.", "Use `echo \"...\" >`."], ["Bentuknya `echo \"# Judul\" > folder/README.md`.", "The form is `echo \"# Title\" > folder/README.md`."]], 'echo "# Menguji akses pesanan di toko latihan" > portofolio/README.md'],
      [["Tambahkan baris `Dilakukan di lab buatan sendiri, dengan data karangan.`", "Add the line `Dilakukan di lab buatan sendiri, dengan data karangan.` (*Done in my own lab with made-up data.*)"], [{ file: "portofolio/README.md", has: "# Menguji" }, { file: "portofolio/README.md", has: "data karangan" }], [["Pembaca harus tahu kamu punya izin.", "Readers must know you had permission."], ["Pakai `>>`.", "Use `>>`."], ["Bentuknya `echo \"teks\" >> file`.", "The form is `echo \"text\" >> file`."]], 'echo "Dilakukan di lab buatan sendiri, dengan data karangan." >> portofolio/README.md'],
    ],
    { "catatan.md": "Pesanan 1002 terbuka dari akun lain. Perbaikan: cek pemilik di server.\n", "config.txt": "DB_HOST=127.0.0.1\nDB_PASSWORD=lab-rahasia-1\n" },
  ),
  quiz("p6-l01", { title: ["Proyek yang meyakinkan", "A convincing project"], prompt: ["Perekrut punya dua menit. Proyek mana yang paling menunjukkan kemampuanmu?", "A recruiter has two minutes. Which project shows your skill best?"], hint: ["Mana yang memperlihatkan cara berpikirmu?", "Which one shows how you think?"] }, [
    [["Satu temuan di lab: pertanyaan, bukti, perbaikan, dan uji ulangnya", "One lab finding: question, evidence, fix and retest"], ["Betul. Prosesnya terlihat dari awal sampai akhir.", "Right. The whole process is visible."]],
    [["Daftar 40 alat yang pernah dipasang", "A list of 40 tools you once installed"], ["Daftar tidak menunjukkan kamu bisa memakainya.", "A list does not show you can use them."]],
    [["Tangkapan layar hasil pemindai", "Screenshots of scanner output"], ["Itu pekerjaan alatnya, bukan pekerjaanmu.", "That is the tool's work, not yours."]],
    [["Celah di web perusahaan yang diuji tanpa izin", "A hole in a company's site tested without permission"], ["Itu justru alasan untuk menolakmu.", "That is a reason to reject you."]],
  ]),

  lab(
    "p6-l02",
    {
      title: ["Simulasi soal praktik interview", "A practical interview, simulated"],
      prompt: ["Pewawancara memberimu terminal dan tiga masalah. Tunjukkan buktinya untuk masing-masing.", "An interviewer gives you a terminal and three problems. Show evidence for each."],
      hint: ["Pecah dari lapisan bawah: nama, port, sertifikat, lalu HTTP.", "Work up the layers: name, port, certificate, then HTTP."],
      explain: ["Pewawancara menilai urutan berpikirmu. Sebut apa yang kamu periksa, apa hasilnya, dan apa yang sudah tersingkir.", "Interviewers judge how you reason. Say what you check, what it shows and what it rules out."],
    },
    [
      [["\"`https://kedaluwarsa.lab/` tidak bisa dibuka.\" Tampilkan detail sambungannya dan temukan tanggal kedaluwarsanya. Tambahkan `-k` supaya `curl` tetap lanjut, karena kamu hanya membaca.", "\"`https://kedaluwarsa.lab/` does not open.\" Show the connection details and find the expiry date. Add `-k` so `curl` continues, since you are only reading."], [{ saw: "expire date: Jan  1 00:00:00 2025 GMT" }], [["Minta `curl` bercerita lebih banyak.", "Ask `curl` to tell you more."], ["Pakai `-v` dan `-k`.", "Use `-v` and `-k`."], ["Bentuknya `curl -v -k https://alamat/`.", "The form is `curl -v -k https://address/`."]], "curl -v -k https://kedaluwarsa.lab/"],
      [["\"Katanya port 22 terbuka di `toko.lab`.\" Buktikan benar atau tidak, cukup periksa port itu.", "\"Someone says port 22 is open on `toko.lab`.\" Prove whether that is true, checking only that port."], [{ saw: "22/tcp" }], [["Periksa satu port saja.", "Check one port only."], ["Pakai `nmap -p`.", "Use `nmap -p`."], ["Contoh: `nmap -p 80 toko.lab`. Ganti nomornya.", "Example: `nmap -p 80 toko.lab`. Change the number."]], "nmap -p 22 toko.lab"],
      [["\"Budi login, tapi `/admin` menolaknya.\" Tampilkan kode status `http://aman.lab/admin` dengan cookie `sesi=7f3a-budi`.", "\"Budi is logged in, but `/admin` refuses.\" Show the status code of `http://aman.lab/admin` with the cookie `sesi=7f3a-budi`."], [{ saw: "403 Forbidden" }], [["Bedakan `401` dan `403`.", "Tell `401` from `403`."], ["Pakai `-i` dan `-b`.", "Use `-i` and `-b`."], ["Bentuknya `curl -i -b \"cookie\" alamat`.", "The form is `curl -i -b \"cookie\" address`."]], `curl -i -b "${b}" http://aman.lab/admin`],
      [["Tulis kesimpulan soal ketiga ke `jawaban.txt`: `403 berarti dikenal, tapi tidak punya izin`.", "Write your conclusion for the third to `jawaban.txt`: `403 berarti dikenal, tapi tidak punya izin` (*403 means known but not permitted*)."], [{ file: "jawaban.txt", has: "403 berarti dikenal, tapi tidak punya izin" }], [["Kesimpulan satu kalimat sudah cukup.", "A one-sentence conclusion is enough."], ["Pakai `echo \"...\" >`.", "Use `echo \"...\" >`."], ["Bentuknya `echo \"teks\" > file`.", "The form is `echo \"text\" > file`."]], 'echo "403 berarti dikenal, tapi tidak punya izin" > jawaban.txt'],
    ],
  ),
  quiz("p6-l02", { title: ["Saat tidak tahu jawabannya", "When you do not know"], prompt: ["Pewawancara bertanya tentang celah yang belum pernah kamu dengar. Jawaban mana yang paling baik?", "An interviewer asks about a weakness you have never heard of. Which answer is best?"], hint: ["Mereka ingin melihat cara kerjamu, bukan hafalanmu.", "They want to see how you work, not what you memorised."] }, [
    [["Bilang belum tahu, lalu jelaskan bagaimana kamu akan mencari tahu dan mengujinya di lab", "Say you do not know, then explain how you would research it and test it in a lab"], ["Betul. Jujur dan punya cara kerja adalah jawaban yang kuat.", "Right. Honesty plus a method is a strong answer."]],
    [["Menebak dengan yakin", "Guess confidently"], ["Tebakan yang salah merusak kepercayaan pada jawabanmu yang lain.", "A wrong guess damages trust in your other answers."]],
    [["Diam sampai pertanyaannya diganti", "Stay silent until the topic changes"], ["Pewawancara tidak bisa menilai apa pun.", "The interviewer learns nothing."]],
    [["Bilang topik itu tidak penting", "Say the topic does not matter"], ["Bagi mereka mungkin penting.", "It may matter to them."]],
  ]),

  lab(
    "p6-l03",
    {
      title: ["Dari aturan program sampai draf laporan", "From program rules to a draft report"],
      prompt: ["Sebuah toko membuka program bug bounty. Baca aturannya, cek scope, buktikan satu temuan, dan tulis drafnya.", "A shop opens a bug bounty program. Read the rules, check the scope, prove one finding and write a draft."],
      hint: ["Kerjakan aturan dulu. Temuan di luar scope tidak dibayar dan bisa melanggar hukum.", "Rules first. Out-of-scope findings are not paid and may be illegal."],
      explain: ["Satu temuan dalam scope dengan dampak yang jelas lebih berharga daripada sepuluh hasil pemindai.", "One in-scope finding with clear impact is worth more than ten scanner results."],
    },
    [
      [["Baca `program.txt` sampai habis.", "Read all of `program.txt`."], [{ saw: "Tidak dihitung" }], [["Lihat isi filenya.", "Look at the file."], ["Pakai `cat`.", "Use `cat`."], ["Bentuknya `cat nama-file`.", "The form is `cat file-name`."]], "cat program.txt"],
      [["Tampilkan baris yang menyebut `Dalam scope` saja.", "Show only the line mentioning `Dalam scope` (*in scope*)."], [{ ran: "grep" }, { saw: "Dalam scope: toko.lab" }], [["Saring satu frasa.", "Filter one phrase."], ["Pakai `grep` dengan tanda kutip karena ada spasi.", "Use `grep` with quotes because of the space."], ["Bentuknya `grep \"dua kata\" file`.", "The form is `grep \"two words\" file`."]], 'grep "Dalam scope" program.txt'],
      [["Uji satu hal di web yang ada dalam scope: apakah harga bisa ditentukan pembeli? Kirim `id=1&jumlah=1&harga=1` ke `/checkout` dengan cookie `sesi=7f3a-budi`, simpan dengan status ke `bukti.txt`.", "Test one thing on the in-scope site: can a buyer set the price? Send `id=1&jumlah=1&harga=1` to `/checkout` with the cookie `sesi=7f3a-budi` and save it with the status to `bukti.txt`."], [{ file: "bukti.txt", has: '"total":1,' }, { file: "bukti.txt", has: "HTTP/1.1" }], [["Webnya `toko.lab`, sesuai aturan program.", "The site is `toko.lab`, according to the program."], ["Pakai `-i`, `-b`, `-d`, dan `>`.", "Use `-i`, `-b`, `-d` and `>`."], ["Kamu sudah melakukannya di materi Business logic.", "You did this in the Business logic lesson."]], `curl -i -b "${b}" -d "id=1&jumlah=1&harga=1" http://toko.lab/checkout > bukti.txt`],
      [["Tulis `# Pembeli bisa menentukan harga sendiri di /checkout` ke `draf.md`.", "Write `# Pembeli bisa menentukan harga sendiri di /checkout` (*Buyers can set their own price at /checkout*) to `draf.md`."], [{ file: "draf.md", has: "# Pembeli bisa menentukan harga sendiri di /checkout" }], [["Judul menyebut dampak dan tempatnya.", "The title names impact and place."], ["Pakai `echo \"...\" >`.", "Use `echo \"...\" >`."], ["Bentuknya `echo \"# Judul\" > file`.", "The form is `echo \"# Title\" > file`."]], 'echo "# Pembeli bisa menentukan harga sendiri di /checkout" > draf.md'],
      [["Tambahkan `bukti.txt` ke dalam draf.", "Add `bukti.txt` to the draft."], [{ file: "draf.md", has: "# Pembeli" }, { file: "draf.md", has: '"total":1,' }], [["Judulnya harus tetap ada.", "The title must stay."], ["Pakai `cat` dengan `>>`.", "Use `cat` with `>>`."], ["Bentuknya `cat sumber >> tujuan`.", "The form is `cat source >> target`."]], "cat bukti.txt >> draf.md"],
    ],
    { "program.txt": "Program bug bounty Toko Lab\nDalam scope: toko.lab\nDi luar scope: aman.lab, kedaluwarsa.lab\nTidak dihitung: header yang hilang tanpa dampak, hasil pemindai tanpa bukti\nBatas: maksimal 1 request per detik\nLaporan: satu temuan per laporan, jangan dipublikasikan sebelum diperbaiki\n" },
  ),
  quiz("p6-l03", { title: ["Laporanmu ditandai duplikat", "Your report is marked duplicate"], prompt: ["Program menjawab bahwa temuanmu sudah dilaporkan orang lain. Apa langkah terbaik?", "The program replies that someone else already reported your finding. What is the best next step?"], hint: ["Reputasi dibangun dari cara menanggapi.", "Reputation is built by how you respond."] }, [
    [["Terima, tanyakan hal yang belum jelas dengan sopan, lalu lanjut", "Accept it, politely ask about anything unclear, and move on"], ["Betul. Duplikat berarti temuanmu benar, hanya kalah cepat.", "Right. A duplicate means you were correct, only later."]],
    [["Mempublikasikan celahnya supaya cepat diperbaiki", "Publish the hole so it gets fixed sooner"], ["Itu membahayakan pengguna dan melanggar aturan program.", "That endangers users and breaks the rules."]],
    [["Mengirim laporan yang sama lagi", "Send the same report again"], ["Itu hanya menambah beban mereka.", "That only adds to their load."]],
    [["Mencari dampak yang lebih besar dengan mengambil data pelanggan", "Look for bigger impact by taking customer data"], ["Itu melewati batas izin.", "That goes beyond the permission."]],
  ]),

  lab(
    "p6-l04",
    {
      title: ["Assessment lengkap dari izin sampai uji ulang", "A full assessment from permission to retest"],
      prompt: ["Ini gabungan semua yang sudah kamu pelajari. Petunjuknya lebih sedikit, karena kamu sudah pernah melakukan setiap bagiannya.", "This combines everything you have learned. There is less guidance, because you have done each part before."],
      hint: ["Kerjakan satu langkah setiap kali. Buka materi lama kalau lupa.", "Do one step at a time. Reopen earlier lessons if you forget."],
      explain: ["Kamu sudah menjalankan satu assessment utuh: izin, layanan, baseline, uji, bukti yang bersih, laporan, dan uji ulang.", "You have run a complete assessment: permission, services, baseline, test, clean evidence, report and retest."],
    },
    [
      [["Baca `izin.txt`.", "Read `izin.txt` (*permission*)."], [{ saw: "Boleh diuji" }], [["Mulai dari batasnya.", "Start with the limits."], ["Pakai `cat`.", "Use `cat`."], ["Bentuknya `cat file`.", "The form is `cat file`."]], "cat izin.txt"],
      [["Buat folder `hasil`, lalu simpan layanan dan versi `toko.lab` ke `hasil/layanan.txt`.", "Create the folder `hasil` (*results*) and save the services and versions of `toko.lab` to `hasil/layanan.txt`."], [{ file: "hasil/layanan.txt", has: "TokoLab 1.4" }], [["Dua pekerjaan: folder, lalu pemeriksaan port.", "Two jobs: a folder, then a port check."], ["Pakai `mkdir` dan `nmap -sV`.", "Use `mkdir` and `nmap -sV`."], ["Bentuknya `mkdir x && nmap -sV web > x/file`.", "The form is `mkdir x && nmap -sV site > x/file`."]], "mkdir hasil && nmap -sV toko.lab > hasil/layanan.txt"],
      [["Baseline: login sebagai `budi` / `budi123` di `toko.lab`, simpan cookie ke `sesi.txt`.", "Baseline: log in as `budi` / `budi123` on `toko.lab` and save the cookie to `sesi.txt`."], [{ file: "sesi.txt", has: "7f3a-budi" }], [["Simpan cookie saat login.", "Save the cookie while logging in."], ["Pakai `-c` dan `-d`.", "Use `-c` and `-d`."], ["Bentuknya `curl -c file -d \"user=a&password=b\" alamat`.", "The form is `curl -c file -d \"user=a&password=b\" address`."]], 'curl -c sesi.txt -d "user=budi&password=budi123" http://toko.lab/login'],
      [["Uji: sebagai Budi, ambil data pengguna nomor 3 dari API `/api/pengguna/3`, simpan dengan status ke `hasil/mentah.txt`.", "Test: as Budi, fetch user number 3 from the API at `/api/pengguna/3` and save it with the status to `hasil/mentah.txt`."], [{ file: "hasil/mentah.txt", has: "siti@toko.lab" }, { file: "hasil/mentah.txt", has: "200 OK" }], [["Satu hal yang diubah: nomor pengguna.", "One thing changes: the user number."], ["Pakai `-i`, `-b`, dan `>`.", "Use `-i`, `-b` and `>`."], ["Webnya `toko.lab`.", "The site is `toko.lab`."]], "curl -i -b sesi.txt http://toko.lab/api/pengguna/3 > hasil/mentah.txt"],
      [["Bersihkan: ambil hanya baris status (`HTTP/`) ke `hasil/bukti.txt`, lalu hapus `hasil/mentah.txt`.", "Clean up: keep only the status line (`HTTP/`) in `hasil/bukti.txt`, then delete `hasil/mentah.txt`."], [{ file: "hasil/bukti.txt", has: "HTTP/1.1 200 OK" }, { missing: "hasil/mentah.txt" }], [["Data pribadi tidak ikut ke laporan.", "Personal data stays out of the report."], ["Pakai `grep`, `>`, lalu `rm`.", "Use `grep`, `>`, then `rm`."], ["Bentuknya `grep teks a > b && rm a`.", "The form is `grep text a > b && rm a`."]], "grep HTTP/ hasil/mentah.txt > hasil/bukti.txt && rm hasil/mentah.txt"],
      [["Tulis `# Pelanggan bisa membaca data pengguna lain lewat /api/pengguna/{id}` ke `hasil/laporan.md`, lalu tambahkan `hasil/bukti.txt` di bawahnya.", "Write `# Pelanggan bisa membaca data pengguna lain lewat /api/pengguna/{id}` (*Customers can read other users' data through /api/pengguna/{id}*) to `hasil/laporan.md`, then add `hasil/bukti.txt` below it."], [{ file: "hasil/laporan.md", has: "# Pelanggan bisa membaca data pengguna lain lewat /api/pengguna/{id}" }, { file: "hasil/laporan.md", has: "200 OK" }], [["Judul dulu, lalu bukti.", "Title first, then evidence."], ["Pakai `echo >`, lalu `cat >>`.", "Use `echo >`, then `cat >>`."], ["Kalau judulnya hilang, kamu memakai `>` dua kali.", "If the title vanished, you used `>` twice."]], 'echo "# Pelanggan bisa membaca data pengguna lain lewat /api/pengguna/{id}" > hasil/laporan.md && cat hasil/bukti.txt >> hasil/laporan.md'],
      [["Uji ulang: versi yang sudah diperbaiki ada di `aman.lab`, dan izin mengizinkannya untuk uji ulang. Kirim request yang sama dengan cookie `sesi=7f3a-budi`, simpan dengan status ke `hasil/uji-ulang.txt`.", "Retest: the fixed version is at `aman.lab`, and the permission allows it for retesting. Send the same request with the cookie `sesi=7f3a-budi` and save it with the status to `hasil/uji-ulang.txt`."], [{ file: "hasil/uji-ulang.txt", has: "404 Not Found" }], [["Request yang sama, web yang berbeda.", "Same request, different site."], ["Tulis cookie langsung dengan `-b \"...\"`.", "Type the cookie directly with `-b \"...\"`."], ["Cookie di `sesi.txt` hanya untuk `toko.lab`.", "The cookie in `sesi.txt` belongs to `toko.lab` only."]], `curl -i -b "${b}" http://aman.lab/api/pengguna/3 > hasil/uji-ulang.txt`],
    ],
    { "izin.txt": "Klien: Toko Lab\nBoleh diuji: toko.lab\nBoleh untuk uji ulang: aman.lab\nAkun uji: budi / budi123\nDilarang: mengubah data, request massal, menyimpan data pribadi\n" },
  ),
  quiz("p6-l04", { title: ["Menutup sebuah assessment", "Closing an assessment"], prompt: ["Laporanmu sudah diterima dan uji ulangnya lulus. Apa yang masih harus dilakukan?", "Your report is accepted and the retest passed. What is still left to do?"], hint: ["Apa saja yang masih kamu pegang dari klien?", "What do you still hold from the client?"] }, [
    [["Menghapus data klien, akun uji, dan file uji sesuai perjanjian", "Delete client data, test accounts and test files as agreed"], ["Betul. Bukti yang tersimpan terlalu lama adalah risiko baru.", "Right. Evidence kept too long is a new risk."]],
    [["Memasukkan laporannya ke portofolio", "Put the report in your portfolio"], ["Laporan klien bersifat rahasia. Pakai proyek lab.", "Client reports are confidential. Use lab projects."]],
    [["Menyimpan akses untuk berjaga-jaga", "Keep access just in case"], ["Izinnya sudah selesai.", "The permission has ended."]],
    [["Tidak ada", "Nothing"], ["Data dan akun uji masih tertinggal.", "Test data and accounts are still there."]],
  ]),
];

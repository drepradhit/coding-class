import type { Exercise } from "@/lib/exercise";
import { arrange, blank, quiz } from "@/lib/exercise-pack";

// git course. Each exercise: Indonesian first, then English in the same order.
const pack: Exercise[] = [
  // 01 Kenalan dengan Git
  quiz("git-vcs-01", 1, {
    title: "Save point bernama commit",
    prompt: "Dalam analogi game, apa padanan sebuah commit di Git?",
    hint: "Ingat apa yang kamu lakukan sebelum masuk ruang bos.",
    options: [
      ["Musuh yang harus dikalahkan", "Musuh lebih mirip bug. Commit adalah sesuatu yang kamu buat sendiri."],
      ["Save point yang bisa kamu datangi lagi", "Betul. Commit menyimpan keadaan proyek pada satu waktu, dan kamu bisa kembali ke sana kapan saja."],
      ["Tombol untuk menghapus semua kode", "Commit justru menyimpan, bukan menghapus."],
      ["Level baru yang terbuka otomatis", "Commit tidak dibuat otomatis. Kamu yang memutuskan kapan menyimpannya."],
    ],
  }, {
    title: "A save point called a commit",
    prompt: "In the game analogy, what does a Git commit correspond to?",
    hint: "Think about what you do before entering the boss room.",
    options: [
      ["An enemy you have to defeat", "Enemies are more like bugs. A commit is something you create yourself."],
      ["A save point you can return to", "Right. A commit stores the state of the project at one moment, and you can go back to it any time."],
      ["A button that deletes all the code", "A commit saves things, it doesn't delete them."],
      ["A new level that unlocks automatically", "Commits aren't automatic. You decide when to save."],
    ],
  }),
  quiz("git-vcs-02", 3, {
    title: "Git atau GitHub?",
    prompt: "Budi sedang naik kereta tanpa sinyal internet. Apa yang tetap bisa ia lakukan?",
    hint: "Satu berjalan di komputer, satu lagi adalah situs web.",
    options: [
      ["Mengunggah proyek ke GitHub", "Mengunggah ke GitHub butuh internet."],
      ["Membuka pull request di GitHub", "Pull request ada di situs GitHub, jadi butuh internet."],
      ["Tidak bisa apa-apa sama sekali", "Git tidak butuh internet untuk mencatat riwayat."],
      ["Membuat commit dengan Git di laptopnya", "Betul. Git berjalan di komputer sendiri, jadi commit bisa dibuat tanpa internet. Nanti ia tinggal mengunggahnya."],
    ],
  }, {
    title: "Git or GitHub?",
    prompt: "Budi is on a train with no internet signal. What can he still do?",
    hint: "One runs on your computer, the other is a website.",
    options: [
      ["Upload the project to GitHub", "Uploading to GitHub needs the internet."],
      ["Open a pull request on GitHub", "Pull requests live on the GitHub website, so they need the internet."],
      ["Nothing at all", "Git doesn't need the internet to record history."],
      ["Make commits with Git on his laptop", "Right. Git runs on your own computer, so commits work offline. He can upload them later."],
    ],
  }),
  quiz("git-vcs-03", 0, {
    title: "Kapan commit?",
    prompt: "Kebiasaan commit mana yang paling baik?",
    hint: "Pikirkan seberapa jauh kamu harus mundur kalau ada yang rusak.",
    options: [
      ["Commit setiap ada kemajuan kecil yang berjalan", "Betul. Save point yang sering berarti kamu tidak pernah kehilangan banyak pekerjaan."],
      ["Commit sekali saja saat proyek selesai", "Kalau ada masalah di tengah jalan, tidak ada save point untuk kembali."],
      ["Commit hanya kalau dosen meminta", "Commit adalah alat untukmu sendiri, bukan hanya untuk tugas."],
      ["Tidak perlu commit kalau bekerja sendirian", "Proyek sendirian pun butuh save point."],
    ],
  }, {
    title: "When to commit?",
    prompt: "Which commit habit is best?",
    hint: "Think about how far back you'd have to go if something broke.",
    options: [
      ["Commit after every small piece of working progress", "Right. Frequent save points mean you never lose much work."],
      ["Commit once, when the project is finished", "If something goes wrong halfway, there's no save point to return to."],
      ["Commit only when the teacher asks", "Commits are a tool for you, not just for assignments."],
      ["No need to commit when working alone", "Solo projects need save points too."],
    ],
  }),

  quiz("git-config-01", 2, {
    title: "Mengecek Git",
    prompt: "Perintah apa yang menampilkan versi Git yang terpasang?",
    hint: "Banyak program memakai opsi yang sama untuk menampilkan versinya.",
    options: [
      ["`git check`", "Tidak ada subperintah `check` di Git."],
      ["`git install`", "Git tidak memasang dirinya sendiri lewat perintah ini."],
      ["`git --version`", "Betul. Kalau muncul nomor versi, Git sudah siap dipakai."],
      ["`version git`", "Perintah Git selalu diawali kata `git`."],
    ],
  }, {
    title: "Checking for Git",
    prompt: "Which command shows the installed Git version?",
    hint: "Many programs use the same option to print their version.",
    options: [
      ["`git check`", "Git has no `check` subcommand."],
      ["`git install`", "Git doesn't install itself with this command."],
      ["`git --version`", "Right. If you see a version number, Git is ready to use."],
      ["`version git`", "Git commands always start with the word `git`."],
    ],
  }),
  blank("git-config-02", "git config [[0]] user.[[1]] \"Rani Putri\"", [["--global"], ["name"]], {
    title: "Perkenalkan dirimu",
    prompt: "Lengkapi perintah untuk mengatur nama yang tercatat di semua proyek di komputer ini.",
    hint: "Opsi untuk semua proyek diawali dua tanda minus. Pengaturannya adalah nama pengguna.",
    explain: "`--global` membuat pengaturan berlaku di semua proyek, dan `user.name` adalah nama yang tercatat di setiap commit.",
  }, {
    title: "Introduce yourself",
    prompt: "Complete the command that sets the name recorded in every project on this computer.",
    hint: "The all-projects option starts with two dashes. The setting is the user's name.",
    explain: "`--global` applies the setting to all projects, and `user.name` is the name recorded on every commit.",
  }),
  arrange("git-config-03", [
    "git --version",
    "git config --global user.name \"Rani Putri\"",
    "git config --global user.email \"rani@contoh.com\"",
    "git config --global init.defaultBranch main",
    "git config --global --list",
  ], {
    title: "Urutan persiapan",
    prompt: "Susun langkah menyiapkan Git di komputer baru: cek dulu, atur nama, lalu email, nama branch utama, dan terakhir lihat hasilnya.",
    hint: "Mulai dengan memastikan Git ada. Akhiri dengan melihat daftar pengaturan.",
    explain: "Pastikan Git terpasang, atur identitas, atur nama branch utama, lalu periksa semuanya dengan `--list`.",
  }, {
    title: "Setup order",
    prompt: "Put the steps for setting up Git on a new computer in order: check first, set the name, then the email, the main branch name, and finally view the result.",
    hint: "Start by making sure Git exists. Finish by listing the settings.",
    explain: "Make sure Git is installed, set your identity, set the main branch name, then review everything with `--list`.",
  }),

  // 02 Langkah Pertama
  quiz("git-init-01", 2, {
    title: "Isi folder .git",
    prompt: "Setelah `git init`, muncul folder tersembunyi `.git`. Apa isinya?",
    hint: "Folder ini disebut otak Git.",
    options: [
      ["Salinan cadangan file HTML-mu saja", "Isinya bukan sekadar salinan file, tapi seluruh catatan Git."],
      ["Pengaturan VS Code", "Pengaturan VS Code ada di folder `.vscode`, bukan `.git`."],
      ["Seluruh riwayat commit dan data Git untuk proyek itu", "Betul. Kalau `.git` terhapus, riwayat proyek ikut hilang."],
      ["File sampah yang boleh dihapus", "Jangan! Menghapusnya berarti membuang seluruh riwayat."],
    ],
  }, {
    title: "What's in .git",
    prompt: "After `git init`, a hidden `.git` folder appears. What does it contain?",
    hint: "This folder is called Git's brain.",
    options: [
      ["Just a backup copy of your HTML files", "It's not just file copies, it's all of Git's records."],
      ["VS Code settings", "VS Code settings live in `.vscode`, not `.git`."],
      ["The project's entire commit history and Git data", "Right. If `.git` is deleted, the project's history goes with it."],
      ["Junk files you can delete", "Don't! Deleting it throws away the whole history."],
    ],
  }),
  quiz("git-init-02", 0, {
    title: "Arti tanda ??",
    prompt: "`git status -s` menampilkan `?? resep.html`. Apa artinya?",
    hint: "File ini baru saja kamu buat dan belum pernah di-add.",
    options: [
      ["File baru yang belum dicatat Git (untracked)", "Betul. Git tahu file itu ada, tapi belum diminta mencatatnya."],
      ["File yang rusak", "Tanda `??` tidak ada hubungannya dengan file rusak."],
      ["File yang sudah di-commit", "File yang sudah di-commit dan tidak berubah tidak muncul di status sama sekali."],
      ["File yang sedang dihapus", "File yang dihapus ditandai `D`."],
    ],
  }, {
    title: "What ?? means",
    prompt: "`git status -s` shows `?? recipe.html`. What does that mean?",
    hint: "You just created this file and never added it.",
    options: [
      ["A new file Git isn't tracking yet (untracked)", "Right. Git knows it exists but hasn't been asked to record it."],
      ["A corrupted file", "`??` has nothing to do with corrupted files."],
      ["A file that's already committed", "Committed, unchanged files don't appear in the status at all."],
      ["A file being deleted", "Deleted files are marked `D`."],
    ],
  }),
  arrange("git-init-03", [
    "mkdir warung-budi",
    "cd warung-budi",
    "git init",
    "touch index.html",
    "git status",
  ], {
    title: "Proyek baru Budi",
    prompt: "Susun perintah untuk membuat folder proyek, masuk ke dalamnya, menjadikannya repository, membuat file pertama, lalu mengecek keadaannya.",
    hint: "Kamu harus berada di dalam folder sebelum `git init`.",
    explain: "Buat folder, `cd` ke dalamnya, `git init`, buat file, lalu `git status` akan menampilkan file itu sebagai untracked.",
  }, {
    title: "Budi's new project",
    prompt: "Order the commands to create a project folder, enter it, turn it into a repository, create the first file, then check the state.",
    hint: "You need to be inside the folder before `git init`.",
    explain: "Create the folder, `cd` into it, `git init`, create a file, and `git status` shows it as untracked.",
  }),

  blank("git-commit-01", "git [[0]] index.html\ngit [[1]] -m \"Tambah daftar menu\"", [["add"], ["commit"]], {
    title: "Dua langkah save point",
    prompt: "Lengkapi dua perintah untuk memilih `index.html`, lalu menyimpannya sebagai commit.",
    hint: "Pertama pilih file (ke depan kamera), lalu tekan tombol kamera.",
    explain: "`git add` memasukkan file ke staging area, `git commit -m` menyimpannya sebagai commit dengan pesan.",
  }, {
    title: "Two steps to a save point",
    prompt: "Complete the two commands that pick `index.html` and then save it as a commit.",
    hint: "First pick the file (step in front of the camera), then press the shutter.",
    explain: "`git add` puts the file in the staging area, `git commit -m` saves it as a commit with a message.",
  }),
  quiz("git-commit-02", 3, {
    title: "Working tree clean",
    prompt: "`git status` menampilkan `nothing to commit, working tree clean`. Apa artinya?",
    hint: "Bersih berarti tidak ada yang menggantung.",
    options: [
      ["Proyekmu kosong, tidak ada file", "Proyek bisa punya banyak file dan tetap clean."],
      ["Git gagal membaca folder", "Kalau gagal, Git menampilkan pesan error."],
      ["Semua file sudah dihapus", "Clean tidak berarti terhapus."],
      ["Semua perubahan sudah tersimpan di commit", "Betul. Tidak ada perubahan yang belum di-commit."],
    ],
  }, {
    title: "Working tree clean",
    prompt: "`git status` says `nothing to commit, working tree clean`. What does that mean?",
    hint: "Clean means nothing is left hanging.",
    options: [
      ["Your project is empty, no files", "A project can have many files and still be clean."],
      ["Git failed to read the folder", "If it failed, Git would show an error."],
      ["Every file was deleted", "Clean doesn't mean deleted."],
      ["Every change is saved in a commit", "Right. There are no uncommitted changes."],
    ],
  }),
  arrange("git-commit-03", [
    "git status",
    "git add style.css",
    "git status",
    "git commit -m \"Ganti warna tombol pesan\"",
    "git status",
  ], {
    title: "Siklus commit",
    prompt: "Siti mengubah `style.css`. Susun siklusnya: cek status, pilih file, cek lagi, commit, lalu pastikan sudah bersih.",
    hint: "`git status` dipakai sebelum dan sesudah setiap langkah penting.",
    explain: "Status, add, status (file jadi hijau), commit, status (working tree clean). Kebiasaan mengecek ini mencegah banyak kesalahan.",
  }, {
    title: "The commit loop",
    prompt: "Siti changed `style.css`. Order the loop: check status, pick the file, check again, commit, then confirm it's clean.",
    hint: "`git status` comes before and after every important step.",
    explain: "Status, add, status (the file turns green), commit, status (working tree clean). Checking like this prevents many mistakes.",
  }),

  quiz("git-area-01", 1, {
    title: "Nampan di warung",
    prompt: "Dalam analogi dapur, nampan, dan meja tamu, staging area adalah...",
    hint: "Tempat makanan yang sudah siap, tapi belum diantar.",
    options: [
      ["Dapur, tempat semua file diedit", "Dapur adalah working directory."],
      ["Nampan, perubahan yang dipilih untuk commit berikutnya", "Betul. Isinya masih bisa ditukar sebelum di-commit."],
      ["Meja tamu, commit yang sudah tersimpan", "Meja tamu adalah repository."],
      ["Kasir, tempat membayar", "Tidak ada kasir di analogi ini."],
    ],
  }, {
    title: "The tray at the stall",
    prompt: "In the kitchen, tray and table analogy, the staging area is...",
    hint: "Where finished dishes wait before being served.",
    options: [
      ["The kitchen, where all files are edited", "The kitchen is the working directory."],
      ["The tray, the changes chosen for the next commit", "Right. You can still swap what's on it before committing."],
      ["The table, the saved commits", "The table is the repository."],
      ["The cashier, where you pay", "There's no cashier in this analogy."],
    ],
  }),
  quiz("git-area-02", 2, {
    title: "Apa yang ikut commit?",
    prompt: "Rani mengubah `index.html` dan `style.css`, lalu hanya menjalankan `git add index.html` dan `git commit -m \"Ubah judul\"`. Apa isi commit itu?",
    hint: "Commit hanya mengambil isi nampan.",
    options: [
      ["Kedua file", "`style.css` tidak pernah di-add, jadi tidak ikut."],
      ["Tidak ada, commit gagal", "Commit berhasil karena ada isi di staging area."],
      ["Hanya perubahan di `index.html`", "Betul. `style.css` tetap berubah di working directory, menunggu di-add."],
      ["Hanya `style.css`", "Justru sebaliknya."],
    ],
  }, {
    title: "What goes into the commit?",
    prompt: "Rani changed `index.html` and `style.css`, then only ran `git add index.html` and `git commit -m \"Change heading\"`. What's in that commit?",
    hint: "A commit only takes what's on the tray.",
    options: [
      ["Both files", "`style.css` was never added, so it isn't included."],
      ["Nothing, the commit failed", "It succeeds because the staging area isn't empty."],
      ["Only the change to `index.html`", "Right. `style.css` stays modified in the working directory, waiting to be added."],
      ["Only `style.css`", "It's the other way round."],
    ],
  }),
  blank("git-area-03", "working directory --git [[0]]--> staging area --git [[1]]--> repository", [["add"], ["commit"]], {
    title: "Jalur perubahan",
    prompt: "Lengkapi perintah yang memindahkan perubahan di antara tiga area Git.",
    hint: "Dari dapur ke nampan, lalu dari nampan ke meja tamu.",
    explain: "`git add` memindahkan ke staging area, `git commit` menyimpan isi staging area ke repository.",
  }, {
    title: "The path of a change",
    prompt: "Fill in the commands that move a change between Git's three areas.",
    hint: "From kitchen to tray, then from tray to table.",
    explain: "`git add` moves it to the staging area, `git commit` saves the staging area into the repository.",
  }),

  quiz("git-log-01", 0, {
    title: "Log ringkas",
    prompt: "Opsi apa yang membuat `git log` menampilkan satu commit per baris?",
    hint: "Namanya berarti satu baris.",
    options: [
      ["`--oneline`", "Betul. Hasilnya hash pendek dan pesan, satu baris per commit."],
      ["`--short`", "`--short` bukan opsi untuk meringkas log menjadi satu baris."],
      ["`-s`", "`-s` dipakai di `git status`, bukan untuk log satu baris."],
      ["`--list`", "Opsi ini tidak ada di `git log`."],
    ],
  }, {
    title: "A compact log",
    prompt: "Which option makes `git log` show one commit per line?",
    hint: "Its name means one line.",
    options: [
      ["`--oneline`", "Right. You get the short hash and message, one line per commit."],
      ["`--short`", "`--short` isn't the option for a one-line log."],
      ["`-s`", "`-s` is for `git status`, not a one-line log."],
      ["`--list`", "`git log` has no such option."],
    ],
  }),
  quiz("git-log-02", 3, {
    title: "diff yang kosong",
    prompt: "Budi mengubah `menu.html`, menjalankan `git add menu.html`, lalu `git diff` tidak menampilkan apa pun. Kenapa?",
    hint: "`git diff` biasa membandingkan dapur dengan nampan.",
    options: [
      ["Perubahannya hilang", "Tidak hilang, hanya pindah area."],
      ["Git rusak", "Git bekerja normal."],
      ["Perubahannya sudah otomatis di-commit", "`git add` tidak membuat commit."],
      ["Perubahan sudah di staging, jadi perlu `git diff --staged`", "Betul. `git diff` biasa hanya menunjukkan perubahan yang belum di-add."],
    ],
  }, {
    title: "An empty diff",
    prompt: "Budi changed `menu.html`, ran `git add menu.html`, and now `git diff` prints nothing. Why?",
    hint: "Plain `git diff` compares the kitchen with the tray.",
    options: [
      ["The changes are lost", "They're not lost, they moved to another area."],
      ["Git is broken", "Git is working normally."],
      ["The change was committed automatically", "`git add` doesn't create a commit."],
      ["The change is staged, so he needs `git diff --staged`", "Right. Plain `git diff` only shows changes not yet added."],
    ],
  }),
  blank("git-log-03", "-  <li>Es teh: Rp3.000</li>\n[[0]]  <li>Es teh: Rp4.000</li>", [["+"]], {
    title: "Membaca diff",
    prompt: "Di diff, harga es teh naik. Tanda apa yang ada di depan baris yang baru ditambahkan?",
    hint: "Baris lama diawali tanda minus. Baris baru diawali kebalikannya.",
    explain: "Di diff, `-` berarti baris dihapus dan `+` berarti baris ditambah. Mengganti isi baris tercatat sebagai satu `-` dan satu `+`.",
  }, {
    title: "Reading a diff",
    prompt: "In this diff, the iced tea price went up. Which sign goes in front of the newly added line?",
    hint: "The old line starts with a minus. The new one starts with the opposite.",
    explain: "In a diff, `-` means a removed line and `+` means an added line. Changing a line shows up as one `-` and one `+`.",
  }),

  // 03 Mundur Waktu
  quiz("git-restore-01", 1, {
    title: "Turunkan dari nampan",
    prompt: "Budi tidak sengaja menjalankan `git add rahasia.txt`. Ia ingin file itu tidak ikut commit, tapi isinya tetap ada di laptop. Perintah apa yang tepat?",
    hint: "Ia hanya ingin mengeluarkan file dari staging area.",
    options: [
      ["`git restore rahasia.txt`", "Tanpa `--staged`, perintah ini membuang editan di working directory."],
      ["`git restore --staged rahasia.txt`", "Betul. File keluar dari staging area, isinya tetap utuh."],
      ["`git reset --hard`", "Ini membuang semua perubahan. Terlalu berbahaya untuk kasus ini."],
      ["`git commit -m \"batal\"`", "Commit justru menyimpan file itu ke riwayat."],
    ],
  }, {
    title: "Take it off the tray",
    prompt: "Budi accidentally ran `git add secret.txt`. He wants it left out of the commit while its contents stay on his laptop. Which command fits?",
    hint: "He only wants to take the file out of the staging area.",
    options: [
      ["`git restore secret.txt`", "Without `--staged`, this discards edits in the working directory."],
      ["`git restore --staged secret.txt`", "Right. The file leaves the staging area and its contents stay intact."],
      ["`git reset --hard`", "That throws away every change. Far too dangerous here."],
      ["`git commit -m \"cancel\"`", "A commit would save the file into history."],
    ],
  }),
  quiz("git-restore-02", 3, {
    title: "Editan yang tidak pernah disimpan",
    prompt: "Rani menjalankan `git restore index.html` dan membuang editan dua jam yang belum pernah di-add atau di-commit. Bisakah Git mengembalikannya?",
    hint: "Git hanya bisa mengembalikan apa yang pernah ia catat.",
    options: [
      ["Bisa, dengan `git log`", "`git log` hanya menampilkan commit. Editan itu tidak pernah jadi commit."],
      ["Bisa, dengan `git reflog`", "Reflog mencatat posisi commit, bukan editan yang belum di-commit."],
      ["Bisa, dengan `git restore` sekali lagi", "Perintah yang sama tidak membatalkan dirinya sendiri."],
      ["Tidak bisa, karena editan itu tidak pernah dicatat Git", "Betul. Itulah kenapa harus melihat `git diff` dulu dan sering commit."],
    ],
  }, {
    title: "Edits that were never saved",
    prompt: "Rani ran `git restore index.html` and threw away two hours of edits that were never added or committed. Can Git bring them back?",
    hint: "Git can only bring back what it recorded.",
    options: [
      ["Yes, with `git log`", "`git log` only shows commits. Those edits never became one."],
      ["Yes, with `git reflog`", "Reflog records commit positions, not uncommitted edits."],
      ["Yes, by running `git restore` again", "Running the same command doesn't undo itself."],
      ["No, because Git never recorded those edits", "Right. That's why you check `git diff` first and commit often."],
    ],
  }),
  blank("git-restore-03", "git restore [[0]] 3a7c210 style.css", [["--source"]], {
    title: "Ambil dari commit lama",
    prompt: "Lengkapi perintah untuk mengambil isi `style.css` dari commit `3a7c210`.",
    hint: "Opsinya menyebut sumber (asal) file.",
    explain: "`git restore --source hash file` menimpa file di working directory dengan isinya di commit itu. Hasilnya belum di-commit.",
  }, {
    title: "Grab it from an old commit",
    prompt: "Complete the command that takes the content of `style.css` from commit `3a7c210`.",
    hint: "The option names the source of the file.",
    explain: "`git restore --source hash file` overwrites the working-directory file with its content in that commit. The result isn't committed yet.",
  }),

  quiz("git-reset-01", 2, {
    title: "Sudah di-push",
    prompt: "Commit yang salah sudah di-push ke GitHub dan teman setim sudah mengambilnya. Cara paling aman membatalkannya?",
    hint: "Jangan menyobek halaman yang sudah difotokopi orang lain.",
    options: [
      ["`git reset --hard HEAD~1` lalu `git push --force`", "Ini menulis ulang riwayat yang sudah dipakai teman. Berbahaya."],
      ["Menghapus folder `.git`", "Ini membuang seluruh riwayat proyek."],
      ["`git revert` dengan hash commit itu", "Betul. Revert membuat commit pembatal baru, riwayat tetap utuh untuk semua orang."],
      ["`git restore .`", "`restore` tidak membatalkan commit."],
    ],
  }, {
    title: "Already pushed",
    prompt: "A bad commit is already pushed to GitHub and a teammate has pulled it. What's the safest way to undo it?",
    hint: "Don't tear out a page someone already photocopied.",
    options: [
      ["`git reset --hard HEAD~1` then `git push --force`", "That rewrites history your teammate already has. Dangerous."],
      ["Delete the `.git` folder", "That throws away the project's whole history."],
      ["`git revert` with that commit's hash", "Right. Revert adds a new cancelling commit, and history stays intact for everyone."],
      ["`git restore .`", "`restore` doesn't undo commits."],
    ],
  }),
  quiz("git-reset-02", 0, {
    title: "Batalkan commit, simpan pekerjaan",
    prompt: "Siti baru saja commit (belum di-push) dan sadar ada file yang kurang. Ia ingin membatalkan commit itu tapi perubahannya tetap ada di file. Perintah apa?",
    hint: "Mode bawaan reset mengembalikan perubahan ke working directory.",
    options: [
      ["`git reset HEAD~1`", "Betul. Commit dibatalkan, perubahannya kembali ke working directory untuk diperbaiki."],
      ["`git reset --hard HEAD~1`", "`--hard` membuang perubahannya juga."],
      ["`git revert HEAD~1`", "Revert membuat commit baru dan bukan untuk merapikan commit yang belum di-push."],
      ["`git restore --staged .`", "Ini hanya mengeluarkan file dari staging, commit-nya tetap ada."],
    ],
  }, {
    title: "Undo the commit, keep the work",
    prompt: "Siti just committed (not pushed) and realizes a file is missing. She wants to undo the commit but keep the changes in her files. Which command?",
    hint: "Reset's default mode returns the changes to the working directory.",
    options: [
      ["`git reset HEAD~1`", "Right. The commit is undone and its changes return to the working directory to be fixed."],
      ["`git reset --hard HEAD~1`", "`--hard` throws the changes away too."],
      ["`git revert HEAD~1`", "Revert adds a new commit and isn't meant for tidying unpushed commits."],
      ["`git restore --staged .`", "That only unstages files, the commit stays."],
    ],
  }),
  arrange("git-reset-03", [
    "git log --oneline",
    "git show e5d91b3",
    "git revert e5d91b3 --no-edit",
    "git log --oneline",
    "git push",
  ], {
    title: "Membatalkan dengan sopan",
    prompt: "Commit `e5d91b3` yang sudah di-push ternyata salah. Susun langkahnya: cari commit-nya, periksa isinya, buat commit pembatal, pastikan muncul di log, lalu kirim ke GitHub.",
    hint: "Lihat daftar commit dulu, lalu isi commit itu, baru dibatalkan.",
    explain: "Cari hash, cek isinya dengan `git show`, `git revert` membuat commit baru, `git log` memastikan commit pembatal ada, lalu `git push`.",
  }, {
    title: "Undoing politely",
    prompt: "The already-pushed commit `e5d91b3` turns out to be wrong. Order the steps: find the commit, inspect it, create the cancelling commit, confirm it's in the log, then send it to GitHub.",
    hint: "List the commits first, then look inside that one, then undo it.",
    explain: "Find the hash, inspect it with `git show`, `git revert` creates a new commit, `git log` confirms it's there, then `git push`.",
  }),

  quiz("git-ignore-01", 1, {
    title: "Jangan pernah di-commit",
    prompt: "File mana yang paling penting dimasukkan ke `.gitignore`?",
    hint: "Pikirkan apa yang berbahaya kalau dilihat orang lain di GitHub.",
    options: [
      ["`index.html`", "Ini kode yang kamu tulis, justru harus di-commit."],
      ["`.env` yang berisi password database", "Betul. Rahasia tidak boleh masuk riwayat Git."],
      ["`README.md`", "README adalah wajah proyekmu di GitHub, harus di-commit."],
      ["`.gitignore`", "`.gitignore` sendiri perlu di-commit supaya tim memakai aturan yang sama."],
    ],
  }, {
    title: "Never commit this",
    prompt: "Which file is most important to put in `.gitignore`?",
    hint: "Think about what would be dangerous for others to see on GitHub.",
    options: [
      ["`index.html`", "That's code you wrote, it should be committed."],
      ["`.env` holding the database password", "Right. Secrets must never enter Git history."],
      ["`README.md`", "The README is your project's face on GitHub, commit it."],
      ["`.gitignore`", "`.gitignore` itself should be committed so the team shares the rules."],
    ],
  }),
  blank("git-ignore-02", "# semua file log\n[[0]].log\n# folder dependency\nnode_modules[[1]]", [["*"], ["/"]], {
    title: "Pola gitignore",
    prompt: "Lengkapi pola untuk mengabaikan semua file berakhiran `.log` dan folder `node_modules`.",
    hint: "Satu tanda berarti 'apa saja', satu tanda lagi menandai folder.",
    explain: "`*.log` cocok dengan semua file .log. Garis miring di akhir `node_modules/` menandai bahwa itu folder.",
  }, {
    title: "gitignore patterns",
    prompt: "Complete the patterns that ignore every `.log` file and the `node_modules` folder.",
    hint: "One symbol means 'anything', another marks a folder.",
    explain: "`*.log` matches every .log file. The trailing slash in `node_modules/` marks it as a folder.",
  }),
  arrange("git-ignore-03", [
    "echo \".env\" >> .gitignore",
    "git rm --cached .env",
    "git add .gitignore",
    "git commit -m \"Berhenti mencatat file env\"",
    "git push",
  ], {
    title: "Menyelamatkan .env yang bocor",
    prompt: "`.env` terlanjur dicatat Git. Susun langkah untuk mengabaikannya: tambahkan ke `.gitignore`, hapus dari catatan Git (bukan dari laptop), masukkan `.gitignore` ke staging, commit, lalu push. Setelah itu tetap ganti password-nya.",
    hint: "File harus berhenti dicatat dulu sebelum perubahan di-commit.",
    explain: "Tambah pola, `git rm --cached` berhenti mencatat file tanpa menghapusnya, add `.gitignore`, commit, push. Password lama tetap ada di commit lama, jadi harus diganti.",
  }, {
    title: "Rescuing a leaked .env",
    prompt: "`.env` is already tracked by Git. Order the steps to ignore it: add it to `.gitignore`, remove it from Git's records (not from the laptop), stage `.gitignore`, commit, then push. Afterwards, still change the password.",
    hint: "The file has to stop being tracked before the change is committed.",
    explain: "Add the pattern, `git rm --cached` stops tracking without deleting, add `.gitignore`, commit, push. The old password is still in old commits, so it must be changed.",
  }),

  // 04 Branch
  quiz("git-branch-01", 3, {
    title: "Kenapa pakai branch?",
    prompt: "Rani ingin mencoba tema gelap, tapi belum yakin hasilnya bagus. Kenapa sebaiknya ia membuat branch?",
    hint: "Ingat analogi side quest.",
    options: [
      ["Supaya file-nya tersalin dua kali di laptop", "Branch tidak menyalin file, hanya membuat penanda baru."],
      ["Karena Git tidak bisa commit di `main`", "Commit di `main` bisa saja, hanya kurang aman untuk eksperimen."],
      ["Supaya otomatis ter-upload ke GitHub", "Branch tidak mengunggah apa pun ke GitHub."],
      ["Supaya `main` tetap aman selama ia bereksperimen", "Betul. Kalau berhasil, di-merge. Kalau gagal, branch-nya tinggal dihapus."],
    ],
  }, {
    title: "Why use a branch?",
    prompt: "Rani wants to try a dark theme but isn't sure it'll look good. Why should she create a branch?",
    hint: "Remember the side quest analogy.",
    options: [
      ["So the files get copied twice on her laptop", "A branch doesn't copy files, it only creates a new marker."],
      ["Because Git can't commit on `main`", "You can commit on `main`, it's just less safe for experiments."],
      ["So it uploads to GitHub automatically", "A branch doesn't upload anything."],
      ["So `main` stays safe while she experiments", "Right. If it works, merge it. If not, delete the branch."],
    ],
  }),
  blank("git-branch-02", "git switch [[0]] fitur-kontak", [["-c"]], {
    title: "Buat dan pindah sekaligus",
    prompt: "Lengkapi perintah untuk membuat branch `fitur-kontak` dan langsung pindah ke sana.",
    hint: "Opsinya satu huruf, singkatan dari create.",
    explain: "`git switch -c nama` membuat branch baru lalu langsung pindah ke sana. Tanpa `-c`, `switch` hanya pindah ke branch yang sudah ada.",
  }, {
    title: "Create and switch at once",
    prompt: "Complete the command that creates the `fitur-kontak` branch and switches to it straight away.",
    hint: "The option is one letter, short for create.",
    explain: "`git switch -c name` creates a new branch and switches to it. Without `-c`, `switch` only moves to an existing branch.",
  }),
  arrange("git-branch-03", [
    "git switch -c tema-gelap",
    "git add style.css",
    "git commit -m \"Coba warna latar gelap\"",
    "git switch main",
    "git branch -D tema-gelap",
  ], {
    title: "Eksperimen yang gagal",
    prompt: "Budi mencoba tema gelap di branch baru, commit, lalu memutuskan tidak jadi. Susun langkahnya sampai branch itu dibuang.",
    hint: "Kamu tidak bisa menghapus branch yang sedang kamu tempati.",
    explain: "Buat branch, commit di sana, kembali ke `main`, lalu hapus. Karena belum di-merge, Git butuh `-D` (huruf besar) untuk membuangnya.",
  }, {
    title: "A failed experiment",
    prompt: "Budi tries a dark theme on a new branch, commits, then decides against it. Order the steps until the branch is thrown away.",
    hint: "You can't delete the branch you're standing on.",
    explain: "Create the branch, commit there, go back to `main`, then delete it. Because it was never merged, Git needs `-D` (capital) to discard it.",
  }),

  quiz("git-merge-01", 0, {
    title: "Arah merge",
    prompt: "Kamu ingin memasukkan hasil branch `fitur-menu` ke `main`. Perintah mana yang benar?",
    hint: "Berdiri di branch penerima, lalu panggil branch yang mau masuk.",
    options: [
      ["`git switch main` lalu `git merge fitur-menu`", "Betul. Aku di `main`, aku menarik `fitur-menu` masuk."],
      ["`git switch fitur-menu` lalu `git merge main`", "Ini kebalikannya: memasukkan `main` ke `fitur-menu`."],
      ["`git merge main fitur-menu` dari branch mana saja", "Merge selalu menggabungkan ke branch yang sedang aktif."],
      ["`git branch -d fitur-menu`", "Ini menghapus branch, bukan menggabungkannya."],
    ],
  }, {
    title: "Merge direction",
    prompt: "You want to bring the work from the `menu-feature` branch into `main`. Which is correct?",
    hint: "Stand on the receiving branch, then call in the branch coming in.",
    options: [
      ["`git switch main` then `git merge menu-feature`", "Right. I'm on `main`, and I pull `menu-feature` in."],
      ["`git switch menu-feature` then `git merge main`", "That's the reverse: it brings `main` into `menu-feature`."],
      ["`git merge main menu-feature` from any branch", "Merge always combines into the active branch."],
      ["`git branch -d menu-feature`", "That deletes the branch instead of merging it."],
    ],
  }),
  quiz("git-merge-02", 2, {
    title: "Fast-forward",
    prompt: "Sejak `fitur-menu` dibuat, tidak ada commit baru di `main`. Apa yang terjadi saat `fitur-menu` di-merge ke `main`?",
    hint: "Kalau `main` tidak maju, cukup penandanya yang digeser.",
    options: [
      ["Pasti terjadi konflik", "Konflik butuh dua perubahan berbeda di baris yang sama. Di sini `main` tidak berubah."],
      ["Git membuat merge commit dengan dua induk", "Merge commit hanya dibutuhkan kalau kedua branch sama-sama maju."],
      ["Fast-forward: penanda `main` digeser ke ujung `fitur-menu`", "Betul. Tidak ada commit baru, riwayat tetap lurus."],
      ["Commit di `fitur-menu` dihapus", "Merge tidak pernah menghapus commit."],
    ],
  }, {
    title: "Fast-forward",
    prompt: "Since `menu-feature` was created, `main` has had no new commits. What happens when `menu-feature` is merged into `main`?",
    hint: "If `main` didn't move, only its marker has to slide.",
    options: [
      ["There's always a conflict", "A conflict needs two different changes to the same line. Here `main` didn't change."],
      ["Git creates a merge commit with two parents", "A merge commit is only needed when both branches moved on."],
      ["A fast-forward: the `main` marker slides to the tip of `menu-feature`", "Right. No new commit, and the history stays straight."],
      ["The commits on `menu-feature` are deleted", "Merging never deletes commits."],
    ],
  }),
  arrange("git-merge-03", [
    "git switch main",
    "git status",
    "git log --oneline main..fitur-menu",
    "git merge fitur-menu",
    "git branch -d fitur-menu",
  ], {
    title: "Merge yang rapi",
    prompt: "Susun langkah menggabungkan `fitur-menu` ke `main`: pindah ke penerima, pastikan bersih, lihat commit yang akan masuk, merge, lalu bersihkan branch-nya.",
    hint: "Branch baru boleh dihapus setelah digabung.",
    explain: "Pindah ke `main`, cek status, intip commit dengan `main..fitur-menu`, merge, lalu hapus branch yang sudah selesai dengan `-d`.",
  }, {
    title: "A tidy merge",
    prompt: "Order the steps to merge `fitur-menu` into `main`: switch to the receiver, make sure it's clean, preview the incoming commits, merge, then clean up the branch.",
    hint: "A branch can only be deleted safely after it's merged.",
    explain: "Switch to `main`, check the status, preview commits with `main..fitur-menu`, merge, then delete the finished branch with `-d`.",
  }),

  quiz("git-konflik-01", 1, {
    title: "Penyebab konflik",
    prompt: "Kapan merge conflict terjadi?",
    hint: "Git menggabungkan otomatis kecuali ia tidak bisa menebak mana yang benar.",
    options: [
      ["Setiap kali dua branch digabung", "Sebagian besar merge berjalan otomatis tanpa konflik."],
      ["Saat dua branch mengubah baris yang sama dengan cara berbeda", "Betul. Git tidak mau asal memilih, jadi kamu yang memutuskan."],
      ["Saat dua branch mengubah file yang berbeda", "File berbeda digabung otomatis tanpa masalah."],
      ["Saat lupa menjalankan `git status`", "`git status` hanya menampilkan keadaan, tidak menyebabkan konflik."],
    ],
  }, {
    title: "What causes a conflict",
    prompt: "When does a merge conflict happen?",
    hint: "Git merges automatically unless it can't tell which version is right.",
    options: [
      ["Every time two branches are merged", "Most merges complete automatically with no conflict."],
      ["When two branches change the same lines in different ways", "Right. Git won't pick at random, so you decide."],
      ["When two branches change different files", "Different files merge automatically."],
      ["When you forget to run `git status`", "`git status` only reports, it never causes conflicts."],
    ],
  }),
  blank("git-konflik-02", "<<<<<<< [[0]]\n  <li>Es teh: Rp4.000</li>\n[[1]]\n  <li>Es teh: Rp5.000</li>\n>>>>>>> harga-baru", [["HEAD"], ["======="]], {
    title: "Penanda konflik",
    prompt: "Lengkapi penanda konflik ini. Baris pertama menunjuk versi branch tempatmu berdiri, dan ada baris pemisah di antara kedua versi.",
    hint: "Penanda posisimu sekarang punya nama yang sudah kamu kenal dari `git log`. Pemisahnya terdiri dari tanda sama dengan.",
    explain: "`<<<<<<< HEAD` membuka versimu, `=======` memisahkan, dan `>>>>>>> harga-baru` menutup versi yang masuk. Ketiganya harus dihapus saat konflik diselesaikan.",
  }, {
    title: "Conflict markers",
    prompt: "Complete these conflict markers. The first line points at the version from the branch you're on, and a divider line sits between the two versions.",
    hint: "The 'you are here' marker has a name you know from `git log`. The divider is made of equals signs.",
    explain: "`<<<<<<< HEAD` opens your version, `=======` divides, and `>>>>>>> harga-baru` closes the incoming version. All three must be removed when resolving.",
  }),
  arrange("git-konflik-03", [
    "git merge harga-baru",
    "git status",
    "code menu.html",
    "git add menu.html",
    "git commit -m \"Gabungkan harga-baru, pakai Rp18.000\"",
  ], {
    title: "Menaklukkan konflik",
    prompt: "Susun langkah dari merge yang konflik sampai selesai: merge, cek file mana yang konflik, buka dan perbaiki file di VS Code, tandai selesai, lalu selesaikan merge.",
    hint: "`git add` dijalankan setelah file diperbaiki, bukan sebelumnya.",
    explain: "Merge berhenti karena konflik, `git status` menunjukkan file both modified, perbaiki dan hapus penanda di editor, `git add` menandai selesai, `git commit` menutup merge.",
  }, {
    title: "Beating the conflict",
    prompt: "Order the steps from a conflicting merge to the finish: merge, check which file conflicts, open and fix the file in VS Code, mark it resolved, then complete the merge.",
    hint: "`git add` comes after the file is fixed, not before.",
    explain: "The merge stops on a conflict, `git status` shows the both-modified file, fix it and remove the markers in the editor, `git add` marks it resolved, `git commit` finishes the merge.",
  }),

  // 05 GitHub
  quiz("git-remote-01", 2, {
    title: "Nama origin",
    prompt: "Apa itu `origin` dalam `git remote add origin https://github.com/rani/resep.git`?",
    hint: "Ia hanya label, seperti `main` untuk branch.",
    options: [
      ["Nama branch utama", "Branch utama biasanya bernama `main`, bukan `origin`."],
      ["Nama akun GitHub", "Nama akun ada di dalam alamatnya, yaitu `rani`."],
      ["Nama pendek untuk alamat remote utama", "Betul. `origin` hanyalah nama kesepakatan untuk remote utama."],
      ["Perintah untuk mengunggah", "Mengunggah dilakukan dengan `git push`."],
    ],
  }, {
    title: "The name origin",
    prompt: "What is `origin` in `git remote add origin https://github.com/rani/recipes.git`?",
    hint: "It's just a label, like `main` for branches.",
    options: [
      ["The name of the main branch", "The main branch is usually called `main`, not `origin`."],
      ["The GitHub account name", "The account name is inside the address: `rani`."],
      ["A short name for the main remote's address", "Right. `origin` is just the conventional name for the main remote."],
      ["The upload command", "Uploading is done with `git push`."],
    ],
  }),
  quiz("git-remote-02", 0, {
    title: "Kunci yang boleh dibagikan",
    prompt: "Setelah `ssh-keygen`, ada file `id_ed25519` dan `id_ed25519.pub`. Mana yang ditempel ke GitHub?",
    hint: "pub singkatan dari public.",
    options: [
      ["`id_ed25519.pub`, kunci publik", "Betul. Kunci publik boleh dibagikan. GitHub memakainya untuk mengenali laptopmu."],
      ["`id_ed25519`, kunci privat", "Kunci privat tidak boleh dibagikan ke siapa pun, termasuk GitHub."],
      ["Keduanya", "Hanya kunci publik yang dibagikan."],
      ["Password akun GitHub", "SSH key justru menggantikan kebutuhan mengetik password."],
    ],
  }, {
    title: "The key you may share",
    prompt: "After `ssh-keygen`, there's `id_ed25519` and `id_ed25519.pub`. Which one goes on GitHub?",
    hint: "pub is short for public.",
    options: [
      ["`id_ed25519.pub`, the public key", "Right. The public key can be shared. GitHub uses it to recognize your laptop."],
      ["`id_ed25519`, the private key", "The private key must never be shared with anyone, GitHub included."],
      ["Both", "Only the public key is shared."],
      ["Your GitHub account password", "An SSH key replaces typing a password."],
    ],
  }),
  blank("git-remote-03", "git remote [[0]] origin https://github.com/rani/resep.git\ngit remote [[1]]", [["add"], ["-v"]], {
    title: "Sambungkan ke GitHub",
    prompt: "Lengkapi perintah untuk menambah remote `origin`, lalu menampilkan daftar remote beserta alamatnya.",
    hint: "Pertama menambah. Lalu opsi satu huruf untuk tampilan lengkap (verbose).",
    explain: "`git remote add nama alamat` menambah remote, `git remote -v` menampilkan alamat fetch dan push-nya.",
  }, {
    title: "Connect to GitHub",
    prompt: "Complete the commands that add the `origin` remote and then list the remotes with their addresses.",
    hint: "First you add. Then a one-letter option for the full (verbose) view.",
    explain: "`git remote add name address` adds a remote, `git remote -v` shows its fetch and push addresses.",
  }),

  quiz("git-push-01", 3, {
    title: "Push ditolak",
    prompt: "`git push` ditolak dengan pesan `rejected ... fetch first`. Apa yang sebaiknya dilakukan?",
    hint: "GitHub punya commit yang belum ada di laptopmu.",
    options: [
      ["`git push --force`", "Ini menimpa commit teman di GitHub. Berbahaya."],
      ["Menghapus repo di GitHub lalu membuat ulang", "Seluruh riwayat dan kerja tim ikut hilang."],
      ["`git commit` sekali lagi", "Commit baru tidak menyelesaikan perbedaan dengan GitHub."],
      ["`git pull`, selesaikan konflik kalau ada, lalu `git push`", "Betul. Ambil dan gabungkan commit baru dulu, baru kirim."],
    ],
  }, {
    title: "Push rejected",
    prompt: "`git push` is rejected with `rejected ... fetch first`. What should you do?",
    hint: "GitHub has commits your laptop doesn't.",
    options: [
      ["`git push --force`", "That overwrites your teammate's commits on GitHub. Dangerous."],
      ["Delete the GitHub repo and recreate it", "All the history and team work would be lost."],
      ["`git commit` once more", "Another commit doesn't fix the difference with GitHub."],
      ["`git pull`, resolve any conflicts, then `git push`", "Right. Fetch and merge the new commits first, then send."],
    ],
  }),
  quiz("git-push-02", 1, {
    title: "fetch vs pull",
    prompt: "Apa beda `git fetch` dan `git pull`?",
    hint: "Salah satunya adalah gabungan dari yang lain ditambah merge.",
    options: [
      ["Sama persis, hanya beda nama", "Keduanya berbeda: satu mengubah branch-mu, satu tidak."],
      ["`fetch` hanya mengunduh kabar, `pull` mengunduh lalu menggabungkan", "Betul. `git pull` = `git fetch` + `git merge`."],
      ["`fetch` mengirim, `pull` mengambil", "Mengirim dilakukan dengan `git push`."],
      ["`fetch` menghapus branch lama", "`fetch` tidak menghapus apa pun."],
    ],
  }, {
    title: "fetch vs pull",
    prompt: "What's the difference between `git fetch` and `git pull`?",
    hint: "One of them is the other plus a merge.",
    options: [
      ["They're identical, just different names", "They differ: one changes your branch, the other doesn't."],
      ["`fetch` only downloads the news, `pull` downloads and merges", "Right. `git pull` = `git fetch` + `git merge`."],
      ["`fetch` sends, `pull` receives", "Sending is `git push`."],
      ["`fetch` deletes old branches", "`fetch` doesn't delete anything."],
    ],
  }),
  arrange("git-push-03", [
    "git pull",
    "git add promo.html",
    "git commit -m \"Tambah promo akhir pekan\"",
    "git push",
  ], {
    title: "Sesi kerja harian",
    prompt: "Susun satu sesi kerja Rani: ambil perubahan teman, pilih file yang ia ubah, commit, lalu kirim ke GitHub.",
    hint: "Mulai hari dengan mengambil, akhiri dengan mengirim.",
    explain: "Pull di awal supaya tidak ketinggalan, add dan commit pekerjaanmu, lalu push di akhir supaya tim bisa mengambilnya.",
  }, {
    title: "A daily work session",
    prompt: "Order one of Rani's work sessions: get teammates' changes, pick the file she changed, commit, then send to GitHub.",
    hint: "Start the day by receiving, end it by sending.",
    explain: "Pull first so you're up to date, add and commit your work, then push at the end so the team can get it.",
  }),

  quiz("git-clone-01", 2, {
    title: "init atau clone?",
    prompt: "Siti ingin ikut mengerjakan proyek yang sudah ada di GitHub. Perintah apa yang ia pakai pertama kali?",
    hint: "Proyeknya sudah ada, ia hanya perlu salinannya.",
    options: [
      ["`git init`", "`git init` membuat repo baru yang kosong, tanpa riwayat proyek itu."],
      ["`git pull`", "`git pull` butuh repo lokal yang sudah tersambung. Siti belum punya."],
      ["`git clone` dengan alamat repo-nya", "Betul. Clone mengunduh file, seluruh riwayat, dan menyambungkan origin."],
      ["Download ZIP", "ZIP tidak membawa riwayat dan remote."],
    ],
  }, {
    title: "init or clone?",
    prompt: "Siti wants to work on a project that already exists on GitHub. Which command does she run first?",
    hint: "The project already exists, she just needs a copy.",
    options: [
      ["`git init`", "`git init` makes a new empty repo, without that project's history."],
      ["`git pull`", "`git pull` needs a connected local repo, which Siti doesn't have yet."],
      ["`git clone` with the repo address", "Right. Clone downloads the files and full history and connects origin."],
      ["Download ZIP", "A ZIP has no history and no remote."],
    ],
  }),
  quiz("git-clone-02", 0, {
    title: "Yang tidak ikut",
    prompt: "Setelah clone, Budi tidak menemukan file `.env`. Kenapa?",
    hint: "Ingat materi .gitignore.",
    options: [
      ["`.env` ada di `.gitignore`, jadi tidak pernah di-commit", "Betul. Clone hanya mengunduh yang di-commit. Biasanya README menjelaskan cara membuat `.env` sendiri."],
      ["Clone-nya gagal", "Clone berhasil, file lain lengkap."],
      ["File tersembunyi tidak pernah ikut clone", "`.gitignore` juga tersembunyi, tapi ikut terunduh karena di-commit."],
      ["Harus `git pull` dulu", "Pull tidak akan membawa file yang tidak pernah di-commit."],
    ],
  }, {
    title: "What doesn't come along",
    prompt: "After cloning, Budi can't find the `.env` file. Why?",
    hint: "Remember the .gitignore lesson.",
    options: [
      ["`.env` is in `.gitignore`, so it was never committed", "Right. Clone only downloads committed files. The README usually explains how to create your own `.env`."],
      ["The clone failed", "The clone worked, every other file is there."],
      ["Hidden files never get cloned", "`.gitignore` is hidden too, but it's downloaded because it's committed."],
      ["He has to `git pull` first", "Pulling won't bring a file that was never committed."],
    ],
  }),
  arrange("git-clone-03", [
    "cd ~/proyek",
    "git clone https://github.com/budisantoso/warung.git",
    "cd warung",
    "git branch -a",
    "git switch fitur-keranjang",
  ], {
    title: "Ikut proyek Budi",
    prompt: "Susun langkah Rani untuk mulai bekerja di branch `fitur-keranjang` milik proyek Budi: pindah ke folder proyek, clone, masuk ke folder hasil clone, lihat semua branch, lalu pindah ke branch itu.",
    hint: "Perintah Git di repo baru hanya bekerja setelah kamu masuk ke foldernya.",
    explain: "Clone dari folder biasa, `cd` ke folder hasilnya, `git branch -a` memperlihatkan branch di origin, lalu `git switch` membuat branch lokal yang berpasangan.",
  }, {
    title: "Joining Budi's project",
    prompt: "Order Rani's steps to start working on the `fitur-keranjang` branch of Budi's project: go to the projects folder, clone, enter the cloned folder, list every branch, then switch to that branch.",
    hint: "Git commands in the new repo only work once you're inside its folder.",
    explain: "Clone from an ordinary folder, `cd` into the result, `git branch -a` shows the branches on origin, then `git switch` creates a paired local branch.",
  }),
  // 06 Kolaborasi
  quiz("git-pr-01", 2, {
    title: "Apa itu pull request?",
    prompt: "Apa fungsi pull request di GitHub?",
    hint: "Nama lainnya: permintaan untuk menggabungkan.",
    options: [
      ["Mengunduh repo orang lain", "Itu fungsi `git clone`."],
      ["Menghapus branch yang sudah lama", "Menghapus branch bukan tujuan pull request."],
      ["Mengusulkan agar perubahan di satu branch digabung ke branch lain setelah ditinjau", "Betul. Tim bisa membaca perubahan, berdiskusi, lalu menggabungkannya."],
      ["Mengirim file ke komputer teman", "Pull request adalah usulan penggabungan, bukan pengiriman file."],
    ],
  }, {
    title: "What is a pull request?",
    prompt: "What is a pull request for on GitHub?",
    hint: "Think: a request to merge.",
    options: [
      ["Downloading someone else's repo", "That is what `git clone` does."],
      ["Deleting an old branch", "Deleting branches is not the goal of a pull request."],
      ["Proposing that the changes on one branch be merged into another after review", "Right. The team can read the changes, discuss, then merge them."],
      ["Sending files to a friend's computer", "A pull request is a merge proposal, not a file transfer."],
    ],
  }),
  blank("git-pr-02", "git [[0]] -c fitur-promo\ngit add .\ngit commit -m \"Tambah promo\"\ngit [[1]] -u origin fitur-promo", [["switch"], ["push"]], {
    title: "Siapkan branch untuk PR",
    prompt: "Lengkapi perintah: buat dan pindah ke branch baru, lalu kirim branch itu ke GitHub supaya bisa dibuatkan pull request.",
    hint: "Satu perintah untuk berpindah branch, satu untuk mengirim.",
    explain: "`git switch -c` membuat branch baru, `git push -u origin nama` mengirimnya ke GitHub. Setelah itu tombol Compare & pull request muncul.",
  }, {
    title: "Prepare a branch for a PR",
    prompt: "Complete the commands: create and move to a new branch, then send it to GitHub so a pull request can be opened.",
    hint: "One command moves between branches, one sends.",
    explain: "`git switch -c` creates a new branch and `git push -u origin name` sends it to GitHub. Then the Compare & pull request button appears.",
  }),
  arrange("git-pr-03", [
    "git switch main",
    "git pull",
    "git switch -c fitur-footer",
    "git add footer.html",
    "git commit -m \"Tambah footer\"",
    "git push -u origin fitur-footer",
  ], {
    title: "Dari main sampai siap PR",
    prompt: "Susun urutan yang rapi: perbarui main, buat branch fitur, simpan pekerjaan, lalu kirim ke GitHub.",
    hint: "Branch baru sebaiknya dibuat dari main yang sudah terbaru.",
    explain: "Pindah ke main dan pull dulu, baru buat branch, commit, lalu push. Branch fitur jadi berangkat dari kode terbaru.",
  }, {
    title: "From main to PR-ready",
    prompt: "Order a tidy routine: update main, create a feature branch, save the work, then send it to GitHub.",
    hint: "A new branch should start from an up-to-date main.",
    explain: "Switch to main and pull first, then branch, commit and push. The feature branch starts from the latest code.",
  }),
  quiz("git-review-01", 0, {
    title: "Reviewer minta perubahan",
    prompt: "Reviewer meminta kamu mengubah satu baris di pull request yang sudah terbuka. Apa yang kamu lakukan?",
    hint: "Pull request mengikuti branch-nya.",
    options: [
      ["Edit, commit, dan push lagi ke branch yang sama. PR ikut terbarui", "Betul. Commit baru otomatis muncul di pull request yang sama."],
      ["Tutup PR lalu buat repo baru", "Tidak perlu. PR yang sama bisa diperbarui."],
      ["Edit langsung di main", "Itu melewati proses review."],
      ["Menunggu reviewer mengedit sendiri", "Pemilik PR yang biasanya memperbaikinya."],
    ],
  }, {
    title: "A reviewer asks for changes",
    prompt: "A reviewer asks you to change one line in an open pull request. What do you do?",
    hint: "A pull request follows its branch.",
    options: [
      ["Edit, commit and push to the same branch. The PR updates itself", "Right. New commits show up in the same pull request automatically."],
      ["Close the PR and create a new repo", "Not needed. The same PR can be updated."],
      ["Edit main directly", "That skips the review."],
      ["Wait for the reviewer to edit it", "The PR author usually makes the fixes."],
    ],
  }),
  quiz("git-review-02", 3, {
    title: "Setelah PR digabung",
    prompt: "PR kamu sudah di-merge di GitHub. Apa langkah berikutnya di laptopmu?",
    hint: "Laptopmu belum tahu bahwa main di GitHub sudah berubah.",
    options: [
      ["Tidak ada, laptop otomatis ikut", "Git tidak mengunduh sendiri. Kamu harus menjalankan perintahnya."],
      ["`git init` lagi", "Repo sudah ada, tidak perlu init."],
      ["`git reset --hard` tanpa tujuan", "Itu berbahaya dan tidak diperlukan."],
      ["`git switch main` lalu `git pull`", "Betul. Dengan begitu main lokalmu memuat hasil merge."],
    ],
  }, {
    title: "After the PR is merged",
    prompt: "Your PR was merged on GitHub. What is the next step on your laptop?",
    hint: "Your laptop doesn't know yet that main on GitHub changed.",
    options: [
      ["Nothing, the laptop follows automatically", "Git doesn't download by itself. You run the command."],
      ["`git init` again", "The repo already exists, no init needed."],
      ["`git reset --hard` for no reason", "That is dangerous and not needed."],
      ["`git switch main` then `git pull`", "Right. That brings the merge result into your local main."],
    ],
  }),
  blank("git-review-03", "git switch main\ngit [[0]]\ngit branch [[1]] fitur-promo", [["pull"], ["-d"]], {
    title: "Bersih-bersih branch",
    prompt: "Setelah PR digabung: perbarui main, lalu hapus branch fitur lokal yang sudah selesai.",
    hint: "Perintah untuk mengambil dan opsi hapus yang aman (huruf kecil).",
    explain: "`git pull` memperbarui main, dan `git branch -d` menghapus branch yang sudah digabung dengan aman.",
  }, {
    title: "Branch cleanup",
    prompt: "After the PR is merged: update main, then delete the finished local feature branch.",
    hint: "The fetch-and-merge command and the safe delete option (lowercase).",
    explain: "`git pull` updates main and `git branch -d` safely deletes a branch that has been merged.",
  }),
  quiz("git-fork-01", 1, {
    title: "Fork",
    prompt: "Apa itu fork?",
    hint: "Kamu tidak punya izin push ke repo orang asing.",
    options: [
      ["Branch baru di repo orang lain", "Branch ada di dalam satu repo. Fork membuat repo sendiri."],
      ["Salinan repo orang lain di akun GitHub-mu sendiri", "Betul. Kamu bebas mengubahnya, lalu mengusulkan perubahan lewat pull request."],
      ["Perintah untuk menghapus riwayat", "Fork tidak menghapus apa pun."],
      ["Nama lain dari `git clone`", "Clone mengunduh ke laptop. Fork menyalin di GitHub."],
    ],
  }, {
    title: "Fork",
    prompt: "What is a fork?",
    hint: "You have no push permission on a stranger's repo.",
    options: [
      ["A new branch in someone else's repo", "A branch lives inside one repo. A fork creates your own repo."],
      ["A copy of someone else's repo under your own GitHub account", "Right. You can change it freely, then propose the changes with a pull request."],
      ["A command that deletes history", "A fork deletes nothing."],
      ["Another name for `git clone`", "Clone downloads to your laptop. A fork copies on GitHub."],
    ],
  }),
  blank("git-fork-02", "git clone https://github.com/rani/proyek.git\ngit remote add [[0]] https://github.com/pemilik/proyek.git\ngit [[1]] upstream", [["upstream"], ["fetch"]], {
    title: "Menyambung ke repo asli",
    prompt: "Setelah clone fork-mu, tambahkan remote bernama untuk repo asli, lalu ambil isinya tanpa menggabungkan.",
    hint: "Nama kebiasaan untuk repo asli artinya hulu. Perintah mengambil tanpa merge bukan pull.",
    explain: "Remote kebiasaan untuk repo asli bernama `upstream`. `git fetch upstream` mengunduh perubahannya tanpa menggabungkan.",
  }, {
    title: "Connecting to the original repo",
    prompt: "After cloning your fork, add a remote for the original repo, then download its content without merging.",
    hint: "The conventional name for the original means upstream. The no-merge download command is not pull.",
    explain: "By convention the original repo's remote is called `upstream`. `git fetch upstream` downloads its changes without merging.",
  }),
  arrange("git-fork-03", [
    "git remote -v",
    "git switch main",
    "git fetch upstream",
    "git merge upstream/main",
    "git push origin main",
  ], {
    title: "Menyamakan fork",
    prompt: "Susun cara menyamakan main di forkmu dengan repo asli.",
    hint: "Ambil dulu, gabungkan, baru kirim ke forkmu.",
    explain: "Cek remote, pindah ke main, fetch dari upstream, merge `upstream/main`, lalu push ke `origin` yaitu forkmu.",
  }, {
    title: "Syncing your fork",
    prompt: "Order the steps that bring your fork's main level with the original repo.",
    hint: "Download first, merge, then send to your fork.",
    explain: "Check remotes, switch to main, fetch from upstream, merge `upstream/main`, then push to `origin`, which is your fork.",
  }),
  // 07 Kebiasaan baik
  quiz("git-msg-01", 2, {
    title: "Pesan commit yang jelas",
    prompt: "Mana pesan commit yang paling berguna?",
    hint: "Bayangkan kamu membaca riwayat enam bulan lagi.",
    options: [
      ["`update`", "Terlalu umum, tidak jelas apa yang berubah."],
      ["`perbaikan lagi lagi`", "Tidak menjelaskan apa yang diperbaiki."],
      ["`Perbaiki harga menu yang salah di halaman promo`", "Betul. Pendek, spesifik, dan menjelaskan apa yang berubah."],
      ["`asdf`", "Tidak bermakna sama sekali."],
    ],
  }, {
    title: "A clear commit message",
    prompt: "Which commit message is the most useful?",
    hint: "Imagine reading the history six months from now.",
    options: [
      ["`update`", "Too generic, it doesn't say what changed."],
      ["`fixed again again`", "It doesn't say what was fixed."],
      ["`Fix wrong menu price on the promo page`", "Right. Short, specific and it says what changed."],
      ["`asdf`", "Meaningless."],
    ],
  }),
  quiz("git-msg-02", 1, {
    title: "Commit kecil",
    prompt: "Kenapa satu commit sebaiknya berisi satu perubahan yang fokus?",
    hint: "Pikirkan saat ada satu perubahan yang ingin dibatalkan.",
    options: [
      ["Supaya jumlah commit terlihat banyak", "Tujuannya bukan angka."],
      ["Supaya mudah dibaca, dicari, dan dibatalkan tanpa ikut membuang hal lain", "Betul. Commit fokus membuat riwayat berguna."],
      ["Karena Git membatasi ukuran commit", "Git tidak membatasi sesempit itu."],
      ["Supaya tidak perlu pesan commit", "Pesan tetap penting."],
    ],
  }, {
    title: "Small commits",
    prompt: "Why should one commit hold one focused change?",
    hint: "Think of wanting to undo just one change.",
    options: [
      ["So the commit count looks big", "The point isn't the number."],
      ["So it is easy to read, find and undo without throwing away other things", "Right. Focused commits make history useful."],
      ["Because Git limits commit size", "Git has no such tight limit."],
      ["So no commit message is needed", "The message still matters."],
    ],
  }),
  blank("git-msg-03", "git commit --[[0]] -m \"Perbaiki typo di judul\"", [["amend"]], {
    title: "Memperbaiki commit terakhir",
    prompt: "Kamu baru saja commit dan salah ketik pesannya. Lengkapi opsi yang mengubah commit terakhir.",
    hint: "Kata Inggris untuk mengoreksi.",
    explain: "`git commit --amend` mengganti commit terakhir. Pakai hanya sebelum commit itu di-push.",
  }, {
    title: "Fixing the last commit",
    prompt: "You just committed and mistyped the message. Complete the option that rewrites the last commit.",
    hint: "The English word for correcting.",
    explain: "`git commit --amend` replaces the last commit. Use it only before that commit is pushed.",
  }),
  quiz("git-flow-01", 3, {
    title: "Kenapa tidak langsung di main?",
    prompt: "Kenapa tim biasanya bekerja di feature branch, bukan langsung di main?",
    hint: "Main adalah versi yang harus selalu sehat.",
    options: [
      ["Karena main tidak bisa di-commit", "Bisa, tetapi tidak disarankan."],
      ["Karena branch lebih cepat", "Kecepatan bukan alasannya."],
      ["Karena Git mewajibkannya", "Git tidak mewajibkan."],
      ["Supaya pekerjaan setengah jadi tidak merusak main dan bisa ditinjau dulu", "Betul. Main tetap stabil dan perubahan lewat review."],
    ],
  }, {
    title: "Why not work on main?",
    prompt: "Why do teams usually work on feature branches instead of main directly?",
    hint: "Main is the version that must always stay healthy.",
    options: [
      ["Because main can't be committed to", "It can, but it is discouraged."],
      ["Because branches are faster", "Speed isn't the reason."],
      ["Because Git requires it", "Git doesn't require it."],
      ["So half-finished work doesn't break main and can be reviewed first", "Right. Main stays stable and changes go through review."],
    ],
  }),
  arrange("git-flow-02", [
    "git switch main",
    "git pull",
    "git switch -c fitur-keranjang",
    "git add .",
    "git commit -m \"Tambah tombol keranjang\"",
    "git push -u origin fitur-keranjang",
  ], {
    title: "Alur feature branch",
    prompt: "Susun alur harian satu fitur, dari main sampai dikirim ke GitHub.",
    hint: "Mulai dari main terbaru, akhiri dengan push.",
    explain: "Perbarui main, buat branch fitur, simpan pekerjaan dengan add dan commit, lalu push.",
  }, {
    title: "The feature branch flow",
    prompt: "Order the daily flow for one feature, from main to pushed on GitHub.",
    hint: "Start from the latest main, end with a push.",
    explain: "Update main, create the feature branch, save work with add and commit, then push.",
  }),
  quiz("git-flow-03", 0, {
    title: "Nama branch",
    prompt: "Mana nama branch yang paling baik?",
    hint: "Nama harus menjelaskan tujuannya, tanpa spasi.",
    options: [
      ["`fitur-halaman-kontak`", "Betul. Jelas tujuannya dan tanpa spasi."],
      ["`branch1`", "Tidak menjelaskan isi."],
      ["`kerjaan rani baru`", "Spasi membuat nama sulit dipakai di terminal."],
      ["`final-final-beneran`", "Tidak menjelaskan apa pun."],
    ],
  }, {
    title: "Branch names",
    prompt: "Which branch name is best?",
    hint: "A name should explain its purpose, with no spaces.",
    options: [
      ["`feature-contact-page`", "Right. Clear purpose and no spaces."],
      ["`branch1`", "It doesn't describe the content."],
      ["`rani new work`", "Spaces make the name awkward in the terminal."],
      ["`final-final-really`", "Says nothing."],
    ],
  }),
  quiz("git-stash-01", 1, {
    title: "Menyimpan sementara",
    prompt: "Kamu sedang mengedit tetapi harus pindah branch sekarang. Apa fungsi `git stash`?",
    hint: "Seperti menyimpan barang di loker sebentar.",
    options: [
      ["Menghapus semua editanmu", "Stash menyimpan, tidak membuang."],
      ["Menyimpan editan yang belum di-commit ke tempat sementara supaya folder bersih", "Betul. Nanti dikembalikan dengan `git stash pop`."],
      ["Mengirim editan ke GitHub", "Stash hanya lokal."],
      ["Membuat commit permanen", "Stash bukan commit biasa."],
    ],
  }, {
    title: "Saving it for later",
    prompt: "You are mid-edit but must switch branch now. What does `git stash` do?",
    hint: "Like putting your things in a locker for a while.",
    options: [
      ["Deletes all your edits", "Stash saves, it doesn't throw away."],
      ["Stores uncommitted edits in a temporary place so the folder is clean", "Right. You bring them back later with `git stash pop`."],
      ["Sends the edits to GitHub", "Stash is local only."],
      ["Makes a permanent commit", "A stash is not a normal commit."],
    ],
  }),
  blank("git-stash-02", "git [[0]]\ngit switch main\n# fix something, then come back\ngit switch fitur-menu\ngit stash [[1]]", [["stash"], ["pop"]], {
    title: "Simpan dan ambil lagi",
    prompt: "Lengkapi perintah untuk menyimpan editan sementara dan mengembalikannya.",
    hint: "Perintahnya sama dengan nama fiturnya. Untuk mengambil kembali, kata Inggris untuk mengeluarkan.",
    explain: "`git stash` menyimpan editan, `git stash pop` mengembalikan dan menghapusnya dari daftar stash.",
  }, {
    title: "Stash and restore",
    prompt: "Complete the commands that save edits temporarily and bring them back.",
    hint: "The command is named after the feature. To bring back, the word for taking something out.",
    explain: "`git stash` stores edits and `git stash pop` restores them and removes them from the stash list.",
  }),
  arrange("git-stash-03", [
    "git stash",
    "git switch main",
    "git pull",
    "git switch fitur-menu",
    "git stash pop",
  ], {
    title: "Interupsi mendadak",
    prompt: "Susun cara Rani menangani interupsi: simpan editan, ambil main terbaru, lalu kembali dan lanjut.",
    hint: "Simpan dulu sebelum pindah, ambil kembali setelah pulang.",
    explain: "Stash dulu supaya bersih, pindah ke main dan pull, kembali ke branch kerja, lalu `stash pop`.",
  }, {
    title: "A sudden interruption",
    prompt: "Order how Rani handles an interruption: store edits, get the latest main, then return and continue.",
    hint: "Store before leaving, bring back after returning.",
    explain: "Stash first so the folder is clean, switch to main and pull, return to the work branch, then `stash pop`.",
  }),
  quiz("git-rescue-01", 2, {
    title: "Menemukan commit yang hilang",
    prompt: "Setelah `git reset --hard`, commit-mu terlihat hilang dari `git log`. Perintah mana yang menampilkan riwayat perpindahan HEAD supaya bisa ditemukan lagi?",
    hint: "Namanya menyebut log dari referensi.",
    options: [
      ["`git status`", "Status hanya menunjukkan keadaan sekarang."],
      ["`git diff`", "Diff membandingkan isi, bukan riwayat HEAD."],
      ["`git reflog`", "Betul. Reflog mencatat ke mana HEAD pernah berada, termasuk commit yang tampak hilang."],
      ["`git remote -v`", "Itu menampilkan alamat remote."],
    ],
  }, {
    title: "Finding a lost commit",
    prompt: "After `git reset --hard`, your commit seems gone from `git log`. Which command shows where HEAD has been, so you can find it?",
    hint: "The name mentions a log of references.",
    options: [
      ["`git status`", "Status only shows the current state."],
      ["`git diff`", "Diff compares content, not HEAD history."],
      ["`git reflog`", "Right. Reflog records where HEAD has been, including commits that seem lost."],
      ["`git remote -v`", "That shows remote addresses."],
    ],
  }),
  blank("git-rescue-02", "git [[0]]\n# found it: abc1234\ngit switch -c selamat [[1]]", [["reflog"], ["abc1234"]], {
    title: "Menyelamatkan commit",
    prompt: "Lihat riwayat HEAD, lalu buat branch baru yang menunjuk ke commit yang ketemu (abc1234).",
    hint: "Branch baru bisa dimulai dari commit tertentu dengan menuliskan id-nya di akhir.",
    explain: "`git reflog` menampilkan id commit, dan `git switch -c nama id` membuat branch dari commit itu. Pekerjaanmu selamat.",
  }, {
    title: "Rescuing a commit",
    prompt: "Look at the HEAD history, then create a new branch pointing at the commit you found (abc1234).",
    hint: "A new branch can start from a specific commit by writing its id at the end.",
    explain: "`git reflog` shows commit ids and `git switch -c name id` makes a branch from that commit. Your work is safe.",
  }),
  quiz("git-rescue-03", 1, {
    title: "Password terlanjur ter-commit",
    prompt: "Kamu tidak sengaja push file berisi password ke repo publik. Apa langkah pertama yang paling penting?",
    hint: "Anggap orang lain mungkin sudah melihatnya.",
    options: [
      ["Hapus file di commit berikutnya lalu tenang", "Isinya tetap ada di riwayat dan bisa dilihat."],
      ["Ganti password itu sekarang juga", "Betul. Rahasia yang pernah terbuka harus dianggap bocor, jadi ganti dulu, baru bersihkan riwayat."],
      ["Menghapus akun GitHub", "Berlebihan dan tidak menyelesaikan kebocoran."],
      ["Menunggu sampai ada yang sadar", "Jangan menunggu."],
    ],
  }, {
    title: "A password got committed",
    prompt: "You accidentally pushed a file with a password to a public repo. What is the most important first step?",
    hint: "Assume someone may have already seen it.",
    options: [
      ["Delete the file in the next commit and relax", "The content stays in history and can be viewed."],
      ["Change that password right now", "Right. A secret that was exposed must be treated as leaked, so change it first, then clean history."],
      ["Delete the GitHub account", "Overkill and doesn't fix the leak."],
      ["Wait until someone notices", "Don't wait."],
    ],
  }),
  // 08 GitHub Pages
  quiz("git-pages-01", 0, {
    title: "Apa itu GitHub Pages?",
    prompt: "GitHub Pages cocok untuk apa?",
    hint: "Ia menyajikan file apa adanya.",
    options: [
      ["Menayangkan website statis (HTML, CSS, JS) gratis dari repo", "Betul. Cocok untuk portofolio dan halaman proyek."],
      ["Menjalankan database server", "Pages hanya untuk file statis."],
      ["Menjalankan program Python di server", "Tidak ada kode server di Pages."],
      ["Mengganti `git push`", "Pages memakai hasil push."],
    ],
  }, {
    title: "What is GitHub Pages?",
    prompt: "What is GitHub Pages good for?",
    hint: "It serves files as they are.",
    options: [
      ["Publishing a static website (HTML, CSS, JS) for free from a repo", "Right. Great for portfolios and project pages."],
      ["Running a database server", "Pages only serves static files."],
      ["Running Python programs on a server", "There is no server code on Pages."],
      ["Replacing `git push`", "Pages builds on what you push."],
    ],
  }),
  quiz("git-pages-02", 2, {
    title: "Alamat website",
    prompt: "Akunmu bernama `rani` dan repo-nya `portofolio`. Alamat Pages-nya biasanya?",
    hint: "Nama akun di depan, nama repo di jalur.",
    options: [
      ["`github.com/rani/portofolio.html`", "Itu bukan format Pages."],
      ["`portofolio.com/rani`", "Itu domain lain."],
      ["`rani.github.io/portofolio`", "Betul. Pola: akun.github.io/nama-repo."],
      ["`pages.github.com/portofolio`", "Bukan pola alamat Pages."],
    ],
  }, {
    title: "The website address",
    prompt: "Your account is `rani` and the repo is `portofolio`. What is the usual Pages address?",
    hint: "Account name first, repo name in the path.",
    options: [
      ["`github.com/rani/portofolio.html`", "That is not the Pages format."],
      ["`portofolio.com/rani`", "That is a different domain."],
      ["`rani.github.io/portofolio`", "Right. The pattern is account.github.io/repo-name."],
      ["`pages.github.com/portofolio`", "Not the Pages address pattern."],
    ],
  }),
  arrange("git-pages-03", [
    "git init",
    "git add .",
    "git commit -m \"Portofolio pertamaku\"",
    "git branch -M main",
    "git remote add origin https://github.com/rani/portofolio.git",
    "git push -u origin main",
  ], {
    title: "Dari folder ke GitHub",
    prompt: "Susun perintah untuk mengirim folder portofolio ke repo baru di GitHub, sebelum mengaktifkan Pages.",
    hint: "Buat repo lokal, simpan, beri nama branch, sambung remote, kirim.",
    explain: "init, add, commit, namai branch main, sambungkan origin, lalu push. Setelah itu aktifkan Pages di Settings.",
  }, {
    title: "From folder to GitHub",
    prompt: "Order the commands that send the portfolio folder to a new GitHub repo, before enabling Pages.",
    hint: "Create the local repo, save, name the branch, connect the remote, send.",
    explain: "init, add, commit, name the branch main, connect origin, then push. Afterwards enable Pages in Settings.",
  }),
  quiz("git-readme-01", 1, {
    title: "Fungsi README",
    prompt: "Apa fungsi file `README.md` di sebuah repo?",
    hint: "Ia tampil di halaman depan repo.",
    options: [
      ["Menjalankan program otomatis", "README hanyalah teks."],
      ["Memperkenalkan proyek: apa itu, cara memakai, dan cara menjalankannya", "Betul. Itu pintu masuk pertama bagi pengunjung."],
      ["Menyimpan password", "Jangan pernah menaruh rahasia di sana."],
      ["Menggantikan `.gitignore`", "Fungsinya berbeda."],
    ],
  }, {
    title: "What a README is for",
    prompt: "What is the `README.md` file for in a repo?",
    hint: "It appears on the repo's front page.",
    options: [
      ["Running the program automatically", "A README is just text."],
      ["Introducing the project: what it is, how to use it and how to run it", "Right. It is the first door for visitors."],
      ["Storing passwords", "Never put secrets there."],
      ["Replacing `.gitignore`", "It has a different job."],
    ],
  }),
  blank("git-readme-02", "[[0]] Portofolio Rani\n\n[[1]] Cara melihat\n\nBuka `index.html` di browser.", [["#"], ["##"]], {
    title: "Judul di Markdown",
    prompt: "Lengkapi tanda Markdown: judul utama memakai satu tanda, subjudul memakai dua tanda.",
    hint: "Tanda pagar. Satu untuk judul, dua untuk subjudul.",
    explain: "`#` membuat judul besar dan `##` membuat subjudul. README memakai Markdown.",
  }, {
    title: "Headings in Markdown",
    prompt: "Complete the Markdown marks: the main heading uses one mark, a subheading uses two.",
    hint: "The hash sign. One for a title, two for a subheading.",
    explain: "`#` makes a big heading and `##` a subheading. READMEs are written in Markdown.",
  }),
  quiz("git-readme-03", 3, {
    title: "Nama file yang tampil",
    prompt: "GitHub otomatis menampilkan isi file mana di halaman depan repo?",
    hint: "Namanya berarti baca aku.",
    options: [
      ["`index.html`", "Itu halaman website, bukan halaman depan repo."],
      ["`notes.txt`", "Tidak ditampilkan otomatis."],
      ["`.gitignore`", "Itu daftar file yang diabaikan."],
      ["`README.md`", "Betul. GitHub menampilkannya di bawah daftar file."],
    ],
  }, {
    title: "The file that is shown",
    prompt: "Which file does GitHub automatically show on the repo's front page?",
    hint: "Its name means read me.",
    options: [
      ["`index.html`", "That is the website page, not the repo front page."],
      ["`notes.txt`", "Not shown automatically."],
      ["`.gitignore`", "That is the list of ignored files."],
      ["`README.md`", "Right. GitHub renders it under the file list."],
    ],
  }),
  // 09 Proyek akhir
  arrange("git-proyek-01", [
    "git clone https://github.com/rani/portofolio.git",
    "cd portofolio",
    "git switch -c fitur-kontak",
    "git add kontak.html",
    "git commit -m \"Tambah halaman kontak\"",
    "git push -u origin fitur-kontak",
    "git switch main",
    "git pull",
  ], {
    title: "Satu putaran lengkap",
    prompt: "Susun satu putaran kerja: clone, buat branch, commit, push, lalu kembali ke main dan ambil hasil merge.",
    hint: "Clone dan masuk folder dulu. Setelah push dan PR digabung, kembali ke main.",
    explain: "Clone, masuk folder, buat branch, add, commit, push. Setelah PR digabung di GitHub, pindah ke main dan pull.",
  }, {
    title: "One complete loop",
    prompt: "Order one work loop: clone, create a branch, commit, push, then return to main and fetch the merge result.",
    hint: "Clone and enter the folder first. After the push and merged PR, return to main.",
    explain: "Clone, enter the folder, branch, add, commit, push. After the PR is merged on GitHub, switch to main and pull.",
  }),
  quiz("git-proyek-02", 2, {
    title: "Sebelum membuka PR",
    prompt: "Mana kebiasaan yang paling baik sebelum membuka pull request?",
    hint: "Hormati waktu reviewer.",
    options: [
      ["Langsung buka PR tanpa melihat perubahan", "Kamu bisa membawa kesalahan yang mudah dilihat."],
      ["Menggabungkan semua pekerjaan seminggu dalam satu PR", "PR besar sulit ditinjau."],
      ["Baca ulang perubahanmu sendiri dan beri judul dan penjelasan yang jelas", "Betul. PR yang kecil dan jelas cepat ditinjau."],
      ["Menghapus riwayat supaya rapi", "Tidak perlu dan berisiko."],
    ],
  }, {
    title: "Before opening a PR",
    prompt: "Which habit is best before opening a pull request?",
    hint: "Respect the reviewer's time.",
    options: [
      ["Open the PR without looking at the changes", "You may ship mistakes that are easy to spot."],
      ["Bundle a whole week of work in one PR", "Big PRs are hard to review."],
      ["Re-read your own changes and write a clear title and description", "Right. Small, clear PRs get reviewed quickly."],
      ["Delete history to make it tidy", "Not needed and risky."],
    ],
  }),
  blank("git-proyek-03", "git log --[[0]] --[[1]] --all", [["oneline", "graph"], ["graph", "oneline"]], {
    title: "Melihat peta riwayat",
    prompt: "Lengkapi opsi agar riwayat tampil satu baris per commit, dalam bentuk grafik branch.",
    hint: "Satu kata berarti satu baris, satu kata lagi berarti grafik.",
    explain: "`--oneline` meringkas tiap commit jadi satu baris, `--graph` menggambar cabang, dan `--all` menyertakan semua branch.",
  }, {
    title: "Viewing the history map",
    prompt: "Complete the options so history shows one line per commit, drawn as a branch graph.",
    hint: "One word means one line, the other means graph.",
    explain: "`--oneline` shrinks each commit to one line, `--graph` draws the branches and `--all` includes every branch.",
  }),
];

export default pack;

import { ask, gap, order, terminal, type LabStep } from "@/lib/exercise-pack";

export const IDENTITY = ['git config --global user.name "Rani"', "git config --global user.email rani@example.com", "git config --global init.defaultBranch main"];
export const REPO = [...IDENTITY, "mkdir shop", "cd shop", "git init", 'echo "Donut 4000" > menu.txt', "git add menu.txt", 'git commit -m "Add donut"'];
export const TWO = [...REPO, 'echo "Pie 15000" >> menu.txt', 'git commit -am "Add pie"'];

/** Every lab that continues an existing repo starts by going into it. */
export const enter: LabStep = [
  ["Masuk ke folder `shop`.", "Go into the folder `shop`."],
  [{ cwd: "shop" }],
  [
    ["Kamu mulai di folder luar. Lihat isinya dengan `ls`.", "You start in the outer folder. See what is there with `ls`."],
    ["Pindah folder dengan `cd`, lalu nama foldernya.", "Change folders with `cd`, then the folder's name."],
    ["Untuk folder `photos`, contohnya `cd photos`.", "For a folder `photos` it would be `cd photos`."],
  ],
  "cd shop",
];

/** Modules 1 to 4: first commits, undoing and branches. */
export const dasar = [
  terminal(
    "git-vcs-04",
    [
      ["Rusak, lalu kembalikan", "Break it, then bring it back"],
      ["Di folder `shop` ada `menu.txt` dengan dua commit. Rusak file itu dengan sengaja, lalu minta Git mengembalikannya.", "The folder `shop` has a `menu.txt` with two commits. Break the file on purpose, then ask Git to bring it back."],
      ["Tidak ada yang bisa rusak sungguhan di sini.", "Nothing can really break here."],
      ["Yang sudah di-commit bisa diambil lagi kapan saja.", "What you committed can be brought back at any time."],
    ],
    [
      enter,
      [
        ["Lihat riwayatnya, satu baris per commit.", "Look at the history, one line per commit."],
        [{ ran: "git log" }],
        [
          ["Riwayat disebut *log*.", "A history is called a *log*."],
          ["Pakai `git log`, dan tambahkan `--oneline` supaya ringkas.", "Use `git log`, and add `--oneline` to keep it short."],
          ["Untuk satu commit terakhir saja: `git log -1`.", "For only the last commit: `git log -1`."],
        ],
        "git log --oneline",
      ],
      [
        ["Timpa seluruh isi `menu.txt` dengan kata `oops`.", "Overwrite all of `menu.txt` with the word `oops`."],
        [{ file: "shop/menu.txt", has: "oops" }],
        [
          ["`echo` menulis, dan sebuah tanda mengarahkannya ke file.", "`echo` writes, and a sign sends it to a file."],
          ["Satu tanda `>` mengganti isi file.", "One `>` replaces what is in the file."],
          ["Contoh lain: `echo \"hello\" > note.txt`.", "Another example: `echo \"hello\" > note.txt`."],
        ],
        'echo "oops" > menu.txt',
      ],
      [
        ["Kembalikan `menu.txt` seperti di commit terakhir.", "Bring `menu.txt` back as it was in the last commit."],
        [{ file: "shop/menu.txt", has: "Donut 4000\nPie 15000" }],
        [
          ["Perintahnya berarti *memulihkan*.", "The command means *bring back*."],
          ["Pakai `git restore`, lalu nama filenya.", "Use `git restore`, then the file's name."],
          ["Untuk file lain: `git restore note.txt`.", "For another file: `git restore note.txt`."],
        ],
        "git restore menu.txt",
      ],
    ],
    { setup: TWO },
  ),
  ask(
    "git-vcs-05",
    ["Yang mana Git?", "Which one is Git?"],
    ["Rani ingin tahu baris mana yang berubah sejak minggu lalu, di laptop tanpa internet. Apa yang dibutuhkan?", "Rani wants to know which lines changed since last week, on a laptop without internet. What is needed?"],
    ["Riwayatnya ada di mana?", "Where is the history?"],
    [
      [["Git", "Git"], ["Riwayatnya ada di folder `.git` di laptop.", "The history is in the `.git` folder on the laptop."]],
      [["GitHub", "GitHub"], ["GitHub adalah website, jadi butuh internet.", "GitHub is a website, so it needs the internet."]],
      [["Salinan `shop-new.html`", "A copy called `shop-new.html`"], ["Salinan tidak menunjukkan baris mana yang berbeda.", "A copy does not show which lines differ."]],
      [["Tombol Undo di editor", "The editor's undo button"], ["Undo biasanya hilang setelah editor ditutup.", "Undo is usually gone once you close the editor."]],
    ],
  ),
  gap(
    "git-vcs-06",
    [
      ["Tiga perintah, tiga guna", "Three commands, three uses"],
      ["Lengkapi: lihat riwayat, lihat baris yang berubah, lalu kembalikan sebuah file.", "Complete it: see the history, see the changed lines, then bring back a file."],
      ["Catatan, perbedaan (singkatan), dan pulihkan.", "A record, a difference (shortened) and bring back."],
      ["Ketiganya hanya membaca atau memulihkan. Commit-mu tidak berubah.", "These only read or bring back. Your commits do not change."],
    ],
    "git [[0]] --oneline\ngit [[1]]\ngit [[2]] menu.txt",
    [["log"], ["diff"], ["restore"]],
  ),
  terminal(
    "git-config-04",
    [
      ["Perkenalkan dirimu", "Introduce yourself"],
      ["Atur nama, email, dan nama branch utama untuk semua proyek. Boleh memakai nama karangan.", "Set your name, email and the main branch's name for all projects. You may make up a name."],
      ["Perintah yang berhasil tidak menjawab apa-apa.", "A command that works answers nothing."],
      ["Di laptopmu, langkah ini cukup dikerjakan satu kali.", "On your own laptop you do this only once."],
    ],
    [
      [
        ["Simpan nama lengkapmu sebagai `user.name`.", "Store your full name as `user.name`."],
        [{ file: ".gitconfig", has: "name =" }],
        [
          ["Pengaturan diubah dengan `git config`.", "You change settings with `git config`."],
          ["Tambahkan `--global`, nama pengaturannya, lalu nilainya di dalam kutip.", "Add `--global`, the setting's name, then its value in quotes."],
          ["Untuk Siti: `git config --global user.name \"Siti Aminah\"`.", "For Siti: `git config --global user.name \"Siti Aminah\"`."],
        ],
        'git config --global user.name "Rani Putri"',
      ],
      [
        ["Simpan email sebagai `user.email`.", "Store an email as `user.email`."],
        [{ file: ".gitconfig", has: "email =" }],
        [
          ["Bentuknya sama dengan langkah sebelumnya.", "It has the same shape as the step before."],
          ["Hanya nama pengaturan dan nilainya yang berbeda.", "Only the setting's name and its value differ."],
          ["Untuk Siti: `git config --global user.email siti@example.com`.", "For Siti: `git config --global user.email siti@example.com`."],
        ],
        "git config --global user.email rani@example.com",
      ],
      [
        ["Jadikan `main` nama branch pertama di setiap repo baru, lewat `init.defaultBranch`. Lalu tampilkan semua pengaturanmu.", "Make `main` the first branch's name in every new repo, through `init.defaultBranch`. Then show all your settings."],
        [{ ran: "git config" }, { saw: "=main" }],
        [
          ["Dua perintah: satu mengatur, satu menampilkan.", "Two commands: one sets, one shows."],
          ["Untuk menampilkan, pakai `git config --global --list`.", "To show them, use `git config --global --list`."],
          ["Mengatur editor bentuknya sama: `git config --global core.editor \"code --wait\"`.", "Setting the editor has the same shape: `git config --global core.editor \"code --wait\"`."],
        ],
        "git config --global init.defaultBranch main && git config --global --list",
      ],
    ],
  ),
  ask(
    "git-config-05",
    ["Baru dipasang, tapi tidak dikenali", "Just installed, not recognised"],
    ["Git baru saja selesai dipasang, tapi `git --version` menjawab bahwa perintahnya tidak dikenali. Apa yang dicoba **pertama**?", "You just installed Git, but `git --version` says the command is not recognised. What do you try **first**?"],
    ["Kapan terminal itu dibuka?", "When did you open that terminal?"],
    [
      [["Tutup terminal dan buka lagi", "Close the terminal and open it again"], ["Terminal membaca daftar program saat dibuka.", "A terminal reads the list of programs when it opens."]],
      [["Pasang ulang dari awal", "Install it all over again"], ["Belum perlu. Biasanya terminalnya saja yang masih lama.", "Not yet. Usually it is just the old terminal."]],
      [["Daftar akun GitHub", "Sign up for GitHub"], ["Git tidak butuh akun.", "Git needs no account."]],
      [["Jalankan `git init`", "Run `git init`"], ["Kalau `git` tidak dikenali, semua perintah Git gagal.", "If `git` is not recognised, every Git command fails."]],
    ],
  ),
  gap(
    "git-config-06",
    [
      ["Untuk semua proyek", "For all projects"],
      ["Lengkapi supaya nama ini dipakai di **semua** proyek, lalu tampilkan pengaturannya.", "Complete it so this name is used in **all** projects, then show the settings."],
      ["Yang pertama berarti *menyeluruh*. Yang terakhir berarti *daftar*.", "The first means *for the whole world*. The last means a row of items."],
      ["Tanpa `--global`, pengaturannya hanya untuk repo ini.", "Without `--global` the setting is for this repo only."],
    ],
    'git config --[[0]] user.[[1]] "Rani Putri"\ngit config --global --[[2]]',
    [["global"], ["name"], ["list"]],
  ),

  terminal(
    "git-init-04",
    [
      ["Repo dari nol", "A repo from nothing"],
      ["Buat folder toko, jadikan repo, lalu baca apa kata Git tentang file baru.", "Create a shop folder, turn it into a repo, then read what Git says about a new file."],
      ["Tersesat? `pwd` menunjukkan tempatmu.", "Lost? `pwd` shows where you are."],
      ["Folder `.git` yang tersembunyi itulah yang membuat sebuah folder menjadi repo.", "That hidden `.git` folder is what makes a folder a repo."],
    ],
    [
      [
        ["Buat folder `shop`, lalu masuk ke dalamnya.", "Create the folder `shop` and go into it."],
        [{ cwd: "shop" }],
        [
          ["Dua perintah terminal biasa.", "Two ordinary terminal commands."],
          ["`mkdir` membuat folder, `cd` memasukinya.", "`mkdir` makes a folder, `cd` goes in."],
          ["Untuk `photos`: `mkdir photos`, Enter, `cd photos`.", "For `photos`: `mkdir photos`, Enter, `cd photos`."],
        ],
        "mkdir shop && cd shop",
      ],
      [
        ["Jadikan folder ini repo Git.", "Turn this folder into a Git repo."],
        [{ git: "shop" }],
        [
          ["Kata keduanya singkatan dari *initialize*.", "The second word is short for *initialize*."],
          ["Kata itu `init`, tanpa nama folder.", "That word is `init`, with no folder name."],
          ["Bentuknya seperti `git status`: dua kata saja.", "It has the shape of `git status`: just two words."],
        ],
        "git init",
      ],
      [
        ["Lihat folder tersembunyi yang baru dibuat Git.", "Look at the hidden folder Git just made."],
        [{ ran: "ls" }, { saw: ".git" }],
        [
          ["`ls` biasa tidak menampilkan yang tersembunyi.", "Plain `ls` does not show hidden things."],
          ["Tambahkan pilihan yang berarti *all*.", "Add the option that means *all*."],
          ["Pilihan satu huruf ditulis seperti pada `ls -l`.", "A one-letter option is written as in `ls -l`."],
        ],
        "ls -a",
      ],
      [
        ["Buat `menu.txt` berisi `Donut 4000`, lalu tanya Git bagaimana keadaannya. Cari bagian **Untracked files**.", "Create `menu.txt` with `Donut 4000`, then ask Git how things stand. Find the part **Untracked files**."],
        [{ file: "shop/menu.txt", has: "Donut 4000" }, { saw: "Untracked files" }],
        [
          ["Tulis dengan `echo` dan `>`. Setelah itu tanyakan keadaannya.", "Write with `echo` and `>`. Then ask how things stand."],
          ["Keadaan dalam bahasa Inggris: status.", "How things stand is called the status."],
          ["Contoh menulis file lain: `echo \"Tea 3000\" > drinks.txt`.", "Writing another file: `echo \"Tea 3000\" > drinks.txt`."],
        ],
        'echo "Donut 4000" > menu.txt && git status',
      ],
    ],
    { setup: IDENTITY },
  ),
  ask(
    "git-init-05",
    ["Bukan repo?", "Not a repo?"],
    ["`git status` menjawab `fatal: not a git repository`, padahal kemarin berhasil. Apa yang paling mungkin?", "`git status` answers `fatal: not a git repository`, though it worked yesterday. What is most likely?"],
    ["Terminal baru dibuka di folder mana?", "In which folder does a new terminal open?"],
    [
      [["Terminalnya berada di folder lain", "The terminal is in another folder"], ["Periksa dengan `pwd`, lalu `cd` ke proyekmu.", "Check with `pwd`, then `cd` to your project."]],
      [["Repo kedaluwarsa setelah sehari", "The repo expired after a day"], ["Repo tidak pernah kedaluwarsa.", "A repo never expires."]],
      [["Harus `git init` setiap hari", "You must run `git init` every day"], ["Cukup sekali per proyek.", "Once per project is enough."]],
      [["Internetnya mati", "The internet is down"], ["`git status` tidak butuh internet.", "`git status` does not need the internet."]],
    ],
  ),
  order(
    "git-init-06",
    [
      ["Dari folder kosong", "From an empty folder"],
      ["Susun perintah untuk membuat proyek baru, mulai mencatatnya, lalu membuat file dan memeriksa keadaannya.", "Order the commands that create a project, start recording it, then make a file and check how things stand."],
      ["Kamu harus berada di dalam folder sebelum mulai mencatat.", "You must be inside the folder before you start recording."],
      ["`git init` di luar foldernya akan mencatat tempat yang salah.", "`git init` outside the folder would record the wrong place."],
    ],
    ["mkdir blog", "cd blog", "git init", 'echo "Hello" > index.html', "git status"],
  ),
  terminal(
    "git-commit-04",
    [
      ["Dua hal, dua commit", "Two things, two commits"],
      ["Rani menambah kue **dan** mencatat jam buka. Simpan keduanya sebagai dua commit yang terpisah.", "Rani adds a cake **and** writes down the opening hours. Store them as two separate commits."],
      ["Jangan pakai `git add .` di sini, karena itu memilih semuanya.", "Do not use `git add .` here, because that chooses everything."],
      ["Sekarang salah satunya bisa dibatalkan tanpa menyentuh yang lain.", "Now one can be undone without touching the other."],
    ],
    [
      enter,
      [
        ["Tambahkan baris `Pie 15000` ke `menu.txt`, dan buat `hours.txt` berisi `Open 08.00`.", "Add the line `Pie 15000` to `menu.txt`, and create `hours.txt` with `Open 08.00`."],
        [{ file: "shop/menu.txt", has: "Donut 4000\nPie 15000" }, { file: "shop/hours.txt", has: "Open 08.00" }],
        [
          ["Yang satu menambah, yang satu membuat file baru.", "One adds, the other makes a new file."],
          ["`>>` menambah di belakang, `>` menulis dari awal.", "`>>` adds at the end, `>` writes from scratch."],
          ["Contoh lain: `echo \"Tea 3000\" >> drinks.txt`.", "Another example: `echo \"Tea 3000\" >> drinks.txt`."],
        ],
        'echo "Pie 15000" >> menu.txt && echo "Open 08.00" > hours.txt',
      ],
      [
        ["Pilih **hanya** `menu.txt` untuk commit berikutnya.", "Choose **only** `menu.txt` for the next commit."],
        [{ git: "shop", staged: "menu.txt" }],
        [
          ["Memilih selalu datang sebelum menyimpan.", "Choosing always comes before storing."],
          ["Pakai `git add` dengan nama satu file.", "Use `git add` with the name of one file."],
          ["Untuk file lain: `git add drinks.txt`.", "For another file: `git add drinks.txt`."],
        ],
        "git add menu.txt",
      ],
      [
        ["Simpan dengan pesan `Add pie`.", "Store it with the message `Add pie`."],
        [{ git: "shop", commits: 2, last: "Add pie" }],
        [
          ["Setiap commit butuh pesan.", "Every commit needs a message."],
          ["Pakai `git commit -m` dan pesannya di dalam kutip.", "Use `git commit -m` and the message in quotes."],
          ["Contoh lain: `git commit -m \"Add tea\"`.", "Another example: `git commit -m \"Add tea\"`."],
        ],
        'git commit -m "Add pie"',
      ],
      [
        ["Sekarang simpan `hours.txt` sebagai commit ketiga, dengan pesanmu sendiri.", "Now store `hours.txt` as a third commit, with your own message."],
        [{ git: "shop", commits: 3, clean: true }],
        [
          ["Dua langkah yang sama, dengan file yang berbeda.", "The same two steps with another file."],
          ["File ini masih baru, jadi `git commit -am` tidak mengikutkannya.", "This file is still new, so `git commit -am` leaves it out."],
          ["Contohnya `git add drinks.txt`, Enter, lalu `git commit -m \"Add drinks\"`.", "For example `git add drinks.txt`, Enter, then `git commit -m \"Add drinks\"`."],
        ],
        'git add hours.txt && git commit -m "Add opening hours"',
      ],
    ],
    { setup: REPO },
  ),
  ask(
    "git-commit-05",
    ["File baru yang tertinggal", "The new file left behind"],
    ["Kamu mengubah `menu.txt` dan membuat `promo.txt`, lalu menjalankan `git commit -am \"Add promo\"`. Apa yang masuk commit?", "You change `menu.txt` and create `promo.txt`, then run `git commit -am \"Add promo\"`. What is in the commit?"],
    ["`-a` hanya mengenal file yang sudah pernah dicatat.", "`-a` only knows files that were recorded before."],
    [
      [["Hanya `menu.txt`", "Only `menu.txt`"], ["`promo.txt` masih untracked, jadi butuh `git add` dulu.", "`promo.txt` is untracked, so it needs `git add` first."]],
      [["Keduanya", "Both"], ["File baru tidak ikut dengan `-a`.", "`-a` does not include new files."]],
      [["Hanya `promo.txt`", "Only `promo.txt`"], ["Justru file ini yang tertinggal.", "That is the one left behind."]],
      [["Tidak ada, perintahnya salah", "Nothing, the command is wrong"], ["Perintahnya sah: `-a` dan `-m` digabung.", "The command is valid: `-a` and `-m` together."]],
    ],
  ),
  gap(
    "git-commit-06",
    [
      ["Satu putaran lengkap", "One full round"],
      ["Lengkapi: periksa keadaannya, pilih seluruh folder `photos`, lalu simpan dengan pesan.", "Complete it: check how things stand, choose the whole folder `photos`, then store it with a message."],
      ["Pilihan untuk pesan hanya satu huruf.", "The option for a message is a single letter."],
      ["Folder bisa dipilih dengan namanya. Semua file di dalamnya ikut.", "You can choose a folder by its name. Every file in it comes along."],
    ],
    'git [[0]]\ngit [[1]] photos/\ngit commit -[[2]] "Add photos"',
    [["status"], ["add"], ["m"]],
  ),
  terminal(
    "git-area-04",
    [
      ["Satu file, dua tempat", "One file, two places"],
      ["Buat `menu.txt` berada di staging **dan** di folder kerja dengan isi yang berbeda, lalu simpan satu per satu.", "Get `menu.txt` into staging **and** the working folder with different content, then store them one by one."],
      ["`git status -s` menunjukkan kedua tempat sekaligus.", "`git status -s` shows both places at once."],
      ["Commit hanya mengambil yang ada di staging.", "A commit takes only what is in staging."],
    ],
    [
      enter,
      [
        ["Tambahkan `Pie 15000` ke `menu.txt`, lalu pilih file itu.", "Add `Pie 15000` to `menu.txt`, then choose that file."],
        [{ git: "shop", staged: "menu.txt" }, { file: "shop/menu.txt", has: "Pie 15000" }],
        [
          ["Ubah dulu, baru pilih.", "Change first, then choose."],
          ["`echo` dengan `>>`, lalu `git add`.", "`echo` with `>>`, then `git add`."],
          ["Contohnya `echo \"Tea 3000\" >> drinks.txt`, Enter, `git add drinks.txt`.", "For example `echo \"Tea 3000\" >> drinks.txt`, Enter, `git add drinks.txt`."],
        ],
        'echo "Pie 15000" >> menu.txt && git add menu.txt',
      ],
      [
        ["Tambahkan juga `Tart 90000`, tapi **jangan** dipilih. Lalu lihat status pendeknya. Harus ada `MM`.", "Also add `Tart 90000`, but do **not** choose it. Then look at the short status. You should see `MM`."],
        [{ saw: "MM menu.txt" }],
        [
          ["Setelah `git add`, perubahan baru belum ikut.", "After `git add`, new changes are not included."],
          ["Bentuk pendek memakai pilihan `-s`.", "The short form uses the option `-s`."],
          ["Muncul `M ` dan bukan `MM`? Tart-nya belum ditambahkan, atau sudah ikut dipilih.", "Do you see `M ` and not `MM`? The tart is not added yet, or you chose it too."],
        ],
        'echo "Tart 90000" >> menu.txt && git status -s',
      ],
      [
        ["Lihat persis apa yang akan masuk commit berikutnya.", "See exactly what the next commit will hold."],
        [{ ran: "git diff" }, { saw: "+Pie 15000" }],
        [
          ["`git diff` biasa membandingkan folder dengan staging. Kamu butuh yang satu lagi.", "Plain `git diff` compares the folder with staging. You need the other one."],
          ["Tambahkan pilihan yang menyebut nama tempatnya.", "Add the option that names the place."],
          ["Pilihannya ditulis seperti pada `git restore --staged`.", "The option is written as in `git restore --staged`."],
        ],
        "git diff --staged",
      ],
      [
        ["Simpan Pie sebagai satu commit, lalu Tart sebagai commit berikutnya.", "Store Pie as one commit, then Tart as the next."],
        [{ git: "shop", commits: 3, clean: true }],
        [
          ["Pie sudah di staging, jadi bisa langsung di-commit.", "Pie is in staging, so you can commit right away."],
          ["Setelah itu, `git add` dan `git commit` sekali lagi untuk Tart.", "After that, `git add` and `git commit` once more for Tart."],
          ["Contoh pesan: `git commit -m \"Add tea\"`. Jangan pakai `-a` di commit pertama.", "A sample message: `git commit -m \"Add tea\"`. Do not use `-a` for the first one."],
        ],
        'git commit -m "Add pie" && git add menu.txt && git commit -m "Add tart"',
      ],
    ],
    { setup: REPO },
  ),
  ask(
    "git-area-05",
    ["Baca dua hurufnya", "Read the two letters"],
    ["`git status -s` menampilkan ` M menu.txt`, dengan spasi di depan `M`. Apa artinya?", "`git status -s` shows ` M menu.txt`, with a space before the `M`. What does it mean?"],
    ["Kolom kiri adalah staging, kolom kanan folder.", "The left column is staging, the right one the folder."],
    [
      [["Sudah diubah, belum dipilih", "Changed, not chosen yet"], ["Hanya kolom kanan yang terisi: perubahannya baru di folder.", "Only the right column is filled: the change is just in the folder."]],
      [["Sudah dipilih untuk commit", "Chosen for the commit"], ["Itu `M ` dengan `M` di kiri.", "That is `M ` with the `M` on the left."]],
      [["File baru", "A new file"], ["File baru ditandai `??`.", "New files are marked `??`."]],
      [["Sudah di-commit", "Already committed"], ["Yang sudah di-commit tanpa perubahan tidak ditampilkan.", "Committed files without changes are not listed."]],
    ],
  ),
  gap(
    "git-area-06",
    [
      ["Bandingkan yang mana?", "Compare which ones?"],
      ["Lengkapi supaya baris kedua menampilkan isi **commit berikutnya**.", "Complete it so the second line shows what the **next commit** will hold."],
      ["Yang dipilih berada di tempat bernama *staging*.", "What you chose is in a place called *staging*."],
      ["Tanpa pilihan: folder dibandingkan dengan staging. Dengan pilihan itu: staging dengan commit terakhir.", "Without the option: folder against staging. With it: staging against the last commit."],
    ],
    "git [[0]] menu.txt\ngit diff --[[1]]",
    [["add"], ["staged", "cached"]],
  ),
  terminal(
    "git-log-04",
    [
      ["Detektif riwayat", "History detective"],
      ["Harga donat berubah, dan Rani lupa kapan. Cari commit-nya, lalu baca harga lamanya.", "The price of the donut changed and Rani forgot when. Find the commit and read the old price."],
      ["Tidak ada perintah di sini yang mengubah apa pun.", "No command here changes anything."],
      ["Pesan commit yang baik membuat pencarian seperti ini hanya butuh satu menit.", "Good commit messages turn a search like this into a one-minute job."],
    ],
    [
      enter,
      [
        ["Lihat semua commit, satu baris masing-masing.", "See all commits, one line each."],
        [{ ran: "git log" }, { saw: "Add opening hours" }],
        [
          ["Ini riwayatnya, dalam bentuk ringkas.", "This is the history in its short form."],
          ["Pakai `git log` dengan pilihan untuk satu baris.", "Use `git log` with the option for one line."],
          ["Untuk dua commit terakhir saja: `git log --oneline -2`.", "For only the last two commits: `git log --oneline -2`."],
        ],
        "git log --oneline",
      ],
      [
        ["Tampilkan **hanya** commit yang pesannya mengandung `price`.", "Show **only** the commits whose message contains `price`."],
        [{ ran: "git log" }, { saw: "Raise price of donut" }],
        [
          ["`git log` punya pilihan untuk mencari di pesan.", "`git log` has an option that searches messages."],
          ["Namanya sama dengan perintah pencari di terminal: `--grep`.", "It has the same name as the terminal's search command: `--grep`."],
          ["Mencari kata lain: `git log --oneline --grep \"pie\"`.", "Searching another word: `git log --oneline --grep \"pie\"`."],
        ],
        'git log --oneline --grep "price"',
      ],
      [
        ["Commit itu berada satu langkah sebelum yang terakhir. Buka isinya, dan cari baris yang diawali `-`.", "That commit is one step before the last. Open it and find the line that starts with `-`."],
        [{ ran: "git show" }, { saw: "-Donut 4000" }],
        [
          ["Isi satu commit dilihat dengan `git show`.", "You look inside one commit with `git show`."],
          ["Satu langkah sebelum `HEAD` ditulis dengan tanda `~`.", "One step before `HEAD` is written with a `~`."],
          ["Dua langkah sebelumnya: `git show HEAD~2`. Nomor commit dari daftar tadi juga bisa.", "Two steps before: `git show HEAD~2`. The commit's number from the list works too."],
        ],
        "git show HEAD~1",
      ],
    ],
    { setup: [...TWO, 'echo "Donut 4500" > menu.txt', 'echo "Pie 15000" >> menu.txt', 'git commit -am "Raise price of donut"', 'echo "Open 08.00" > hours.txt', "git add hours.txt", 'git commit -m "Add opening hours"'] },
  ),
  ask(
    "git-log-05",
    ["Terminalnya macet?", "Is the terminal stuck?"],
    ["Setelah `git log`, bagian bawah layar menampilkan `:` dan tidak menerima perintah. Apa yang terjadi?", "After `git log`, the bottom of the screen shows `:` and takes no commands. What is going on?"],
    ["Riwayatnya lebih panjang dari layarmu.", "The history is longer than your screen."],
    [
      [["Riwayat ditampilkan per layar. Tekan `q` untuk keluar", "It shows one screen at a time. Press `q` to leave"], ["Spasi melanjutkan ke layar berikutnya.", "Space goes on to the next screen."]],
      [["Git rusak, tutup terminalnya", "Git broke, close the terminal"], ["Tidak ada yang rusak.", "Nothing is broken."]],
      [["Git menunggu pesan commit", "Git is waiting for a commit message"], ["`git log` hanya membaca.", "`git log` only reads."]],
      [["Git menunggu password", "Git is waiting for a password"], ["Riwayat lokal tidak butuh password.", "Local history needs no password."]],
    ],
  ),
  gap(
    "git-log-06",
    [
      ["Riwayat satu file", "The history of one file"],
      ["Lengkapi: tampilkan commit yang menyentuh `menu.txt`, lalu bandingkan **commit sebelumnya** dengan yang sekarang.", "Complete it: show the commits that touched `menu.txt`, then compare the **commit before** with the current one."],
      ["Dua tanda hubung memisahkan nama file. Satu langkah sebelum `HEAD` ditulis dengan `~`.", "Two dashes set the file name apart. One step before `HEAD` is written with a `~`."],
      ["`HEAD` adalah posisimu sekarang, `HEAD~1` satu langkah sebelumnya, `HEAD~2` dua langkah.", "`HEAD` is where you are now, `HEAD~1` one step before, `HEAD~2` two."],
    ],
    "git log --oneline [[0]] menu.txt\ngit diff [[1]] HEAD",
    [["--"], ["HEAD~1", "HEAD^"]],
  ),

  terminal(
    "git-restore-04",
    [
      ["Tiga kecelakaan kecil", "Three small accidents"],
      ["Batalkan perubahan yang salah, pilihan yang keliru, dan file yang terhapus.", "Undo a wrong change, a wrong choice and a deleted file."],
      ["Semuanya belum di-commit, jadi satu perintah yang sama cukup.", "None of it is committed, so the same command does it all."],
      ["`git restore` mengubah folder, `--staged` hanya mengubah pilihan.", "`git restore` changes the folder, `--staged` only changes what you chose."],
    ],
    [
      enter,
      [
        ["Timpa `menu.txt` dengan `oops`.", "Overwrite `menu.txt` with `oops`."],
        [{ file: "shop/menu.txt", has: "oops" }],
        [
          ["Tulis dengan `echo`.", "Write with `echo`."],
          ["Satu tanda `>` menimpa.", "One `>` overwrites."],
          ["Contoh lain: `echo \"hello\" > note.txt`.", "Another example: `echo \"hello\" > note.txt`."],
        ],
        'echo "oops" > menu.txt',
      ],
      [
        ["Kembalikan isinya.", "Bring its content back."],
        [{ file: "shop/menu.txt", has: "Pie 15000" }],
        [
          ["Kata kerjanya *restore*.", "The verb is *restore*."],
          ["`git restore`, lalu nama filenya.", "`git restore`, then the file's name."],
          ["Untuk file lain: `git restore note.txt`.", "For another file: `git restore note.txt`."],
        ],
        "git restore menu.txt",
      ],
      [
        ["Buat `key.txt` berisi `secret`, lalu pilih semua dengan `git add .`.", "Create `key.txt` with `secret`, then choose everything with `git add .`."],
        [{ git: "shop", staged: "key.txt" }],
        [
          ["Ini kecelakaannya: file rahasia ikut terpilih.", "This is the accident: a secret file got chosen."],
          ["Tulis filenya dulu, lalu `git add` dengan titik.", "Write the file first, then `git add` with a dot."],
          ["Menulis file lain: `echo \"hello\" > note.txt`.", "Writing another file: `echo \"hello\" > note.txt`."],
        ],
        'echo "secret" > key.txt && git add .',
      ],
      [
        ["Batalkan pilihan `key.txt`, tapi biarkan filenya. Buktikan dengan `git status -s`: harus muncul `?? key.txt`.", "Take `key.txt` out of what you chose, but keep the file. Prove it with `git status -s`: you should see `?? key.txt`."],
        [{ saw: "?? key.txt" }, { file: "shop/key.txt" }],
        [
          ["Perintah yang sama, dengan satu pilihan tambahan.", "The same command with one more option."],
          ["Pilihannya menyebut tempatnya: `--staged`.", "The option names the place: `--staged`."],
          ["Untuk file lain: `git restore --staged note.txt`.", "For another file: `git restore --staged note.txt`."],
        ],
        "git restore --staged key.txt && git status -s",
      ],
    ],
    { setup: TWO },
  ),
  ask(
    "git-restore-05",
    ["Yang tidak bisa kembali", "What cannot come back"],
    ["Mana yang **hilang selamanya** setelah perintah ini?", "Which one is **gone for good** after the command?"],
    ["Git hanya bisa mengembalikan yang pernah disimpannya.", "Git can only bring back what it once stored."],
    [
      [["Perubahan yang belum di-commit, setelah `git restore menu.txt`", "Uncommitted changes, after `git restore menu.txt`"], ["Git tidak pernah menyimpannya. Lihat `git diff` sebelum membuangnya.", "Git never stored them. Look at `git diff` before you throw them away."]],
      [["File yang sudah di-commit, setelah `rm menu.txt`", "A committed file, after `rm menu.txt`"], ["`git restore menu.txt` mengembalikannya.", "`git restore menu.txt` brings it back."]],
      [["File di staging, setelah `git restore --staged menu.txt`", "A staged file, after `git restore --staged menu.txt`"], ["Isinya masih ada di folder.", "Its content is still in the folder."]],
      [["Commit lama, setelah commit baru", "An old commit, after a new commit"], ["Commit lama tetap ada di riwayat.", "Old commits stay in the history."]],
    ],
  ),
  gap(
    "git-restore-06",
    [
      ["Kembali ke dua keadaan", "Back to two states"],
      ["Lengkapi: batalkan `git add`, lalu ambil isi `menu.txt` dari **satu commit sebelumnya**.", "Complete it: undo `git add`, then take `menu.txt` from **one commit before**."],
      ["Pilihan kedua berarti *sumber*.", "The second option means *where it comes from*."],
      ["Riwayat tidak berubah. File itu hanya tampak seperti baru diubah.", "The history does not change. The file just looks freshly edited."],
    ],
    "git restore --[[0]] menu.txt\ngit restore --[[1]] HEAD~1 menu.txt",
    [["staged"], ["source"]],
  ),
  terminal(
    "git-reset-04",
    [
      ["Tiga cara membatalkan", "Three ways to undo"],
      ["Commit terakhir pesannya salah ketik. Perbaiki, bongkar, simpan lagi, lalu batalkan dengan cara yang aman untuk tim.", "The last commit has a typo in its message. Repair it, take it apart, store it again, then undo it the way that is safe for a team."],
      ["`git log --oneline` menunjukkan hasil setiap langkah.", "`git log --oneline` shows the result of every step."],
      ["`amend` dan `reset` untuk yang belum di-push, `revert` untuk yang sudah.", "`amend` and `reset` before you push, `revert` after."],
    ],
    [
      enter,
      [
        ["Pesan terakhir `Ad tart`. Perbaiki menjadi `Add tart`, tanpa membuat commit baru.", "The last message is `Ad tart`. Repair it to `Add tart` without making another commit."],
        [{ git: "shop", last: "Add tart" }],
        [
          ["Commit terakhir bisa *diubah*, bukan ditambah.", "You can *amend* the last commit instead of adding one."],
          ["Tambahkan `--amend` di antara `git commit` dan `-m`.", "Put `--amend` between `git commit` and `-m`."],
          ["Contoh lain: `git commit --amend -m \"Add tea\"`.", "Another example: `git commit --amend -m \"Add tea\"`."],
        ],
        'git commit --amend -m "Add tart"',
      ],
      [
        ["Lepaskan commit itu, tapi biarkan perubahannya di staging.", "Take that commit off, but leave its change in staging."],
        [{ git: "shop", last: "Add pie", staged: "menu.txt" }],
        [
          ["Kamu mundur satu langkah dengan cara yang *lembut*.", "You go one step back in the *gentle* way."],
          ["Pakai `git reset` dengan `--soft`, lalu tujuannya.", "Use `git reset` with `--soft`, then where to go."],
          ["Mundur dua langkah: `git reset --soft HEAD~2`.", "Two steps back: `git reset --soft HEAD~2`."],
        ],
        "git reset --soft HEAD~1",
      ],
      [
        ["Commit lagi dengan pesan `Add birthday tart`.", "Commit again with the message `Add birthday tart`."],
        [{ git: "shop", last: "Add birthday tart", clean: true }],
        [
          ["Perubahannya sudah di staging.", "The change is already in staging."],
          ["Tidak perlu `git add` lagi.", "You do not need `git add` again."],
          ["Contoh lain: `git commit -m \"Add tea\"`.", "Another example: `git commit -m \"Add tea\"`."],
        ],
        'git commit -m "Add birthday tart"',
      ],
      [
        ["Anggap commit itu sudah di-push. Batalkan isinya dengan sebuah commit **baru**.", "Pretend you pushed it. Undo what it did with a **new** commit."],
        [{ git: "shop", last: "Revert" }],
        [
          ["Riwayat harus bertambah, bukan berkurang.", "The history must grow, not shrink."],
          ["Perintahnya `git revert`, lalu commit yang dibalik. Tambahkan `--no-edit` untuk memakai pesan bawaannya.", "The command is `git revert`, then the commit to reverse. Add `--no-edit` to use the standard message."],
          ["Membalik commit satu langkah sebelumnya: `git revert --no-edit HEAD~1`.", "Reversing the commit one step earlier: `git revert --no-edit HEAD~1`."],
        ],
        "git revert --no-edit HEAD",
      ],
    ],
    { setup: [...TWO, 'echo "Tart 90000" >> menu.txt', 'git commit -am "Ad tart"'] },
  ),
  ask(
    "git-reset-05",
    ["Temanmu sudah mengambilnya", "Your teammate already has it"],
    ["Commit yang salah sudah di-push, dan Budi sudah `git pull`. Apa yang kamu lakukan?", "You pushed a wrong commit and Budi already ran `git pull`. What do you do?"],
    ["Riwayat kalian harus tetap cocok.", "Your histories must still match."],
    [
      [["`git revert`, lalu push", "`git revert`, then push"], ["Commit baru membalik isinya, dan Budi menerimanya seperti commit biasa.", "A new commit reverses it, and Budi gets it like any other."]],
      [["`git reset --hard`, lalu `git push --force`", "`git reset --hard`, then `git push --force`"], ["Riwayat Budi tidak cocok lagi, dan pekerjaannya bisa ikut hilang.", "Budi's history no longer matches, and work may be lost."]],
      [["`git commit --amend`", "`git commit --amend`"], ["Itu mengganti commit yang sudah dimiliki Budi.", "That replaces a commit Budi already has."]],
      [["Hapus repo-nya dan mulai lagi", "Delete the repo and start again"], ["Semua riwayat ikut hilang.", "All the history would be gone."]],
    ],
  ),
  gap(
    "git-reset-06",
    [
      ["Lembut atau keras?", "Soft or hard?"],
      ["Lengkapi: lepaskan commit terakhir dan **simpan** pekerjaannya. Di baris kedua, mundur dan **buang** semuanya.", "Complete it: take off the last commit and **keep** its work. On the second line, go back and **throw away** everything."],
      ["Dua kata Inggris yang berlawanan.", "Two English words that are opposites."],
      ["`--hard` juga membuang perubahan yang belum di-commit. Periksa `git status` dulu.", "`--hard` also throws away uncommitted changes. Check `git status` first."],
    ],
    "git reset --[[0]] HEAD~1\ngit reset --[[1]] HEAD~1",
    [["soft"], ["hard"]],
  ),
  terminal(
    "git-ignore-04",
    [
      ["Jaga rahasia tetap di laptop", "Keep secrets on the laptop"],
      ["Ada `.env` dan `debug.log` yang tidak boleh dicatat, dan `key.txt` yang **terlanjur** di-commit.", "There are `.env` and `debug.log`, which must not be recorded, and `key.txt`, which was **already** committed."],
      ["Setelah setiap langkah, lihat `git status -s`.", "After every step, look at `git status -s`."],
      ["`.gitignore` untuk yang belum dicatat, `git rm --cached` untuk yang sudah.", "`.gitignore` for what is not recorded, `git rm --cached` for what is."],
    ],
    [
      enter,
      [
        ["Buat `.gitignore` yang mengabaikan `.env`.", "Create a `.gitignore` that ignores `.env`."],
        [{ git: "shop", ignored: ".env" }],
        [
          ["`.gitignore` adalah file teks biasa, satu aturan per baris.", "`.gitignore` is an ordinary text file, one rule per line."],
          ["Tulis dengan `echo` dan `>`.", "Write it with `echo` and `>`."],
          ["Mengabaikan file lain: `echo \"notes.txt\" > .gitignore`.", "Ignoring another file: `echo \"notes.txt\" > .gitignore`."],
        ],
        'echo ".env" > .gitignore',
      ],
      [
        ["Tambahkan aturan untuk **semua** file yang berakhiran `.log`.", "Add a rule for **all** files that end in `.log`."],
        [{ git: "shop", ignored: "debug.log" }, { git: "shop", ignored: ".env" }],
        [
          ["Aturan pertama harus tetap ada, jadi tambahkan, jangan timpa.", "The first rule must stay, so add, do not overwrite."],
          ["Tanda `*` berarti nama apa pun.", "A `*` means any name."],
          ["Untuk semua gambar png: `echo \"*.png\" >> .gitignore`.", "For all png images: `echo \"*.png\" >> .gitignore`."],
        ],
        'echo "*.log" >> .gitignore',
      ],
      [
        ["Tambahkan `key.txt` juga, lalu keluarkan dari Git **tanpa menghapus** filenya.", "Add `key.txt` as well, then take it out of Git **without deleting** the file."],
        [{ git: "shop", ignored: "key.txt" }, { file: "shop/key.txt" }],
        [
          ["Aturan saja tidak cukup, karena Git sudah mencatatnya.", "A rule is not enough, because Git already records it."],
          ["Setelah menulis aturannya, pakai `git rm` dengan `--cached`.", "After writing the rule, use `git rm` with `--cached`."],
          ["Untuk file lain: `git rm --cached notes.txt`.", "For another file: `git rm --cached notes.txt`."],
        ],
        'echo "key.txt" >> .gitignore && git rm --cached key.txt',
      ],
      [
        ["Commit semuanya sampai `git status` bersih.", "Commit everything until `git status` is clean."],
        [{ git: "shop", commits: 3, clean: true }],
        [
          ["`.gitignore` sendiri juga harus dicatat.", "`.gitignore` itself must be recorded too."],
          ["`git add .` aman sekarang, karena yang rahasia sudah diabaikan.", "`git add .` is safe now, because the secrets are ignored."],
          ["Contoh pesan: `git commit -m \"Ignore notes\"`.", "A sample message: `git commit -m \"Ignore notes\"`."],
        ],
        'git add . && git commit -m "Ignore secrets and logs"',
      ],
    ],
    { setup: [...REPO, 'echo "secret" > key.txt', "git add key.txt", 'git commit -m "Oops"', 'echo "PASSWORD=1" > .env', "touch debug.log"] },
  ),
  ask(
    "git-ignore-05",
    ["Password yang pernah di-push", "A password you once pushed"],
    ["`.env` berisi password database pernah di-push ke repo publik. Kamu sudah menghapus dan mengabaikannya. Apa yang masih **harus** dilakukan?", "A `.env` with a database password was once pushed to a public repo. You removed and ignored it. What **must** you still do?"],
    ["Apakah commit lamanya masih bisa dibuka?", "Can people still open the old commit?"],
    [
      [["Ganti password database-nya", "Change the database password"], ["Password lama masih ada di riwayat, dan mungkin sudah disalin orang.", "The old one is still in the history and may have been copied."]],
      [["Tidak ada, filenya sudah hilang", "Nothing, the file is gone"], ["Commit lama masih bisa dibuka siapa pun.", "Anyone can still open the old commit."]],
      [["Ganti nama filenya menjadi `.env2`", "Rename the file to `.env2`"], ["Itu tidak mengubah riwayat.", "That does not change the history."]],
      [["Tulis pesan commit yang samar", "Write a vague commit message"], ["Isinya tetap terbaca.", "Its content can still be read."]],
    ],
  ),
  gap(
    "git-ignore-06",
    [
      ["Berhenti mencatat", "Stop recording"],
      ["Lengkapi: abaikan folder `node_modules`, lalu keluarkan dari Git tanpa menghapusnya dari laptop. `-r` berarti beserta isinya.", "Complete it: ignore the folder `node_modules`, then take it out of Git without deleting it from the laptop. `-r` means with all that is in it."],
      ["Nama file aturannya diawali titik. Pilihan terakhir berarti *yang disimpan sementara*.", "The rules file starts with a dot. The last option is about what is *in the cache*."],
      ["Tanpa `--cached`, `git rm` juga menghapus filenya dari foldermu.", "Without `--cached`, `git rm` also deletes the files from your folder."],
    ],
    'echo "node_modules/" >> [[0]]\ngit [[1]] -r --[[2]] node_modules',
    [[".gitignore"], ["rm"], ["cached"]],
  ),

  terminal(
    "git-branch-04",
    [
      ["Menu promo di jalur sendiri", "A promo menu on its own line"],
      ["Coba menu promo tanpa mengubah `main`, lalu buktikan bahwa `main` tetap sama.", "Try a promo menu without changing `main`, then prove that `main` stays the same."],
      ["Baris pertama `git status` menyebutkan branch-mu.", "The first line of `git status` names your branch."],
      ["Folder yang sama menampilkan isi branch yang aktif.", "The same folder shows whatever branch you are on."],
    ],
    [
      enter,
      [
        ["Buat branch `promo` dan pindah ke sana.", "Create the branch `promo` and move there."],
        [{ git: "shop", on: "promo" }],
        [
          ["Pindah branch memakai kata *switch*.", "You change branches with the word *switch*."],
          ["Tambahkan `-c` karena branch-nya belum ada.", "Add `-c` because the branch does not exist yet."],
          ["Untuk nama lain: `git switch -c new-photos`.", "For another name: `git switch -c new-photos`."],
        ],
        "git switch -c promo",
      ],
      [
        ["Tambahkan baris `PROMO 10%` ke `menu.txt`, lalu commit di sini.", "Add the line `PROMO 10%` to `menu.txt` and commit it here."],
        [{ git: "shop", on: "promo", commits: 3, clean: true }, { file: "shop/menu.txt", has: "PROMO 10%" }],
        [
          ["Tidak ada yang berbeda: ubah, pilih, simpan.", "Nothing new: change, choose, store."],
          ["`echo` dengan `>>`, lalu `git commit -am`.", "`echo` with `>>`, then `git commit -am`."],
          ["Contoh lain: `echo \"Tea 3000\" >> menu.txt`, Enter, `git commit -am \"Add tea\"`.", "Another example: `echo \"Tea 3000\" >> menu.txt`, Enter, `git commit -am \"Add tea\"`."],
        ],
        'echo "PROMO 10%" >> menu.txt && git commit -am "Add promo"',
      ],
      [
        ["Kembali ke `main`, lalu tampilkan isi `menu.txt`. Promo-nya tidak ada.", "Go back to `main` and show `menu.txt`. The promo is not there."],
        [{ git: "shop", on: "main" }, { ran: "cat" }],
        [
          ["Branch `main` sudah ada, jadi tanpa `-c`.", "The branch `main` exists, so no `-c`."],
          ["`cat` menampilkan isi file.", "`cat` shows what is in a file."],
          ["Contohnya `git switch new-photos`, Enter, `cat photos.txt`.", "For example `git switch new-photos`, Enter, `cat photos.txt`."],
        ],
        "git switch main && cat menu.txt",
      ],
      [
        ["Lihat semua branch. Tanda `*` menunjukkan yang aktif.", "See all branches. The `*` marks the one you are on."],
        [{ ran: "git branch" }, { saw: "* main" }],
        [
          ["Perintahnya tanpa nama branch.", "The command has no branch name."],
          ["Perintah yang sama dipakai untuk membuat dan menghapus branch.", "The same command creates and deletes branches."],
          ["Dengan `-v`, commit terakhir setiap branch ikut tampil.", "With `-v` you also see each branch's last commit."],
        ],
        "git branch",
      ],
    ],
    { setup: TWO },
  ),
  ask(
    "git-branch-05",
    ["Pekerjaanku hilang?", "Is my work gone?"],
    ["Kamu commit di `promo`, lalu `git switch main`. Perubahanmu tidak terlihat di folder. Kenapa?", "You commit on `promo`, then `git switch main`. Your change is not in the folder. Why?"],
    ["Folder mengikuti apa?", "What does your folder follow?"],
    [
      [["Commit-nya ada di `promo`, dan folder menampilkan `main`", "The commit is on `promo`, and the folder shows `main`"], ["`git switch promo` menampilkannya lagi.", "`git switch promo` shows it again."]],
      [["`git switch` menghapus commit", "`git switch` deletes commits"], ["Pindah branch tidak menghapus commit.", "Changing branches deletes no commits."]],
      [["Commit harus di-push dulu", "Commits must be pushed first"], ["Branch bekerja sepenuhnya di laptop.", "Branches work entirely on your laptop."]],
      [["`main` menolak commit-nya", "`main` refused the commit"], ["`main` belum pernah diminta menerimanya.", "`main` was never asked to take it."]],
    ],
  ),
  order(
    "git-branch-06",
    [
      ["Ide baru, jalur baru", "A new idea, a new line"],
      ["Susun: mulai dari `main`, buat branch `fix-hours`, ubah filenya, commit, lalu kembali ke `main`.", "Order this: start on `main`, create the branch `fix-hours`, change the file, commit and return to `main`."],
      ["Branch dibuat sebelum mengubah apa pun.", "Create the branch before you change anything."],
      ["Commit dulu sebelum pindah, supaya perubahannya tetap di jalurnya. Nomor di komentar membedakan dua baris yang mirip.", "Commit before you move, so the change stays on its line. The numbers in the comments tell two similar lines apart."],
    ],
    ["git switch main  # 1", "git switch -c fix-hours", 'echo "Open 07.00" > hours.txt', "git add hours.txt", 'git commit -m "Open an hour earlier"', "git switch main  # 2"],
  ),
  terminal(
    "git-merge-04",
    [
      ["Bawa promo ke main", "Bring the promo to main"],
      ["Branch `promo` selesai, dan `main` juga sudah bergerak. Gabungkan keduanya, lalu rapikan.", "The branch `promo` is finished, and `main` has moved on too. Join them, then tidy up."],
      ["Kamu sudah berada di `main`.", "You are already on `main`."],
      ["Kedua jalur sama-sama punya commit baru, jadi Git membuat satu merge commit.", "Both lines had new commits, so Git made a merge commit."],
    ],
    [
      enter,
      [
        ["Lihat commit di semua branch sebelum menggabungkan.", "See the commits on all branches before you merge."],
        [{ ran: "git log" }, { saw: "Add promo" }],
        [
          ["`git log` biasa hanya menampilkan branch-mu.", "Plain `git log` shows only your branch."],
          ["Tambahkan pilihan yang berarti *semua*.", "Add the option that means *everything*."],
          ["Pilihannya ditulis seperti pada `git log --oneline`, dengan kata `all`.", "It is written as in `git log --oneline`, with the word `all`."],
        ],
        "git log --oneline --all",
      ],
      [
        ["Gabungkan `promo` ke `main`.", "Merge `promo` into `main`."],
        [{ git: "shop", on: "main", last: "Merge branch 'promo'" }, { file: "shop/menu.txt", has: "PROMO 10%" }],
        [
          ["Kamu berdiri di tujuan, lalu menyebut asalnya.", "You stand where it should go and name where it comes from."],
          ["Pakai `git merge`, lalu nama branch-nya. `--no-edit` memakai pesan bawaan.", "Use `git merge`, then the branch's name. `--no-edit` uses the standard message."],
          ["Untuk branch lain: `git merge new-photos --no-edit`.", "For another branch: `git merge new-photos --no-edit`."],
        ],
        "git merge promo --no-edit",
      ],
      [
        ["Hapus branch `promo` yang sudah tidak dipakai.", "Delete the branch `promo`, which is no longer needed."],
        [{ git: "shop", gone: "promo" }],
        [
          ["Commit-nya sudah aman di `main`.", "Its commits are safe on `main`."],
          ["Pakai `git branch` dengan huruf untuk *delete*.", "Use `git branch` with the letter for *delete*."],
          ["Untuk branch lain: `git branch -d new-photos`.", "For another branch: `git branch -d new-photos`."],
        ],
        "git branch -d promo",
      ],
    ],
    { setup: [...TWO, "git switch -c promo", 'echo "PROMO 10%" >> menu.txt', 'git commit -am "Add promo"', "git switch main", 'echo "Open 08.00" > hours.txt', "git add .", 'git commit -m "Add opening hours"'] },
  ),
  ask(
    "git-merge-05",
    ["Berdiri di mana?", "Where do you stand?"],
    ["Kamu ingin isi `promo` masuk ke `main`. Urutan mana yang benar?", "You want what is on `promo` to go into `main`. Which order is right?"],
    ["`git merge` mengubah branch tempatmu berdiri.", "`git merge` changes the branch you are on."],
    [
      [["`git switch main`, lalu `git merge promo`", "`git switch main`, then `git merge promo`"], ["Berdiri di tujuan, sebut asalnya.", "Stand where it goes, name where it comes from."]],
      [["`git switch promo`, lalu `git merge main`", "`git switch promo`, then `git merge main`"], ["Itu membawa `main` ke `promo`.", "That brings `main` into `promo`."]],
      [["`git switch promo`, lalu `git merge promo`", "`git switch promo`, then `git merge promo`"], ["Branch tidak bisa digabung ke dirinya sendiri.", "A branch cannot be merged into itself."]],
      [["`git merge main promo` dari mana saja", "`git merge main promo` from anywhere"], ["Tempatmu berdiri selalu menentukan hasilnya.", "Where you stand always decides the result."]],
    ],
  ),
  gap(
    "git-merge-06",
    [
      ["Gabung lalu rapikan", "Merge, then tidy"],
      ["Lengkapi: pindah ke tujuan, gabungkan `add-photos`, lalu hapus branch-nya dengan cara yang aman.", "Complete it: move to where it goes, merge `add-photos`, then delete the branch the safe way."],
      ["Tujuannya jalur utama. Pilihan terakhir huruf **kecil**.", "It goes to the main line. The last option is a **small** letter."],
      ["`-d` menolak kalau ada commit yang belum digabung. `-D` menghapus tanpa bertanya.", "`-d` refuses if commits are not merged. `-D` deletes without asking."],
    ],
    "git switch [[0]]\ngit [[1]] add-photos\ngit branch [[2]] add-photos",
    [["main"], ["merge"], ["-d"]],
  ),
  terminal(
    "git-konflik-04",
    [
      ["Harga mana yang benar?", "Which price is right?"],
      ["Di `main` harga donat menjadi 4500, di `promo` menjadi 3000. Gabungkan, lalu putuskan harganya: **3500**.", "On `main` the donut went to 4500, on `promo` to 3000. Merge them, then settle on **3500**."],
      ["Tulisan CONFLICT bukan kerusakan. Git sedang bertanya.", "The word CONFLICT is not damage. Git is asking."],
      ["Empat langkah yang sama berlaku untuk konflik sebesar apa pun.", "The same four steps work for a conflict of any size."],
    ],
    [
      enter,
      [
        ["Gabungkan `promo`. Git akan berhenti karena konflik.", "Merge `promo`. Git will stop at a conflict."],
        [{ file: "shop/menu.txt", has: "<<<<<<<" }],
        [
          ["Sama seperti merge biasa.", "The same as any merge."],
          ["`git merge`, lalu nama branch-nya.", "`git merge`, then the branch's name."],
          ["Untuk branch lain: `git merge new-photos`.", "For another branch: `git merge new-photos`."],
        ],
        "git merge promo",
      ],
      [
        ["Baca kedua versinya dengan menampilkan isi `menu.txt`.", "Read both versions by showing `menu.txt`."],
        [{ ran: "cat" }],
        [
          ["Bagian atas milikmu, bagian bawah milik `promo`.", "The top part is yours, the bottom part is from `promo`."],
          ["Isi file ditampilkan dengan `cat`.", "`cat` shows what is in a file."],
          ["Untuk file lain: `cat hours.txt`.", "For another file: `cat hours.txt`."],
        ],
        "cat menu.txt",
      ],
      [
        ["Tulis isi akhirnya: satu baris `Donut 3500`, tanpa tanda apa pun.", "Write the final text: a single line `Donut 3500`, with no markers."],
        [{ file: "shop/menu.txt", has: "Donut 3500" }],
        [
          ["Seluruh isi file harus diganti, supaya tandanya ikut hilang.", "Replace the whole file, so the markers go too."],
          ["`echo` dengan **satu** tanda `>`.", "`echo` with **one** `>`."],
          ["Terlanjur memakai `>>`? Ulangi dengan `>`. Contoh lain: `echo \"Tea 3000\" > drinks.txt`.", "Used `>>` by mistake? Do it again with `>`. Another example: `echo \"Tea 3000\" > drinks.txt`."],
        ],
        'echo "Donut 3500" > menu.txt',
      ],
      [
        ["Beri tahu Git bahwa filenya beres, lalu selesaikan merge-nya.", "Tell Git the file is settled, then finish the merge."],
        [{ git: "shop", clean: true, last: "Merge branch 'promo'" }],
        [
          ["Pilih filenya, lalu commit.", "Choose the file, then commit."],
          ["`git add`, lalu `git commit --no-edit` untuk memakai pesan bawaannya.", "`git add`, then `git commit --no-edit` to use the standard message."],
          ["Menandai file lain beres: `git add drinks.txt`.", "Marking another file as settled: `git add drinks.txt`."],
        ],
        "git add menu.txt && git commit --no-edit",
      ],
    ],
    { setup: [...REPO, "git switch -c promo", 'echo "Donut 3000" > menu.txt', 'git commit -am "Promo price"', "git switch main", 'echo "Donut 4500" > menu.txt', 'git commit -am "Raise the price"'] },
  ),
  ask(
    "git-konflik-05",
    ["Versi siapa?", "Whose version?"],
    ["Kamu berada di `main` dan menjalankan `git merge promo`. Di antara `<<<<<<< HEAD` dan `=======` itu versi siapa?", "You are on `main` and run `git merge promo`. Whose version is between `<<<<<<< HEAD` and `=======`?"],
    ["`HEAD` adalah tempatmu berdiri.", "`HEAD` is where you stand."],
    [
      [["Versi `main`", "The one from `main`"], ["`HEAD` menunjuk branch yang aktif.", "`HEAD` points at the branch you are on."]],
      [["Versi `promo`", "The one from `promo`"], ["Itu di antara `=======` dan `>>>>>>> promo`.", "That is between `=======` and `>>>>>>> promo`."]],
      [["Versi sebelum keduanya berubah", "The one from before both changed"], ["Versi asal tidak ditampilkan di sini.", "The original is not shown here."]],
      [["Versi yang disarankan Git", "The one Git suggests"], ["Git tidak memilihkan untukmu.", "Git does not pick for you."]],
    ],
  ),
  order(
    "git-konflik-06",
    [
      ["Empat langkah tenang", "Four calm steps"],
      ["Susun cara menyelesaikan konflik di `menu.txt`, mulai dari merge-nya.", "Order the way to solve a conflict in `menu.txt`, starting with the merge."],
      ["Baca dulu, putuskan, tandai beres, simpan.", "Read, decide, mark as settled, store."],
      ["`git add` di sini berarti \"file ini sudah beres\".", "Here `git add` means \"this file is settled\"."],
    ],
    ["git merge promo", "cat menu.txt", 'echo "Donut 3500" > menu.txt', "git add menu.txt", "git commit --no-edit"],
  ),
];

import { ask, gap, order, terminal } from "@/lib/exercise-pack";
import { enter, IDENTITY, REPO, TWO } from "./dasar";

const URL = "https://github.com/rani/shop.git";
const HUB = [`git init -q --bare ${URL}`];
const PUSHED = [...HUB, ...TWO, `git remote add origin ${URL}`, "git push -q -u origin main"];
/** Commands that Budi, a teammate, ran in a copy of the repo. */
const budi = (...commands: string[]) => ["cd ..", `git clone -q ${URL} budi`, "cd budi", ...commands, "cd ..", "rm -r budi", "cd shop"];
const TEAM = [...PUSHED, ...budi('echo "Tart 90000" >> menu.txt', 'git commit -am "Add tart"', "git push -q")];

/** Modules 5 to 9: GitHub, teamwork, good habits, Pages and the project. */
export const kerjaTim = [
  terminal(
    "git-remote-04",
    [
      ["Sambungkan ke GitHub", "Connect to GitHub"],
      [`Repo kosong sudah dibuat di \`${URL}\`. Sambungkan folder \`shop\` ke sana. GitHub di terminal ini hanya tiruan.`, `An empty repo is ready at \`${URL}\`. Connect the folder \`shop\` to it. The GitHub in this terminal is only a stand-in.`],
      ["Alamatnya bisa disalin dari soal.", "You can copy the address from the question."],
      ["Remote hanya sebuah alamat. Yang mengirim adalah push.", "A remote is only an address. Pushing is what sends."],
    ],
    [
      enter,
      [
        ["Tambahkan alamat itu dengan nama `origin`, lalu tampilkan daftar remote beserta alamatnya.", "Add that address under the name `origin`, then list the remotes with their addresses."],
        [{ ran: "git remote" }, { saw: "rani/shop.git (push)" }],
        [
          ["Dua perintah `git remote`: satu menambah, satu menampilkan.", "Two `git remote` commands: one adds, one shows."],
          ["Bentuknya `git remote add <nama> <alamat>`. Untuk menampilkan, pakai `-v`.", "The shape is `git remote add <name> <address>`. To show them, use `-v`."],
          ["Untuk proyek lain: `git remote add origin https://github.com/rani/blog.git`.", "For another project: `git remote add origin https://github.com/rani/blog.git`."],
        ],
        `git remote add origin ${URL} && git remote -v`,
      ],
      [
        ["Kirim `main` untuk pertama kali, sambil mengingat pasangannya.", "Send `main` for the first time and make Git remember its partner."],
        [{ git: "shop", pushed: true }],
        [
          ["Kata kerjanya *push*, dan pilihannya satu huruf.", "The verb is *push*, and the option is one letter."],
          ["Pakai `-u`, lalu nama remote, lalu nama branch.", "Use `-u`, then the remote's name, then the branch's name."],
          ["Untuk branch lain: `git push -u origin new-photos`.", "For another branch: `git push -u origin new-photos`."],
        ],
        "git push -u origin main",
      ],
    ],
    { setup: [...HUB, ...TWO] },
  ),
  ask(
    "git-remote-05",
    ["Kenapa harus kosong?", "Why must it be empty?"],
    ["Proyekmu di laptop sudah punya commit. Kenapa repo GitHub-nya dibuat **tanpa** README?", "Your project on your laptop already has commits. Why make the GitHub repo **without** a README?"],
    ["Menambahkan README di GitHub berarti membuat commit di sana.", "Adding a README on GitHub makes a commit there."],
    [
      [["Supaya push pertama tidak ditolak", "So the first push is not refused"], ["Kalau GitHub punya commit sendiri, kedua riwayatnya tidak bersambung.", "If GitHub has a commit of its own, the two histories do not connect."]],
      [["README hanya untuk proyek berbayar", "READMEs are only for paid projects"], ["README gratis, dan bisa ditambahkan nanti dari laptop.", "They are free, and you can add one later from your laptop."]],
      [["README membuat repo menjadi private", "A README makes the repo private"], ["Itu diatur terpisah.", "That is a separate setting."]],
      [["Git tidak bisa membaca file `.md`", "Git cannot read `.md` files"], ["Git mencatat file apa pun.", "Git records any file."]],
    ],
  ),
  gap(
    "git-remote-06",
    [
      ["Alamatnya salah ketik", "A typo in the address"],
      ["Remote `origin` sudah ada, tapi alamatnya salah. Lengkapi untuk **mengganti** alamatnya, lalu memeriksanya.", "The remote `origin` exists but its address is wrong. Complete it to **replace** the address, then check it."],
      ["`add` akan ditolak karena namanya sudah ada. Yang kamu butuhkan: *atur alamat*.", "`add` would be refused because the name exists. What you need: *set the address*."],
      ["`set-url` mengganti alamat tanpa menghapus remote-nya.", "`set-url` replaces the address without removing the remote."],
    ],
    `git remote [[0]] origin ${URL}\ngit remote [[1]]`,
    [["set-url"], ["-v", "--verbose"]],
  ),
  terminal(
    "git-push-04",
    [
      ["Push yang ditolak", "The refused push"],
      ["Budi sudah mengirim commit yang belum kamu punya. Buat commit-mu, ambil milik Budi, lalu kirim.", "Budi pushed a commit you do not have. Make your commit, get Budi's, then send."],
      ["Penolakan melindungi pekerjaan Budi.", "The refusal protects Budi's work."],
      ["Ambil, gabungkan, kirim. Tidak perlu `--force`.", "Get, merge, send. No `--force` needed."],
    ],
    [
      enter,
      [
        ["Buat `hours.txt` berisi `Open 08.00`, lalu commit.", "Create `hours.txt` with `Open 08.00` and commit it."],
        [{ git: "shop", commits: 3, clean: true }, { file: "shop/hours.txt", has: "Open 08.00" }],
        [
          ["Filenya baru, jadi butuh `git add`.", "The file is new, so it needs `git add`."],
          ["Tulis, pilih, simpan.", "Write, choose, store."],
          ["Contoh lain: `echo \"Tea\" > drinks.txt`, Enter, `git add drinks.txt`, Enter, `git commit -m \"Add drinks\"`.", "Another example: `echo \"Tea\" > drinks.txt`, Enter, `git add drinks.txt`, Enter, `git commit -m \"Add drinks\"`."],
        ],
        'echo "Open 08.00" > hours.txt && git add hours.txt && git commit -m "Add opening hours"',
      ],
      [
        ["Coba `git push` dan baca penolakannya. Lalu ambil dan gabungkan commit Budi, sampai `Tart 90000` ada di `menu.txt`.", "Try `git push` and read the refusal. Then get and merge Budi's commit, until `Tart 90000` is in `menu.txt`."],
        [{ file: "shop/menu.txt", has: "Tart 90000" }, { file: "shop/hours.txt" }],
        [
          ["Satu perintah mengambil dan menggabungkan sekaligus.", "One command gets and merges at once."],
          ["Pakai `git pull`. Karena kedua sisi punya commit baru, tambahkan `--no-rebase`.", "Use `git pull`. Because both sides have new commits, add `--no-rebase`."],
          ["Pilihan `--no-edit` di belakangnya memakai pesan merge bawaan.", "The option `--no-edit` after it uses the standard merge message."],
        ],
        "git pull --no-rebase --no-edit",
      ],
      [
        ["Sekarang kirim.", "Now send."],
        [{ git: "shop", pushed: true }],
        [
          ["Pasangannya sudah diingat Git.", "Git remembers the partner."],
          ["Dua kata cukup.", "Two words are enough."],
          ["Kalau branch-nya belum pernah dikirim, bentuknya `git push -u origin new-photos`.", "If a branch was never sent, it would be `git push -u origin new-photos`."],
        ],
        "git push",
      ],
    ],
    { setup: TEAM },
  ),
  ask(
    "git-push-05",
    ["fetch atau pull?", "fetch or pull?"],
    ["Kamu ingin **melihat** apakah ada commit baru di GitHub, tanpa mengubah foldermu. Apa yang dipakai?", "You want to **see** whether GitHub has new commits, without changing your folder. What do you use?"],
    ["Salah satunya hanya mengambil.", "One of them only gets."],
    [
      [["`git fetch`, lalu `git status`", "`git fetch`, then `git status`"], ["Status akan menyebutkan berapa commit kamu tertinggal.", "The status says how many commits you are behind."]],
      [["`git pull`", "`git pull`"], ["`pull` juga menggabungkan ke foldermu.", "`pull` also merges into your folder."]],
      [["`git status` saja", "Just `git status`"], ["Tanpa `fetch`, Git hanya tahu keadaan terakhir yang diambil.", "Without `fetch`, Git only knows what it last got."]],
      [["`git clone`", "`git clone`"], ["Itu membuat salinan baru.", "That makes a new copy."]],
    ],
  ),
  order(
    "git-push-06",
    [
      ["Ditolak, lalu berhasil", "Refused, then accepted"],
      ["Susun: commit, push yang ditolak, ambil dan gabungkan, lalu push lagi.", "Order this: commit, the push that is refused, get and merge, then push again."],
      ["Nomor di komentar membedakan kedua push.", "The numbers in the comments tell the two pushes apart."],
      ["Setelah `pull`, riwayatmu berisi commit temanmu, jadi push diterima.", "After `pull` your history holds your teammate's commit, so the push is accepted."],
    ],
    ['git commit -am "Add tea"', "git push  # 1", "git pull --no-rebase", "git push  # 2"],
  ),
  terminal(
    "git-clone-04",
    [
      ["Laptop baru", "A new laptop"],
      [`Rani memakai laptop baru yang masih kosong. Ambil tokonya dari \`${URL}\`, lalu kirim satu perubahan.`, `Rani has a new, empty laptop. Get the shop from \`${URL}\`, then send one change.`],
      ["Tidak perlu `git init`.", "You do not need `git init`."],
      ["`clone` membawa riwayat dan sudah menyambungkan `origin`.", "`clone` brings the history and has already connected `origin`."],
    ],
    [
      [
        ["Salin repo itu ke laptop, lalu masuk ke foldernya.", "Copy that repo to the laptop, then go into its folder."],
        [{ git: "shop", commits: 2 }, { cwd: "shop" }],
        [
          ["Perintahnya berarti *membuat kembaran*.", "The command means *make a twin*."],
          ["`git clone`, lalu alamatnya. Nama foldernya sama dengan nama repo.", "`git clone`, then the address. The folder is named after the repo."],
          ["Untuk repo lain: `git clone https://github.com/rani/blog.git`, Enter, `cd blog`.", "For another repo: `git clone https://github.com/rani/blog.git`, Enter, `cd blog`."],
        ],
        `git clone ${URL} && cd shop`,
      ],
      [
        ["Buktikan bahwa riwayatnya ikut.", "Prove that the history came along."],
        [{ ran: "git log" }, { saw: "Add donut" }],
        [
          ["Riwayat dilihat dengan perintah yang sama seperti biasa.", "You see the history with the usual command."],
          ["`git log`, dengan `--oneline` supaya ringkas.", "`git log`, with `--oneline` to keep it short."],
          ["Untuk satu commit terakhir saja: `git log -1`.", "For only the last commit: `git log -1`."],
        ],
        "git log --oneline",
      ],
      [
        ["Tambahkan `Tart 90000` ke `menu.txt`, commit, lalu kirim.", "Add `Tart 90000` to `menu.txt`, commit it and send it."],
        [{ git: "shop", commits: 3, pushed: true }, { file: "shop/menu.txt", has: "Pie 15000\nTart 90000" }],
        [
          ["Ubah, simpan, kirim.", "Change, store, send."],
          ["Tidak perlu `-u`, karena `clone` sudah mengatur pasangannya.", "No `-u` needed: `clone` already set up the partner."],
          ["Contohnya `echo \"Tea 3000\" >> menu.txt`, Enter, `git commit -am \"Add tea\"`, Enter, `git push`.", "For example `echo \"Tea 3000\" >> menu.txt`, Enter, `git commit -am \"Add tea\"`, Enter, `git push`."],
        ],
        'echo "Tart 90000" >> menu.txt && git commit -am "Add tart" && git push',
      ],
    ],
    { setup: [...PUSHED, "cd ..", "rm -r shop"] },
  ),
  ask(
    "git-clone-05",
    ["Kedua kalinya", "The second time"],
    ["Minggu lalu kamu sudah `git clone` sebuah proyek. Hari ini ada commit baru di GitHub. Apa yang kamu jalankan?", "Last week you ran `git clone` for a project. Today GitHub has new commits. What do you run?"],
    ["Foldernya sudah ada di laptopmu.", "The folder is already on your laptop."],
    [
      [["`git pull` di dalam foldernya", "`git pull` inside the folder"], ["Hanya commit yang baru yang diambil.", "Only the new commits are fetched."]],
      [["`git clone` lagi", "`git clone` again"], ["Ditolak karena foldernya sudah ada, atau membuat salinan kedua.", "Refused because the folder exists, or it makes a second copy."]],
      [["`git init`", "`git init`"], ["Itu untuk repo baru yang kosong.", "That is for a new, empty repo."]],
      [["`git push`", "`git push`"], ["Itu mengirim, bukan mengambil.", "That sends, it does not get."]],
    ],
  ),
  gap(
    "git-clone-06",
    [
      ["Mulai dari repo orang", "Start from an existing repo"],
      ["Lengkapi: salin repo ke folder bernama `blog`, masuk ke sana, lalu ambil yang terbaru di hari lain.", "Complete it: copy the repo to a folder called `blog`, go in, then get the latest on another day."],
      ["Yang pertama hanya sekali, yang terakhir setiap hari.", "The first is once, the last is every day."],
      ["Kata setelah alamat adalah nama folder pilihanmu.", "The word after the address is the folder name you choose."],
    ],
    "git [[0]] https://github.com/rani/my-blog.git blog\ncd [[1]]\ngit [[2]]",
    [["clone"], ["blog"], ["pull"]],
  ),

  terminal(
    "git-pr-04",
    [
      ["Siapkan pull request", "Prepare a pull request"],
      ["Buat branch, commit, dan kirim, sampai tinggal menekan tombol di GitHub. Lalu perbaiki PR-nya.", "Make a branch, commit and send it, until only the button on GitHub is left. Then repair the PR."],
      ["Pull request dibuat di website, jadi terminal hanya menyiapkannya.", "A pull request is made on the website, so the terminal only prepares it."],
      ["Commit baru di branch yang sama langsung masuk ke PR yang sama.", "New commits on the same branch go straight into the same PR."],
    ],
    [
      enter,
      [
        ["Buat branch `add-tart` dan pindah ke sana.", "Create the branch `add-tart` and move there."],
        [{ git: "shop", on: "add-tart" }],
        [
          ["Jangan bekerja di `main`.", "Do not work on `main`."],
          ["`git switch` dengan `-c`.", "`git switch` with `-c`."],
          ["Untuk nama lain: `git switch -c new-photos`.", "For another name: `git switch -c new-photos`."],
        ],
        "git switch -c add-tart",
      ],
      [
        ["Tambahkan `Tart 80000` ke `menu.txt`, commit, lalu kirim branch-nya.", "Add `Tart 80000` to `menu.txt`, commit it and send the branch."],
        [{ git: "shop", on: "add-tart", commits: 3, pushed: true }],
        [
          ["Push pertama sebuah branch butuh pasangannya.", "A branch's first push needs its partner."],
          ["`git push -u origin`, lalu nama branch-nya.", "`git push -u origin`, then the branch's name."],
          ["Untuk branch lain: `git push -u origin new-photos`.", "For another branch: `git push -u origin new-photos`."],
        ],
        'echo "Tart 80000" >> menu.txt && git commit -am "Add tart" && git push -u origin add-tart',
      ],
      [
        ["Tampilkan commit yang akan masuk PR: yang ada di branch ini, tapi tidak di `main`.", "Show the commits that will be in the PR: those on this branch but not on `main`."],
        [{ ran: "git log" }, { saw: "add-tart" }],
        [
          ["`git log` menerima jarak dari satu branch ke branch lain.", "`git log` takes a range from one branch to another."],
          ["Dua titik di antara kedua nama: `main..`, lalu nama branch-mu.", "Two dots between the names: `main..`, then your branch."],
          ["Untuk branch lain: `git log --oneline main..new-photos`.", "For another branch: `git log --oneline main..new-photos`."],
        ],
        "git log --oneline main..add-tart",
      ],
      [
        ["Budi berkomentar: harganya seharusnya 90000. Perbaiki baris Tart, commit, lalu kirim ke PR yang sama.", "Budi comments: the price should be 90000. Repair the tart line, commit and send it to the same PR."],
        [{ git: "shop", on: "add-tart", commits: 4, pushed: true }, { file: "shop/menu.txt", has: "Pie 15000\nTart 90000" }],
        [
          ["Kembalikan isi lama lalu tambahkan yang benar, atau tulis ulang ketiga barisnya.", "Bring the old content back and add the right line, or write all three lines again."],
          ["`git restore --source main menu.txt` mengambil file tanpa Tart. Setelah itu `>>`.", "`git restore --source main menu.txt` takes the file without the tart. After that, `>>`."],
          ["Lalu seperti biasa: `git commit -am \"Fix price\"` dan `git push`.", "Then as usual: `git commit -am \"Fix price\"` and `git push`."],
        ],
        'git restore --source main menu.txt && echo "Tart 90000" >> menu.txt && git commit -am "Fix price of tart" && git push',
      ],
    ],
    { setup: PUSHED },
  ),
  ask(
    "git-pr-05",
    ["PR yang enak diperiksa", "A PR that is easy to check"],
    ["Mana yang paling membantu orang yang memeriksa PR-mu?", "Which helps the person who checks your PR the most?"],
    ["Bayangkan kamu yang membacanya.", "Imagine you have to read it."],
    [
      [["Satu hal, dengan alasan dan cara memeriksanya", "One thing, with the reason and how to check it"], ["Orang tahu apa yang dicari, dan bisa selesai cepat.", "People know what to look for and finish quickly."]],
      [["Semua pekerjaan seminggu dalam satu PR", "A week of work in one PR"], ["Terlalu besar: kesalahan mudah terlewat.", "Too big: mistakes slip through."]],
      [["Judul `update` tanpa keterangan", "The title `update`, no description"], ["Pembaca harus menebak maksudmu.", "The reader has to guess what you meant."]],
      [["Langsung push ke `main` supaya cepat", "Push straight to `main` to be quick"], ["Tidak ada yang sempat memeriksa.", "Nobody gets a chance to check."]],
    ],
  ),
  order(
    "git-pr-06",
    [
      ["Dari main sampai PR", "From main to PR"],
      ["Susun perintah sampai branch `fix-hours` siap dibuatkan PR.", "Order the commands until the branch `fix-hours` is ready for a PR."],
      ["Mulai dari `main` yang terbaru.", "Start from the latest `main`."],
      ["Branch dari `main` yang lama membawa konflik yang tidak perlu.", "A branch from an old `main` brings needless conflicts."],
    ],
    ["git switch main", "git pull", "git switch -c fix-hours", 'echo "Open 07.00" > hours.txt', "git add hours.txt", 'git commit -m "Open an hour earlier"', "git push -u origin fix-hours"],
  ),
  terminal(
    "git-review-04",
    [
      ["Periksa PR dari Budi", "Check Budi's PR"],
      ["Judul PR Budi: `Add 10% promo`. Ambil branch `promo`-nya, periksa isinya, dan perbaiki kalau tidak sesuai judul.", "Budi's PR is called `Add 10% promo`. Get the branch `promo`, check it, and repair it if it does not match its title."],
      ["Bandingkan isi filenya dengan judul PR.", "Compare what is in the file with the PR's title."],
      ["Mencoba sendiri menemukan hal yang tidak terlihat dari judul.", "Trying it yourself finds what the title does not show."],
    ],
    [
      enter,
      [
        ["Ambil kabar terbaru dari GitHub, lalu pindah ke branch `promo`.", "Get the latest news from GitHub, then move to the branch `promo`."],
        [{ git: "shop", on: "promo" }],
        [
          ["Laptopmu belum tahu branch itu ada.", "Your laptop does not know that branch exists yet."],
          ["`git fetch` dulu, baru `git switch`. Tanpa `-c`, karena branch-nya sudah ada di GitHub.", "`git fetch` first, then `git switch`. No `-c`, because the branch exists on GitHub."],
          ["Untuk branch lain: `git fetch`, Enter, `git switch new-photos`.", "For another branch: `git fetch`, Enter, `git switch new-photos`."],
        ],
        "git fetch && git switch promo",
      ],
      [
        ["Lihat beda antara `main` dan `promo`.", "See the difference between `main` and `promo`."],
        [{ ran: "git diff" }, { saw: "+PROMO 100%" }],
        [
          ["Kata perintahnya singkatan dari *difference*.", "The command is short for *difference*."],
          ["`git diff`, lalu branch asal, lalu branch yang diperiksa.", "`git diff`, then where it comes from, then the branch you check."],
          ["Untuk branch lain: `git diff main new-photos`.", "For another branch: `git diff main new-photos`."],
        ],
        "git diff main promo",
      ],
      [
        ["Promo 100% berarti gratis! Betulkan `promo.txt` menjadi `PROMO 10%`, commit, lalu kirim ke branch yang sama.", "A 100% promo means free! Correct `promo.txt` to `PROMO 10%`, commit and send it to the same branch."],
        [{ file: "shop/promo.txt", has: "PROMO 10%" }, { git: "shop", on: "promo", pushed: true, clean: true }],
        [
          ["Timpa isinya, lalu simpan dan kirim.", "Overwrite it, then store and send."],
          ["Branch ini sudah punya pasangan, jadi `git push` cukup.", "This branch has a partner, so `git push` is enough."],
          ["Contohnya `echo \"SALE\" > sale.txt`, Enter, `git commit -am \"Fix sale\"`, Enter, `git push`.", "For example `echo \"SALE\" > sale.txt`, Enter, `git commit -am \"Fix sale\"`, Enter, `git push`."],
        ],
        'echo "PROMO 10%" > promo.txt && git commit -am "Fix promo to 10%" && git push',
      ],
    ],
    { setup: [...PUSHED, ...budi("git switch -c promo", 'echo "PROMO 100%" > promo.txt', "git add promo.txt", 'git commit -m "Add 10% promo"', "git push -q -u origin promo")] },
  ),
  ask(
    "git-review-05",
    ["Komentar yang membantu", "A comment that helps"],
    ["Kamu menemukan bahwa keranjang kosong membuat halaman error. Komentar mana yang terbaik?", "You find that an empty basket makes the page fail. Which comment is best?"],
    ["Sebutkan kapan terjadi, dan apa akibatnya.", "Say when it happens and what follows."],
    [
      [["\"Kalau keranjangnya kosong, baris ini membagi dengan 0. Bagaimana kalau diperiksa dulu?\"", "\"With an empty basket this line divides by 0. Shall we check that first?\""], ["Jelas kapan, apa akibatnya, dan ada usulan.", "It says when, what follows, and offers an idea."]],
      [["\"Ini salah.\"", "\"This is wrong.\""], ["Penulisnya tidak tahu harus memperbaiki apa.", "The author does not know what to fix."]],
      [["\"Kamu memang selalu ceroboh.\"", "\"You are always careless.\""], ["Itu tentang orangnya, bukan kodenya.", "That is about the person, not the code."]],
      [["Langsung Approve, nanti juga ketahuan", "Approve it, someone will notice later"], ["Yang menemukannya nanti adalah pembeli.", "The one who notices will be a customer."]],
    ],
  ),
  order(
    "git-review-06",
    [
      ["Setelah PR digabung", "After the PR is merged"],
      ["PR `add-tart` baru digabung di GitHub, dan kamu masih di branch itu. Susun cara merapikan laptopmu dan memulai pekerjaan berikutnya.", "The PR `add-tart` was just merged on GitHub, and you are still on that branch. Order the way to tidy your laptop and start the next job."],
      ["Branch yang sedang dipakai tidak bisa dihapus.", "You cannot delete the branch you are on."],
      ["`main` di laptop baru berubah setelah `git pull`.", "`main` on your laptop only changes after `git pull`."],
    ],
    ["git switch main", "git pull", "git branch -d add-tart", "git switch -c next-job"],
  ),
  terminal(
    "git-fork-04",
    [
      ["Perbarui fork-mu", "Update your fork"],
      ["Folder `shop` adalah clone dari **fork-mu**. Repo aslinya ada di `https://github.com/budi/shop.git`, dan punya commit baru. Bawa commit itu ke fork-mu.", "The folder `shop` is a clone of **your fork**. The original is at `https://github.com/budi/shop.git` and has a new commit. Bring that commit to your fork."],
      ["`git remote -v` menunjukkan alamat yang sudah ada.", "`git remote -v` shows the addresses you have."],
      ["Ambil dari `upstream`, kirim ke `origin`.", "Get from `upstream`, send to `origin`."],
    ],
    [
      enter,
      [
        ["Tambahkan repo asli sebagai remote bernama `upstream`, lalu tampilkan semua remote.", "Add the original as a remote called `upstream`, then list all remotes."],
        [{ saw: "budi/shop.git (fetch)" }],
        [
          ["Satu repo boleh punya lebih dari satu remote.", "One repo may have more than one remote."],
          ["`git remote add`, namanya, lalu alamatnya. Setelah itu `git remote -v`.", "`git remote add`, its name, then its address. After that `git remote -v`."],
          ["Untuk repo lain: `git remote add upstream https://github.com/budi/blog.git`.", "For another repo: `git remote add upstream https://github.com/budi/blog.git`."],
        ],
        "git remote add upstream https://github.com/budi/shop.git && git remote -v",
      ],
      [
        ["Ambil commit dari `upstream`. Foldermu belum berubah.", "Get the commits from `upstream`. Your folder does not change yet."],
        [{ ran: "git fetch" }, { saw: "upstream/main" }],
        [
          ["Hanya mengambil, belum menggabungkan.", "Only get them, do not merge yet."],
          ["`git fetch`, lalu nama remote-nya.", "`git fetch`, then the remote's name."],
          ["Tanpa nama, `git fetch` mengambil dari `origin`.", "Without a name, `git fetch` gets from `origin`."],
        ],
        "git fetch upstream",
      ],
      [
        ["Gabungkan `upstream/main` ke `main`-mu, sampai Tart muncul di menu.", "Merge `upstream/main` into your `main`, until the tart is on the menu."],
        [{ file: "shop/menu.txt", has: "Tart 90000" }],
        [
          ["Sama seperti menggabungkan branch biasa.", "The same as merging any branch."],
          ["Nama branch-nya terdiri dari nama remote, garis miring, lalu `main`.", "The branch's name is the remote's name, a slash, then `main`."],
          ["Untuk branch lain di sana: `git merge upstream/new-photos`.", "For another branch there: `git merge upstream/new-photos`."],
        ],
        "git merge upstream/main",
      ],
      [
        ["Kirim ke fork-mu.", "Send it to your fork."],
        [{ git: "shop", pushed: true }],
        [
          ["Kamu hanya boleh push ke repo milikmu.", "You may only push to your own repo."],
          ["`main` sudah berpasangan dengan `origin`.", "`main` already has `origin` as its partner."],
          ["Kalau ditulis lengkap, bentuknya `git push origin <branch>`.", "Written in full it has the shape `git push origin <branch>`."],
        ],
        "git push",
      ],
    ],
    {
      setup: [
        "git init -q --bare https://github.com/budi/shop.git",
        ...HUB,
        ...REPO,
        `git remote add origin ${URL}`,
        "git push -q -u origin main",
        "git remote add original https://github.com/budi/shop.git",
        "git push -q original main",
        "git remote remove original",
        "cd ..",
        "git clone -q https://github.com/budi/shop.git budi",
        "cd budi",
        'echo "Tart 90000" >> menu.txt',
        'git commit -am "Add tart"',
        "git push -q",
        "cd ..",
        "rm -r budi",
      ],
    },
  ),
  ask(
    "git-fork-05",
    ["Push ditolak dengan 403", "A push refused with 403"],
    ["Kamu ingin menyumbang ke proyek open source, tapi `git push` menjawab `403`. Apa yang terjadi?", "You want to contribute to an open source project, but `git push` answers `403`. What happened?"],
    ["Repo siapa yang ada di `origin`?", "Whose repo is `origin`?"],
    [
      [["`origin` adalah repo aslinya, bukan fork-mu", "`origin` is the original, not your fork"], ["Buat fork, lalu ganti `origin` dengan alamat fork-mu.", "Make a fork, then point `origin` at your fork."]],
      [["Branch-mu harus bernama `main`", "Your branch must be called `main`"], ["Nama branch bebas.", "Any branch name is fine."]],
      [["Proyeknya sudah dihapus", "The project was deleted"], ["Maka jawabannya `not found`.", "Then the answer would be `not found`."]],
      [["Commit-mu terlalu kecil", "Your commit is too small"], ["Perbaikan satu huruf pun diterima.", "Even a one-letter fix is fine."]],
    ],
  ),
  gap(
    "git-fork-06",
    [
      ["Dua alamat, dua tugas", "Two addresses, two jobs"],
      ["Lengkapi: ambil dari repo **asli**, gabungkan, lalu kirim ke **fork-mu**.", "Complete it: get from the **original**, merge, then send to **your fork**."],
      ["Yang asli ada di *hulu*. Milikmu adalah *asal* clone-nya.", "The original is *up the stream*. Yours is where the clone *came from*."],
      ["Nama `upstream` dan `origin` hanya kebiasaan, tapi hampir semua orang memakainya.", "The names `upstream` and `origin` are only a habit, but nearly everyone uses them."],
    ],
    "git fetch [[0]]\ngit [[1]] upstream/main\ngit push [[2]] main",
    [["upstream"], ["merge"], ["origin"]],
  ),

  terminal(
    "git-msg-04",
    [
      ["Riwayat yang bisa dibaca", "A history you can read"],
      ["Commit terakhir hanya bertuliskan `update`, dan ada dua perubahan yang belum disimpan. Rapikan.", "The last commit just says `update`, and there are two unsaved changes. Tidy up."],
      ["Lihat dulu apa saja yang berubah dengan `git status` dan `git diff`.", "First see what changed with `git status` and `git diff`."],
      ["Pesan yang baik bisa dicari berbulan-bulan kemudian.", "You can search for a good message months later."],
    ],
    [
      enter,
      [
        ["Ganti pesan commit terakhir menjadi `Add donut to menu`.", "Change the last commit's message to `Add donut to menu`."],
        [{ git: "shop", last: "Add donut to menu" }],
        [
          ["Commit itu belum di-push, jadi boleh diubah.", "That commit was not pushed, so you may change it."],
          ["`git commit --amend`, lalu `-m` dan pesannya.", "`git commit --amend`, then `-m` and the message."],
          ["Contoh lain: `git commit --amend -m \"Add tea to menu\"`.", "Another example: `git commit --amend -m \"Add tea to menu\"`."],
        ],
        'git commit --amend -m "Add donut to menu"',
      ],
      [
        ["Commit **hanya** `menu.txt`, dengan pesan yang diawali `Add pie`.", "Commit **only** `menu.txt`, with a message that starts with `Add pie`."],
        [{ git: "shop", commits: 2, last: "Add pie" }],
        [
          ["Pilih satu file saja.", "Choose just one file."],
          ["`git add menu.txt`, bukan `git add .`.", "`git add menu.txt`, not `git add .`."],
          ["Contoh pesan: `git commit -m \"Add tea to menu\"`.", "A sample message: `git commit -m \"Add tea to menu\"`."],
        ],
        'git add menu.txt && git commit -m "Add pie to menu"',
      ],
      [
        ["Commit `hours.txt` dengan pesanmu sendiri. Awali dengan kata kerja, dan sebutkan `hours`.", "Commit `hours.txt` with your own message. Start with a verb and mention `hours`."],
        [{ git: "shop", commits: 3, last: "hours", clean: true }],
        [
          ["Lengkapi: \"Kalau dipakai, commit ini akan ...\".", "Complete: \"If applied, this commit will ...\"."],
          ["Kata kerja seperti Add, Change, atau Fix.", "A verb such as Add, Change or Fix."],
          ["Contoh untuk file lain: `git commit -m \"Add list of drinks\"`.", "An example for another file: `git commit -m \"Add list of drinks\"`."],
        ],
        'git add hours.txt && git commit -m "Add opening hours"',
      ],
    ],
    { setup: [...IDENTITY, "mkdir shop", "cd shop", "git init", 'echo "Donut 4000" > menu.txt', "git add .", 'git commit -m "update"', 'echo "Pie 15000" >> menu.txt', 'echo "Open 08.00" > hours.txt'] },
  ),
  ask(
    "git-msg-05",
    ["Enam bulan lagi", "Six months from now"],
    ["Mana pesan yang paling berguna enam bulan lagi?", "Which message helps most in six months?"],
    ["Bisakah kamu menebak perubahannya tanpa membuka commit-nya?", "Can you guess the change without opening the commit?"],
    [
      [["`Fix wrong total for an empty basket`", "`Fix wrong total for an empty basket`"], ["Kata kerja, apa yang diperbaiki, dan kapan terjadinya.", "A verb, what was fixed, and when it happened."]],
      [["`fix`", "`fix`"], ["Memperbaiki apa?", "Fix what?"]],
      [["`Friday changes`", "`Friday changes`"], ["Tanggalnya sudah dicatat Git. Isinya yang tidak disebutkan.", "Git already records the date. What changed is missing."]],
      [["`Fix total and add photos and change colors`", "`Fix total and add photos and change colors`"], ["Tiga hal sekaligus. Seharusnya tiga commit.", "Three things at once. That should be three commits."]],
    ],
  ),
  gap(
    "git-msg-06",
    [
      ["Awalan yang tepat", "The right prefix"],
      ["Timmu memakai Conventional Commits. Lengkapi awalannya: kemampuan baru, perbaikan, lalu dokumentasi.", "Your team uses Conventional Commits. Complete the prefixes: something new, a repair, then documentation."],
      ["Singkatan dari *feature*, kata Inggris untuk memperbaiki, dan singkatan dari *documents*.", "Short for *feature*, a word for repair, and short for *documents*."],
      ["Awalan yang konsisten memudahkan orang menyaring riwayat.", "Consistent prefixes make it easy to filter the history."],
    ],
    'git commit -m "[[0]]: add contact page"\ngit commit -m "[[1]]: wrong total for an empty basket"\ngit commit -m "[[2]]: explain how to install"',
    [["feat"], ["fix"], ["docs"]],
  ),
  terminal(
    "git-flow-04",
    [
      ["Satu hari kerja", "One day at work"],
      ["Mulai hari dengan `main` yang terbaru, kerjakan satu hal di branch, kirim, lalu kembali siap untuk tugas berikutnya.", "Start the day with the latest `main`, do one thing on a branch, send it, then be ready for the next task."],
      ["Budi sudah mengirim sesuatu tadi malam.", "Budi sent something last night."],
      ["Putaran ini sama untuk pekerjaan sekecil atau sebesar apa pun.", "This round is the same for work of any size."],
    ],
    [
      enter,
      [
        ["Ambil dan gabungkan yang terbaru ke `main`.", "Get the latest and merge it into `main`."],
        [{ file: "shop/menu.txt", has: "Tart 90000" }],
        [
          ["Selalu langkah pertama di pagi hari.", "Always the first step of the day."],
          ["Satu perintah yang mengambil **dan** menggabungkan.", "One command that gets **and** merges."],
          ["`git fetch` hanya mengambil. Kamu butuh saudaranya.", "`git fetch` only gets. You need its sibling."],
        ],
        "git pull",
      ],
      [
        ["Buat branch `add-bread`, tambahkan `Bread 12000` ke menu, lalu commit.", "Create the branch `add-bread`, add `Bread 12000` to the menu and commit."],
        [{ git: "shop", on: "add-bread", commits: 4, clean: true }, { file: "shop/menu.txt", has: "Bread 12000" }],
        [
          ["Branch dulu, baru mengubah.", "Branch first, then change."],
          ["`git switch -c`, `echo` dengan `>>`, lalu `git commit -am`.", "`git switch -c`, `echo` with `>>`, then `git commit -am`."],
          ["Contohnya `git switch -c add-tea`, Enter, `echo \"Tea 3000\" >> menu.txt`, Enter, `git commit -am \"Add tea\"`.", "For example `git switch -c add-tea`, Enter, `echo \"Tea 3000\" >> menu.txt`, Enter, `git commit -am \"Add tea\"`."],
        ],
        'git switch -c add-bread && echo "Bread 12000" >> menu.txt && git commit -am "Add bread"',
      ],
      [
        ["Kirim branch itu ke GitHub.", "Send that branch to GitHub."],
        [{ git: "shop", on: "add-bread", pushed: true }],
        [
          ["Ini push pertama untuk branch ini.", "This is the branch's first push."],
          ["`-u`, `origin`, lalu nama branch-nya.", "`-u`, `origin`, then the branch's name."],
          ["Untuk branch lain: `git push -u origin add-tea`.", "For another branch: `git push -u origin add-tea`."],
        ],
        "git push -u origin add-bread",
      ],
      [
        ["Kembali ke `main`, supaya tugas berikutnya mulai dari sana.", "Go back to `main`, so the next task starts there."],
        [{ git: "shop", on: "main" }],
        [
          ["Branch ini sudah ada.", "This branch exists."],
          ["`git switch` tanpa `-c`.", "`git switch` without `-c`."],
          ["Untuk branch lain: `git switch add-tea`.", "For another branch: `git switch add-tea`."],
        ],
        "git switch main",
      ],
    ],
    { setup: TEAM },
  ),
  ask(
    "git-flow-05",
    ["Branch yang berumur dua minggu", "A two-week-old branch"],
    ["Branch-mu sudah dua minggu terpisah, dan `main` banyak berubah. Apa yang mengurangi risiko konflik besar?", "Your branch has been apart for two weeks and `main` changed a lot. What lowers the risk of a big conflict?"],
    ["Konflik kecil lebih mudah daripada konflik besar.", "Small conflicts are easier than big ones."],
    [
      [["Gabungkan `origin/main` ke branch-mu sekarang, dan lebih sering", "Merge `origin/main` into your branch now, and more often"], ["Kamu menyelesaikan sedikit demi sedikit, saat masih ingat.", "You solve it bit by bit, while you still remember."]],
      [["Tunggu sampai semuanya selesai", "Wait until everything is done"], ["Jaraknya makin jauh setiap hari.", "The distance grows every day."]],
      [["Salin filenya, lalu buat branch baru", "Copy the files and make a new branch"], ["Perubahan orang lain mudah tertimpa.", "You would easily overwrite other people's changes."]],
      [["`git push --force` ke `main`", "`git push --force` to `main`"], ["Itu menghapus pekerjaan semua orang.", "That wipes out everyone's work."]],
    ],
  ),
  order(
    "git-flow-06",
    [
      ["Bawa main ke branch-mu", "Bring main into your branch"],
      ["Kamu sedang di `add-bread`, dan punya perubahan yang belum disimpan. Susun: simpan, ambil kabar terbaru, gabungkan `main` dari GitHub, lalu kirim.", "You are on `add-bread` with unsaved changes. Order this: store them, get the latest news, merge `main` from GitHub, then send."],
      ["Commit dulu, supaya tidak ada yang tertimpa.", "Commit first, so nothing gets overwritten."],
      ["`origin/main` baru terbaru setelah `git fetch`.", "`origin/main` is only up to date after `git fetch`."],
    ],
    ['git commit -am "Add bread"', "git fetch", "git merge origin/main", "git push"],
  ),
  terminal(
    "git-stash-04",
    [
      ["Harga yang mendesak", "An urgent price"],
      ["Kamu di `promo` dengan pekerjaan setengah jadi. Harga donat di `main` harus segera menjadi 4500. Simpan dulu, perbaiki, lalu lanjutkan.", "You are on `promo` with half-finished work. The donut on `main` must become 4500 right away. Put your work aside, fix it, then carry on."],
      ["Folder harus bersih sebelum pindah.", "Your folder must be clean before you move."],
      ["Perbaikan mendesak masuk `main` tanpa membawa pekerjaan setengah jadi.", "The urgent fix got into `main` without the half-finished work."],
    ],
    [
      enter,
      [
        ["Simpan pekerjaanmu sementara, sampai foldernya bersih.", "Put your work aside until the folder is clean."],
        [{ git: "shop", on: "promo", clean: true }, { ran: "git stash" }],
        [
          ["Bukan commit: ini penyimpanan sementara.", "Not a commit: this is temporary storage."],
          ["Kata perintahnya *stash*.", "The command's word is *stash*."],
          ["Dengan nama: `git stash push -m \"photos half done\"`.", "With a name: `git stash push -m \"photos half done\"`."],
        ],
        "git stash",
      ],
      [
        ["Pindah ke `main`, ubah isi `menu.txt` menjadi `Donut 4500`, lalu commit.", "Move to `main`, change `menu.txt` to `Donut 4500` and commit."],
        [{ git: "shop", on: "main", commits: 2, clean: true }, { file: "shop/menu.txt", has: "Donut 4500" }],
        [
          ["Pindah dulu, baru mengubah.", "Move first, then change."],
          ["Satu tanda `>` mengganti isinya, lalu `git commit -am`.", "One `>` replaces the content, then `git commit -am`."],
          ["Contohnya `echo \"Tea 3000\" > drinks.txt`, Enter, `git commit -am \"Raise price of tea\"`.", "For example `echo \"Tea 3000\" > drinks.txt`, Enter, `git commit -am \"Raise price of tea\"`."],
        ],
        'git switch main && echo "Donut 4500" > menu.txt && git commit -am "Raise price of donut"',
      ],
      [
        ["Kembali ke `promo` dan ambil lagi pekerjaanmu.", "Go back to `promo` and take your work out again."],
        [{ git: "shop", on: "promo" }, { file: "shop/promo.txt", has: "Buy 2" }],
        [
          ["Yang disimpan dikeluarkan dari tumpukan.", "What you stored comes off the pile."],
          ["`git stash pop` setelah kamu berada di branch yang benar.", "`git stash pop`, once you are on the right branch."],
          ["Mau tetap tersimpan juga? Pakai `git stash apply`.", "Want it to stay on the pile too? Use `git stash apply`."],
        ],
        "git switch promo && git stash pop",
      ],
    ],
    { setup: [...REPO, "git switch -c promo", 'echo "PROMO" > promo.txt', "git add promo.txt", 'git commit -m "Start promo"', 'echo "Buy 2, get 1" >> promo.txt'] },
  ),
  ask(
    "git-stash-05",
    ["Stash atau commit?", "Stash or commit?"],
    ["Pekerjaanmu belum selesai, dan kamu akan libur dua minggu. Apa yang paling aman?", "Your work is not finished and you are about to take two weeks off. What is safest?"],
    ["Apa yang terjadi kalau laptopmu rusak?", "What if your laptop breaks?"],
    [
      [["Commit di branch-mu, lalu push", "Commit on your branch, then push"], ["Pekerjaannya ada di GitHub, dan pesannya mengingatkanmu.", "The work is on GitHub, and the message reminds you."]],
      [["`git stash`", "`git stash`"], ["Stash hanya ada di laptop ini, dan mudah terlupa.", "A stash is only on this laptop and easy to forget."]],
      [["Biarkan saja di folder", "Leave it in the folder"], ["Tidak tersimpan di mana pun.", "It is not stored anywhere."]],
      [["`git restore .`", "`git restore .`"], ["Itu membuang pekerjaanmu.", "That throws your work away."]],
    ],
  ),
  gap(
    "git-stash-06",
    [
      ["Simpan dengan nama", "Store it with a name"],
      ["Lengkapi: simpan sementara dengan nama, lihat daftarnya, lalu kembalikan **dan** hapus dari daftar.", "Complete it: put it aside with a name, see the list, then bring it back **and** take it off the list."],
      ["Seperti menaruh di tumpukan: *dorong*, *daftar*, *keluarkan*.", "Like a pile: *put on*, *show*, *take off*."],
      ["`apply` juga mengembalikan, tapi yang tersimpan tetap ada di daftar.", "`apply` brings it back too, but keeps it on the list."],
    ],
    'git stash [[0]] -m "half a promo"\ngit stash [[1]]\ngit stash [[2]]',
    [["push"], ["list"], ["pop"]],
  ),
  terminal(
    "git-rescue-04",
    [
      ["Dua penyelamatan", "Two rescues"],
      ["Commit `Add promo` salah masuk ke `main`. Pindahkan ke branch-nya. Setelah itu, kamu akan \"kehilangan\" sebuah commit dan menemukannya lagi.", "The commit `Add promo` ended up on `main` by mistake. Move it to its own branch. After that you will \"lose\" a commit and find it again."],
      ["Lihat keadaannya dengan `git log --oneline --all`.", "See how things stand with `git log --oneline --all`."],
      ["Selama pernah di-commit, hampir selalu bisa ditemukan.", "Once committed, it can nearly always be found."],
    ],
    [
      enter,
      [
        ["Beri commit itu pegangan: buat branch `promo` di sini, tanpa mengubah apa pun.", "Give that commit something to hold on to: create the branch `promo` here, changing nothing."],
        [{ git: "shop", branch: "promo" }],
        [
          ["Branch baru selalu menunjuk commit tempatmu berada.", "A new branch always points at the commit you are on."],
          ["`git branch` dengan nama membuat branch tanpa berpindah.", "`git branch` with a name creates one without moving."],
          ["Untuk nama lain: `git branch new-photos`.", "For another name: `git branch new-photos`."],
        ],
        "git branch promo",
      ],
      [
        ["Mundurkan `main` satu commit, dan buang perubahannya dari folder.", "Move `main` one commit back and remove the change from the folder."],
        [{ git: "shop", on: "main", last: "Add pie", branch: "promo", clean: true }],
        [
          ["Pastikan kamu berada di `main`.", "Make sure you are on `main`."],
          ["`git reset` dengan `--hard`, lalu satu langkah sebelum `HEAD`.", "`git reset` with `--hard`, then one step before `HEAD`."],
          ["Dua langkah: `git reset --hard HEAD~2`.", "Two steps: `git reset --hard HEAD~2`."],
        ],
        "git switch main && git reset --hard HEAD~1",
      ],
      [
        ["Sekarang kecelakaannya: mundurkan `main` satu commit lagi. Commit `Add pie` hilang dari `git log`.", "Now the accident: move `main` back one more commit. `Add pie` disappears from `git log`."],
        [{ git: "shop", on: "main", last: "Add donut" }],
        [
          ["Perintah yang sama seperti langkah sebelumnya.", "The same command as in the step before."],
          ["Panah atas di keyboard memunculkannya lagi.", "The up arrow on your keyboard brings it back."],
          ["Bentuknya `git reset --hard <tujuan>`.", "It has the shape `git reset --hard <where to>`."],
        ],
        "git reset --hard HEAD~1",
      ],
      [
        ["Temukan posisi sebelumnya dengan `git reflog`, lalu kembali ke sana.", "Find the previous position with `git reflog`, then go back there."],
        [{ git: "shop", on: "main", last: "Add pie" }],
        [
          ["Baris teratas adalah posisimu sekarang. Baris di bawahnya posisi sebelumnya.", "The top line is where you are now. The line below is where you were."],
          ["`git reset --hard`, lalu nomor commit dari baris kedua, atau `HEAD@{1}`.", "`git reset --hard`, then the commit's number from the second line, or `HEAD@{1}`."],
          ["Dua posisi sebelumnya: `git reset --hard HEAD@{2}`.", "Two positions back: `git reset --hard HEAD@{2}`."],
        ],
        "git reflog && git reset --hard HEAD@{1}",
      ],
    ],
    { setup: [...TWO, 'echo "PROMO 10%" >> menu.txt', 'git commit -am "Add promo"'] },
  ),
  ask(
    "git-rescue-05",
    ["Panik setelah reset", "Panic after a reset"],
    ["Kamu menjalankan `git reset --hard HEAD~3` dan tiga commit hilang. Apa langkah pertamamu?", "You ran `git reset --hard HEAD~3` and three commits are gone. What is your first step?"],
    ["Git mencatat setiap posisi `HEAD`.", "Git records every position of `HEAD`."],
    [
      [["`git reflog`", "`git reflog`"], ["Di situ ada nomor commit sebelum reset.", "It has the commit's number from before the reset."]],
      [["Hapus folder `.git`", "Delete the `.git` folder"], ["Itu menghapus satu-satunya tempat commit itu masih ada.", "That deletes the only place where the commits still are."]],
      [["`git reset --hard` sekali lagi", "`git reset --hard` once more"], ["Tanpa tujuan yang benar, itu tidak mengembalikan apa pun.", "Without the right destination that brings nothing back."]],
      [["Menulis ulang semuanya", "Write it all again"], ["Commit-nya hampir pasti masih ada.", "The commits are almost surely still there."]],
    ],
  ),
  gap(
    "git-rescue-06",
    [
      ["Resep yang tepat", "The right recipe"],
      ["Lengkapi: masukkan file yang tertinggal ke commit terakhir, batalkan merge yang kacau, lalu cari commit yang hilang.", "Complete it: put a forgotten file into the last commit, cancel a messy merge, then find a lost commit."],
      ["*Ubah*, *batalkan*, dan catatan setiap posisi.", "*Improve*, *cancel*, and the record of every position."],
      ["`--no-edit` memakai pesan lama. Ketiganya hanya untuk yang belum di-push.", "`--no-edit` keeps the old message. Use these before you push."],
    ],
    "git add photo.txt\ngit commit --[[0]] --no-edit\ngit merge --[[1]]\ngit [[2]]",
    [["amend"], ["abort"], ["reflog"]],
  ),

  terminal(
    "git-pages-04",
    [
      ["Siapkan untuk tayang", "Get ready to go live"],
      [`Buat halaman pertama toko, dan kirim ke \`${URL}\`. Setelah ini, tinggal menyalakan Pages di website.`, `Make the shop's first page and send it to \`${URL}\`. After this, you only turn on Pages on the website.`],
      ["Nama filenya menentukan apakah halamannya muncul.", "The file's name decides whether the page appears."],
      ["Pages menayangkan `index.html` dari folder paling luar.", "Pages shows `index.html` from the outermost folder."],
    ],
    [
      [
        ["Buat folder `shop`, masuk ke dalamnya, dan jadikan repo.", "Create the folder `shop`, go in and turn it into a repo."],
        [{ git: "shop" }, { cwd: "shop" }],
        [
          ["Tiga perintah yang sudah kamu kenal.", "Three commands you know."],
          ["`mkdir`, `cd`, lalu `git init`.", "`mkdir`, `cd`, then `git init`."],
          ["Untuk `blog`: `mkdir blog`, Enter, `cd blog`, Enter, `git init`.", "For `blog`: `mkdir blog`, Enter, `cd blog`, Enter, `git init`."],
        ],
        "mkdir shop && cd shop && git init",
      ],
      [
        ["Buat file halaman utamanya dengan isi `<h1>Cake shop</h1>`, lalu commit.", "Create the main page's file with `<h1>Cake shop</h1>` in it, then commit."],
        [{ file: "shop/index.html", has: "<h1>Cake shop</h1>" }, { git: "shop", commits: 1, clean: true }],
        [
          ["Nama halaman utama selalu sama di setiap website.", "The main page has the same name on every website."],
          ["Namanya `index.html`. Isinya di dalam kutip, karena mengandung `<` dan `>`.", "It is `index.html`. Put the text in quotes, because it holds `<` and `>`."],
          ["Contoh lain: `echo \"<h1>Contact</h1>\" > contact.html`.", "Another example: `echo \"<h1>Contact</h1>\" > contact.html`."],
        ],
        'echo "<h1>Cake shop</h1>" > index.html && git add . && git commit -m "Add first page"',
      ],
      [
        ["Sambungkan ke GitHub, lalu kirim.", "Connect it to GitHub and send it."],
        [{ git: "shop", pushed: true }],
        [
          ["Alamatnya ada di soal.", "The address is in the question."],
          ["`git remote add origin`, lalu `git push -u origin main`.", "`git remote add origin`, then `git push -u origin main`."],
          ["Untuk proyek lain: `git remote add origin https://github.com/rani/blog.git`.", "For another project: `git remote add origin https://github.com/rani/blog.git`."],
        ],
        `git remote add origin ${URL} && git push -u origin main`,
      ],
    ],
    { setup: [...HUB, ...IDENTITY] },
  ),
  ask(
    "git-pages-05",
    ["Kenapa 404?", "Why a 404?"],
    ["Pages sudah menyala, tapi alamatnya menampilkan `404`. File-mu ada di `website/Index.html`. Apa masalahnya?", "Pages is on, but the address shows `404`. Your file is at `website/Index.html`. What is wrong?"],
    ["Ada dua hal yang salah di alamat file itu.", "Two things are wrong with that path."],
    [
      [["Filenya di dalam folder, dan memakai huruf besar", "It is inside a folder and has a capital"], ["Harus `index.html`, huruf kecil, di folder paling luar.", "It must be `index.html`, small letters, in the outermost folder."]],
      [["GitHub Pages butuh pembayaran", "GitHub Pages costs money"], ["Untuk repo publik gratis.", "It is free for public repos."]],
      [["Nama repo-nya terlalu pendek", "The repo's name is too short"], ["Panjang nama tidak berpengaruh.", "The length does not matter."]],
      [["CSS-nya belum ada", "There is no CSS"], ["Tanpa CSS halaman tetap tampil.", "A page shows without CSS too."]],
    ],
  ),
  order(
    "git-pages-06",
    [
      ["Perbarui website", "Update the website"],
      ["Website-mu sudah tayang. Susun cara menambahkan halaman kontak sampai tampil di internet.", "Your website is live. Order the way to add a contact page until it is on the internet."],
      ["Tidak ada langkah khusus untuk Pages.", "There is no special step for Pages."],
      ["Pages menayangkan ulang setiap kali `main` di GitHub berubah.", "Pages goes live again each time `main` on GitHub changes."],
    ],
    ['echo "<h1>Contact</h1>" > contact.html', "git add contact.html", 'git commit -m "Add contact page"', "git push"],
  ),
  terminal(
    "git-readme-04",
    [
      ["Tulis README-mu", "Write your README"],
      ["Repo `shop` belum punya README. Tulis yang singkat, lalu kirim ke GitHub.", "The repo `shop` has no README yet. Write a short one and send it to GitHub."],
      ["Setiap `echo` menulis satu baris.", "Each `echo` writes one line."],
      ["GitHub menampilkan `README.md` dari folder paling luar secara otomatis.", "GitHub shows `README.md` from the outermost folder by itself."],
    ],
    [
      enter,
      [
        ["Buat `README.md` dengan judul besar `Cake shop`.", "Create `README.md` with the large title `Cake shop`."],
        [{ file: "shop/README.md", has: "# Cake shop" }],
        [
          ["Judul diawali tanda pagar **dan** spasi.", "A title starts with a hash **and** a space."],
          ["Tulis di dalam kutip, lalu arahkan ke file.", "Write it in quotes, then send it to the file."],
          ["Contoh lain: `echo \"# My blog\" > README.md`.", "Another example: `echo \"# My blog\" > README.md`."],
        ],
        'echo "# Cake shop" > README.md',
      ],
      [
        ["Tambahkan bagian `## How to open`, lalu satu baris yang menjelaskan caranya. Sebutkan `menu.txt`.", "Add a section `## How to open`, then one line that explains how. Mention `menu.txt`."],
        [{ file: "shop/README.md", has: "# Cake shop\n## How to open\n" }, { file: "shop/README.md", has: "menu.txt" }],
        [
          ["Dua kali menambah di belakang.", "Add at the end, twice."],
          ["`>>` untuk setiap baris. Judul bagian memakai dua pagar.", "`>>` for each line. A section title has two hashes."],
          ["Contohnya `echo \"## Contact\" >> README.md`, Enter, `echo \"Email me.\" >> README.md`.", "For example `echo \"## Contact\" >> README.md`, Enter, `echo \"Email me.\" >> README.md`."],
        ],
        'echo "## How to open" >> README.md && echo "Open menu.txt to see the prices." >> README.md',
      ],
      [
        ["Commit dengan pesan yang menyebut `README`, lalu kirim.", "Commit with a message that mentions `README`, then send it."],
        [{ git: "shop", last: "README", pushed: true, clean: true }],
        [
          ["Filenya baru.", "The file is new."],
          ["`git add`, `git commit -m`, `git push`.", "`git add`, `git commit -m`, `git push`."],
          ["Contoh pesan: `git commit -m \"Add contact page\"`.", "A sample message: `git commit -m \"Add contact page\"`."],
        ],
        'git add README.md && git commit -m "Add README" && git push',
      ],
    ],
    { setup: PUSHED },
  ),
  ask(
    "git-readme-05",
    ["Sepuluh detik pertama", "The first ten seconds"],
    ["Seseorang membuka repo-mu selama sepuluh detik. Apa yang harus terlihat **paling atas**?", "Someone opens your repo for ten seconds. What must be **at the top**?"],
    ["Apa yang ingin diketahui orang yang belum pernah melihatnya?", "What does someone who never saw it want to know?"],
    [
      [["Ini proyek apa, dan tautan untuk melihatnya", "What the project is, and a link to see it"], ["Orang langsung mengerti dan bisa mencoba.", "People understand at once and can try it."]],
      [["Daftar semua commit", "A list of all commits"], ["GitHub sudah punya halaman untuk itu.", "GitHub has a page for that."]],
      [["Cara memasang Git", "How to install Git"], ["Itu bukan tentang proyekmu.", "That is not about your project."]],
      [["Riwayat hidupmu", "Your life story"], ["Itu untuk profilmu, bukan setiap repo.", "That belongs on your profile, not in every repo."]],
    ],
  ),
  gap(
    "git-readme-06",
    [
      ["Tanda-tanda Markdown", "Markdown signs"],
      ["Lengkapi: judul bagian, huruf tebal, lalu gambar.", "Complete it: a section title, bold letters, then an image."],
      ["Dua pagar, dua bintang, dan satu tanda seru.", "Two hashes, two stars and one exclamation mark."],
      ["Gambar hanya berbeda satu tanda dari tautan.", "An image differs from a link by a single sign."],
    ],
    "[[0]] What you can do\n[[1]]See it live:** https://rani.github.io/shop/\n[[2]][Front page of the shop](images/screen.png)",
    [["##"], ["**"], ["!"]],
  ),

  terminal(
    "git-proyek-04",
    [
      ["Gladi bersih portofolio", "Portfolio dress rehearsal"],
      ["Jalankan seluruh alur proyek di terminal tiruan, dari folder kosong. Repo kosongnya ada di `https://github.com/rani/portfolio.git`.", "Go through the whole project in the practice terminal, from an empty folder. The empty repo is at `https://github.com/rani/portfolio.git`."],
      ["`git status` memberi tahu langkah berikutnya kalau kamu bingung.", "`git status` tells you the next step when you are unsure."],
      ["Di GitHub asli, langkah merge dilakukan lewat pull request.", "On the real GitHub the merge happens through a pull request."],
    ],
    [
      [
        ["Buat folder `portfolio` yang menjadi repo, dan masuk ke dalamnya.", "Create a folder `portfolio` that is a repo, and go into it."],
        [{ git: "portfolio" }, { cwd: "portfolio" }],
        [
          ["Buat, masuk, mulai.", "Make, enter, begin."],
          ["`mkdir`, `cd`, `git init`.", "`mkdir`, `cd`, `git init`."],
          ["Untuk `blog`: `mkdir blog`, Enter, `cd blog`, Enter, `git init`.", "For `blog`: `mkdir blog`, Enter, `cd blog`, Enter, `git init`."],
        ],
        "mkdir portfolio && cd portfolio && git init",
      ],
      [
        ["Buat `index.html` berisi `<h1>Rani</h1>`, dan `.gitignore` yang mengabaikan `.DS_Store`. Simpan sebagai commit pertama.", "Create `index.html` with `<h1>Rani</h1>`, and a `.gitignore` that ignores `.DS_Store`. Store them as the first commit."],
        [{ file: "portfolio/index.html", has: "<h1>Rani</h1>" }, { git: "portfolio", commits: 1, clean: true, ignored: ".DS_Store" }],
        [
          ["Dua file, satu commit.", "Two files, one commit."],
          ["Dua kali `echo` dengan `>`, lalu `git add .` dan `git commit -m`.", "`echo` with `>` twice, then `git add .` and `git commit -m`."],
          ["Contohnya `echo \"notes.txt\" > .gitignore`.", "For example `echo \"notes.txt\" > .gitignore`."],
        ],
        'echo "<h1>Rani</h1>" > index.html && echo ".DS_Store" > .gitignore && git add . && git commit -m "Add first page"',
      ],
      [
        ["Sambungkan ke GitHub dan kirim `main`.", "Connect it to GitHub and send `main`."],
        [{ git: "portfolio", on: "main", pushed: true }],
        [
          ["Alamatnya ada di soal.", "The address is in the question."],
          ["`git remote add origin`, lalu push pertama dengan `-u`.", "`git remote add origin`, then a first push with `-u`."],
          ["Untuk proyek lain: `git remote add origin https://github.com/rani/blog.git`.", "For another project: `git remote add origin https://github.com/rani/blog.git`."],
        ],
        "git remote add origin https://github.com/rani/portfolio.git && git push -u origin main",
      ],
      [
        ["Di branch `add-contact`, tambahkan `<p>github.com/rani</p>` ke halaman. Commit, lalu kirim branch-nya.", "On a branch `add-contact`, add `<p>github.com/rani</p>` to the page. Commit it, then send the branch."],
        [{ git: "portfolio", on: "add-contact", commits: 2, pushed: true }, { file: "portfolio/index.html", has: "<h1>Rani</h1>\n<p>github.com/rani</p>" }],
        [
          ["Branch dulu, baru mengubah.", "Branch first, then change."],
          ["`git switch -c`, `echo` dengan `>>`, commit, lalu push dengan `-u`.", "`git switch -c`, `echo` with `>>`, commit, then push with `-u`."],
          ["Untuk branch lain: `git push -u origin add-photos`.", "For another branch: `git push -u origin add-photos`."],
        ],
        'git switch -c add-contact && echo "<p>github.com/rani</p>" >> index.html && git commit -am "Add contact" && git push -u origin add-contact',
      ],
      [
        ["Anggap PR-nya sudah disetujui. Gabungkan ke `main`, kirim, lalu hapus branch-nya.", "Pretend the PR is approved. Merge it into `main`, send it, then delete the branch."],
        [{ git: "portfolio", on: "main", commits: 2, pushed: true, gone: "add-contact" }],
        [
          ["Pindah ke tujuan sebelum menggabungkan.", "Move to where it goes before you merge."],
          ["`git switch main`, `git merge`, `git push`, lalu `git branch -d`.", "`git switch main`, `git merge`, `git push`, then `git branch -d`."],
          ["Untuk branch lain: `git merge add-photos`, lalu `git branch -d add-photos`.", "For another branch: `git merge add-photos`, then `git branch -d add-photos`."],
        ],
        "git switch main && git merge add-contact && git push && git branch -d add-contact",
      ],
    ],
    { setup: ["git init -q --bare https://github.com/rani/portfolio.git", ...IDENTITY] },
  ),
  ask(
    "git-proyek-05",
    ["Sebelum menekan Public", "Before you choose Public"],
    ["Portofoliomu akan dilihat siapa saja. Apa yang harus diperiksa **sebelum** push pertama?", "Anyone will see your portfolio. What must you check **before** the first push?"],
    ["Yang pernah di-push sulit ditarik kembali.", "What you once pushed is hard to take back."],
    [
      [["Tidak ada password, kunci, atau data pribadi di `git status`", "There are no passwords, keys or private data in `git status`"], ["Setelah di-push, isinya tetap ada di riwayat.", "Once pushed, it stays in the history."]],
      [["Semua halamannya sudah sempurna", "Every page is perfect"], ["Tidak perlu. Tayangkan lebih awal, lalu perbaiki.", "No need. Go live early, then improve."]],
      [["Sudah ada minimal sepuluh commit", "There are at least ten commits"], ["Satu commit cukup untuk mulai.", "One commit is enough to start."]],
      [["Nama branch-nya `portfolio`", "The branch is called `portfolio`"], ["`main` yang dipakai Pages di panduan ini.", "This guide uses `main` for Pages."]],
    ],
  ),
  order(
    "git-proyek-06",
    [
      ["Fitur lewat pull request", "A feature through a pull request"],
      ["Susun satu putaran lengkap untuk menambahkan README. Baris yang diawali `#` dikerjakan di website GitHub.", "Order one full round that adds a README. The line that starts with `#` happens on the GitHub website."],
      ["Laptopmu baru mendapat hasilnya setelah PR digabung.", "Your laptop gets the result only after the PR is merged."],
      ["Hapus branch terakhir, setelah `main` di laptop terbaru.", "Delete the branch last, once `main` on your laptop is up to date."],
    ],
    ["git switch -c write-readme", 'echo "# Portfolio" > README.md', "git add README.md", 'git commit -m "Add README"', "git push -u origin write-readme", "# GitHub: open the PR, check it, merge it", "git switch main", "git pull", "git branch -d write-readme"],
  ),
  gap(
    "git-proyek-07",
    [
      ["Sampai tayang", "Until it is live"],
      ["Lengkapi langkah terakhir: kirim `main` untuk pertama kali, lalu buka alamat website-nya. Akunnya `rani`, repo-nya `portfolio`.", "Complete the last steps: send `main` for the first time, then open the website's address. The account is `rani`, the repo is `portfolio`."],
      ["Alamatnya: akun, titik, `github.io`, garis miring, nama repo.", "The address: account, dot, `github.io`, slash, repo name."],
      ["Alamat repo (`github.com`) dan alamat website (`github.io`) berbeda.", "The repo's address (`github.com`) and the website's (`github.io`) are different."],
    ],
    "git push [[0]] origin main\n# https://[[1]].github.io/[[2]]/",
    [["-u", "--set-upstream"], ["rani"], ["portfolio"]],
  ),
];

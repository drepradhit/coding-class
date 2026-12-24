import type { Exercise } from "@/lib/exercise";
import { ask, gap, order, solve } from "@/lib/exercise-pack";

export const lanjutan: Exercise[] = [
  order(
    "node-callback-04",
    [
      ["Urutan di console", "The order in the console"],
      ["`log(\"A\")`, lalu `readFile(\"menu.txt\", callback)` dengan `log(\"B\")` di dalam callback, lalu `log(\"C\")`. Susun yang terjadi.", "`log(\"A\")`, then `readFile(\"menu.txt\", callback)` with `log(\"B\")` inside the callback, then `log(\"C\")`. Arrange what happens."],
      ["Node tidak menunggu file-nya.", "Node does not wait for the file."],
      ["Callback baru jalan setelah semua kode biasa selesai.", "A callback only runs once all ordinary code is done."],
    ],
    ["A tampil", "Node mulai membaca file", "C tampil", "File selesai dibaca", "B tampil"],
    ["A shows", "Node starts reading the file", "C shows", "The file has been read", "B shows"],
  ),
  ask(
    "node-callback-05",
    ["Parameter pertama", "The first parameter"],
    ["Di `readFile(\"menu.txt\", \"utf8\", (a, b) => ...)`, apa isi `a` kalau file-nya berhasil dibaca?", "In `readFile(\"menu.txt\", \"utf8\", (a, b) => ...)`, what is `a` when the file was read without trouble?"],
    ["Kebiasaan Node: error selalu di depan.", "Node's habit: the error always comes first."],
    [
      [["`null`", "`null`"], ["Tidak ada error. Isinya ada di `b`.", "There is no error. The contents are in `b`."]],
      [["Isi file-nya", "The file's contents"], ["Itu ada di parameter kedua.", "Those are in the second parameter."]],
      [["Nama file-nya", "The file's name"], ["Kamu sudah mengetahuinya, jadi tidak dikirim.", "You know it already, so it is not passed."]],
      [["`true`", "`true`"], ["Tempat itu hanya untuk error.", "That spot is only for an error."]],
    ],
  ),
  solve(
    "node-callback-06",
    [
      ["Callback gaya Node", "A Node-style callback"],
      ["Tulis `findCake(menu, id, callback)`. Kalau ketemu, panggil `callback(null, cake)`. Kalau tidak, panggil `callback` dengan sebuah `Error` berisi pesan `Not found`. Panggil **tepat sekali**.", "Write `findCake(menu, id, callback)`. When it is found, call `callback(null, cake)`. When not, call `callback` with an `Error` with the message `Not found`. Call it **exactly once**."],
      ["Tangani yang gagal dulu, lalu keluar dari fungsinya.", "Deal with the failure first, then leave the function."],
      ["Tanpa `return` setelah error, callback akan dipanggil dua kali.", "Without a `return` after the error, the callback would run twice."],
    ],
    `function findCake(menu, id, callback) {
  // TODO
}`,
    `function findCake(menu, id, callback) {
  const cake = menu.find((item) => item.id === id);
  if (!cake) {
    callback(new Error("Not found"));
    return;
  }
  callback(null, cake);
}`,
    [
      [["Kue yang ada diberikan", "A cake that exists is passed on"], '(() => { let got; findCake([{ id: 1, name: "Donut" }], 1, (e, c) => { got = [e, c.name]; }); return got; })()', [null, "Donut"]],
      [["Yang tidak ada memberi error", "A missing one gives an error"], '(() => { let got; findCake([], 9, (e) => { got = e instanceof Error && e.message; }); return got; })()', "Not found"],
      [["Callback dipanggil sekali", "The callback is called once"], "(() => { let n = 0; findCake([], 9, () => { n++; }); return n; })()", 1],
    ],
  ),

  ask(
    "node-promise-04",
    ["Berapa lama?", "How long?"],
    ["Mengambil menu butuh 2 detik, mengambil stok 3 detik. Keduanya tidak saling bergantung. Berapa lama dengan `Promise.all`?", "Getting the menu takes 2 seconds, getting the stock 3 seconds. They do not depend on each other. How long does `Promise.all` take?"],
    ["Keduanya berjalan pada waktu yang sama.", "Both run at the same time."],
    [
      [["Sekitar 3 detik", "About 3 seconds"], ["Selama yang paling lama.", "As long as the slowest one."]],
      [["Sekitar 5 detik", "About 5 seconds"], ["Itu kalau ditunggu satu per satu.", "That is one after the other."]],
      [["Sekitar 2 detik", "About 2 seconds"], ["`Promise.all` menunggu semuanya. Untuk yang tercepat ada `Promise.race`.", "`Promise.all` waits for all. For the fastest there is `Promise.race`."]],
      [["Sekitar 1 detik", "About 1 second"], ["Tidak ada yang selesai secepat itu.", "Nothing finishes that fast."]],
    ],
  ),
  ask(
    "node-promise-05",
    ["`Promise { <pending> }`", "`Promise { <pending> }`"],
    ["Console menampilkan `Promise { <pending> }`, bukan isi file. Apa yang kurang?", "The console shows `Promise { <pending> }` instead of the file's contents. What is missing?"],
    ["Kamu mencetak janjinya, bukan hasilnya.", "You printed the promise, not the result."],
    [
      [["`await` di depan pemanggilannya", "An `await` in front of the call"], ["`await` menunggu sampai hasilnya ada.", "`await` waits until there is a result."]],
      [["`\"utf8\"`", "`\"utf8\"`"], ["Tanpa itu yang muncul `<Buffer ...>`.", "Without that you would see `<Buffer ...>`."]],
      [["`try` dan `catch`", "`try` and `catch`"], ["Belum ada error yang harus ditangkap.", "There is no error to catch yet."]],
      [["`JSON.parse`", "`JSON.parse`"], ["Itu mengubah teks menjadi data, setelah teksnya ada.", "That turns text into data, once you have the text."]],
    ],
  ),
  solve(
    "node-promise-06",
    [
      ["Muat semuanya", "Load everything"],
      ["Tulis fungsi `async` bernama `loadShop(getMenu, getStock)`. Jalankan keduanya **bersamaan**, lalu beri `{ menu, stock }`. Kalau ada yang gagal, beri `{ error }` berisi pesannya.", "Write an `async` function `loadShop(getMenu, getStock)`. Run both **together** and return `{ menu, stock }`. If either fails, return `{ error }` with its message."],
      ["Masukkan kedua panggilan ke dalam satu array, dan bungkus dengan `try`.", "Put both calls in one array, and wrap it in a `try`."],
      ["Satu `try` cukup untuk kegagalan dari mana pun.", "One `try` is enough for a failure from either side."],
    ],
    `async function loadShop(getMenu, getStock) {
  // TODO
}`,
    `async function loadShop(getMenu, getStock) {
  try {
    const [menu, stock] = await Promise.all([getMenu(), getStock()]);
    return { menu, stock };
  } catch (error) {
    return { error: error.message };
  }
}`,
    [
      [["Memberi menu dan stok", "Returns the menu and the stock"], 'await loadShop(async () => ["Donut"], async () => 12)', { menu: ["Donut"], stock: 12 }],
      [["Kegagalan menjadi `error`", "A failure becomes `error`"], 'await loadShop(async () => [], async () => { throw new Error("No stock"); })', { error: "No stock" }],
      [["Keduanya berjalan bersamaan", "Both run together"], '(async () => { const log = []; const slow = (name) => async () => { log.push("start " + name); await new Promise((r) => setTimeout(r, 10)); log.push("end " + name); }; await loadShop(slow("a"), slow("b")); return log.slice(0, 2); })()', ["start a", "start b"]],
    ],
  ),

  order(
    "node-loop-04",
    [
      ["Siapa duluan?", "Who goes first?"],
      ["Kode ini ditulis berurutan: `setTimeout(D, 0)`, `Promise.resolve().then(C)`, `A()`, `B()`. Susun urutan jalannya.", "The code says, in this order: `setTimeout(D, 0)`, `Promise.resolve().then(C)`, `A()`, `B()`. Arrange the order in which they run."],
      ["Kode biasa, lalu promise, lalu timer.", "Ordinary code, then promises, then timers."],
      ["Angka 0 di `setTimeout` berarti \"secepatnya setelah yang lain\", bukan \"sekarang\".", "The 0 in `setTimeout` means \"as soon as the rest is done\", not \"now\"."],
    ],
    ["A", "B", "C", "D"],
  ),
  ask(
    "node-loop-05",
    ["Server yang membeku", "A frozen server"],
    ["Satu pengunjung meminta laporan yang butuh hitungan 10 detik tanpa jeda. Apa yang dialami pengunjung lain?", "One visitor asks for a report that takes 10 seconds of non-stop calculation. What happens to other visitors?"],
    ["Ada berapa pekerja yang menjalankan kodemu?", "How many workers run your code?"],
    [
      [["Mereka menunggu sampai hitungannya selesai", "They wait until the calculation is done"], ["Pindahkan hitungan berat ke worker.", "Move heavy calculations to a worker."]],
      [["Tidak ada, setiap pengunjung punya pekerjanya sendiri", "Nothing, each visitor has their own worker"], ["Di Node, satu pekerja melayani semuanya.", "In Node one worker serves everyone."]],
      [["Mereka mendapat 404", "They get a 404"], ["Alamatnya ada, hanya belum sempat dijawab.", "The address exists, there is just no time to answer."]],
      [["Hitungannya dihentikan otomatis", "The calculation is stopped automatically"], ["Node tidak pernah memotong kodemu.", "Node never cuts your code short."]],
    ],
  ),
  ask(
    "node-loop-06",
    ["Mana yang menahan?", "Which one holds it up?"],
    ["Baris mana yang menahan server saat file-nya besar?", "Which line holds up the server when the file is large?"],
    ["Cari yang tidak menitipkan pekerjaannya.", "Look for the one that does not put its work aside."],
    [
      [["`readFileSync(\"report.csv\")`", "`readFileSync(\"report.csv\")`"], ["`Sync` berarti semuanya berhenti sampai selesai.", "`Sync` means everything stops until it is done."]],
      [["`await readFile(\"report.csv\")`", "`await readFile(\"report.csv\")`"], ["Hanya fungsi ini yang menunggu. Yang lain tetap dilayani.", "Only this function waits. Others are still served."]],
      [["`await fetch(url)`", "`await fetch(url)`"], ["Jawabannya ditunggu tanpa menahan yang lain.", "It waits for the answer without holding up the rest."]],
      [["`setTimeout(report, 1000)`", "`setTimeout(report, 1000)`"], ["Hanya dititipkan untuk nanti.", "It is only put aside for later."]],
    ],
  ),

  gap(
    "node-event-04",
    [
      ["Dengar, lalu kirim", "Listen, then send"],
      ["Pasang pendengar untuk `order`, lalu kirim event-nya dengan dua nilai.", "Add a listener for `order`, then send the event with two values."],
      ["Satu fungsi mendengarkan, satu mengirim. Pendengar dipasang lebih dulu.", "One function listens, one sends. The listener comes first."],
      ["Semua nilai setelah nama event sampai ke pendengar sebagai parameter.", "Every value after the event's name reaches the listener as a parameter."],
    ],
    'const shop = new EventEmitter();\n\nshop.[[0]]("order", (name, quantity) => {\n  console.log(quantity, name);\n});\n\nshop.[[1]]("order", "Donut", 2);',
    [["on", "addListener"], ["emit"]],
  ),
  ask(
    "node-event-05",
    ["Program tiba-tiba mati", "The program suddenly dies"],
    ["Programmu berhenti dengan `Unhandled 'error' event`. Apa yang kurang?", "Your program stops with `Unhandled 'error' event`. What is missing?"],
    ["Satu nama event diperlakukan khusus.", "One event name gets special treatment."],
    [
      [["Pendengar untuk event `error`", "A listener for the event `error`"], ["Tanpa pendengar, Node menganggapnya error yang fatal.", "Without one, Node treats it as fatal."]],
      [["Lebih banyak `emit`", "More `emit`s"], ["Itu hanya mengirim lebih banyak event.", "That only sends more events."]],
      [["`once` alih-alih `on` untuk `order`", "`once` instead of `on` for `order`"], ["Tidak ada hubungannya dengan `error`.", "That has nothing to do with `error`."]],
      [["Modul `node:error`", "The module `node:error`"], ["Modul itu tidak ada.", "There is no such module."]],
    ],
  ),
  solve(
    "node-event-06",
    [
      ["Buat emitter kecil", "Build a small emitter"],
      ["Lengkapi class `Bell`: `on(name, fn)` menyimpan pendengar, `emit(name, ...values)` memanggil semuanya sesuai urutan. `emit` tanpa pendengar tidak boleh gagal.", "Complete the class `Bell`: `on(name, fn)` keeps a listener, `emit(name, ...values)` calls them all in order. `emit` without listeners must not fail."],
      ["Simpan sebuah objek berisi array untuk setiap nama. `??` membantu kalau arraynya belum ada.", "Keep an object with an array for each name. `??` helps when there is no array yet."],
      ["Kurang lebih seperti ini cara `EventEmitter` bekerja di dalam.", "This is roughly how `EventEmitter` works inside."],
    ],
    `class Bell {
  listeners = {};

  on(name, fn) {
    // TODO
  }

  emit(name, ...values) {
    // TODO
  }
}`,
    `class Bell {
  listeners = {};

  on(name, fn) {
    this.listeners[name] = [...(this.listeners[name] ?? []), fn];
  }

  emit(name, ...values) {
    for (const fn of this.listeners[name] ?? []) fn(...values);
  }
}`,
    [
      [["Pendengar menerima nilainya", "A listener gets the values"], '(() => { const b = new Bell(); const got = []; b.on("order", (n, q) => got.push(q + " " + n)); b.emit("order", "Donut", 2); return got; })()', ["2 Donut"]],
      [["Dua pendengar jalan berurutan", "Two listeners run in order"], '(() => { const b = new Bell(); const got = []; b.on("x", () => got.push(1)); b.on("x", () => got.push(2)); b.emit("x"); return got; })()', [1, 2]],
      [["Tanpa pendengar tidak gagal", "Without listeners it does not fail"], '(() => { const b = new Bell(); b.emit("nothing"); return "ok"; })()', "ok"],
    ],
  ),

  gap(
    "node-http-04",
    [
      ["Server terkecil", "The smallest server"],
      ["Jawab setiap permintaan dengan JSON, lalu buka pintunya di port 3000.", "Answer every request with JSON, then open the door on port 3000."],
      ["Status dulu, lalu isinya sekaligus tanda selesai, lalu mendengarkan.", "First the status, then the contents that also end it, then listening."],
      ["Tanpa `end`, browser menunggu selamanya.", "Without `end`, the browser waits forever."],
    ],
    'const server = http.createServer((request, response) => {\n  response.[[0]](200, { "content-type": "application/json" });\n  response.[[1]](JSON.stringify({ ok: true }));\n});\n\nserver.[[2]](3000);',
    [["writeHead"], ["end"], ["listen"]],
  ),
  ask(
    "node-http-05",
    ["Port sudah dipakai", "The port is taken"],
    ["`node server.js` berhenti dengan `EADDRINUSE: address already in use :::3000`. Apa sebabnya?", "`node server.js` stops with `EADDRINUSE: address already in use :::3000`. What is the cause?"],
    ["Satu pintu hanya bisa dijaga satu program.", "Only one program can guard a door."],
    [
      [["Program lain masih memakai port 3000", "Another program still uses port 3000"], ["Biasanya server lama di terminal lain. Hentikan, atau pakai port lain.", "Usually an old server in another terminal. Stop it, or use another port."]],
      [["Internetnya mati", "The internet is down"], ["`localhost` tidak butuh internet.", "`localhost` needs no internet."]],
      [["Port 3000 tidak boleh dipakai", "You may not use port 3000"], ["Boleh, asal sedang kosong.", "You may, as long as it is free."]],
      [["`listen` dipanggil sebelum `createServer`", "`listen` came before `createServer`"], ["Itu memberi error yang berbeda.", "That gives a different error."]],
    ],
  ),
  ask(
    "node-http-06",
    ["Tampil sebagai teks", "It shows as text"],
    ["Servermu mengirim `<h1>Toko</h1>`, tapi browser menampilkan tag-nya sebagai teks. Apa yang harus diperiksa?", "Your server sends `<h1>Shop</h1>`, but the browser shows the tags as text. What do you check?"],
    ["Bagaimana browser tahu jenis isinya?", "How does the browser know what kind of contents it is?"],
    [
      [["Header `content-type`, yang seharusnya `text/html`", "The `content-type` header, which should be `text/html`"], ["Dengan `text/plain`, tag dianggap tulisan biasa.", "With `text/plain`, tags are just writing."]],
      [["Nomor port-nya", "The port number"], ["Port tidak mengubah cara isinya dibaca.", "The port does not change how it is read."]],
      [["Kode statusnya", "The status code"], ["200 atau 404, HTML tetap ditampilkan sebagai HTML.", "Whether 200 or 404, HTML still shows as HTML."]],
      [["Versi Node", "The Node version"], ["Semua versi mengirim header yang kamu tulis.", "Every version sends the headers you write."]],
    ],
  ),

  ask(
    "node-route-04",
    ["Kode yang jujur", "An honest code"],
    ["Pengunjung mengirim pesanan baru, dan pesanannya berhasil dibuat. Kode apa yang paling tepat?", "A visitor sends a new order, and it is created. Which code fits best?"],
    ["Ada kode khusus untuk \"sesuatu yang baru sudah dibuat\".", "There is a code for \"something new was created\"."],
    [
      [["201", "201"], ["Berhasil, dan ada yang baru.", "It worked, and there is something new."]],
      [["404", "404"], ["Itu untuk sesuatu yang tidak ada.", "That is for something that does not exist."]],
      [["400", "400"], ["Itu untuk permintaan yang salah.", "That is for a wrong request."]],
      [["500", "500"], ["Itu untuk kesalahan di server.", "That is for a mistake on the server."]],
    ],
  ),
  ask(
    "node-route-05",
    ["`GET` atau `POST`?", "`GET` or `POST`?"],
    ["Kamu membuka `http://localhost:3000/menu` di kotak alamat browser untuk mencoba `POST /menu`. Yang muncul daftar menu. Kenapa?", "You open `http://localhost:3000/menu` in the address bar to try `POST /menu`. You see the menu. Why?"],
    ["Metode apa yang dipakai kotak alamat?", "Which method does the address bar use?"],
    [
      [["Kotak alamat selalu mengirim `GET`", "The address bar always sends `GET`"], ["Untuk `POST`, pakai form atau `fetch`.", "For a `POST`, use a form or `fetch`."]],
      [["`POST` harus ditulis di alamatnya", "You have to write `POST` in the address"], ["Metode bukan bagian dari alamat.", "The method is not part of the address."]],
      [["Servernya salah membaca metode", "The server reads the method wrong"], ["Server menerima `GET`, dan menjawab dengan benar.", "The server got a `GET` and answered it properly."]],
      [["`POST` hanya jalan di internet", "`POST` only works on the internet"], ["Jalan juga di `localhost`.", "It works on `localhost` too."]],
    ],
  ),
  solve(
    "node-route-06",
    [
      ["Pilih jawabannya", "Pick the answer"],
      ["Tulis `route(method, address)` yang memberi kode status: 200 untuk `GET /menu`, 201 untuk `POST /menu`, dan 404 untuk yang lain. Bagian setelah `?` harus diabaikan.", "Write `route(method, address)` that returns a status code: 200 for `GET /menu`, 201 for `POST /menu`, and 404 for anything else. Ignore the part after the `?`."],
      ["`new URL(address, \"http://localhost\")` memisahkan alamatnya. Bagian yang kamu butuhkan adalah `pathname`.", "`new URL(address, \"http://localhost\")` splits the address. The part you need is `pathname`."],
      ["Metode dan alamat harus cocok dua-duanya.", "The method and the address both have to match."],
    ],
    `function route(method, address) {
  // TODO
}`,
    `function route(method, address) {
  const { pathname } = new URL(address, "http://localhost");
  if (pathname !== "/menu") return 404;
  if (method === "GET") return 200;
  if (method === "POST") return 201;
  return 404;
}`,
    [
      [["`GET /menu` memberi 200", "`GET /menu` gives 200"], 'route("GET", "/menu")', 200],
      [["`POST /menu` memberi 201", "`POST /menu` gives 201"], 'route("POST", "/menu")', 201],
      [["Query diabaikan", "The query is ignored"], 'route("GET", "/menu?max=5000")', 200],
      [["Alamat lain memberi 404", "Another address gives 404"], 'route("GET", "/menus")', 404],
      [["Metode lain memberi 404", "Another method gives 404"], 'route("DELETE", "/menu")', 404],
    ],
  ),

  gap(
    "node-express-04",
    [
      ["Aplikasi Express", "An Express app"],
      ["Buat aplikasinya, jawab `GET /menu` dengan data, lalu nyalakan.", "Create the app, answer `GET /menu` with data, then start it."],
      ["Metodenya menjadi nama fungsi. Untuk data ada satu fungsi di `res`.", "The method becomes the function's name. For data there is a function on `res`."],
      ["`res.json` juga mengatur `content-type` untukmu.", "`res.json` also sets the `content-type` for you."],
    ],
    'const app = [[0]]();\n\napp.[[1]]("/menu", (req, res) => {\n  res.[[2]](menu);\n});\n\napp.listen(3000);',
    [["express"], ["get"], ["json"]],
  ),
  ask(
    "node-express-05",
    ["`Cannot GET /menus`", "`Cannot GET /menus`"],
    ["Browser menampilkan `Cannot GET /menus`. Apa artinya?", "The browser shows `Cannot GET /menus`. What does it mean?"],
    ["Siapa yang menulis pesan itu?", "Who writes that message?"],
    [
      [["Servernya jalan, tapi tidak ada `app.get(\"/menus\", ...)`", "The server runs, but there is no `app.get(\"/menus\", ...)`"], ["Bandingkan ejaannya dengan yang ada di kode.", "Compare the spelling with your code."]],
      [["Servernya mati", "The server is off"], ["Kalau mati, browser berkata tidak bisa tersambung.", "Then the browser would say it cannot connect."]],
      [["Express belum terpasang", "Express is not installed"], ["Pesan ini justru datang dari Express.", "This message comes from Express."]],
      [["Browser melarang `GET`", "The browser does not allow `GET`"], ["Setiap halaman dibuka dengan `GET`.", "Every page is opened with `GET`."]],
    ],
  ),
  ask(
    "node-express-06",
    ["Perubahan tidak terlihat", "Your change does not show"],
    ["Kamu mengubah harga di `app.js` dan menyimpannya, tapi browser tetap menampilkan yang lama. Kenapa?", "You change a price in `app.js` and save it, but the browser still shows the old one. Why?"],
    ["Kapan Node membaca file-mu?", "When does Node read your file?"],
    [
      [["Server masih menjalankan kode yang dibaca saat dinyalakan", "The server still runs the code it read at the start"], ["Nyalakan ulang, atau pakai `node --watch app.js`.", "Restart it, or use `node --watch app.js`."]],
      [["Harganya harus diubah di browser", "You have to change the price in the browser"], ["Browser hanya menampilkan jawaban server.", "The browser only shows the server's answer."]],
      [["Port-nya harus diganti", "You need another port"], ["Port yang sama tetap bisa dipakai.", "The same port still works."]],
      [["`npm install` harus dijalankan lagi", "You have to run `npm install` again"], ["Itu untuk paket, bukan untuk kodemu.", "That is for packages, not your code."]],
    ],
  ),

  ask(
    "node-params-04",
    ["Selalu 404", "Always a 404"],
    ["`menu.find((cake) => cake.id === req.params.id)` tidak pernah menemukan kue, padahal `/menu/2` ada. Kenapa?", "`menu.find((cake) => cake.id === req.params.id)` never finds a cake, although `/menu/2` exists. Why?"],
    ["Bandingkan jenis kedua sisinya.", "Compare the kinds on both sides."],
    [
      [["`req.params.id` berisi teks, `cake.id` berisi angka", "`req.params.id` is text, `cake.id` is a number"], ["Pakai `Number(req.params.id)`.", "Use `Number(req.params.id)`."]],
      [["Harus memakai `req.query.id`", "You need `req.query.id`"], ["Itu untuk bagian setelah `?`.", "That is for the part after the `?`."]],
      [["`find` tidak bisa dipakai di Express", "`find` does not work in Express"], ["`find` milik array, dan selalu bisa dipakai.", "`find` belongs to arrays and always works."]],
      [["`id` harus mulai dari 0", "`id` has to start at 0"], ["`id` boleh apa saja.", "An `id` can be anything."]],
    ],
  ),
  gap(
    "node-params-05",
    [
      ["Params dan query", "Params and query"],
      ["Tangkap `id` dari `/orders/7`, dan `page` dari `/orders?page=2`.", "Catch `id` from `/orders/7`, and `page` from `/orders?page=2`."],
      ["Bagian yang berubah diberi tanda titik dua. Bagian setelah `?` ada di tempat lain di `req`.", "A colon marks the part that changes. What follows the `?` is somewhere else on `req`."],
      ["Alamat dengan `?` tetap cocok dengan `/orders`.", "An address with a `?` still matches `/orders`."],
    ],
    'app.get("/orders/[[0]]", (req, res) => {\n  const id = Number(req.[[1]].id);\n});\n\napp.get("/orders", (req, res) => {\n  const page = Number(req.[[2]].page ?? 1);\n});',
    [[":id"], ["params"], ["query"]],
  ),
  ask(
    "node-params-06",
    ["Params atau query?", "Params or query?"],
    ["Kamu mau alamat untuk **menyaring** pesanan berdasarkan nama pemesan. Mana yang paling cocok?", "You want an address that **filters** orders by the customer's name. Which fits best?"],
    ["Params menunjuk satu benda. Saringan adalah pilihan tambahan.", "Params point at one thing. A filter is an extra option."],
    [
      [["`/orders?customer=sari`", "`/orders?customer=sari`"], ["Tanpa saringan, `/orders` tetap jalan.", "Without the filter, `/orders` still works."]],
      [["`/orders/sari`", "`/orders/sari`"], ["Itu terbaca seperti satu pesanan bernama `sari`.", "That reads like one order called `sari`."]],
      [["`/sari/orders/filter/customer`", "`/sari/orders/filter/customer`"], ["Panjang, dan sulit ditambah saringan lain.", "Long, and hard to add another filter to."]],
      [["`/filterOrdersByCustomer`", "`/filterOrdersByCustomer`"], ["Setiap saringan baru akan butuh alamat baru.", "Every new filter would need a new address."]],
    ],
  ),

  ask(
    "node-mw-04",
    ["`req.body` tidak ada", "There is no `req.body`"],
    ["`app.post(\"/orders\", ...)` ada di baris 5, `app.use(express.json())` di baris 20. `req.body` bernilai `undefined`. Kenapa?", "`app.post(\"/orders\", ...)` is on line 5, `app.use(express.json())` on line 20. `req.body` is `undefined`. Why?"],
    ["Express membaca dari atas ke bawah.", "Express reads from top to bottom."],
    [
      [["Pembacanya dipasang setelah alamatnya", "The reader comes after the address"], ["Pindahkan `express.json()` ke atas.", "Move `express.json()` to the top."]],
      [["`express.json()` hanya untuk `GET`", "`express.json()` is only for `GET`"], ["Justru `GET` biasanya tidak punya isi.", "A `GET` usually has no contents at all."]],
      [["Isinya ada di `req.params`", "The contents are in `req.params`"], ["Itu untuk nilai dari alamat.", "That is for values from the address."]],
      [["`POST` tidak bisa membawa isi", "A `POST` cannot carry contents"], ["Justru itu gunanya.", "That is exactly what it is for."]],
    ],
  ),
  gap(
    "node-mw-05",
    [
      ["Penjaga pintu", "A guard at the door"],
      ["Tolak yang tidak membawa kunci dengan 401, dan teruskan yang lain. Pasang untuk semua alamat di bawahnya.", "Refuse whoever has no key with a 401, and pass on the rest. Apply it to all addresses below."],
      ["Parameter ketiga adalah fungsi untuk meneruskan.", "The third parameter is a function that passes it on."],
      ["`return` di depan penolakan mencegah kode di bawahnya ikut jalan.", "The `return` before the refusal keeps the code below from running."],
    ],
    'function requireKey(req, res, [[0]]) {\n  if (!req.get("x-staff-key")) return res.[[1]](401).json({ error: "No key" });\n  next();\n}\n\napp.[[2]](requireKey);',
    [["next"], ["status"], ["use"]],
  ),
  solve(
    "node-mw-06",
    [
      ["Rantai middleware", "A middleware chain"],
      ["Tulis `run(list, req)`. Panggil setiap fungsi dengan `(req, next)` secara berurutan. Fungsi berikutnya hanya jalan kalau `next()` dipanggil.", "Write `run(list, req)`. Call each function with `(req, next)` in turn. The following one only runs when `next()` is called."],
      ["Buat fungsi kecil yang menjalankan nomor ke-`i`, dan beri `next` yang menjalankan nomor `i + 1`.", "Make a small function that runs number `i`, and give it a `next` that runs number `i + 1`."],
      ["Seperti inilah Express memutuskan apakah permintaanmu sampai ke tujuan.", "This is how Express decides whether a request gets through."],
    ],
    `function run(list, req) {
  // TODO
}`,
    `function run(list, req) {
  const step = (i) => {
    if (i < list.length) list[i](req, () => step(i + 1));
  };
  step(0);
}`,
    [
      [["Semua jalan berurutan", "All run in order"], '(() => { const log = []; run([(r, n) => { log.push("a"); n(); }, (r, n) => { log.push("b"); n(); }], {}); return log; })()', ["a", "b"]],
      [["Tanpa `next()`, rantainya berhenti", "Without `next()` the chain stops"], '(() => { const log = []; run([() => { log.push("stop"); }, () => { log.push("never"); }], {}); return log; })()', ["stop"]],
      [["Semua memakai `req` yang sama", "All share the same `req`"], '(() => { const req = {}; run([(r, n) => { r.user = "Sari"; n(); }, (r, n) => { r.greeting = "Hi " + r.user; n(); }], req); return req.greeting; })()', "Hi Sari"],
    ],
  ),

  ask(
    "node-err-04",
    ["Penangan yang tidak jalan", "The handler that never runs"],
    ["`app.use((error, req, res) => { ... })` ada di paling bawah, tapi tidak pernah dipanggil saat ada error. Kenapa?", "`app.use((error, req, res) => { ... })` is at the very bottom, but it is never called on an error. Why?"],
    ["Bagaimana Express mengenali penangan error?", "How does Express recognize an error handler?"],
    [
      [["Parameternya harus empat", "It needs four parameters"], ["Tambahkan `next`, juga kalau tidak dipakai.", "Add `next`, even if you do not use it."]],
      [["Harus ada di paling atas", "It has to be at the top"], ["Justru harus di bawah semua alamat.", "It has to be below all addresses."]],
      [["Namanya harus `errorHandler`", "It has to be called `errorHandler`"], ["Nama tidak berpengaruh. Jumlah parameternya yang dibaca.", "The name does not matter. Express counts the parameters."]],
      [["Harus memakai `app.error`", "You need `app.error`"], ["Fungsi itu tidak ada.", "There is no such function."]],
    ],
  ),
  ask(
    "node-err-05",
    ["4xx atau 5xx?", "4xx or 5xx?"],
    ["Pengunjung mengirim pesanan tanpa nama. Kode apa yang tepat?", "A visitor sends an order without a name. Which code is right?"],
    ["Siapa yang harus mengubah sesuatu supaya berhasil?", "Who has to change something to make it work?"],
    [
      [["400", "400"], ["Pengirimnya yang harus melengkapi isinya.", "The sender has to complete it."]],
      [["500", "500"], ["Itu berarti kodemu yang rusak.", "That means your code is broken."]],
      [["200 dengan pesan error", "200 with an error message"], ["Program lain akan mengira pesanannya berhasil.", "Other programs would think the order went through."]],
      [["404", "404"], ["Alamatnya ada. Isinya yang kurang.", "The address exists. The contents are incomplete."]],
    ],
  ),
  solve(
    "node-err-06",
    [
      ["Jawaban untuk sebuah error", "An answer to an error"],
      ["Tulis `answer(error)` yang memberi `{ status, message }`. Pakai `error.status`, atau 500 kalau tidak ada. Untuk status 500 ke atas, pesannya selalu `Something went wrong`.", "Write `answer(error)` that returns `{ status, message }`. Use `error.status`, or 500 when there is none. For status 500 and up, the message is always `Something went wrong`."],
      ["Tentukan statusnya dulu, lalu pilih pesannya dari situ.", "Work out the status first, then choose the message from it."],
      ["Pesan asli dari error 500 bisa berisi rahasia, jadi hanya masuk ke catatan server.", "The real message of a 500 may hold secrets, so it only goes to the server's log."],
    ],
    `function answer(error) {
  // TODO
}`,
    `function answer(error) {
  const status = error.status ?? 500;
  return { status, message: status >= 500 ? "Something went wrong" : error.message };
}`,
    [
      [["Error 400 menampilkan pesannya", "A 400 shows its message"], 'answer(Object.assign(new Error("Enter a name"), { status: 400 }))', { status: 400, message: "Enter a name" }],
      [["Tanpa status menjadi 500 dan pesannya umum", "Without a status it is a 500 with a general message"], 'answer(new Error("Password: tepung123"))', { status: 500, message: "Something went wrong" }],
      [["503 juga menyembunyikan pesannya", "A 503 hides its message too"], 'answer(Object.assign(new Error("db-host-3 is down"), { status: 503 }))', { status: 503, message: "Something went wrong" }],
    ],
  ),

  ask(
    "node-env-01",
    ["Kunci terlanjur terkirim", "The key is already out"],
    ["`.env` dengan kunci sungguhan sudah masuk GitHub kemarin. Apa langkah pertama?", "A `.env` with a real key went to GitHub yesterday. What is the first step?"],
    ["Anggap kuncinya sudah dilihat orang.", "Assume someone has seen the key."],
    [
      [["Buat kunci baru dan matikan yang lama", "Make a new key and turn off the old one"], ["Setelah itu, yang bocor tidak berguna lagi.", "After that, the leaked one is useless."]],
      [["Hapus file-nya, lalu `git push`", "Delete the file and `git push`"], ["Isinya tetap ada di riwayat Git.", "It stays in Git's history."]],
      [["Tambahkan `.env` ke `.gitignore`", "Add `.env` to `.gitignore`"], ["Perlu juga, tapi tidak menarik kembali kunci yang bocor.", "You need that too, but it does not take back the key."]],
      [["Ganti nama repository-nya", "Rename the repository"], ["Kuncinya masih berlaku.", "The key still works."]],
    ],
  ),
  gap(
    "node-env-02",
    [
      ["Dari `.env` ke kode", "From `.env` to code"],
      ["Jalankan dengan isi `.env`, lalu baca port-nya sebagai angka.", "Run it with the contents of `.env`, then read the port as a number."],
      ["Ada satu pilihan di perintah `node` untuk ini. Nilainya masuk ke `process`.", "The `node` command has an option for this. The values end up on `process`."],
      ["`??` memberi nilai bawaan kalau pengaturannya tidak ada.", "`??` gives a default when the setting is missing."],
    ],
    '// terminal\nnode --[[0]]=.env app.js\n\n// app.js\nconst port = [[1]](process.[[2]].PORT ?? 3000);',
    [["env-file"], ["Number"], ["env"]],
  ),
  ask(
    "node-env-03",
    ["Untuk apa `.env.example`?", "What is `.env.example` for?"],
    ["Apa isi `.env.example`, dan apakah dia masuk Git?", "What does `.env.example` hold, and does it go into Git?"],
    ["Teman yang baru bergabung perlu tahu apa yang harus diisi.", "Someone new needs to know what to fill in."],
    [
      [["Nama pengaturannya tanpa rahasia, dan masuk Git", "The names of the settings without the secrets, and it goes into Git"], ["Orang lain menyalinnya menjadi `.env`, lalu mengisi sendiri.", "Others copy it to `.env` and fill it in themselves."]],
      [["Salinan lengkap `.env`, dan masuk Git", "A full copy of `.env`, and it goes into Git"], ["Rahasianya ikut bocor.", "That leaks the secrets."]],
      [["Rahasia cadangan, dan tidak masuk Git", "Backup secrets, and it stays out of Git"], ["Orang lain jadi tidak melihatnya sama sekali.", "Then nobody else would ever see it."]],
      [["Kode contoh untuk membaca `.env`", "Example code that reads `.env`"], ["Isinya pengaturan, bukan kode.", "It holds settings, not code."]],
    ],
  ),

  gap(
    "node-sqlite-01",
    [
      ["Simpan dengan aman", "Store it safely"],
      ["Siapkan perintah dengan dua tempat kosong, lalu jalankan dengan nilainya.", "Prepare a command with two gaps, then run it with the values."],
      ["Setiap tempat kosong satu tanda. Perintah yang mengubah data punya fungsi sendiri.", "Each gap is one sign. A command that changes data has its own function."],
      ["Perintah yang sudah disiapkan bisa dijalankan berkali-kali dengan nilai lain.", "You can run a prepared command many times with other values."],
    ],
    'const insert = db.[[0]]("INSERT INTO orders (customer, quantity) VALUES ([[1]], ?)");\n\ninsert.[[2]]("Sari", 2);',
    [["prepare"], ["?"], ["run"]],
  ),
  ask(
    "node-sqlite-02",
    ["Baris mana yang bocor?", "Which line leaks?"],
    ["Mana yang bisa diserang lewat isian `name`?", "Which of these can be attacked through `name`?"],
    ["Cari yang menyambung isian ke dalam teks SQL.", "Look for the one that glues input into the SQL text."],
    [
      [["`` db.prepare(`SELECT * FROM orders WHERE customer = '${name}'`).all() ``", "`` db.prepare(`SELECT * FROM orders WHERE customer = '${name}'`).all() ``"], ["Ketikan pengunjung menjadi bagian dari perintahnya.", "What a visitor types becomes part of the command."]],
      [["`db.prepare(\"SELECT * FROM orders WHERE customer = ?\").all(name)`", "`db.prepare(\"SELECT * FROM orders WHERE customer = ?\").all(name)`"], ["Isiannya selalu dianggap data.", "The input always counts as data."]],
      [["`db.prepare(\"SELECT * FROM orders\").all().filter((o) => o.customer === name)`", "`db.prepare(\"SELECT * FROM orders\").all().filter((o) => o.customer === name)`"], ["Aman, tapi lambat kalau pesanannya banyak.", "Safe, but slow with many orders."]],
      [["`db.prepare(\"SELECT * FROM orders WHERE id = ?\").get(Number(name))`", "`db.prepare(\"SELECT * FROM orders WHERE id = ?\").get(Number(name))`"], ["Tidak ada yang disambung.", "Nothing is glued in."]],
    ],
  ),
  ask(
    "node-sqlite-03",
    ["`get` atau `all`?", "`get` or `all`?"],
    ["Kamu mencari satu pesanan lewat `id`. Apa hasil `.get(999)` kalau pesanan itu tidak ada?", "You look for one order by `id`. What does `.get(999)` give when there is no such order?"],
    ["`get` memberi satu baris atau tidak sama sekali.", "`get` gives one row or nothing at all."],
    [
      [["`undefined`", "`undefined`"], ["Periksa ini, lalu jawab dengan 404.", "Check for it, then answer with a 404."]],
      [["`[]`", "`[]`"], ["Itu dari `.all()`.", "That is what `.all()` gives."]],
      [["Sebuah error", "An error"], ["Tidak menemukan apa-apa bukan kesalahan.", "Finding nothing is no error."]],
      [["`{}`", "`{}`"], ["Tidak ada objek kosong yang dibuat.", "It does not make an empty object."]],
    ],
  ),

  ask(
    "node-security-01",
    ["Harga dari pengunjung", "A price from a visitor"],
    ["Halamanmu mengirim `{ cakeId: 1, quantity: 2, total: 14000 }`. Apa yang dilakukan server dengan `total`?", "Your page sends `{ cakeId: 1, quantity: 2, total: 14000 }`. What does the server do with `total`?"],
    ["Siapa yang bisa mengubah angka itu sebelum dikirim?", "Who can change that number before it is sent?"],
    [
      [["Mengabaikannya, lalu menghitung sendiri dari harga di database", "Ignore it, and work it out from the price in the database"], ["Pengunjung bisa mengirim `total: 1`.", "A visitor could send `total: 1`."]],
      [["Menyimpannya, karena halamannya sudah menghitung", "Store it, because the page worked it out"], ["Permintaan bisa dikirim tanpa halamanmu.", "A request can be sent without your page."]],
      [["Menyimpannya kalau berupa angka", "Store it if it is a number"], ["Angka 1 juga angka.", "The number 1 is a number too."]],
      [["Menolak semua pesanan yang punya `total`", "Refuse every order that has a `total`"], ["Tidak perlu. Cukup tidak memakainya.", "No need. Just do not use it."]],
    ],
  ),
  ask(
    "node-security-02",
    ["Pelindung yang tepat", "The right guard"],
    ["Satu orang mengirim 5000 pesanan dalam semenit. Apa yang membantu?", "One person sends 5000 orders in a minute. What helps?"],
    ["Setiap pesanannya sah. Yang salah jumlahnya.", "Each order is valid. There are just too many."],
    [
      [["Membatasi jumlah permintaan per menit", "Limiting the number of requests per minute"], ["Setelah batasnya, jawabannya 429.", "Past the limit, the answer is a 429."]],
      [["`helmet()`", "`helmet()`"], ["Itu mengatur header untuk browser.", "That sets headers for the browser."]],
      [["Tanda `?` di SQL", "The `?` in SQL"], ["Itu melindungi dari SQL injection.", "That protects against SQL injection."]],
      [["Menyembunyikan pesan error", "Hiding error messages"], ["Tidak ada error di sini.", "There is no error here."]],
    ],
  ),
  solve(
    "node-security-03",
    [
      ["Periksa pesanan", "Check an order"],
      ["Tulis `parseOrder(body)`. Kalau benar, beri `{ customer, quantity }` **saja**, dengan spasi di ujung nama dibuang. Kalau `customer` bukan teks atau kosong, atau `quantity` bukan bilangan bulat 1 sampai 50, beri `null`.", "Write `parseOrder(body)`. When it is right, return **only** `{ customer, quantity }`, with spaces trimmed off the name. When `customer` is not text or empty, or `quantity` is not a whole number from 1 to 50, return `null`."],
      ["`typeof` untuk teks, `Number.isInteger` untuk bilangan bulat. `body` sendiri bisa kosong, jadi pakai `?.`.", "`typeof` for text, `Number.isInteger` for whole numbers. `body` itself may be missing, so use `?.`."],
      ["Mengambil hanya yang dikenal membuat kiriman tambahan seperti `admin` tidak berpengaruh.", "Taking only what you know makes extras such as `admin` harmless."],
    ],
    `function parseOrder(body) {
  // TODO
}`,
    `function parseOrder(body) {
  const customer = typeof body?.customer === "string" ? body.customer.trim() : "";
  const quantity = body?.quantity;
  if (!customer || !Number.isInteger(quantity) || quantity < 1 || quantity > 50) return null;
  return { customer, quantity };
}`,
    [
      [["Pesanan yang benar dirapikan", "A right order is tidied"], 'parseOrder({ customer: " Sari ", quantity: 2, admin: true })', { customer: "Sari", quantity: 2 }],
      [["Nama kosong ditolak", "An empty name is refused"], 'parseOrder({ customer: "   ", quantity: 2 })', null],
      [["Jumlah 0, 51, dan 1.5 ditolak", "0, 51 and 1.5 are refused"], '[0, 51, 1.5].map((quantity) => parseOrder({ customer: "Sari", quantity }))', [null, null, null]],
      [["Angka berupa teks ditolak", "A number as text is refused"], 'parseOrder({ customer: "Sari", quantity: "2" })', null],
      [["Tanpa isi tidak gagal", "No contents does not crash it"], "parseOrder(undefined)", null],
    ],
  ),

  order(
    "node-deploy-01",
    [
      ["Sampai di internet", "On to the internet"],
      ["Susun langkah memasang server untuk pertama kali.", "Arrange the steps to put a server online for the first time."],
      ["Siapkan kode, periksa, kirim, hubungkan, lalu buktikan.", "Prepare, check, send, connect, then prove it."],
      ["Setelah ini, setiap `git push` memperbarui servernya.", "After this, every `git push` updates the server."],
    ],
    ["Baca port dari process.env.PORT", "Pastikan .env tidak ikut di git status", "git push ke GitHub", "Hubungkan repository di hosting dan isi pengaturannya", "Buka alamat /health"],
    ["Read the port from process.env.PORT", "Make sure .env is not in git status", "git push to GitHub", "Connect the repository at the host and fill in the settings", "Open the address /health"],
  ),
  ask(
    "node-deploy-02",
    ["Datanya hilang", "The data is gone"],
    ["Servermu memakai SQLite di hosting gratis. Setiap kali diperbarui, semua pesanan hilang. Kenapa?", "Your server uses SQLite on a free host. Each time you update it, all orders are gone. Why?"],
    ["Di mana SQLite menyimpan datanya?", "Where does SQLite keep its data?"],
    [
      [["Disk di hosting gratis dikosongkan saat server dinyalakan ulang", "The disk of a free host is emptied when the server restarts"], ["Pakai disk yang menetap, atau database terpisah.", "Use a lasting disk, or a separate database."]],
      [["SQLite hanya menyimpan di memori", "SQLite only keeps things in memory"], ["Datanya ada di file, tapi file-nya ikut hilang.", "The data is in a file, but the file goes too."]],
      [["`git push` menghapus isi tabel", "`git push` empties the tables"], ["Git tidak menyentuh database.", "Git does not touch the database."]],
      [["`CREATE TABLE IF NOT EXISTS` menghapus tabel lama", "`CREATE TABLE IF NOT EXISTS` removes the old table"], ["`IF NOT EXISTS` justru membiarkannya.", "`IF NOT EXISTS` leaves it alone."]],
    ],
  ),
  ask(
    "node-deploy-03",
    ["Port yang tetap", "A fixed port"],
    ["Di hosting, servermu menyala di port 3000, tapi hosting berkata tidak ada yang mendengarkan. Apa yang diubah?", "On the host your server starts on port 3000, but the host says nobody is listening. What do you change?"],
    ["Hosting yang menentukan nomor pintunya.", "The host decides on the door number."],
    [
      [["Pakai `process.env.PORT`", "Use `process.env.PORT`"], ["Hosting mengirim nomornya lewat pengaturan itu.", "The host passes the number through that setting."]],
      [["Ganti ke port 80", "Change it to port 80"], ["Tetap menebak, dan sering dilarang.", "You would still be guessing, and it is often not allowed."]],
      [["Tulis port 3000 di `package.json`", "Write port 3000 in `package.json`"], ["Hosting tidak membacanya dari sana.", "The host does not read it there."]],
      [["Hapus `app.listen`", "Remove `app.listen`"], ["Tanpa itu, server tidak menerima apa pun.", "Without it, the server accepts nothing."]],
    ],
  ),

  ask(
    "node-final-01",
    ["Kenapa dipisah?", "Why split it?"],
    ["`app.js` membuat aplikasinya, `server.js` memanggil `listen`. Apa untungnya?", "`app.js` creates the app, `server.js` calls `listen`. What is good about that?"],
    ["Siapa lagi yang memakai `app.js`?", "Who else uses `app.js`?"],
    [
      [["Tes bisa memakai aplikasinya di port sendiri", "The tests can use the app on a port of their own"], ["Server yang sedang menyala tidak terganggu.", "A server that is running is left alone."]],
      [["Node hanya menerima file bernama `server.js`", "Node only accepts a file called `server.js`"], ["Namanya bebas.", "You can pick any name."]],
      [["Aplikasinya menjadi dua kali lebih cepat", "The app gets twice as fast"], ["Kecepatannya sama.", "The speed is the same."]],
      [["Express mewajibkannya", "Express requires it"], ["Satu file juga jalan, hanya lebih sulit dites.", "One file works too, but is harder to test."]],
    ],
  ),
  ask(
    "node-final-02",
    ["Database untuk tes", "A database for tests"],
    ["Tes memakai `DB_FILE = \":memory:\"`. Kenapa bukan `data/shop.db`?", "The tests use `DB_FILE = \":memory:\"`. Why not `data/shop.db`?"],
    ["Tes membuat pesanan sungguhan.", "The tests create real orders."],
    [
      [["Supaya pesanan percobaan tidak tercampur dengan data asli", "So test orders do not mix with real data"], ["Dan setiap kali dijalankan, mulainya selalu kosong.", "And every run starts empty."]],
      [["SQLite tidak bisa membuka file saat tes", "SQLite cannot open files during tests"], ["Bisa, dan itu yang berbahaya.", "It can, and that is the danger."]],
      [["Supaya datanya bisa dilihat nanti", "So you can look at the data later"], ["Isi memori hilang setelah tes selesai.", "What is in memory is gone after the test."]],
      [["Karena `data` ada di `.gitignore`", "Because `data` is in `.gitignore`"], ["Itu hanya soal Git.", "That is only about Git."]],
    ],
  ),
  order(
    "node-final-03",
    [
      ["Perjalanan sebuah pesanan", "The journey of an order"],
      ["Susun yang terjadi setelah tombol **Pesan** ditekan.", "Arrange what happens after someone presses **Order**."],
      ["Dari halaman, ke pembaca isi, ke pemeriksaan, ke database, lalu kembali.", "From the page, to reading the contents, to the check, to the database, and back."],
      ["Kalau pemeriksaannya gagal, database tidak pernah disentuh.", "If the check fails, the database is never touched."],
    ],
    ["Halaman mengirim POST /api/orders", "express.json() membaca isinya", "parseOrder memeriksa isinya", "Server menghitung total dan menyimpannya", "Server menjawab 201 dengan nomor pesanan"],
    ["The page sends POST /api/orders", "express.json() reads the contents", "parseOrder checks them", "The server works out the total and stores it", "The server answers 201 with the order number"],
  ),
  solve(
    "node-final-04",
    [
      ["Buat pesanan", "Create an order"],
      ["Tulis `createOrder(cakes, body)`. Cari kuenya lewat `body.cakeId`. Kalau tidak ada, beri `{ status: 400 }`. Kalau ada, beri `{ status: 201, total }` dengan total dari harga di `cakes`.", "Write `createOrder(cakes, body)`. Find the cake by `body.cakeId`. When there is none, return `{ status: 400 }`. When there is, return `{ status: 201, total }`, with the total from the price in `cakes`."],
      ["`find` memberi `undefined` kalau tidak ada. `body.total` jangan dipakai.", "`find` gives `undefined` when there is none. Do not use `body.total`."],
      ["Server hanya percaya pada harganya sendiri.", "The server only trusts its own prices."],
    ],
    `function createOrder(cakes, body) {
  // TODO
}`,
    `function createOrder(cakes, body) {
  const cake = cakes.find((item) => item.id === body.cakeId);
  if (!cake) return { status: 400 };
  return { status: 201, total: cake.price * body.quantity };
}`,
    [
      [["Dua donat bernilai 14000", "Two donuts cost 14000"], "createOrder([{ id: 1, price: 7000 }], { cakeId: 1, quantity: 2 })", { status: 201, total: 14000 }],
      [["Total dari pengunjung diabaikan", "A visitor's total is ignored"], "createOrder([{ id: 1, price: 7000 }], { cakeId: 1, quantity: 3, total: 1 })", { status: 201, total: 21000 }],
      [["Kue yang tidak ada memberi 400", "A cake that does not exist gives 400"], "createOrder([{ id: 1, price: 7000 }], { cakeId: 9, quantity: 1 })", { status: 400 }],
    ],
  ),
];

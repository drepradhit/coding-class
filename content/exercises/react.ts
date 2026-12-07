import type { Exercise } from "@/lib/exercise";
import { arrange, blank, challenge, quiz } from "@/lib/exercise-pack";

// react course. Each exercise: Indonesian first, then English in the same order.
const pack: Exercise[] = [
  // 01 Pengenalan
  quiz("react-intro-01", 1, {
    title: "Apa itu React?",
    prompt: "Pernyataan mana yang paling tepat tentang React?",
    hint: "React tidak menggantikan JavaScript, ia dibangun di atasnya.",
    options: [
      ["Bahasa pemrograman baru pengganti JavaScript", "React ditulis dengan JavaScript dan dipakai dari JavaScript. Ia bukan bahasa baru."],
      ["Library JavaScript untuk membangun tampilan dari komponen", "Betul. React fokus pada tampilan, dipecah menjadi komponen yang bisa dipakai ulang."],
      ["Database untuk menyimpan data aplikasi", "React tidak menyimpan data di server. Ia mengurus apa yang tampil di layar."],
      ["Pengganti HTML dan CSS", "React tetap menghasilkan elemen HTML dan tetap memakai CSS untuk gaya."],
    ],
  }, {
    title: "What is React?",
    prompt: "Which statement about React is most accurate?",
    hint: "React doesn't replace JavaScript; it's built on top of it.",
    options: [
      ["A new programming language that replaces JavaScript", "React is written in and used from JavaScript. It isn't a new language."],
      ["A JavaScript library for building UIs out of components", "Right. React focuses on the UI, split into reusable components."],
      ["A database for storing app data", "React doesn't store data on a server. It handles what shows on screen."],
      ["A replacement for HTML and CSS", "React still produces HTML elements and still uses CSS for styling."],
    ],
  }),
  quiz("react-intro-02", 2, {
    title: "Deklaratif",
    prompt: "Kode mana yang bergaya deklaratif seperti React?",
    hint: "Deklaratif menjelaskan hasil akhir, bukan langkah mengubah DOM.",
    options: [
      ["`document.querySelector(\"#n\").textContent = count`", "Ini imperatif: kamu sendiri yang mencari elemen dan mengubah teksnya."],
      ["`el.appendChild(document.createElement(\"li\"))`", "Ini juga langkah manual mengubah DOM, jadi imperatif."],
      ["`<p>Jumlah: {count}</p>`", "Betul. Kamu hanya menjelaskan isi paragraf. React yang memperbarui DOM saat `count` berubah."],
      ["`el.classList.add(\"aktif\")`", "Menambah class satu per satu adalah perintah langkah demi langkah."],
    ],
  }, {
    title: "Declarative",
    prompt: "Which code has the declarative style that React uses?",
    hint: "Declarative describes the end result, not the steps to change the DOM.",
    options: [
      ["`document.querySelector(\"#n\").textContent = count`", "This is imperative: you find the element and change its text yourself."],
      ["`el.appendChild(document.createElement(\"li\"))`", "This is also a manual DOM step, so it's imperative."],
      ["`<p>Count: {count}</p>`", "Right. You only describe the paragraph's content. React updates the DOM when `count` changes."],
      ["`el.classList.add(\"active\")`", "Adding classes one by one is a step-by-step command."],
    ],
  }),
  quiz("react-intro-03", 3, {
    title: "Saat state berubah",
    prompt: "Apa yang dilakukan React saat state sebuah komponen berubah?",
    hint: "React membandingkan dulu sebelum mengubah layar.",
    options: [
      ["Memuat ulang seluruh halaman dari server", "React tidak me-reload halaman. Semua terjadi di browser."],
      ["Tidak melakukan apa pun sampai kamu memanggil `querySelector`", "Justru React yang mengurus DOM. Kamu tidak perlu mencari elemen."],
      ["Menghapus semua elemen lalu membuat ulang dari nol", "Itu boros. React hanya mengubah yang berbeda."],
      ["Menjalankan ulang komponen, membandingkan hasilnya, lalu mengubah bagian DOM yang berbeda saja", "Betul. Itulah render ulang: hitung tampilan baru, bandingkan, perbarui seperlunya."],
    ],
  }, {
    title: "When state changes",
    prompt: "What does React do when a component's state changes?",
    hint: "React compares first before touching the screen.",
    options: [
      ["Reloads the whole page from the server", "React doesn't reload the page. Everything happens in the browser."],
      ["Nothing, until you call `querySelector`", "React handles the DOM for you. You don't look up elements."],
      ["Deletes every element and rebuilds from scratch", "That would be wasteful. React only changes what differs."],
      ["Runs the component again, compares the result, then changes only the DOM parts that differ", "Right. That's a re-render: compute the new UI, compare, update only what's needed."],
    ],
  }),

  quiz("react-setup-01", 0, {
    title: "Perintah yang mana?",
    prompt: "Kamu baru mengunduh proyek React dari temanmu. Folder `node_modules` belum ada. Perintah apa yang dijalankan pertama kali di folder itu?",
    hint: "Paket-paketnya harus diunduh dulu sebelum server bisa jalan.",
    options: [
      ["`npm install`", "Betul. `npm install` membaca `package.json` lalu mengunduh semua paket ke `node_modules`."],
      ["`npm run build`", "Build juga butuh paket yang sudah terpasang. Jalankan `npm install` dulu."],
      ["`npm run dev`", "Tanpa paket, perintah ini gagal dengan pesan seperti `vite: command not found`."],
      ["`node App.jsx`", "File JSX tidak bisa dijalankan langsung dengan Node. Ia harus diterjemahkan Vite."],
    ],
  }, {
    title: "Which command?",
    prompt: "You just downloaded a React project from a friend. There's no `node_modules` folder yet. Which command do you run first in that folder?",
    hint: "The packages must be downloaded before the server can run.",
    options: [
      ["`npm install`", "Right. `npm install` reads `package.json` and downloads every package into `node_modules`."],
      ["`npm run build`", "Building also needs installed packages. Run `npm install` first."],
      ["`npm run dev`", "Without packages this fails with something like `vite: command not found`."],
      ["`node App.jsx`", "Node can't run a JSX file directly. Vite has to translate it."],
    ],
  }),
  blank("react-setup-02", "import { createRoot } from \"react-dom/client\";\nimport App from \"./App.jsx\";\n\ncreateRoot(document.getElementById(\"[[0]]\")).[[1]](<App />);", [["root"], ["render"]], {
    title: "Titik awal aplikasi",
    prompt: "Lengkapi `main.jsx` supaya komponen `App` ditempelkan ke `div` milik `index.html`.",
    hint: "Lihat id `div` di `index.html`, lalu nama method untuk menggambar komponen.",
    explain: "`createRoot` memilih elemen `#root` sebagai tempat aplikasi, lalu `render` menggambar `App` di dalamnya.",
  }, {
    title: "Where the app starts",
    prompt: "Complete `main.jsx` so the `App` component is attached to the `div` in `index.html`.",
    hint: "Check the `div` id in `index.html`, then the method that draws a component.",
    explain: "`createRoot` picks the `#root` element as the app's home, then `render` draws `App` inside it.",
  }),
  quiz("react-setup-03", 2, {
    title: "Di mana kodemu?",
    prompt: "Di proyek Vite, di folder mana kamu menulis komponen-komponen React milikmu?",
    hint: "Satu folder berisi kode sumber, yang lain berisi paket unduhan atau hasil build.",
    options: [
      ["`node_modules`", "Folder ini berisi paket unduhan dan akan ditimpa setiap `npm install`."],
      ["`dist`", "`dist` adalah hasil `npm run build`. Isinya dibuat ulang otomatis."],
      ["`src`", "Betul. `src` (source) adalah tempat semua kode milikmu, termasuk `App.jsx` dan `main.jsx`."],
      ["`public`", "`public` untuk file statis seperti favicon dan gambar, bukan komponen."],
    ],
  }, {
    title: "Where does your code go?",
    prompt: "In a Vite project, which folder holds the React components you write?",
    hint: "One folder holds source code; the others hold downloads or build output.",
    options: [
      ["`node_modules`", "This holds downloaded packages and gets overwritten on every `npm install`."],
      ["`dist`", "`dist` is the output of `npm run build`. It's regenerated automatically."],
      ["`src`", "Right. `src` (source) is where all your code lives, including `App.jsx` and `main.jsx`."],
      ["`public`", "`public` is for static files like the favicon and images, not components."],
    ],
  }),

  quiz("react-jsx-01", 3, {
    title: "JSX yang valid",
    prompt: "Mana JSX yang benar?",
    hint: "Periksa nama atribut class, tag penutup, dan cara menulis style.",
    options: [
      ["`<img src=\"nasi.jpg\" alt=\"Nasi\">`", "Di JSX, `img` harus ditutup sendiri dengan `/>`."],
      ["`<p class=\"harga\">Rp12.000</p>`", "`class` adalah kata khusus JavaScript. Di JSX tulis `className`."],
      ["`<h2 style=\"color: red\">Promo</h2>`", "`style` di JSX menerima object, bukan teks CSS."],
      ["`<input type=\"text\" maxLength={10} />`", "Betul. Tag ditutup, atributnya camelCase, dan angka dimasukkan lewat kurung kurawal."],
    ],
  }, {
    title: "Valid JSX",
    prompt: "Which one is correct JSX?",
    hint: "Check the class attribute name, closing tags and how style is written.",
    options: [
      ["`<img src=\"rice.jpg\" alt=\"Rice\">`", "In JSX, `img` must close itself with `/>`."],
      ["`<p class=\"price\">Rp12.000</p>`", "`class` is a JavaScript keyword. JSX uses `className`."],
      ["`<h2 style=\"color: red\">Deal</h2>`", "JSX `style` takes an object, not a CSS string."],
      ["`<input type=\"text\" maxLength={10} />`", "Right. The tag is closed, the attribute is camelCase, and the number goes in curly braces."],
    ],
  }),
  blank("react-jsx-02", "function Menu() {\n  const price = 15000;\n  return (\n    <>\n      <h1 [[0]]=\"title\">Mie Ayam</h1>\n      <p style={{ [[1]]: \"green\" }}>Rp{[[2]]}</p>\n    </>\n  );\n}", [["className"], ["color"], ["price"]], {
    title: "Rapikan JSX-nya",
    prompt: "Lengkapi: beri class `title` pada judul, beri harga warna hijau lewat `style`, dan tampilkan isi variabel harga.",
    hint: "Atribut class di JSX punya nama lain. Properti warna teks di object style sama dengan nama di CSS. Variabel ditulis di dalam kurung kurawal.",
    explain: "`className` menggantikan `class`, `style={{ color: \"green\" }}` memakai object, dan `{price}` menyisipkan nilai variabel.",
  }, {
    title: "Tidy up the JSX",
    prompt: "Complete it: give the heading the class `title`, make the price green with `style`, and show the price variable.",
    hint: "JSX's class attribute has another name. The text color property in a style object matches its CSS name. Variables go inside curly braces.",
    explain: "`className` replaces `class`, `style={{ color: \"green\" }}` uses an object, and `{price}` inserts the variable's value.",
  }),
  quiz("react-jsx-03", 1, {
    title: "Apa yang tampil?",
    prompt: "Komponen mengembalikan `<p>{false}{null}{0}{\"Rp\"}</p>`. Apa yang terlihat di layar?",
    hint: "Ada nilai yang tidak dirender sama sekali, tapi angka nol bukan salah satunya.",
    options: [
      ["`falsenull0Rp`", "React tidak menampilkan `false` dan `null` sebagai teks."],
      ["`0Rp`", "Betul. `false` dan `null` tidak menghasilkan apa pun, tapi angka `0` tetap tampil."],
      ["`Rp`", "Hampir. `0` adalah angka, dan angka selalu tampil."],
      ["Error, karena `null` tidak boleh di JSX", "`null` boleh dan sering dipakai untuk tidak menampilkan apa pun."],
    ],
  }, {
    title: "What shows up?",
    prompt: "A component returns `<p>{false}{null}{0}{\"Rp\"}</p>`. What do you see on screen?",
    hint: "Some values render nothing at all, but the number zero isn't one of them.",
    options: [
      ["`falsenull0Rp`", "React doesn't print `false` and `null` as text."],
      ["`0Rp`", "Right. `false` and `null` render nothing, but the number `0` still shows."],
      ["`Rp`", "Close. `0` is a number, and numbers always render."],
      ["An error, because `null` isn't allowed in JSX", "`null` is allowed and is often used to render nothing."],
    ],
  }),

  // 02 Komponen
  quiz("react-komponen-01", 2, {
    title: "Kenapa tidak tampil?",
    prompt: "Rani menulis `function menuCard() { return <p>Sate</p>; }` lalu memakainya sebagai `<menuCard />`. Tidak ada yang tampil. Kenapa?",
    hint: "Lihat huruf pertama nama komponennya.",
    options: [
      ["Karena lupa `export default`", "Di satu file yang sama, `export` tidak diperlukan."],
      ["Karena komponen harus mengembalikan `div`", "Komponen boleh mengembalikan elemen apa saja, termasuk `p`."],
      ["Karena nama komponen harus diawali huruf kapital", "Betul. Tag berhuruf kecil dianggap elemen HTML. Ganti menjadi `MenuCard` dan `<MenuCard />`."],
      ["Karena tag harus ditulis `<menuCard></menuCard>`", "Tag menutup diri `/>` boleh dipakai. Masalahnya ada di huruf pertama."],
    ],
  }, {
    title: "Why doesn't it show?",
    prompt: "Rani writes `function menuCard() { return <p>Satay</p>; }` and uses it as `<menuCard />`. Nothing shows. Why?",
    hint: "Look at the first letter of the component name.",
    options: [
      ["She forgot `export default`", "Within the same file, `export` isn't needed."],
      ["Components must return a `div`", "A component can return any element, including `p`."],
      ["Component names must start with a capital letter", "Right. Lowercase tags are treated as HTML elements. Rename it `MenuCard` and use `<MenuCard />`."],
      ["The tag must be written `<menuCard></menuCard>`", "Self-closing `/>` is fine. The problem is the first letter."],
    ],
  }),
  blank("react-komponen-02", "// Header.jsx\n[[0]] default function Header() {\n  return <h1>Warung Bu Siti</h1>;\n}\n\n// App.jsx\n[[1]] Header from \"./Header.jsx\";\n\nexport default function App() {\n  return <[[2]] />;\n}", [["export"], ["import"], ["Header"]], {
    title: "Bagikan dan pakai",
    prompt: "Lengkapi supaya `Header` dibagikan dari file-nya, diambil di `App.jsx`, lalu ditampilkan.",
    hint: "Satu kata untuk membagikan, satu kata untuk mengambil, lalu pakai komponennya sebagai tag.",
    explain: "`export default` membagikan komponen, `import` mengambilnya, dan `<Header />` menampilkannya.",
  }, {
    title: "Share and use",
    prompt: "Complete it so `Header` is shared from its file, imported in `App.jsx`, then rendered.",
    hint: "One word to share, one word to bring in, then use the component as a tag.",
    explain: "`export default` shares the component, `import` brings it in, and `<Header />` renders it.",
  }),
  arrange("react-komponen-03", [
    "function Footer() {",
    "  return <footer>Buka setiap hari</footer>;",
    "}",
    "function App() {",
    "  return (",
    "    <>",
    "      <h1>Warung Bu Siti</h1>",
    "      <Footer />",
    "    </>",
    "  );",
    "}",
  ], {
    title: "Rakit dua komponen",
    prompt: "Susun baris-baris ini: buat komponen `Footer`, lalu pakai di dalam `App` di bawah judul.",
    hint: "Definisikan `Footer` dulu. `App` mengembalikan fragment berisi judul dan `<Footer />`.",
    explain: "Setiap komponen didefinisikan di tingkat paling luar. `App` merakitnya dengan fragment supaya ada satu induk.",
  }, {
    title: "Assemble two components",
    prompt: "Arrange these lines: create a `Footer` component, then use it inside `App` below the heading.",
    hint: "Define `Footer` first. `App` returns a fragment with the heading and `<Footer />`.",
    explain: "Every component is defined at the top level. `App` assembles them in a fragment so there's one parent.",
  }),

  quiz("react-props-01", 0, {
    title: "Isi object props",
    prompt: "Komponen dipakai seperti ini: `<MenuCard name=\"Soto\" price={12000} spicy />`. Apa isi `props` yang diterima `MenuCard`?",
    hint: "Atribut tanpa nilai berarti `true`. Nilai dalam kurung kurawal tetap angka.",
    options: [
      ["`{ name: \"Soto\", price: 12000, spicy: true }`", "Betul. `price` tetap angka, dan `spicy` tanpa nilai berarti `true`."],
      ["`{ name: \"Soto\", price: \"12000\", spicy: true }`", "`price={12000}` dikirim sebagai angka, bukan teks."],
      ["`{ name: \"Soto\", price: 12000 }`", "`spicy` tetap terkirim. Atribut tanpa nilai bernilai `true`."],
      ["`[\"Soto\", 12000, true]`", "Props selalu berupa object, bukan array."],
    ],
  }, {
    title: "The props object",
    prompt: "A component is used like this: `<MenuCard name=\"Soto\" price={12000} spicy />`. What `props` does `MenuCard` receive?",
    hint: "An attribute with no value means `true`. Values in curly braces keep their type.",
    options: [
      ["`{ name: \"Soto\", price: 12000, spicy: true }`", "Right. `price` stays a number, and a bare `spicy` means `true`."],
      ["`{ name: \"Soto\", price: \"12000\", spicy: true }`", "`price={12000}` is sent as a number, not text."],
      ["`{ name: \"Soto\", price: 12000 }`", "`spicy` is still sent. A bare attribute is `true`."],
      ["`[\"Soto\", 12000, true]`", "Props are always an object, never an array."],
    ],
  }),
  blank("react-props-02", "function Greeting({ name, city = [[0]] }) {\n  return <p>Halo {[[1]]} dari {city}!</p>;\n}\n\n<Greeting [[2]]=\"Budi\" />", [["\"Bandung\""], ["name"], ["name"]], {
    title: "Props dengan nilai bawaan",
    prompt: "Lengkapi supaya `<Greeting name=\"Budi\" />` menampilkan \"Halo Budi dari Bandung!\" karena `city` tidak dikirim.",
    hint: "Nilai bawaan ditulis setelah tanda `=` di destructuring. Teks butuh tanda kutip.",
    explain: "`city = \"Bandung\"` dipakai saat `city` tidak dikirim. `{name}` menampilkan prop yang dikirim lewat atribut `name`.",
  }, {
    title: "Props with a default",
    prompt: "Complete it so `<Greeting name=\"Budi\" />` shows \"Halo Budi dari Bandung!\" because `city` isn't passed.",
    hint: "A default goes after `=` in the destructuring. Text needs quotes.",
    explain: "`city = \"Bandung\"` is used when `city` isn't passed. `{name}` shows the prop sent through the `name` attribute.",
  }),
  quiz("react-props-03", 3, {
    title: "Boleh mengubah props?",
    prompt: "Di dalam `MenuCard({ price })`, Budi ingin menampilkan harga setelah diskon Rp2.000. Cara mana yang benar?",
    hint: "Props hanya untuk dibaca.",
    options: [
      ["`price = price - 2000;` lalu tampilkan `{price}`", "Mengubah props melanggar aturan React. Data dari induk tidak boleh ditimpa."],
      ["`props.price -= 2000;`", "Ini juga mengubah props. Hindari."],
      ["Minta induk mengirim prop baru lewat `setProps`", "Tidak ada `setProps` di React."],
      ["`const finalPrice = price - 2000;` lalu tampilkan `{finalPrice}`", "Betul. Hitung nilai baru di variabel sendiri, props tetap utuh."],
    ],
  }, {
    title: "Can you change props?",
    prompt: "Inside `MenuCard({ price })`, Budi wants to show the price after a Rp2.000 discount. Which way is right?",
    hint: "Props are read-only.",
    options: [
      ["`price = price - 2000;` then show `{price}`", "Changing props breaks React's rules. Data from the parent must not be overwritten."],
      ["`props.price -= 2000;`", "This changes props too. Avoid it."],
      ["Ask the parent for a new prop via `setProps`", "There's no `setProps` in React."],
      ["`const finalPrice = price - 2000;` then show `{finalPrice}`", "Right. Compute a new value in your own variable and leave props untouched."],
    ],
  }),

  quiz("react-children-01", 1, {
    title: "Di mana children-nya?",
    prompt: "Pada `<Panel title=\"Info\"><p>Tutup jam 9</p></Panel>`, apa nilai `children` di dalam `Panel`?",
    hint: "Children adalah isi di antara tag pembuka dan penutup.",
    options: [
      ["`\"Info\"`", "Itu nilai prop `title`, bukan children."],
      ["Elemen `<p>Tutup jam 9</p>`", "Betul. Semua yang ada di antara `<Panel>` dan `</Panel>` menjadi `children`."],
      ["`undefined`, karena children harus dikirim sebagai atribut", "Children justru dikirim dengan menulisnya di antara tag."],
      ["Object `{ title: \"Info\" }`", "Itu sebagian dari props. `children` hanya berisi isi di antara tag."],
    ],
  }, {
    title: "Where are the children?",
    prompt: "In `<Panel title=\"Info\"><p>Closes at 9</p></Panel>`, what is `children` inside `Panel`?",
    hint: "Children is the content between the opening and closing tags.",
    options: [
      ["`\"Info\"`", "That's the `title` prop, not children."],
      ["The element `<p>Closes at 9</p>`", "Right. Everything between `<Panel>` and `</Panel>` becomes `children`."],
      ["`undefined`, because children must be passed as an attribute", "Children is passed by writing it between the tags."],
      ["The object `{ title: \"Info\" }`", "That's part of props. `children` only holds the content between the tags."],
    ],
  }),
  blank("react-children-02", "function Card({ [[0]] }) {\n  return <div className=\"card\">{[[1]]}</div>;\n}\n\n<Card>\n  <h2>Es campur</h2>\n</Card>", [["children"], ["children"]], {
    title: "Kartu pembungkus",
    prompt: "Lengkapi `Card` supaya isi di antara tag-nya tampil di dalam `div.card`.",
    hint: "Nama prop khusus untuk isi di antara tag.",
    explain: "`Card` menerima `children` lewat destructuring, lalu meletakkannya di dalam `div` dengan kurung kurawal.",
  }, {
    title: "A wrapper card",
    prompt: "Complete `Card` so the content between its tags shows inside `div.card`.",
    hint: "The special prop name for content between tags.",
    explain: "`Card` receives `children` through destructuring and places it inside the `div` with curly braces.",
  }),
  arrange("react-children-03", [
    "function Layout({ children }) {",
    "  return (",
    "    <>",
    "      <header>Warung Bu Siti</header>",
    "      <main>{children}</main>",
    "    </>",
    "  );",
    "}",
    "function App() {",
    "  return <Layout><h1>Menu</h1></Layout>;",
    "}",
  ], {
    title: "Susun layout",
    prompt: "Susun komponen `Layout` yang menaruh isi halaman di dalam `main`, lalu `App` yang memakainya.",
    hint: "`children` diletakkan di dalam `main`. `App` menulis judul di antara tag `Layout`.",
    explain: "`Layout` memberi bingkai header dan `main`, sedangkan `App` menentukan isinya lewat `children`.",
  }, {
    title: "Arrange the layout",
    prompt: "Arrange a `Layout` component that puts page content inside `main`, then an `App` that uses it.",
    hint: "`children` goes inside `main`. `App` writes the heading between the `Layout` tags.",
    explain: "`Layout` provides the header and `main` frame, while `App` decides the content through `children`.",
  }),

  // 03 Tampilan Dinamis
  quiz("react-kondisi-01", 2, {
    title: "Keranjang kosong",
    prompt: "`cart` adalah array kosong. Apa yang tampil dari `<div>{cart.length && <p>Ada barang</p>}</div>`?",
    hint: "Apa nilai `cart.length`, dan apakah React menampilkan nilai itu?",
    options: [
      ["Tidak tampil apa pun", "Seharusnya begitu, tapi `&&` mengembalikan sisi kiri yang bernilai `0`."],
      ["\"Ada barang\"", "`0` bernilai falsy, jadi sisi kanan tidak pernah dijalankan."],
      ["Angka `0`", "Betul. `&&` mengembalikan `0`, dan React menampilkan angka. Pakai `cart.length > 0 &&`."],
      ["Error", "Kode ini valid, hanya hasilnya tidak sesuai harapan."],
    ],
  }, {
    title: "Empty cart",
    prompt: "`cart` is an empty array. What does `<div>{cart.length && <p>Has items</p>}</div>` show?",
    hint: "What's `cart.length`, and does React display that value?",
    options: [
      ["Nothing", "That's the intent, but `&&` returns the left side, which is `0`."],
      ["\"Has items\"", "`0` is falsy, so the right side never runs."],
      ["The number `0`", "Right. `&&` returns `0`, and React renders numbers. Use `cart.length > 0 &&`."],
      ["An error", "The code is valid; it just doesn't do what you expect."],
    ],
  }),
  blank("react-kondisi-02", "function LoginButton({ isLoggedIn }) {\n  return <button>{isLoggedIn [[0]] \"Keluar\" [[1]] \"Masuk\"}</button>;\n}\n\nfunction Promo({ text }) {\n  if (!text) return [[2]];\n  return <p>{text}</p>;\n}", [["?"], [":"], ["null"]], {
    title: "Ternary dan early return",
    prompt: "Lengkapi tombol supaya menampilkan \"Keluar\" saat sudah login dan \"Masuk\" saat belum. Lalu buat `Promo` tidak menampilkan apa pun kalau `text` kosong.",
    hint: "Ternary memakai dua tanda. Nilai yang berarti \"tidak tampil apa-apa\" ditulis setelah `return`.",
    explain: "`kondisi ? A : B` memilih satu dari dua. `return null` membuat komponen tidak menampilkan apa pun.",
  }, {
    title: "Ternary and early return",
    prompt: "Complete the button so it shows \"Keluar\" when logged in and \"Masuk\" when not. Then make `Promo` render nothing if `text` is empty.",
    hint: "A ternary uses two symbols. The value that means \"render nothing\" goes after `return`.",
    explain: "`condition ? A : B` picks one of two. `return null` makes a component render nothing.",
  }),
  challenge("react-kondisi-03", "js", {
    starter: "function stockLabel(stock) {\n  // 0 -> \"Habis\", 1 to 4 -> \"Segera habis\", 5 or more -> \"Tersedia\"\n}",
    solution: "function stockLabel(stock) {\n  if (stock === 0) return \"Habis\";\n  if (stock < 5) return \"Segera habis\";\n  return \"Tersedia\";\n}",
    checks: [
      { call: "stockLabel(0)", expect: "Habis" },
      { call: "stockLabel(3)", expect: "Segera habis" },
      { call: "stockLabel(4)", expect: "Segera habis" },
      { call: "stockLabel(12)", expect: "Tersedia" },
    ],
  }, {
    title: "Label stok",
    prompt: "Sebelum `return`, komponen sering menghitung label lebih dulu. Lengkapi `stockLabel(stock)`: 0 menghasilkan \"Habis\", 1 sampai 4 menghasilkan \"Segera habis\", 5 ke atas menghasilkan \"Tersedia\".",
    hint: "Cek kasus 0 dulu, lalu kurang dari 5, lalu sisanya.",
    explain: "Logika dengan lebih dari dua kemungkinan lebih rapi ditulis dengan `if` di luar JSX. Komponen tinggal menampilkan `{stockLabel(stock)}`.",
    tests: ["stockLabel(0) = \"Habis\"", "stockLabel(3) = \"Segera habis\"", "stockLabel(4) = \"Segera habis\"", "stockLabel(12) = \"Tersedia\""],
  }, {
    title: "Stock label",
    prompt: "Components often compute a label before `return`. Complete `stockLabel(stock)`: 0 gives \"Habis\", 1 to 4 gives \"Segera habis\", 5 or more gives \"Tersedia\".",
    hint: "Check 0 first, then less than 5, then everything else.",
    explain: "Logic with more than two outcomes reads better as `if` outside the JSX. The component then just shows `{stockLabel(stock)}`.",
    tests: ["stockLabel(0) = \"Habis\"", "stockLabel(3) = \"Segera habis\"", "stockLabel(4) = \"Segera habis\"", "stockLabel(12) = \"Tersedia\""],
  }),

  quiz("react-list-01", 1, {
    title: "Key terbaik",
    prompt: "Daftar tugas bisa diurutkan dan dihapus. Key mana yang paling tepat untuk `todos.map((todo, i) => <TodoItem key={...} />)`?",
    hint: "Key harus unik dan tetap sama untuk item yang sama walau urutannya berubah.",
    options: [
      ["`i`", "Index bergeser saat list diurutkan atau dihapus sebagian, jadi item bisa tertukar."],
      ["`todo.id`", "Betul. ID dari data unik dan stabil, tidak terpengaruh urutan."],
      ["`Math.random()`", "Berubah setiap render, sehingga React mengira semua item baru."],
      ["`todo.done`", "Banyak item bisa punya nilai `done` yang sama. Key harus unik."],
    ],
  }, {
    title: "The best key",
    prompt: "A to-do list can be sorted and items deleted. Which key fits best in `todos.map((todo, i) => <TodoItem key={...} />)`?",
    hint: "A key must be unique and stay the same for the same item even when the order changes.",
    options: [
      ["`i`", "Indexes shift when the list is sorted or partly deleted, so items can get mixed up."],
      ["`todo.id`", "Right. An ID from the data is unique and stable, regardless of order."],
      ["`Math.random()`", "It changes every render, so React thinks every item is new."],
      ["`todo.done`", "Many items can share the same `done` value. Keys must be unique."],
    ],
  }),
  blank("react-list-02", "function MenuList({ items }) {\n  return (\n    <ul>\n      {items.[[0]]((item) => (\n        <li [[1]]={item.id}>{item.[[2]]}</li>\n      ))}\n    </ul>\n  );\n}", [["map"], ["key"], ["name"]], {
    title: "Tampilkan daftar menu",
    prompt: "Setiap item punya `id` dan `name`. Lengkapi supaya setiap item menjadi `<li>` berisi namanya, dengan key yang benar.",
    hint: "Method array yang mengubah setiap item, atribut identitas khusus React, lalu properti nama.",
    explain: "`map` mengubah setiap item menjadi `<li>`, `key={item.id}` memberi identitas, dan `{item.name}` menampilkan namanya.",
  }, {
    title: "Show the menu list",
    prompt: "Each item has an `id` and a `name`. Complete it so each item becomes an `<li>` with its name and a proper key.",
    hint: "The array method that transforms each item, React's special identity attribute, then the name property.",
    explain: "`map` turns each item into an `<li>`, `key={item.id}` gives it an identity, and `{item.name}` shows the name.",
  }),
  challenge("react-list-03", "js", {
    starter: "function cheapNames(menu, maxPrice) {\n  // return the names of items with price <= maxPrice\n}",
    solution: "function cheapNames(menu, maxPrice) {\n  return menu.filter((item) => item.price <= maxPrice).map((item) => item.name);\n}",
    checks: [
      { call: "cheapNames([{ id: 1, name: \"Soto\", price: 15000 }, { id: 2, name: \"Bakso\", price: 18000 }, { id: 3, name: \"Es teh\", price: 4000 }], 15000)", expect: ["Soto", "Es teh"] },
      { call: "cheapNames([{ id: 1, name: \"Soto\", price: 15000 }], 1000)", expect: [] },
      { call: "cheapNames([], 50000)", expect: [] },
    ],
  }, {
    title: "Saring lalu ubah",
    prompt: "Sebelum ditampilkan dengan `map`, data sering disaring dulu. Lengkapi `cheapNames(menu, maxPrice)` yang mengembalikan array nama menu dengan harga paling banyak `maxPrice`, dengan urutan tetap.",
    hint: "Pakai `filter` untuk harga, lalu `map` untuk mengambil `name`.",
    explain: "`filter` lalu `map` adalah pola paling umum sebelum menampilkan list di React.",
    tests: ["Mengembalikan menu yang cukup murah", "Array kosong kalau tidak ada yang cocok", "Menu kosong menghasilkan array kosong"],
  }, {
    title: "Filter then transform",
    prompt: "Data is often filtered before being shown with `map`. Complete `cheapNames(menu, maxPrice)` so it returns an array of the names of items priced at most `maxPrice`, keeping their order.",
    hint: "Use `filter` for the price, then `map` to take `name`.",
    explain: "`filter` then `map` is the most common pattern before rendering a list in React.",
    tests: ["Returns the cheap enough items", "Empty array when nothing matches", "An empty menu gives an empty array"],
  }),

  // 04 State dan Event
  quiz("react-event-01", 0, {
    title: "Kapan fungsinya jalan?",
    prompt: "Budi menulis `<button onClick={sayHello()}>Sapa</button>`. Apa yang terjadi?",
    hint: "Perhatikan tanda kurung setelah nama fungsi.",
    options: [
      ["`sayHello` langsung jalan saat komponen di-render, bukan saat diklik", "Betul. Tanda kurung memanggil fungsinya sekarang. Tulis `onClick={sayHello}`."],
      ["`sayHello` jalan setiap kali tombol diklik", "Itu yang terjadi kalau ditulis tanpa kurung: `onClick={sayHello}`."],
      ["Tombol tidak bisa diklik sama sekali", "Tombolnya tetap bisa diklik, tapi handler yang terpasang adalah hasil `sayHello()`, bukan fungsinya."],
      ["React menampilkan error sintaks", "Ini sintaks yang valid, hanya perilakunya keliru."],
    ],
  }, {
    title: "When does it run?",
    prompt: "Budi writes `<button onClick={sayHello()}>Greet</button>`. What happens?",
    hint: "Look at the parentheses after the function name.",
    options: [
      ["`sayHello` runs immediately during render, not on click", "Right. The parentheses call it now. Write `onClick={sayHello}`."],
      ["`sayHello` runs every time the button is clicked", "That's what happens without parentheses: `onClick={sayHello}`."],
      ["The button can't be clicked at all", "It can still be clicked, but the attached handler is the result of `sayHello()`, not the function."],
      ["React shows a syntax error", "The syntax is valid; the behavior is just wrong."],
    ],
  }),
  blank("react-event-02", "function SearchForm() {\n  function handleSubmit(e) {\n    e.[[0]]();\n    console.log(\"Searching...\");\n  }\n  return (\n    <form [[1]]={handleSubmit}>\n      <input onChange={(e) => console.log(e.target.[[2]])} />\n      <button>Cari</button>\n    </form>\n  );\n}", [["preventDefault"], ["onSubmit"], ["value"]], {
    title: "Form tanpa reload",
    prompt: "Lengkapi supaya form tidak me-reload halaman saat dikirim, handler-nya terpasang di event submit, dan setiap ketikan mencetak isi input.",
    hint: "Method untuk mencegah perilaku bawaan, nama event submit versi React, dan properti isi input.",
    explain: "`e.preventDefault()` mencegah reload, `onSubmit` memasang handler di form, dan `e.target.value` adalah isi input saat ini.",
  }, {
    title: "A form without a reload",
    prompt: "Complete it so the form doesn't reload the page when sent, the handler is attached to the submit event, and every keystroke logs the input's content.",
    hint: "The method that stops default behavior, React's name for the submit event, and the input's content property.",
    explain: "`e.preventDefault()` stops the reload, `onSubmit` attaches the handler to the form, and `e.target.value` is the input's current content.",
  }),
  quiz("react-event-03", 3, {
    title: "Mengirim argumen",
    prompt: "Kamu ingin memanggil `order(\"Soto\")` saat tombol diklik. Mana yang benar?",
    hint: "Kamu butuh fungsi baru yang baru memanggil `order` nanti.",
    options: [
      ["`onClick={order(\"Soto\")}`", "Ini memanggil `order` saat render."],
      ["`onClick={order}`", "Ini memanggil `order` dengan object event, bukan dengan \"Soto\"."],
      ["`onClick=\"order('Soto')\"`", "Di React, `onClick` menerima fungsi, bukan teks."],
      ["`onClick={() => order(\"Soto\")}`", "Betul. Arrow function menunda pemanggilan sampai tombol diklik."],
    ],
  }, {
    title: "Passing an argument",
    prompt: "You want to call `order(\"Soto\")` when the button is clicked. Which is right?",
    hint: "You need a new function that calls `order` later.",
    options: [
      ["`onClick={order(\"Soto\")}`", "This calls `order` during render."],
      ["`onClick={order}`", "This calls `order` with the event object, not \"Soto\"."],
      ["`onClick=\"order('Soto')\"`", "In React, `onClick` takes a function, not a string."],
      ["`onClick={() => order(\"Soto\")}`", "Right. The arrow function delays the call until the click."],
    ],
  }),

  quiz("react-state-01", 1, {
    title: "Kenapa layar tidak berubah?",
    prompt: "Di komponen ada `let likes = 0;` dan tombol dengan `onClick={() => likes++}`. Console menunjukkan angka naik, tapi layar tetap 0. Kenapa?",
    hint: "Apa yang memberi tahu React bahwa ia harus menggambar ulang?",
    options: [
      ["Karena `likes++` salah sintaks", "Sintaksnya valid. Angkanya memang naik di console."],
      ["Karena mengubah variabel biasa tidak memicu render ulang, dan nilainya hilang setiap render", "Betul. Pakai `const [likes, setLikes] = useState(0)` lalu `setLikes(likes + 1)`."],
      ["Karena harus memakai `var`, bukan `let`", "Jenis deklarasi variabel tidak berpengaruh. Yang dibutuhkan adalah state."],
      ["Karena tombol butuh `type=\"button\"`", "Klik sudah berjalan, terbukti dari console. Masalahnya ada di render."],
    ],
  }, {
    title: "Why doesn't the screen change?",
    prompt: "A component has `let likes = 0;` and a button with `onClick={() => likes++}`. The console shows the number rising, but the screen stays at 0. Why?",
    hint: "What tells React it needs to redraw?",
    options: [
      ["`likes++` is invalid syntax", "The syntax is valid. The number really does go up in the console."],
      ["Changing a plain variable doesn't trigger a re-render, and the value resets on every render", "Right. Use `const [likes, setLikes] = useState(0)` and `setLikes(likes + 1)`."],
      ["You must use `var` instead of `let`", "The declaration keyword doesn't matter. You need state."],
      ["The button needs `type=\"button\"`", "The click already works, as the console shows. The problem is rendering."],
    ],
  }),
  blank("react-state-02", "function LikeButton() {\n  const [liked, [[0]]] = [[1]](false);\n  return (\n    <button onClick={() => setLiked([[2]])}>\n      {liked ? \"❤️ Disukai\" : \"🤍 Suka\"}\n    </button>\n  );\n}", [["setLiked"], ["useState"], ["!liked"]], {
    title: "Tombol suka",
    prompt: "Lengkapi tombol suka yang berganti antara disukai dan tidak setiap kali diklik.",
    hint: "Nama setter mengikuti nama state. Hook-nya untuk menyimpan state. Toggle berarti membalik nilai boolean.",
    explain: "`const [liked, setLiked] = useState(false)` membuat state, dan `setLiked(!liked)` membalik nilainya setiap klik.",
  }, {
    title: "Like button",
    prompt: "Complete a like button that switches between liked and not liked on every click.",
    hint: "The setter's name follows the state's name. The hook stores state. A toggle flips a boolean.",
    explain: "`const [liked, setLiked] = useState(false)` creates the state, and `setLiked(!liked)` flips it on each click.",
  }),
  arrange("react-state-03", [
    "function Counter() {",
    "  const [count, setCount] = useState(0);",
    "  return (",
    "    <>",
    "      <p>Porsi: {count}</p>",
    "      <button onClick={() => setCount(count + 1)}>Tambah</button>",
    "      <button onClick={() => setCount(0)}>Reset</button>",
    "    </>",
    "  );",
    "}",
  ], {
    title: "Susun penghitung",
    prompt: "Susun komponen penghitung porsi dengan tombol Tambah dan Reset.",
    hint: "Hook dipanggil di baris paling atas komponen, sebelum `return`.",
    explain: "State dibuat dulu dengan `useState`, lalu JSX menampilkan `count` dan memasang setter di kedua tombol.",
  }, {
    title: "Arrange the counter",
    prompt: "Arrange a portion counter component with Add and Reset buttons.",
    hint: "The hook is called on the component's first line, before `return`.",
    explain: "State is created first with `useState`, then the JSX shows `count` and wires the setter to both buttons.",
  }),

  quiz("react-snapshot-01", 2, {
    title: "Berapa hasilnya?",
    prompt: "`count` bernilai 0. Satu klik menjalankan `setCount(count + 5); setCount(count + 1);`. Berapa `count` setelah render berikutnya?",
    hint: "Keduanya membaca `count` dari foto yang sama. Yang terakhir menang.",
    options: [
      ["6", "Kedua baris membaca `count` = 0, bukan hasil baris sebelumnya."],
      ["5", "Baris kedua menimpa permintaan pertama."],
      ["1", "Betul. Permintaan terakhir adalah `0 + 1`, dan itu yang dipakai."],
      ["0", "State tetap berubah, hanya tidak sesuai harapan."],
    ],
  }, {
    title: "What's the result?",
    prompt: "`count` is 0. One click runs `setCount(count + 5); setCount(count + 1);`. What is `count` after the next render?",
    hint: "Both read `count` from the same photo. The last one wins.",
    options: [
      ["6", "Both lines read `count` = 0, not the previous line's result."],
      ["5", "The second line overrides the first request."],
      ["1", "Right. The last request is `0 + 1`, and that's what's used."],
      ["0", "The state does change, just not as you'd hope."],
    ],
  }),
  blank("react-snapshot-02", "function addTwo() {\n  setScore(([[0]]) => s + 1);\n  setScore((s) => [[1]] + 1);\n}", [["s"], ["s"]], {
    title: "Updater function",
    prompt: "Lengkapi supaya `addTwo` benar-benar menambah `score` sebanyak 2, memakai updater function.",
    hint: "Updater menerima nilai terbaru dari antrean sebagai parameter.",
    explain: "Setiap `(s) => s + 1` menerima hasil updater sebelumnya, jadi hasilnya bertambah 2.",
  }, {
    title: "Updater function",
    prompt: "Complete it so `addTwo` really adds 2 to `score`, using updater functions.",
    hint: "An updater receives the latest queued value as its parameter.",
    explain: "Each `(s) => s + 1` receives the previous updater's result, so the total goes up by 2.",
  }),
  quiz("react-snapshot-03", 0, {
    title: "Isi console",
    prompt: "`name` bernilai \"Rani\". Handler menjalankan `setName(\"Budi\"); console.log(name);`. Apa yang tercetak?",
    hint: "Setter tidak mengubah variabel di render yang sedang berjalan.",
    options: [
      ["\"Rani\"", "Betul. `name` di render ini tetap \"Rani\". \"Budi\" baru terlihat di render berikutnya."],
      ["\"Budi\"", "Setter hanya meminta nilai baru untuk render berikutnya."],
      ["`undefined`", "`name` tetap berisi nilai dari foto render ini."],
      ["Keduanya, \"Rani\" lalu \"Budi\"", "`console.log` hanya jalan sekali dan mencetak nilai saat ini."],
    ],
  }, {
    title: "What's logged?",
    prompt: "`name` is \"Rani\". A handler runs `setName(\"Budi\"); console.log(name);`. What gets printed?",
    hint: "The setter doesn't change the variable in the current render.",
    options: [
      ["\"Rani\"", "Right. `name` in this render is still \"Rani\". \"Budi\" shows up on the next render."],
      ["\"Budi\"", "The setter only requests a new value for the next render."],
      ["`undefined`", "`name` still holds this render's photo value."],
      ["Both, \"Rani\" then \"Budi\"", "`console.log` runs once and prints the current value."],
    ],
  }),

  quiz("react-immutable-01", 3, {
    title: "Menambah ke array state",
    prompt: "State `items` berisi array. Cara mana yang benar untuk menambahkan `\"Kerupuk\"`?",
    hint: "React butuh array **baru** supaya tahu ada perubahan.",
    options: [
      ["`items.push(\"Kerupuk\"); setItems(items);`", "`push` mengubah array yang sama, sehingga React tidak melihat perubahan."],
      ["`setItems(items.push(\"Kerupuk\"));`", "`push` mengembalikan panjang array, bukan array. State-mu jadi angka."],
      ["`items[items.length] = \"Kerupuk\";`", "Ini juga mutasi, dan tidak memanggil setter sama sekali."],
      ["`setItems([...items, \"Kerupuk\"]);`", "Betul. Spread membuat array baru berisi item lama ditambah yang baru."],
    ],
  }, {
    title: "Adding to an array in state",
    prompt: "State `items` holds an array. What's the right way to add `\"Kerupuk\"`?",
    hint: "React needs a **new** array to notice the change.",
    options: [
      ["`items.push(\"Kerupuk\"); setItems(items);`", "`push` changes the same array, so React sees no change."],
      ["`setItems(items.push(\"Kerupuk\"));`", "`push` returns the array's length, not the array. Your state becomes a number."],
      ["`items[items.length] = \"Kerupuk\";`", "That's also a mutation, and it never calls the setter."],
      ["`setItems([...items, \"Kerupuk\"]);`", "Right. Spread builds a new array with the old items plus the new one."],
    ],
  }),
  blank("react-immutable-02", "// remove the order with this id\nsetOrders(orders.[[0]]((o) => o.id !== id));\n\n// mark one order as done\nsetOrders(orders.[[1]]((o) => (o.id === id ? { [[2]], done: true } : o)));", [["filter"], ["map"], ["...o"]], {
    title: "Hapus dan ubah",
    prompt: "Lengkapi dua pola immutable: menghapus satu pesanan, lalu menandai satu pesanan selesai.",
    hint: "Hapus: simpan semua kecuali satu. Ubah: ganti item yang cocok dengan salinannya.",
    explain: "`filter` membuang yang tidak cocok, `map` membuat array baru, dan `{ ...o, done: true }` menyalin item lalu mengubah satu properti.",
  }, {
    title: "Remove and change",
    prompt: "Complete two immutable patterns: removing one order, then marking one order as done.",
    hint: "Remove: keep everything except one. Change: replace the matching item with a copy.",
    explain: "`filter` drops what doesn't match, `map` builds a new array, and `{ ...o, done: true }` copies the item and changes one property.",
  }),
  challenge("react-immutable-03", "js", {
    starter: "function toggleDone(orders, id) {\n  // return a NEW array where the order with this id has done flipped\n  // do not change the original array or its objects\n}",
    solution: "function toggleDone(orders, id) {\n  return orders.map((o) => (o.id === id ? { ...o, done: !o.done } : o));\n}",
    checks: [
      { call: "toggleDone([{ id: 1, done: false }, { id: 2, done: true }], 1)", expect: [{ id: 1, done: true }, { id: 2, done: true }] },
      { call: "toggleDone([{ id: 1, done: false }, { id: 2, done: true }], 2)", expect: [{ id: 1, done: false }, { id: 2, done: false }] },
      { call: "(() => { const a = [{ id: 1, done: false }]; const b = toggleDone(a, 1); return [a !== b, a[0].done]; })()", expect: [true, false] },
    ],
  }, {
    title: "Toggle tanpa mutasi",
    prompt: "Lengkapi `toggleDone(orders, id)`: kembalikan array **baru** di mana pesanan dengan `id` itu nilai `done`-nya dibalik. Array dan object aslinya tidak boleh berubah.",
    hint: "Pakai `map`. Untuk item yang cocok, kembalikan `{ ...o, done: !o.done }`. Sisanya kembalikan apa adanya.",
    explain: "Inilah isi setter di aplikasi to-do: `setOrders(toggleDone(orders, id))`. Karena array dan object-nya baru, React melihat perubahan.",
    tests: ["Membalik pesanan id 1", "Membalik pesanan id 2", "Array asli tidak berubah"],
  }, {
    title: "Toggle without mutation",
    prompt: "Complete `toggleDone(orders, id)`: return a **new** array where the order with that `id` has its `done` flipped. The original array and objects must not change.",
    hint: "Use `map`. For the matching item return `{ ...o, done: !o.done }`. Return the rest as they are.",
    explain: "This is exactly what goes in a to-do app's setter: `setOrders(toggleDone(orders, id))`. Because the array and object are new, React sees the change.",
    tests: ["Flips order id 1", "Flips order id 2", "The original array is unchanged"],
  }),
];

export default pack;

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
  // 05 useEffect
  quiz("react-useeffect-01", 2, {
    title: "Kapan useEffect jalan?",
    prompt: "Kapan React menjalankan fungsi yang ada di dalam `useEffect`?",
    hint: "useEffect berjalan setelah sesuatu, bukan sebelumnya.",
    options: [
      ["Sebelum komponen dirender ke layar", "useEffect dijalankan setelah render, bukan sebelumnya."],
      ["Bersamaan dengan proses render", "React menyelesaikan render dulu, baru menjalankan efek."],
      ["Setelah komponen selesai dirender ke layar", "Betul. React memperbarui DOM dulu, lalu menjalankan efek."],
      ["Hanya sekali saat aplikasi pertama dibuka", "Itu terjadi kalau array dependensi kosong. Tanpa array, efek jalan setiap render."],
    ],
  }, {
    title: "When does useEffect run?",
    prompt: "When does React run the function inside `useEffect`?",
    hint: "useEffect runs after something, not before.",
    options: [
      ["Before the component renders to the screen", "useEffect runs after rendering, not before."],
      ["At the same time as the render", "React finishes the render first, then runs the effect."],
      ["After the component finishes rendering to the screen", "Right. React updates the DOM first, then runs the effect."],
      ["Only once when the app first opens", "That happens when the dependency array is empty. Without an array, the effect runs every render."],
    ],
  }),
  blank("react-useeffect-02", "useEffect(() => {\n  document.title = `Halaman: ${halaman}`;\n}, [[0]]);", [["halaman"]], {
    title: "Dependency array",
    prompt: "Efek ini harus jalan setiap kali `halaman` berubah. Isi dependency array yang benar.",
    hint: "Masukkan variabel yang digunakan di dalam efek ke dalam array.",
    explain: "Dengan `[halaman]`, React menjalankan ulang efek setiap kali nilai `halaman` berubah.",
  }, {
    title: "Dependency array",
    prompt: "This effect should run every time `halaman` changes. Fill in the correct dependency array.",
    hint: "Put the variable used inside the effect into the array.",
    explain: "With `[halaman]`, React re-runs the effect every time `halaman` changes.",
  }),
  arrange("react-useeffect-03", [
    "useEffect(() => {",
    "  const id = setInterval(() => setDetik((d) => d + 1), 1000);",
    "  return () => clearInterval(id);",
    "}, []);",
  ], {
    title: "Susun useEffect dengan cleanup",
    prompt: "Susun baris-baris ini menjadi useEffect yang menjalankan interval setiap detik dan membersihkannya saat unmount.",
    hint: "Fungsi cleanup dikembalikan dari useEffect. Array kosong berarti jalankan sekali.",
    explain: "`return () => clearInterval(id)` adalah cleanup. `[]` berarti efek hanya dipasang sekali.",
  }, {
    title: "Arrange useEffect with cleanup",
    prompt: "Arrange these lines into a useEffect that runs an interval every second and cleans it up on unmount.",
    hint: "The cleanup function is returned from useEffect. An empty array means run once.",
    explain: "`return () => clearInterval(id)` is the cleanup. `[]` means the effect is only set up once.",
  }),

  // 05 fetch data
  quiz("react-fetch-01", 1, {
    title: "async di useEffect",
    prompt: "Mana cara yang benar untuk melakukan fetch async di dalam useEffect?",
    hint: "Fungsi efek tidak boleh langsung async.",
    options: [
      ["`useEffect(async () => { const data = await fetch(url); }, [])`", "Fungsi efek async mengembalikan Promise. React mengira itu cleanup function dan memberikan warning."],
      ["`useEffect(() => { async function ambil() { const data = await fetch(url); } ambil(); }, [])`", "Betul. Definisikan fungsi async di dalam, lalu panggil langsung."],
      ["`useEffect(() => fetch(url).then(setData), [])`", "Ini berfungsi tapi tidak menangani error dan tidak bisa dibatalkan dengan AbortController."],
      ["`useEffect(() => { fetch(url); }, [])`", "fetch mengembalikan Promise tapi kita tidak menunggunya. Data tidak akan tersimpan."],
    ],
  }, {
    title: "async in useEffect",
    prompt: "Which is the correct way to do async fetch inside useEffect?",
    hint: "The effect function itself cannot be directly async.",
    options: [
      ["`useEffect(async () => { const data = await fetch(url); }, [])`", "An async effect function returns a Promise. React thinks it's a cleanup function and gives a warning."],
      ["`useEffect(() => { async function load() { const data = await fetch(url); } load(); }, [])`", "Right. Define the async function inside, then call it immediately."],
      ["`useEffect(() => fetch(url).then(setData), [])`", "This works but doesn't handle errors and can't be cancelled with AbortController."],
      ["`useEffect(() => { fetch(url); }, [])`", "fetch returns a Promise but we don't await it. Data won't be saved."],
    ],
  }),
  blank("react-fetch-02", "const [data, setData] = useState([[0]]);\nconst [loading, setLoading] = useState([[1]]);\nconst [error, setError] = useState([[2]]);", [["null"], ["true"], ["null"]], {
    title: "Nilai awal state fetch",
    prompt: "Lengkapi nilai awal untuk tiga state yang dibutuhkan saat fetch data.",
    hint: "Data belum ada, kita sedang loading, belum ada error.",
    explain: "`null` untuk data yang belum ada, `true` karena langsung loading, `null` karena belum ada error.",
  }, {
    title: "Fetch state initial values",
    prompt: "Fill in the initial values for the three states needed when fetching data.",
    hint: "No data yet, we're loading, no error yet.",
    explain: "`null` for data that doesn't exist yet, `true` because we start loading immediately, `null` because there's no error yet.",
  }),
  quiz("react-fetch-03", 3, {
    title: "AbortController",
    prompt: "Apa fungsi `AbortController` di dalam useEffect untuk fetch?",
    hint: "Pikirkan apa yang terjadi kalau komponen hilang sebelum fetch selesai.",
    options: [
      ["Mempercepat request fetch", "AbortController tidak mempercepat apapun."],
      ["Mengubah format response dari API", "AbortController tidak memproses response sama sekali."],
      ["Memberi autentikasi pada request", "Autentikasi dilakukan lewat header, bukan AbortController."],
      ["Membatalkan fetch saat komponen unmount untuk mencegah update state pada komponen yang sudah hilang", "Betul. Cleanup `controller.abort()` mencegah warning dan bug saat komponen dihapus sebelum fetch selesai."],
    ],
  }, {
    title: "AbortController",
    prompt: "What is the purpose of `AbortController` inside useEffect for fetching?",
    hint: "Think about what happens if the component unmounts before the fetch completes.",
    options: [
      ["Speed up fetch requests", "AbortController doesn't speed anything up."],
      ["Change the format of the API response", "AbortController doesn't process the response at all."],
      ["Authenticate requests", "Authentication is done through headers, not AbortController."],
      ["Cancel the fetch when the component unmounts, preventing a state update on an already-gone component", "Right. The cleanup `controller.abort()` prevents warnings and bugs when a component is removed before a fetch finishes."],
    ],
  }),

  // 06 useRef
  quiz("react-useref-01", 0, {
    title: "useRef vs useState",
    prompt: "Apa perbedaan paling penting antara `useRef` dan `useState`?",
    hint: "Pikirkan tentang render ulang.",
    options: [
      ["Mengubah `ref.current` tidak memicu render ulang, sedangkan memanggil setter useState memicunya", "Betul. Itulah kenapa ref dipakai untuk ID timer dan elemen DOM, bukan state."],
      ["useRef hanya bisa menyimpan angka, useState bisa menyimpan apa saja", "useRef bisa menyimpan nilai apa pun, termasuk objek dan fungsi."],
      ["useRef hanya bisa dipakai satu kali per komponen", "Tidak ada batas jumlah useRef dalam satu komponen."],
      ["useState lebih cepat dari useRef", "useRef justru lebih cepat karena tidak memicu render ulang."],
    ],
  }, {
    title: "useRef vs useState",
    prompt: "What is the most important difference between `useRef` and `useState`?",
    hint: "Think about re-renders.",
    options: [
      ["Changing `ref.current` doesn't trigger a re-render, while calling the useState setter does", "Right. That's why refs are used for timer IDs and DOM elements, not state."],
      ["useRef can only store numbers, useState can store anything", "useRef can store any value, including objects and functions."],
      ["useRef can only be used once per component", "There's no limit to the number of useRef calls in a component."],
      ["useState is faster than useRef", "useRef is actually faster because it doesn't trigger re-renders."],
    ],
  }),
  blank("react-useref-02", "const inputRef = useRef([[0]]);\n\nfunction fokus() {\n  inputRef.[[1]].focus();\n}\n\nreturn <input [[2]]={inputRef} />;", [["null"], ["current"], ["ref"]], {
    title: "Mengakses elemen DOM",
    prompt: "Lengkapi kode untuk memberi fokus pada input saat fungsi `fokus` dipanggil.",
    hint: "useRef diinisialisasi dengan null. Elemen DOM ada di properti `current`. Pasang dengan prop `ref`.",
    explain: "`useRef(null)` dimulai dengan null. Setelah komponen muncul, `inputRef.current` berisi elemen DOM asli. `ref={inputRef}` menghubungkan keduanya.",
  }, {
    title: "Accessing a DOM element",
    prompt: "Complete the code to focus the input when the `focus` function is called.",
    hint: "useRef is initialized with null. The DOM element is in the `current` property. Attach with the `ref` prop.",
    explain: "`useRef(null)` starts as null. After the component mounts, `inputRef.current` holds the actual DOM element. `ref={inputRef}` connects them.",
  }),
  quiz("react-useref-03", 2, {
    title: "Kapan tidak pakai useRef",
    prompt: "Kapan sebaiknya TIDAK menggunakan useRef?",
    hint: "useRef tidak memicu render ulang.",
    options: [
      ["Menyimpan ID timer setInterval", "Ini justru kasus penggunaan ideal untuk useRef."],
      ["Mengakses elemen input untuk memfokuskannya", "Mengakses DOM adalah kegunaan utama useRef."],
      ["Menyimpan jumlah item di keranjang yang harus tampil di layar", "Ini harus tampil, jadi butuh state. Kalau pakai ref, tampilan tidak akan update saat nilai berubah."],
      ["Menyimpan nilai dari render sebelumnya untuk perbandingan", "Ini kegunaan yang sah untuk useRef."],
    ],
  }, {
    title: "When NOT to use useRef",
    prompt: "When should you NOT use useRef?",
    hint: "useRef doesn't trigger re-renders.",
    options: [
      ["Storing a setInterval timer ID", "This is actually an ideal use case for useRef."],
      ["Accessing an input element to focus it", "Accessing the DOM is a primary use of useRef."],
      ["Storing the item count in a cart that needs to appear on screen", "This needs to show up, so it needs state. With a ref, the display won't update when the value changes."],
      ["Storing a value from the previous render for comparison", "This is a valid use of useRef."],
    ],
  }),

  // 06 useMemo/useCallback
  quiz("react-usememo-01", 1, {
    title: "useMemo untuk apa?",
    prompt: "Apa fungsi utama `useMemo`?",
    hint: "Memo = ingatan.",
    options: [
      ["Mencegah komponen dirender ulang sama sekali", "Itu fungsi `React.memo`. `useMemo` menyimpan hasil kalkulasi, bukan mencegah render."],
      ["Menyimpan hasil kalkulasi yang berat dan hanya menghitung ulang saat dependensi berubah", "Betul. Cocok untuk filter/sort ribuan item supaya tidak dihitung ulang setiap render."],
      ["Membuat fungsi tidak berubah referensinya antar render", "Itu `useCallback`. `useMemo` untuk nilai, bukan fungsi."],
      ["Menyimpan data ke localStorage secara otomatis", "useMemo tidak ada hubungannya dengan penyimpanan."],
    ],
  }, {
    title: "What is useMemo for?",
    prompt: "What is the main purpose of `useMemo`?",
    hint: "Memo = memory.",
    options: [
      ["Preventing a component from re-rendering at all", "That's `React.memo`. `useMemo` stores a calculation result, it doesn't prevent renders."],
      ["Storing the result of a heavy computation and only recalculating when dependencies change", "Right. Perfect for filtering/sorting thousands of items so it's not recalculated on every render."],
      ["Keeping a function's reference stable across renders", "That's `useCallback`. `useMemo` is for values, not functions."],
      ["Automatically saving data to localStorage", "useMemo has nothing to do with storage."],
    ],
  }),
  blank("react-usememo-02", "const totalHarga = [[0]](\n  () => produk.reduce((acc, p) => acc + p.harga, [[1]]),\n  [[2]]\n);", [["useMemo"], ["0"], ["[produk]"]], {
    title: "Hitung total dengan useMemo",
    prompt: "Lengkapi kode untuk menghitung total harga semua produk menggunakan useMemo.",
    hint: "useMemo menerima fungsi dan dependency array. Hitung ulang hanya saat `produk` berubah.",
    explain: "`useMemo(() => kalkulasi, [dep])` menyimpan hasilnya. Dengan `[produk]`, hanya dihitung ulang saat `produk` berubah.",
  }, {
    title: "Calculate total with useMemo",
    prompt: "Complete the code to calculate the total price of all products using useMemo.",
    hint: "useMemo takes a function and a dependency array. Recalculate only when `produk` changes.",
    explain: "`useMemo(() => calculation, [dep])` stores the result. With `[produk]`, it's only recalculated when `produk` changes.",
  }),
  quiz("react-usememo-03", 0, {
    title: "useCallback kapan?",
    prompt: "Kapan `useCallback` paling berguna?",
    hint: "useCallback menstabilkan referensi fungsi.",
    options: [
      ["Saat fungsi dikirim ke komponen anak yang dibungkus `React.memo`", "Betul. Tanpa useCallback, fungsi baru setiap render membuat memo anak tidak bekerja."],
      ["Untuk semua fungsi di komponen tanpa terkecuali", "Memoization punya biaya sendiri. Terlalu banyak useCallback justru bisa lebih lambat."],
      ["Hanya untuk fungsi yang memanggil fetch API", "useCallback tidak spesifik untuk fetch. Ia untuk fungsi apapun yang referensinya perlu stabil."],
      ["Sebagai pengganti useEffect untuk operasi async", "useCallback dan useEffect berbeda fungsi sama sekali."],
    ],
  }, {
    title: "When to use useCallback?",
    prompt: "When is `useCallback` most useful?",
    hint: "useCallback stabilizes a function's reference.",
    options: [
      ["When a function is passed to a child component wrapped in `React.memo`", "Right. Without useCallback, a new function every render makes the child's memo stop working."],
      ["For all functions in a component without exception", "Memoization has its own cost. Too many useCallbacks can actually be slower."],
      ["Only for functions that call a fetch API", "useCallback isn't specific to fetch. It's for any function whose reference needs to be stable."],
      ["As a replacement for useEffect for async operations", "useCallback and useEffect serve completely different purposes."],
    ],
  }),

  // 06 useReducer
  quiz("react-usereducer-01", 2, {
    title: "Reducer itu apa?",
    prompt: "Apa yang dimaksud dengan reducer dalam konteks `useReducer`?",
    hint: "Reducer menerima dua hal dan mengembalikan satu hal.",
    options: [
      ["Fungsi untuk mengurangi (mendecrease) nilai state", "Nama `reduce` di sini bukan berarti mengurangi nilai. Istilahnya dari Array.reduce."],
      ["Komponen yang mengatur state global", "Itu lebih ke konsep store/context. Reducer adalah fungsi murni, bukan komponen."],
      ["Fungsi murni yang menerima state dan action, lalu mengembalikan state baru", "Betul. `(state, action) => stateBartu` adalah signature reducer."],
      ["Event handler yang mengirim data ke server", "Reducer tidak ada hubungannya dengan server atau network."],
    ],
  }, {
    title: "What is a reducer?",
    prompt: "What does 'reducer' mean in the context of `useReducer`?",
    hint: "A reducer takes two things and returns one thing.",
    options: [
      ["A function to decrease the state value", "The 'reduce' in the name doesn't mean decreasing a value. The term comes from Array.reduce."],
      ["A component that manages global state", "That's more like a store/context. A reducer is a pure function, not a component."],
      ["A pure function that takes state and an action, then returns new state", "Right. `(state, action) => newState` is the reducer signature."],
      ["An event handler that sends data to a server", "Reducers have nothing to do with servers or networking."],
    ],
  }),
  blank("react-usereducer-02", "const [state, [[0]]] = useReducer([[1]], initialState);\n\nfunction handleTambah() {\n  [[3]]({ [[2]]: 'TAMBAH_ITEM', item: produkBaru });\n}", [["dispatch"], ["reducer"], ["type"], ["dispatch"]], {
    title: "Anatomi useReducer",
    prompt: "Lengkapi kode useReducer yang mengirim action untuk menambah item.",
    hint: "useReducer mengembalikan state dan dispatch. Action punya properti `type`.",
    explain: "`dispatch` adalah fungsi untuk mengirim action ke reducer. Action biasanya punya `type` (string) dan data tambahan.",
  }, {
    title: "useReducer anatomy",
    prompt: "Complete the useReducer code that dispatches an action to add an item.",
    hint: "useReducer returns state and dispatch. Actions have a `type` property.",
    explain: "`dispatch` is the function for sending an action to the reducer. Actions typically have a `type` (string) and additional data.",
  }),
  arrange("react-usereducer-03", [
    "function reducer(state, action) {",
    "  switch (action.type) {",
    "    case 'TAMBAH':",
    "      return [...state, action.item];",
    "    default:",
    "      return state;",
    "  }",
    "}",
  ], {
    title: "Susun reducer",
    prompt: "Susun baris-baris ini menjadi reducer yang menangani action `TAMBAH` dan mengembalikan state apa adanya untuk action lain.",
    hint: "switch/case adalah pola umum reducer. default mengembalikan state asli.",
    explain: "`default: return state` wajib ada supaya reducer aman dari action yang tidak dikenal.",
  }, {
    title: "Arrange a reducer",
    prompt: "Arrange these lines into a reducer that handles the `TAMBAH` action and returns state unchanged for other actions.",
    hint: "switch/case is the common reducer pattern. default returns the original state.",
    explain: "`default: return state` is required so the reducer is safe from unrecognized actions.",
  }),

  // 07 custom hooks
  quiz("react-custom-hook-01", 3, {
    title: "Aturan custom hook",
    prompt: "Mana pernyataan yang benar tentang custom hook?",
    hint: "Ada satu aturan wajib untuk custom hook.",
    options: [
      ["Custom hook harus menerima komponen sebagai parameter", "Custom hook hanya fungsi biasa. Tidak wajib menerima komponen."],
      ["Custom hook harus mengembalikan array seperti useState", "Custom hook bisa mengembalikan apa saja: objek, array, nilai tunggal, atau bahkan tidak mengembalikan apapun."],
      ["Custom hook tidak boleh memanggil hook lain di dalamnya", "Justru sebaliknya! Itulah gunanya. Custom hook boleh dan biasanya memanggil hook bawaan React."],
      ["Namanya harus diawali dengan kata `use`", "Betul. Aturan wajib: nama custom hook dimulai `use`. Ini memberi tahu React dan linter bahwa ini adalah hook."],
    ],
  }, {
    title: "Custom hook rules",
    prompt: "Which statement about custom hooks is correct?",
    hint: "There is one mandatory rule for custom hooks.",
    options: [
      ["Custom hooks must accept a component as a parameter", "Custom hooks are just plain functions. They don't have to accept a component."],
      ["Custom hooks must return an array like useState", "Custom hooks can return anything: objects, arrays, single values, or even nothing."],
      ["Custom hooks cannot call other hooks inside them", "It's the opposite! That's the whole point. Custom hooks can and usually do call built-in React hooks."],
      ["The name must start with the word `use`", "Right. Mandatory rule: a custom hook name starts with `use`. This tells React and the linter it's a hook."],
    ],
  }),
  blank("react-custom-hook-02", "function [[0]](key, initialValue) {\n  const [nilai, setNilai] = useState(() => {\n    const tersimpan = localStorage.getItem([[1]]);\n    return tersimpan ? JSON.parse(tersimpan) : initialValue;\n  });\n  // ...\n}", [["useLocalStorage"], ["key"]], {
    title: "Skeleton useLocalStorage",
    prompt: "Lengkapi nama fungsi dan parameter yang digunakan untuk membaca dari localStorage saat inisialisasi.",
    hint: "Nama hook dimulai `use`. Key adalah kunci untuk localStorage.getItem.",
    explain: "`useLocalStorage(key, initialValue)` membaca nilai tersimpan di key itu, atau kembali ke initialValue jika belum ada.",
  }, {
    title: "useLocalStorage skeleton",
    prompt: "Complete the function name and parameter used to read from localStorage during initialization.",
    hint: "Hook names start with `use`. Key is the key for localStorage.getItem.",
    explain: "`useLocalStorage(key, initialValue)` reads the stored value at that key, or falls back to initialValue if there isn't one.",
  }),
  quiz("react-custom-hook-03", 1, {
    title: "State custom hook",
    prompt: "Dua komponen memanggil custom hook `useCounter()` yang sama. Apa yang terjadi pada state mereka?",
    hint: "Hook memanggil useState di dalamnya.",
    options: [
      ["Mereka berbagi satu state yang sama", "State custom hook tidak di-share. Setiap pemanggilan hook membuat instance state tersendiri."],
      ["Masing-masing punya state sendiri yang independen", "Betul. Setiap komponen memanggil useCounter dan mendapat instance useState-nya sendiri."],
      ["State hanya ada di komponen yang pertama memanggil", "Semua komponen yang memanggil hook mendapat state mereka sendiri."],
      ["Error: hook tidak bisa dipanggil dari dua komponen", "Hook bisa dipanggil dari komponen mana saja selama mengikuti aturan hook."],
    ],
  }, {
    title: "Custom hook state",
    prompt: "Two components call the same `useCounter()` custom hook. What happens to their state?",
    hint: "The hook calls useState inside.",
    options: [
      ["They share the same single state", "Custom hook state isn't shared. Each hook call creates its own state instance."],
      ["Each has its own independent state", "Right. Each component calls useCounter and gets its own useState instance."],
      ["State only exists in the first component to call it", "All components that call the hook get their own state."],
      ["Error: a hook can't be called from two components", "Hooks can be called from any component as long as the rules of hooks are followed."],
    ],
  }),

  // 08 Context API
  quiz("react-context-01", 0, {
    title: "Masalah prop drilling",
    prompt: "Apa yang dimaksud dengan prop drilling?",
    hint: "Drilling = mengebor melewati lapisan.",
    options: [
      ["Mengoper props melewati banyak komponen perantara yang sebenarnya tidak membutuhkan data itu", "Betul. Data dioper dari induk ke anak ke cucu hanya supaya komponen paling dalam bisa mendapatkannya."],
      ["Meneruskan props dengan tipe yang salah ke komponen", "Itu type error, bukan prop drilling."],
      ["Memanggil terlalu banyak props dalam satu komponen", "Banyak props itu memang bisa jadi masalah, tapi istilahnya bukan prop drilling."],
      ["Props yang tidak digunakan oleh komponen yang menerimanya", "Ini mirip, tapi prop drilling lebih spesifik tentang melewatkan data melewati lapisan yang tidak butuh."],
    ],
  }, {
    title: "Prop drilling problem",
    prompt: "What does prop drilling mean?",
    hint: "Drilling = boring through layers.",
    options: [
      ["Passing props through many intermediate components that don't actually need the data", "Right. Data is passed from parent to child to grandchild just so the deepest component can get it."],
      ["Passing props of the wrong type to a component", "That's a type error, not prop drilling."],
      ["Calling too many props in a single component", "Too many props can be a problem, but that's not called prop drilling."],
      ["Props that aren't used by the component that receives them", "This is similar, but prop drilling is specifically about passing data through layers that don't need it."],
    ],
  }),
  blank("react-context-02", "const TemaContext = [[0]](\"terang\");\n\nfunction TemaProvider({ children }) {\n  const [tema, setTema] = useState(\"terang\");\n  return (\n    <TemaContext.[[1]] value={{ tema, setTema }}>\n      {children}\n    </TemaContext.[[2]]>\n  );\n}", [["createContext"], ["Provider"], ["Provider"]], {
    title: "Membuat dan menggunakan Context",
    prompt: "Lengkapi kode untuk membuat ThemeContext dan menyediakan nilainya lewat Provider.",
    hint: "Buat context dengan `createContext`. Gunakan `.Provider` untuk menyediakan nilai.",
    explain: "`createContext(nilaiDefault)` membuat saluran. `.Provider` menyiarkan nilai ke semua consumer di bawahnya.",
  }, {
    title: "Creating and using Context",
    prompt: "Complete the code to create ThemeContext and provide its value through a Provider.",
    hint: "Create context with `createContext`. Use `.Provider` to provide the value.",
    explain: "`createContext(defaultValue)` creates the channel. `.Provider` broadcasts the value to all consumers below it.",
  }),
  quiz("react-context-03", 3, {
    title: "useContext untuk apa?",
    prompt: "Apa fungsi `useContext(MyContext)` di dalam komponen?",
    hint: "Seperti 'mendengarkan' siaran context.",
    options: [
      ["Membuat context baru", "Context dibuat dengan `createContext`. `useContext` hanya membacanya."],
      ["Memperbarui nilai context", "Memperbarui context dilakukan lewat setter yang disediakan oleh Provider, bukan langsung dengan `useContext`."],
      ["Mendaftarkan komponen sebagai Provider", "Provider adalah komponen yang membungkus pohon. `useContext` untuk consumer."],
      ["Membaca nilai context saat ini yang disediakan oleh Provider terdekat", "Betul. `useContext` mengambil nilai dari Provider terdekat di atasnya."],
    ],
  }, {
    title: "What is useContext for?",
    prompt: "What does `useContext(MyContext)` do inside a component?",
    hint: "Like 'tuning in' to a context broadcast.",
    options: [
      ["Creates a new context", "Context is created with `createContext`. `useContext` only reads it."],
      ["Updates the context value", "Updating context is done through a setter provided by the Provider, not directly with `useContext`."],
      ["Registers the component as a Provider", "The Provider is a wrapper component. `useContext` is for consumers."],
      ["Reads the current context value provided by the nearest Provider above", "Right. `useContext` picks up the value from the nearest Provider above it."],
    ],
  }),

  // 08 Zustand
  quiz("react-zustand-01", 2, {
    title: "Selector Zustand",
    prompt: "Komponen `A` memakai `useStore((state) => state.nama)`. Komponen `B` memakai `useStore((state) => state.harga)`. Hanya `harga` yang berubah. Komponen mana yang render ulang?",
    hint: "Selector memilih bagian state yang dilanggani.",
    options: [
      ["Hanya komponen A", "A berlangganan `nama` yang tidak berubah."],
      ["Kedua komponen A dan B", "Selector memastikan hanya komponen yang berlangganan bagian yang berubah yang render ulang."],
      ["Hanya komponen B", "Betul. B berlangganan `harga` yang berubah. A berlangganan `nama` yang tidak berubah, jadi A tidak render ulang."],
      ["Tidak ada yang render ulang karena Zustand tidak memicu render", "Zustand memicu render, tapi hanya pada subscriber yang terpengaruh."],
    ],
  }, {
    title: "Zustand selectors",
    prompt: "Component `A` uses `useStore((state) => state.name)`. Component `B` uses `useStore((state) => state.price)`. Only `price` changes. Which component re-renders?",
    hint: "A selector picks the slice of state that a component subscribes to.",
    options: [
      ["Only component A", "A subscribes to `name` which hasn't changed."],
      ["Both components A and B", "Selectors ensure only components subscribed to the changed slice re-render."],
      ["Only component B", "Right. B subscribes to `price` which changed. A subscribes to `name` which didn't, so A doesn't re-render."],
      ["Neither, because Zustand doesn't trigger re-renders", "Zustand does trigger re-renders, but only for affected subscribers."],
    ],
  }),
  blank("react-zustand-02", "const useStore = [[0]]((set) => ({\n  count: 0,\n  tambah: () => [[1]]((state) => ({ count: state.count + 1 })),\n}));", [["create"], ["set"]], {
    title: "Membuat Zustand store",
    prompt: "Lengkapi kode untuk membuat Zustand store dengan state `count` dan action `tambah`.",
    hint: "`create` dari zustand. `set` adalah fungsi untuk memperbarui state.",
    explain: "`create((set) => (...))` mendefinisikan store. `set(fn)` menerima fungsi yang menerima state lama dan mengembalikan perubahan.",
  }, {
    title: "Creating a Zustand store",
    prompt: "Complete the code to create a Zustand store with a `count` state and a `tambah` action.",
    hint: "`create` from zustand. `set` is the function to update state.",
    explain: "`create((set) => (...))` defines the store. `set(fn)` takes a function that receives the old state and returns changes.",
  }),
  quiz("react-zustand-03", 1, {
    title: "Zustand vs Context",
    prompt: "Kapan sebaiknya memilih Zustand daripada Context API?",
    hint: "Pikirkan tentang frekuensi perubahan dan performa render.",
    options: [
      ["Selalu, karena Zustand lebih baik dari Context", "Tidak ada yang selalu lebih baik. Context cukup untuk banyak kasus sederhana."],
      ["Saat state sering berubah dan banyak komponen tidak terkait yang masing-masing butuh bagian berbeda dari state itu", "Betul. Zustand dengan selector mencegah render ulang yang tidak perlu saat hanya sebagian state yang berubah."],
      ["Hanya untuk state dengan lebih dari 10 properti", "Jumlah properti bukan penentu utama. Frekuensi perubahan dan kebutuhan selector lebih penting."],
      ["Hanya kalau datanya perlu disimpan ke database", "Baik Zustand maupun Context tidak langsung menyimpan ke database."],
    ],
  }, {
    title: "Zustand vs Context",
    prompt: "When should you choose Zustand over Context API?",
    hint: "Think about change frequency and render performance.",
    options: [
      ["Always, because Zustand is always better than Context", "Neither is always better. Context is fine for many simple cases."],
      ["When state changes often and many unrelated components each need different slices of that state", "Right. Zustand with selectors prevents unnecessary re-renders when only part of the state changes."],
      ["Only for state with more than 10 properties", "The number of properties isn't the main deciding factor. Change frequency and selector needs matter more."],
      ["Only if the data needs to be saved to a database", "Neither Zustand nor Context directly saves to a database."],
    ],
  }),

  // 09 React Router
  quiz("react-router-01", 1, {
    title: "Link vs a href",
    prompt: "Kenapa harus pakai `<Link to>` daripada `<a href>` untuk navigasi antar halaman di React Router?",
    hint: "Pikirkan apa yang terjadi pada state React saat halaman di-reload.",
    options: [
      ["`<Link>` lebih cepat diketik daripada `<a href>`", "Panjang kode bukan alasannya."],
      ["`<a href>` me-reload seluruh halaman dan menghancurkan state React, sedangkan `<Link>` hanya mengubah URL", "Betul. `<Link>` membuat navigasi tanpa reload, mempertahankan state aplikasi."],
      ["`<a href>` tidak bisa digunakan di dalam JSX", "`<a href>` bisa dipakai di JSX, tapi akan me-reload halaman."],
      ["`<Link>` lebih aksesibel dari `<a href>`", "Keduanya menghasilkan elemen `<a>` di DOM dan memiliki aksesibilitas yang sama."],
    ],
  }, {
    title: "Link vs a href",
    prompt: "Why use `<Link to>` instead of `<a href>` for navigation between pages in React Router?",
    hint: "Think about what happens to React state when a page reloads.",
    options: [
      ["`<Link>` is faster to type than `<a href>`", "Code length isn't the reason."],
      ["`<a href>` reloads the whole page and destroys React state, while `<Link>` only changes the URL", "Right. `<Link>` enables reload-free navigation, preserving the app state."],
      ["`<a href>` can't be used in JSX", "`<a href>` can be used in JSX, but it will reload the page."],
      ["`<Link>` is more accessible than `<a href>`", "Both produce an `<a>` element in the DOM with the same accessibility."],
    ],
  }),
  blank("react-router-02", "import { Routes, [[0]] } from \"react-router-dom\";\n\nfunction App() {\n  return (\n    <Routes>\n      <[[1]] path=\"/\" element={<Beranda />} />\n      <[[2]] path=\"/tentang\" element={<Tentang />} />\n      <[[3]] path=\"*\" element={<TidakDitemukan />} />\n    </Routes>\n  );\n}", [["Route"], ["Route"], ["Route"], ["Route"]], {
    title: "Mendefinisikan routes",
    prompt: "Lengkapi kode dengan komponen yang mendefinisikan setiap halaman berdasarkan path URL.",
    hint: "`Routes` adalah wadahnya, `Route` mendefinisikan setiap path dan komponen-nya.",
    explain: "`<Route path='/' element={<Komponen />} />` menghubungkan URL dengan komponen yang ditampilkan.",
  }, {
    title: "Defining routes",
    prompt: "Complete the code with the component that defines each page based on the URL path.",
    hint: "`Routes` is the container, `Route` defines each path and its component.",
    explain: "`<Route path='/' element={<Component />} />` connects a URL to the component that is displayed.",
  }),
  quiz("react-router-03", 3, {
    title: "useNavigate untuk apa?",
    prompt: "Kapan sebaiknya menggunakan `useNavigate` daripada `<Link>`?",
    hint: "Link untuk navigasi yang kelihatan di UI. useNavigate untuk navigasi dari kode.",
    options: [
      ["Untuk membuat link di dalam teks paragraf", "Link di dalam teks lebih cocok menggunakan komponen `<Link>`."],
      ["Untuk membuat menu navigasi di navbar", "Navbar yang terlihat lebih cocok menggunakan `<NavLink>` atau `<Link>`."],
      ["Sebagai pengganti semua `<Link>` untuk performa lebih baik", "`<Link>` lebih cocok untuk navigasi yang terlihat. `useNavigate` untuk navigasi programatik."],
      ["Setelah aksi berhasil, seperti login atau submit form, untuk memindahkan pengguna ke halaman berikutnya", "Betul. `navigate('/dasbor')` dipanggil dari kode setelah proses selesai, bukan dari klik tombol di UI."],
    ],
  }, {
    title: "What is useNavigate for?",
    prompt: "When should you use `useNavigate` instead of `<Link>`?",
    hint: "Link is for visible navigation in the UI. useNavigate is for navigation from code.",
    options: [
      ["To create links inside paragraph text", "Links inside text are better suited to the `<Link>` component."],
      ["To build a navigation menu in a navbar", "A visible navbar is better suited to `<NavLink>` or `<Link>`."],
      ["As a replacement for all `<Link>` for better performance", "`<Link>` is better for visible navigation. `useNavigate` is for programmatic navigation."],
      ["After a successful action, like login or form submit, to move the user to the next page", "Right. `navigate('/dashboard')` is called from code after a process finishes, not from a button click in the UI."],
    ],
  }),

  // 09 params/nested
  quiz("react-params-01", 2, {
    title: "useParams",
    prompt: "URL saat ini adalah `/produk/42`. Route didefinisikan sebagai `/produk/:id`. Apa yang dikembalikan `useParams()`?",
    hint: "Parameter URL diambil dari bagian yang cocok dengan `:nama`.",
    options: [
      ["`{ path: '/produk/42' }`", "useParams tidak mengembalikan path lengkap."],
      ["`{ produk: '42' }`", "Nama parameternya adalah `id`, bukan `produk`."],
      ["`{ id: '42' }`", "Betul. `:id` di path cocok dengan `42` di URL, dikembalikan sebagai string."],
      ["`{ id: 42 }`", "Nilai dari useParams selalu string, bukan angka. Konversi dengan `Number(id)` kalau butuh angka."],
    ],
  }, {
    title: "useParams",
    prompt: "The current URL is `/products/42`. The route is defined as `/products/:id`. What does `useParams()` return?",
    hint: "URL parameters are taken from the part that matches `:name`.",
    options: [
      ["`{ path: '/products/42' }`", "useParams doesn't return the full path."],
      ["`{ products: '42' }`", "The parameter name is `id`, not `products`."],
      ["`{ id: '42' }`", "Right. `:id` in the path matches `42` in the URL, returned as a string."],
      ["`{ id: 42 }`", "Values from useParams are always strings, not numbers. Convert with `Number(id)` if you need a number."],
    ],
  }),
  blank("react-params-02", "function App() {\n  return (\n    <Routes>\n      <Route path=\"/dasbor\" element={<LayoutDasbor />}>\n        <Route [[0]] element={<Ringkasan />} />\n        <Route path=\"produk\" element={<Produk />} />\n      </Route>\n    </Routes>\n  );\n}", [["index"]], {
    title: "Route index",
    prompt: "Lengkapi kode supaya URL `/dasbor` persis menampilkan komponen `Ringkasan` sebagai konten default.",
    hint: "`index` berarti route default untuk path induk.",
    explain: "`<Route index element={<Ringkasan />} />` adalah rute default saat URL persis `/dasbor`, sebelum ada sub-path.",
  }, {
    title: "Index route",
    prompt: "Complete the code so that the URL `/dasbor` exactly shows the `Ringkasan` component as the default content.",
    hint: "`index` means the default route for the parent path.",
    explain: "`<Route index element={<Ringkasan />} />` is the default route when the URL is exactly `/dasbor`, before any sub-path.",
  }),
  quiz("react-params-03", 0, {
    title: "Outlet",
    prompt: "Apa fungsi `<Outlet />` di dalam komponen layout?",
    hint: "Outlet = lubang/soket tempat sesuatu dipasang.",
    options: [
      ["Menampilkan komponen sub-halaman yang cocok dengan URL saat ini", "Betul. Outlet adalah 'slot' tempat sub-halaman tampil. Layout tetap ada, hanya konten yang berganti."],
      ["Memuat data dari API secara otomatis", "Outlet tidak ada hubungannya dengan pengambilan data."],
      ["Meneruskan props dari komponen induk ke anak", "Outlet bukan untuk meneruskan props, tapi untuk menempatkan sub-halaman."],
      ["Membuat komponen lazy load secara otomatis", "Lazy loading dilakukan dengan `React.lazy`, bukan Outlet."],
    ],
  }, {
    title: "Outlet",
    prompt: "What does `<Outlet />` do inside a layout component?",
    hint: "Outlet = a slot where something is plugged in.",
    options: [
      ["Shows the sub-page component that matches the current URL", "Right. Outlet is the 'slot' where the sub-page appears. The layout stays in place; only the content changes."],
      ["Automatically loads data from an API", "Outlet has nothing to do with data fetching."],
      ["Passes props from a parent component to a child", "Outlet isn't for passing props; it's for placing sub-pages."],
      ["Automatically lazy loads components", "Lazy loading is done with `React.lazy`, not Outlet."],
    ],
  }),

  // 10 CSS Modules
  quiz("react-css-modules-01", 2, {
    title: "Mengapa CSS Modules?",
    prompt: "Apa masalah utama yang diselesaikan CSS Modules?",
    hint: "Pikirkan tentang nama class di file CSS yang berbeda.",
    options: [
      ["CSS Modules membuat file CSS lebih kecil dan cepat dimuat", "CSS Modules tidak mengompresi atau mengoptimasi ukuran file."],
      ["CSS Modules mencegah JavaScript mengubah style secara langsung", "Itu bukan masalah yang diselesaikan CSS Modules."],
      ["Konflik nama class antara komponen berbeda yang punya class dengan nama yang sama", "Betul. Dua komponen bisa punya class `.judul` tanpa saling menimpa karena namanya diacak per file."],
      ["CSS Modules memungkinkan penulisan CSS tanpa file terpisah", "CSS Modules tetap membutuhkan file `.module.css` terpisah."],
    ],
  }, {
    title: "Why CSS Modules?",
    prompt: "What main problem does CSS Modules solve?",
    hint: "Think about class names in different CSS files.",
    options: [
      ["CSS Modules makes CSS files smaller and faster to load", "CSS Modules doesn't compress or optimize file size."],
      ["CSS Modules prevents JavaScript from changing styles directly", "That's not the problem CSS Modules solves."],
      ["Class name conflicts between different components that have classes with the same name", "Right. Two components can have a `.title` class without overriding each other because the names are randomized per file."],
      ["CSS Modules allows writing CSS without a separate file", "CSS Modules still requires a separate `.module.css` file."],
    ],
  }),
  blank("react-css-modules-02", "import [[0]] from \"./Kartu.module.css\";\n\nfunction Kartu() {\n  return <div [[1]]={[[2]].kartu}>Isi</div>;\n}", [["styles"], ["className"], ["styles"]], {
    title: "Import dan pakai CSS Modules",
    prompt: "Lengkapi kode untuk mengimport CSS Module dan menggunakannya di komponen.",
    hint: "Import sebagai objek (nama bebas, biasanya `styles`). Di JSX pakai `className`, bukan `class`.",
    explain: "CSS Module diimport sebagai objek. `styles.kartu` mengakses class `.kartu` yang sudah di-scope.",
  }, {
    title: "Import and use CSS Modules",
    prompt: "Complete the code to import a CSS Module and use it in a component.",
    hint: "Import as an object (any name, usually `styles`). In JSX use `className`, not `class`.",
    explain: "A CSS Module is imported as an object. `styles.kartu` accesses the scoped `.kartu` class.",
  }),
  quiz("react-css-modules-03", 3, {
    title: "Class kondisional",
    prompt: "Mana cara yang paling rapi untuk menggabungkan beberapa class CSS Module secara kondisional?",
    hint: "Ada library khusus untuk ini.",
    options: [
      ["`className={styles.a + ' ' + styles.b}`", "Bekerja tapi bisa meninggalkan spasi ekstra jika salah satu kondisi false."],
      ["`className={[styles.a, styles.b].join(' ')}`", "Ini bisa bekerja tapi tidak elegan untuk kondisi yang kompleks."],
      ["`className={`${styles.a} ${kondisi && styles.b}`}`", "Template literal bisa menghasilkan string `'class undefined'` jika kondisi false."],
      ["`className={clsx(styles.a, kondisi && styles.b)}`", "Betul. Library `clsx` atau `cn` menangani kondisi dengan bersih, mengabaikan nilai falsy."],
    ],
  }, {
    title: "Conditional classes",
    prompt: "Which is the cleanest way to combine multiple CSS Module classes conditionally?",
    hint: "There's a dedicated library for this.",
    options: [
      ["`className={styles.a + ' ' + styles.b}`", "Works but can leave extra spaces if one condition is false."],
      ["`className={[styles.a, styles.b].join(' ')}`", "This can work but isn't elegant for complex conditions."],
      ["`` className={`${styles.a} ${condition && styles.b}`} ``", "Template literals can produce the string `'class undefined'` if the condition is false."],
      ["`className={clsx(styles.a, condition && styles.b)}`", "Right. The `clsx` or `cn` library handles conditions cleanly, ignoring falsy values."],
    ],
  }),

  // 10 Tailwind React
  quiz("react-tailwind-01", 1, {
    title: "Class dinamis di Tailwind",
    prompt: "Mana cara yang benar untuk menerapkan class Tailwind secara kondisional?",
    hint: "Tailwind melakukan scan teks statis.",
    options: [
      ["`className={'text-' + warna + '-500'}`", "Tailwind tidak bisa menemukan class yang dibentuk dari potongan string saat build."],
      ["`className={kondisi ? 'text-red-500' : 'text-green-500'}`", "Betul. Nama class lengkap selalu ada di kode, Tailwind bisa menemukannya saat scan."],
      ["`style={{ color: warna }}`", "Ini inline style, bukan Tailwind utility class."],
      ["`className={`text-${warna}`}`", "Sama seperti pilihan pertama: nama class tidak lengkap saat scan build."],
    ],
  }, {
    title: "Dynamic classes in Tailwind",
    prompt: "Which is the correct way to conditionally apply a Tailwind class?",
    hint: "Tailwind scans for static text.",
    options: [
      ["`className={'text-' + color + '-500'}`", "Tailwind can't find classes built from string pieces at build time."],
      ["`className={condition ? 'text-red-500' : 'text-green-500'}`", "Right. The full class name is always present in the code, so Tailwind can find it during scanning."],
      ["`style={{ color: color }}`", "This is inline style, not a Tailwind utility class."],
      ["`` className={`text-${color}`} ``", "Same as the first option: class names are incomplete when scanned at build time."],
    ],
  }),
  blank("react-tailwind-02", "import { clsx } from \"clsx\";\n\nfunction Tombol({ aktif, disabled }) {\n  return (\n    <button\n      className={[[0]](\n        \"px-4 py-2 rounded\",\n        aktif && \"bg-blue-600 text-white\",\n        disabled && \"opacity-50\"\n      )}\n    />\n  );\n}", [["clsx"]], {
    title: "clsx untuk class kondisional",
    prompt: "Lengkapi kode dengan fungsi yang menggabungkan class Tailwind secara kondisional dengan bersih.",
    hint: "Library `clsx` mengabaikan nilai falsy saat menggabungkan class.",
    explain: "`clsx(...)` menerima string dan kondisi, mengabaikan `false`, `null`, `undefined`, menghasilkan string class yang bersih.",
  }, {
    title: "clsx for conditional classes",
    prompt: "Complete the code with the function that cleanly combines Tailwind classes conditionally.",
    hint: "The `clsx` library ignores falsy values when combining classes.",
    explain: "`clsx(...)` accepts strings and conditions, ignores `false`, `null`, `undefined`, and produces a clean class string.",
  }),
  quiz("react-tailwind-03", 0, {
    title: "className vs class",
    prompt: "Di React JSX, mana yang benar untuk menerapkan class CSS?",
    hint: "`class` adalah kata kunci JavaScript.",
    options: [
      ["`className=\"bg-blue-500\"`", "Betul. Di JSX pakai `className` karena `class` adalah kata kunci yang sudah digunakan JavaScript."],
      ["`class=\"bg-blue-500\"`", "Di JSX, `class` menyebabkan warning karena `class` adalah kata kunci JavaScript (untuk mendefinisikan class)."],
      ["`classList=\"bg-blue-500\"`", "Tidak ada atribut `classList` di HTML atau JSX."],
      ["`cssClass=\"bg-blue-500\"`", "Tidak ada atribut `cssClass` di HTML atau JSX."],
    ],
  }, {
    title: "className vs class",
    prompt: "In React JSX, which is correct for applying a CSS class?",
    hint: "`class` is a JavaScript keyword.",
    options: [
      ["`className=\"bg-blue-500\"`", "Right. In JSX use `className` because `class` is a keyword already used by JavaScript."],
      ["`class=\"bg-blue-500\"`", "In JSX, `class` causes a warning because `class` is a JavaScript keyword (for defining classes)."],
      ["`classList=\"bg-blue-500\"`", "There's no `classList` attribute in HTML or JSX."],
      ["`cssClass=\"bg-blue-500\"`", "There's no `cssClass` attribute in HTML or JSX."],
    ],
  }),

  // 11 lazy loading
  quiz("react-lazy-01", 1, {
    title: "React.lazy untuk apa?",
    prompt: "Apa yang terjadi saat kamu membungkus import dengan `React.lazy(() => import('./Komponen'))`?",
    hint: "Lazy = malas, dimuat saat dibutuhkan.",
    options: [
      ["Komponen diunduh di latar belakang sebelum dibutuhkan", "Lazy loading justru menunda pengunduhan sampai komponen perlu ditampilkan."],
      ["Kode komponen tidak dimasukkan ke bundle utama; ia diunduh secara terpisah saat pertama kali dirender", "Betul. Ini code splitting: bundle utama lebih kecil, komponen diunduh on-demand."],
      ["Komponen dirender di server dan dikirim sebagai HTML", "Itu server-side rendering, bukan lazy loading."],
      ["Komponen dikache selamanya dan tidak pernah diunduh ulang", "Komponen lazy di-cache oleh browser seperti file JS biasa."],
    ],
  }, {
    title: "What is React.lazy for?",
    prompt: "What happens when you wrap an import with `React.lazy(() => import('./Component'))`?",
    hint: "Lazy = loaded when needed.",
    options: [
      ["The component is downloaded in the background before it's needed", "Lazy loading delays the download until the component needs to be shown."],
      ["The component's code is not included in the main bundle; it is downloaded separately the first time it renders", "Right. This is code splitting: the main bundle is smaller, and the component is downloaded on demand."],
      ["The component is rendered on the server and sent as HTML", "That's server-side rendering, not lazy loading."],
      ["The component is cached forever and never re-downloaded", "Lazy components are cached by the browser like any other JS file."],
    ],
  }),
  blank("react-lazy-02", "const HalamanAdmin = [[0]](() => [[1]](\"./pages/HalamanAdmin\"));\n\nfunction App() {\n  return (\n    <[[2]] fallback={<p>Memuat...</p>}>\n      <HalamanAdmin />\n    </[[3]]>\n  );\n}", [["lazy"], ["import"], ["Suspense"], ["Suspense"]], {
    title: "Lazy loading dengan Suspense",
    prompt: "Lengkapi kode untuk memuat HalamanAdmin secara lazy dan menampilkan teks loading saat diunduh.",
    hint: "`lazy` membungkus dynamic import. `Suspense` menampilkan fallback.",
    explain: "`lazy(() => import('./halaman'))` membagi kode. `<Suspense fallback={...}>` menampilkan loading sementara.",
  }, {
    title: "Lazy loading with Suspense",
    prompt: "Complete the code to lazy-load HalamanAdmin and show a loading text while it downloads.",
    hint: "`lazy` wraps the dynamic import. `Suspense` shows the fallback.",
    explain: "`lazy(() => import('./page'))` splits the code. `<Suspense fallback={...}>` shows the loading state meanwhile.",
  }),
  quiz("react-lazy-03", 0, {
    title: "React.memo kapan?",
    prompt: "Kapan `React.memo` paling efektif?",
    hint: "memo melakukan perbandingan props.",
    options: [
      ["Komponen anak yang sering menerima props yang sama meski induknya render ulang", "Betul. memo mencegah render ulang yang tidak perlu saat props tidak berubah."],
      ["Komponen yang selalu menerima props berbeda setiap render", "memo akan selalu gagal perbandingannya dan merender ulang. Tidak ada manfaatnya."],
      ["Semua komponen dalam aplikasi untuk performa maksimal", "Terlalu banyak memo justru bisa membebani. Pakai hanya di tempat yang dibutuhkan."],
      ["Komponen yang tidak menerima props sama sekali", "Kalau tidak ada props, tidak ada yang dibandingkan. memo tidak diperlukan."],
    ],
  }, {
    title: "When is React.memo effective?",
    prompt: "When is `React.memo` most effective?",
    hint: "memo does a prop comparison.",
    options: [
      ["Child components that often receive the same props even when the parent re-renders", "Right. memo prevents unnecessary re-renders when props haven't changed."],
      ["Components that always receive different props on every render", "memo will always fail its comparison and re-render. No benefit."],
      ["All components in the app for maximum performance", "Too much memo can actually add overhead. Use it only where needed."],
      ["Components that receive no props at all", "With no props, there's nothing to compare. memo isn't needed."],
    ],
  }),

  // 11 error boundary
  quiz("react-error-boundary-01", 2, {
    title: "Error Boundary untuk apa?",
    prompt: "Apa yang terjadi kalau ada Error Boundary yang membungkus komponen yang error?",
    hint: "Seperti sekering listrik.",
    options: [
      ["Aplikasi tetap crash tapi Error Boundary menyimpan log error-nya", "Error Boundary mencegah crash total, bukan hanya menyimpan log."],
      ["Error otomatis diperbaiki dan komponen dicoba render ulang", "Error Boundary tidak memperbaiki error. Ia menampilkan fallback UI."],
      ["Hanya area yang dibungkus Error Boundary yang menampilkan fallback; bagian lain aplikasi tetap berjalan normal", "Betul. Error terisolasi di dalam boundary. Komponen di luar tetap berfungsi."],
      ["Browser secara otomatis me-refresh halaman", "Error Boundary tidak me-refresh halaman."],
    ],
  }, {
    title: "What is Error Boundary for?",
    prompt: "What happens when an Error Boundary wraps a component that throws an error?",
    hint: "Like a circuit breaker.",
    options: [
      ["The app still crashes but the Error Boundary saves the error log", "An Error Boundary prevents the total crash, not just saves the log."],
      ["The error is automatically fixed and the component is re-rendered", "An Error Boundary doesn't fix errors. It shows a fallback UI."],
      ["Only the area wrapped by the Error Boundary shows the fallback; the rest of the app keeps running normally", "Right. The error is isolated inside the boundary. Components outside it still work."],
      ["The browser automatically refreshes the page", "An Error Boundary doesn't refresh the page."],
    ],
  }),
  blank("react-error-boundary-02", "class ErrorBoundary extends Component {\n  constructor(props) {\n    super(props);\n    this.state = { [[0]]: false };\n  }\n\n  static [[1]](error) {\n    return { [[2]]: true };\n  }\n\n  render() {\n    if (this.state.[[3]]) return <p>Terjadi kesalahan.</p>;\n    return this.props.children;\n  }\n}", [["adaError"], ["getDerivedStateFromError"], ["adaError"], ["adaError"]], {
    title: "Anatomi Error Boundary",
    prompt: "Lengkapi state flag dan lifecycle method yang menangkap error di Error Boundary.",
    hint: "State flag untuk mendeteksi ada/tidaknya error. Method static untuk menangkap error dan mengubah state.",
    explain: "`getDerivedStateFromError` dipanggil saat ada error di komponen anak. Ia mengembalikan state baru untuk memperbarui UI.",
  }, {
    title: "Error Boundary anatomy",
    prompt: "Complete the state flag and lifecycle method that catches errors in an Error Boundary.",
    hint: "A state flag to detect errors. A static method to catch the error and update state.",
    explain: "`getDerivedStateFromError` is called when a child component throws an error. It returns new state to update the UI.",
  }),
  quiz("react-error-boundary-03", 3, {
    title: "Suspense fallback",
    prompt: "Kapan konten di dalam `fallback` pada `<Suspense>` ditampilkan?",
    hint: "Suspense menunggu sesuatu selesai.",
    options: [
      ["Saat terjadi error di komponen anak", "Error ditangani oleh Error Boundary, bukan Suspense."],
      ["Saat komponen anak tidak menerima props yang diperlukan", "Suspense tidak memeriksa kelengkapan props."],
      ["Setelah komponen selesai dimuat", "Fallback tampil SEBELUM komponen selesai, bukan sesudahnya."],
      ["Saat komponen lazy sedang diunduh atau data async sedang dimuat", "Betul. Fallback tampil selama komponen lazy atau data masih dalam proses."],
    ],
  }, {
    title: "Suspense fallback",
    prompt: "When is the content in the `fallback` prop of `<Suspense>` shown?",
    hint: "Suspense waits for something to finish.",
    options: [
      ["When an error occurs in a child component", "Errors are handled by Error Boundary, not Suspense."],
      ["When a child component doesn't receive the required props", "Suspense doesn't check for missing props."],
      ["After the component finishes loading", "The fallback shows BEFORE the component is done, not after."],
      ["While a lazy component is downloading or async data is loading", "Right. The fallback shows while a lazy component or data is still in progress."],
    ],
  }),

  // 12 TS props
  quiz("react-ts-props-01", 1, {
    title: "Interface untuk props",
    prompt: "Mana cara yang paling umum untuk mendefinisikan tipe props di komponen React TypeScript?",
    hint: "Ada beberapa cara, tapi ada satu yang paling standar.",
    options: [
      ["`type Props = { nama: string }`", "Ini valid, tapi `interface` lebih umum untuk mendefinisikan props dan lebih mudah di-extend."],
      ["`interface KartuProps { nama: string }`", "Betul. `interface` adalah cara yang paling umum dan direkomendasikan untuk mendefinisikan tipe props."],
      ["`function Kartu(nama: string)`", "Ini mendefinisikan parameter langsung, bukan dengan destructuring. Sulit untuk props yang banyak."],
      ["`const Kartu: React.FC = ({ nama }) => ...`", "`React.FC` sudah tidak direkomendasikan karena menyembunyikan tipe return dan props children."],
    ],
  }, {
    title: "Interface for props",
    prompt: "What is the most common way to define prop types in a React TypeScript component?",
    hint: "There are several ways, but one is the most standard.",
    options: [
      ["`type Props = { name: string }`", "This is valid, but `interface` is more common for defining props and easier to extend."],
      ["`interface CardProps { name: string }`", "Right. `interface` is the most common and recommended way to define prop types."],
      ["`function Card(name: string)`", "This defines parameters directly, not with destructuring. Hard to manage for many props."],
      ["`const Card: React.FC = ({ name }) => ...`", "`React.FC` is no longer recommended because it hides the return type and children props."],
    ],
  }),
  blank("react-ts-props-02", "interface ProdukProps {\n  nama: string;\n  harga: number;\n  diskon[[0]]: number;\n  children: React.[[1]];\n}\n\nfunction Produk({ nama, harga, diskon = 0, children }: ProdukProps) {", [["?"], ["ReactNode"]], {
    title: "Props opsional dan children",
    prompt: "Lengkapi interface dengan tanda props opsional dan tipe yang tepat untuk children.",
    hint: "Tanda `?` untuk props opsional. `React.ReactNode` untuk children yang bisa berisi apa pun.",
    explain: "`diskon?` berarti props bisa tidak diberikan. `React.ReactNode` mencakup semua yang bisa dirender: string, JSX, array, null.",
  }, {
    title: "Optional props and children",
    prompt: "Complete the interface with the optional prop marker and the correct type for children.",
    hint: "The `?` mark for optional props. `React.ReactNode` for children that can hold anything.",
    explain: "`diskon?` means the prop can be omitted. `React.ReactNode` covers everything that can be rendered: strings, JSX, arrays, null.",
  }),
  quiz("react-ts-props-03", 2, {
    title: "useState dengan tipe null",
    prompt: "Mana deklarasi state yang benar untuk menyimpan pengguna yang bisa null saat belum login?",
    hint: "TypeScript butuh tahu bahwa nilai bisa null.",
    options: [
      ["`const [user, setUser] = useState(null)`", "TypeScript menyimpulkan tipe sebagai `null`, sehingga `setUser(dataUser)` akan error karena tipenya sudah terkunci ke null."],
      ["`const [user, setUser] = useState<User>(null)`", "Ini error karena `null` tidak sesuai dengan tipe `User`."],
      ["`const [user, setUser] = useState<User | null>(null)`", "Betul. `User | null` berarti nilai bisa berupa objek User atau null. Sangat tepat untuk data yang belum dimuat."],
      ["`const [user, setUser] = useState<any>(null)`", "`any` menonaktifkan pengecekan tipe. Jangan pakai kecuali benar-benar terpaksa."],
    ],
  }, {
    title: "useState with null type",
    prompt: "Which state declaration is correct for storing a user that can be null when not logged in?",
    hint: "TypeScript needs to know the value can be null.",
    options: [
      ["`const [user, setUser] = useState(null)`", "TypeScript infers the type as `null`, so `setUser(userData)` will error because the type is locked to null."],
      ["`const [user, setUser] = useState<User>(null)`", "This errors because `null` is not assignable to type `User`."],
      ["`const [user, setUser] = useState<User | null>(null)`", "Right. `User | null` means the value can be a User object or null. Perfect for data that hasn't loaded yet."],
      ["`const [user, setUser] = useState<any>(null)`", "`any` disables type checking. Don't use it unless absolutely necessary."],
    ],
  }),

  // 12 TS events
  quiz("react-ts-events-01", 0, {
    title: "Tipe event input",
    prompt: "Mana tipe yang tepat untuk handler `onChange` di elemen `<input>`?",
    hint: "Event perubahan pada elemen input HTML.",
    options: [
      ["`ChangeEvent<HTMLInputElement>`", "Betul. `ChangeEvent` untuk perubahan nilai, `HTMLInputElement` adalah tipe elemen DOM yang spesifik."],
      ["`MouseEvent<HTMLInputElement>`", "`MouseEvent` untuk klik mouse, bukan perubahan nilai input."],
      ["`InputEvent<HTMLInputElement>`", "`InputEvent` bukan tipe React yang umum. Gunakan `ChangeEvent`."],
      ["`Event<HTMLInputElement>`", "`Event` terlalu umum dan bukan tipe React yang spesifik untuk ini."],
    ],
  }, {
    title: "Input event type",
    prompt: "Which is the correct type for an `onChange` handler on an `<input>` element?",
    hint: "A change event on an HTML input element.",
    options: [
      ["`ChangeEvent<HTMLInputElement>`", "Right. `ChangeEvent` for value changes, `HTMLInputElement` is the specific DOM element type."],
      ["`MouseEvent<HTMLInputElement>`", "`MouseEvent` is for mouse clicks, not input value changes."],
      ["`InputEvent<HTMLInputElement>`", "`InputEvent` is not a common React type. Use `ChangeEvent`."],
      ["`Event<HTMLInputElement>`", "`Event` is too generic and not a specific React type for this."],
    ],
  }),
  blank("react-ts-events-02", "function handleSubmit(e: [[0]]<[[1]]>) {\n  e.[[2]]();\n  // proses data form\n}", [["FormEvent"], ["HTMLFormElement"], ["preventDefault"]], {
    title: "Tipe event form submit",
    prompt: "Lengkapi tipe event handler untuk mencegah reload halaman saat form disubmit.",
    hint: "Event submit form. Gunakan preventDefault untuk mencegah behavior default browser.",
    explain: "`FormEvent<HTMLFormElement>` adalah tipe untuk event submit pada form HTML. `preventDefault()` mencegah reload halaman.",
  }, {
    title: "Form submit event type",
    prompt: "Complete the event handler type to prevent page reloading when a form is submitted.",
    hint: "Form submit event. Use preventDefault to prevent the browser's default behavior.",
    explain: "`FormEvent<HTMLFormElement>` is the type for a submit event on an HTML form. `preventDefault()` stops the page from reloading.",
  }),
  quiz("react-ts-events-03", 3, {
    title: "useRef dengan tipe",
    prompt: "Mana deklarasi `useRef` yang tepat untuk menyimpan referensi ke elemen `<input>`?",
    hint: "useRef butuh tahu elemen DOM apa yang akan disimpan.",
    options: [
      ["`const ref = useRef()`", "Tanpa tipe generik, `ref.current` bertipe `undefined`. TypeScript tidak bisa memberikan autocomplete untuk properti DOM."],
      ["`const ref = useRef<HTMLElement>(null)`", "`HTMLElement` terlalu umum. Gunakan tipe yang spesifik supaya bisa mengakses properti khusus input seperti `.value`."],
      ["`const ref = useRef<HTMLInputElement>()`", "Tanpa `null`, TypeScript akan mengasumsikan ref diisi saat komponen dibuat, bukan setelah render."],
      ["`const ref = useRef<HTMLInputElement>(null)`", "Betul. `HTMLInputElement` spesifik untuk input. `null` adalah nilai awal yang benar karena elemen belum ada sebelum render."],
    ],
  }, {
    title: "useRef with types",
    prompt: "Which `useRef` declaration is correct for storing a reference to an `<input>` element?",
    hint: "useRef needs to know what DOM element will be stored.",
    options: [
      ["`const ref = useRef()`", "Without a generic type, `ref.current` is typed as `undefined`. TypeScript can't provide autocomplete for DOM properties."],
      ["`const ref = useRef<HTMLElement>(null)`", "`HTMLElement` is too generic. Use a specific type to access input-specific properties like `.value`."],
      ["`const ref = useRef<HTMLInputElement>()`", "Without `null`, TypeScript assumes the ref is populated when the component is created, not after rendering."],
      ["`const ref = useRef<HTMLInputElement>(null)`", "Right. `HTMLInputElement` is specific to inputs. `null` is the correct initial value because the element doesn't exist before the render."],
    ],
  }),

  // 13 Vitest
  quiz("react-vitest-01", 2, {
    title: "Struktur test Vitest",
    prompt: "Mana urutan yang benar dari komponen-komponen test di Vitest?",
    hint: "Ada hierarki: kelompok > satu kasus > pernyataan.",
    options: [
      ["`expect` → `it` → `describe`", "Urutannya terbalik."],
      ["`it` → `describe` → `expect`", "Urutannya terbalik."],
      ["`describe` → `it` → `expect`", "Betul. `describe` mengelompokkan, `it`/`test` adalah satu kasus, `expect` membuat pernyataan."],
      ["`test` → `expect` → `describe`", "Urutannya terbalik."],
    ],
  }, {
    title: "Vitest test structure",
    prompt: "What is the correct order of test components in Vitest?",
    hint: "There's a hierarchy: group > one case > assertion.",
    options: [
      ["`expect` → `it` → `describe`", "The order is reversed."],
      ["`it` → `describe` → `expect`", "The order is reversed."],
      ["`describe` → `it` → `expect`", "Right. `describe` groups, `it`/`test` is one case, `expect` makes assertions."],
      ["`test` → `expect` → `describe`", "The order is reversed."],
    ],
  }),
  blank("react-vitest-02", "it(\"menghitung diskon dengan benar\", () => {\n  [[0]](hitungDiskon(100000, 20)).[[1]](80000);\n});", [["expect"], ["toBe"]], {
    title: "Menulis expect",
    prompt: "Lengkapi test yang memverifikasi fungsi `hitungDiskon(100000, 20)` mengembalikan `80000`.",
    hint: "`expect` membungkus nilai yang diuji. `.toBe` untuk perbandingan nilai primitif.",
    explain: "`expect(nilaiAktual).toBe(nilaiHarapan)` adalah pernyataan paling dasar di Vitest/Jest.",
  }, {
    title: "Writing an expect",
    prompt: "Complete the test that verifies `calculateDiscount(100000, 20)` returns `80000`.",
    hint: "`expect` wraps the value being tested. `.toBe` is for comparing primitive values.",
    explain: "`expect(actualValue).toBe(expectedValue)` is the most basic assertion in Vitest/Jest.",
  }),
  quiz("react-vitest-03", 1, {
    title: ".toBe vs .toEqual",
    prompt: "Kapan sebaiknya menggunakan `.toEqual` daripada `.toBe`?",
    hint: "`.toBe` menggunakan `===`.",
    options: [
      ["Untuk membandingkan angka dan string", "Angka dan string dibandingkan dengan `.toBe`."],
      ["Untuk membandingkan objek dan array berdasarkan nilainya, bukan referensinya", "Betul. `{a: 1} === {a: 1}` adalah false karena ini dua objek berbeda. `.toEqual` membandingkan isi, bukan referensi."],
      ["Untuk memeriksa apakah nilai adalah `null`", "Gunakan `.toBeNull()` untuk memeriksa null."],
      ["Untuk memeriksa apakah fungsi melempar error", "Gunakan `.toThrow()` untuk memeriksa error."],
    ],
  }, {
    title: ".toBe vs .toEqual",
    prompt: "When should you use `.toEqual` instead of `.toBe`?",
    hint: "`.toBe` uses `===`.",
    options: [
      ["For comparing numbers and strings", "Numbers and strings are compared with `.toBe`."],
      ["For comparing objects and arrays by their value, not their reference", "Right. `{a: 1} === {a: 1}` is false because they're two different objects. `.toEqual` compares contents, not references."],
      ["For checking if a value is `null`", "Use `.toBeNull()` to check for null."],
      ["For checking if a function throws an error", "Use `.toThrow()` to check for errors."],
    ],
  }),

  // 13 RTL
  quiz("react-rtl-01", 0, {
    title: "Query terbaik",
    prompt: "Kueri RTL mana yang paling disarankan untuk menemukan tombol?",
    hint: "Cari seperti pengguna dan pembaca layar mencarinya.",
    options: [
      ["`screen.getByRole('button', { name: 'Kirim' })`", "Betul. `getByRole` mencerminkan cara pembaca layar dan pengguna mengidentifikasi elemen: berdasarkan perannya."],
      ["`screen.getByTestId('tombol-kirim')`", "`getByTestId` mengandalkan atribut `data-testid` yang tidak terlihat pengguna. Hindari sebisa mungkin."],
      ["`screen.getByClassName('btn-submit')`", "Nama class adalah detail implementasi. Jika class berubah, test rusak tanpa alasan yang terkait perilaku."],
      ["`document.querySelector('button')`", "Ini langsung mengakses DOM, bukan menggunakan abstraksi RTL yang lebih baik."],
    ],
  }, {
    title: "Best query",
    prompt: "Which RTL query is most recommended for finding a button?",
    hint: "Find it the way users and screen readers find it.",
    options: [
      ["`screen.getByRole('button', { name: 'Submit' })`", "Right. `getByRole` mirrors how screen readers and users identify elements: by their role."],
      ["`screen.getByTestId('submit-button')`", "`getByTestId` relies on `data-testid` attributes invisible to users. Avoid when possible."],
      ["`screen.getByClassName('btn-submit')`", "Class names are implementation details. If the class changes, the test breaks for a reason unrelated to behavior."],
      ["`document.querySelector('button')`", "This directly accesses the DOM, bypassing RTL's better abstractions."],
    ],
  }),
  blank("react-rtl-02", "it(\"memanggil onKirim saat form disubmit\", async () => {\n  const onKirim = [[0]].fn();\n  render(<FormPesan onKirim={onKirim} />);\n  await [[1]].click(screen.getByRole(\"button\", { name: \"Kirim\" }));\n  expect(onKirim).[[2]]();\n});", [["vi"], ["userEvent"], ["toHaveBeenCalledOnce"]], {
    title: "Mock function dan klik",
    prompt: "Lengkapi test yang memverifikasi bahwa klik tombol Kirim memanggil fungsi `onKirim`.",
    hint: "`vi.fn()` membuat mock. `userEvent.click` mensimulasikan klik. `toHaveBeenCalledOnce` memverifikasi pemanggilan.",
    explain: "`vi.fn()` membuat spy yang melacak apakah dipanggil. `userEvent` mensimulasikan interaksi nyata pengguna.",
  }, {
    title: "Mock function and click",
    prompt: "Complete the test that verifies clicking the Kirim button calls the `onKirim` function.",
    hint: "`vi.fn()` creates a mock. `userEvent.click` simulates a click. `toHaveBeenCalledOnce` verifies the call.",
    explain: "`vi.fn()` creates a spy that tracks whether it was called. `userEvent` simulates real user interactions.",
  }),
  quiz("react-rtl-03", 2, {
    title: "findBy untuk async",
    prompt: "Komponen menampilkan data yang diambil dari API. Mana cara yang tepat untuk menunggu data tampil?",
    hint: "Data muncul secara async, setelah fetch selesai.",
    options: [
      ["`screen.getByText('Nama Produk')`", "`getByText` adalah synchronous. Kalau data belum ada, langsung gagal."],
      ["`screen.queryByText('Nama Produk')`", "`queryByText` synchronous dan mengembalikan null jika tidak ada. Tidak menunggu."],
      ["`await screen.findByText('Nama Produk')`", "Betul. `findBy*` adalah async, menunggu elemen muncul dalam timeout tertentu (default 1000ms)."],
      ["`screen.waitFor(() => screen.getByText('Nama Produk'))`", "`waitFor` ada tapi penggunaannya kurang idiomatis dibanding `findBy*`."],
    ],
  }, {
    title: "findBy for async",
    prompt: "A component shows data fetched from an API. What's the correct way to wait for the data to appear?",
    hint: "Data appears asynchronously, after the fetch completes.",
    options: [
      ["`screen.getByText('Product Name')`", "`getByText` is synchronous. If the data isn't there yet, it fails immediately."],
      ["`screen.queryByText('Product Name')`", "`queryByText` is synchronous and returns null if not found. It doesn't wait."],
      ["`await screen.findByText('Product Name')`", "Right. `findBy*` is async, waiting for the element to appear within a timeout (default 1000ms)."],
      ["`screen.waitFor(() => screen.getByText('Product Name'))`", "`waitFor` exists but is less idiomatic than `findBy*`."],
    ],
  }),

  // 14 mini projects
  quiz("react-todo-app-01", 1, {
    title: "useReducer untuk to-do",
    prompt: "Kenapa `useReducer` lebih baik dari beberapa `useState` untuk state to-do yang punya banyak action?",
    hint: "Pikirkan saat ada 5 action berbeda.",
    options: [
      ["useReducer selalu lebih cepat dari useState", "Performa bukan alasan utama. Perbedaannya tidak signifikan untuk aplikasi to-do."],
      ["Semua logika state terkumpul di satu fungsi reducer, mudah diuji dan diprediksi", "Betul. Daripada 5 handler tersebar di komponen, satu reducer mengelola semua transisi state."],
      ["useReducer tidak membutuhkan setState sama sekali", "useReducer tetap memperbarui state, hanya dengan cara yang berbeda."],
      ["useReducer otomatis menyimpan ke localStorage", "useReducer tidak ada hubungannya dengan localStorage."],
    ],
  }, {
    title: "useReducer for to-do",
    prompt: "Why is `useReducer` better than multiple `useState` calls for a to-do state with many actions?",
    hint: "Think about having 5 different actions.",
    options: [
      ["useReducer is always faster than useState", "Performance isn't the main reason. The difference is negligible for a to-do app."],
      ["All state logic is in one reducer function, easy to test and predict", "Right. Instead of 5 handlers scattered in a component, one reducer manages all state transitions."],
      ["useReducer doesn't need setState at all", "useReducer still updates state, just in a different way."],
      ["useReducer automatically saves to localStorage", "useReducer has nothing to do with localStorage."],
    ],
  }),
  arrange("react-todo-app-02", [
    "case 'TAMBAH':",
    "  return [...state, { id: Date.now(), teks: action.teks, selesai: false }];",
    "case 'TOGGLE':",
    "  return state.map((t) => t.id === action.id ? { ...t, selesai: !t.selesai } : t);",
    "case 'HAPUS':",
    "  return state.filter((t) => t.id !== action.id);",
    "default:",
    "  return state;",
  ], {
    title: "Susun cases reducer to-do",
    prompt: "Susun case-case di dalam switch reducer to-do: TAMBAH menambah item baru, TOGGLE membalik status selesai, HAPUS menghapus item, default mengembalikan state.",
    hint: "Setiap case mengembalikan state baru. `default` selalu terakhir.",
    explain: "Urutan case tidak mempengaruhi hasil, tapi `default` harus paling terakhir untuk menangkap action yang tidak dikenal.",
  }, {
    title: "Arrange to-do reducer cases",
    prompt: "Arrange the cases inside the to-do reducer switch: TAMBAH adds a new item, TOGGLE flips the done status, HAPUS removes an item, default returns state.",
    hint: "Each case returns new state. `default` always goes last.",
    explain: "Case order doesn't affect the result, but `default` must be last to catch unknown actions.",
  }),
  quiz("react-todo-app-03", 0, {
    title: "useEffect dua kali",
    prompt: "Aplikasi to-do memakai dua `useEffect`: satu dengan `[]` dan satu dengan `[todos]`. Apa fungsi masing-masing?",
    hint: "[] = sekali saat mount. [todos] = setiap todos berubah.",
    options: [
      ["Yang pertama memuat todos dari localStorage saat komponen pertama muncul; yang kedua menyimpan todos setiap kali berubah", "Betul. Ini pola umum untuk state yang persisten."],
      ["Keduanya menyimpan ke localStorage, hanya di waktu yang berbeda", "Yang pertama memuat, yang kedua menyimpan."],
      ["Yang pertama membuat request API, yang kedua memproses response-nya", "Tidak ada API dalam to-do app ini, hanya localStorage."],
      ["Keduanya menjalankan hal yang sama, yang kedua hanya cadangan kalau yang pertama gagal", "Keduanya punya tujuan yang berbeda."],
    ],
  }, {
    title: "Two useEffects",
    prompt: "The to-do app uses two `useEffect` calls: one with `[]` and one with `[todos]`. What does each do?",
    hint: "[] = once on mount. [todos] = every time todos changes.",
    options: [
      ["The first loads todos from localStorage when the component first mounts; the second saves todos every time they change", "Right. This is a common pattern for persistent state."],
      ["Both save to localStorage, just at different times", "The first loads, the second saves."],
      ["The first makes an API request, the second processes the response", "There's no API in this to-do app, only localStorage."],
      ["Both do the same thing; the second is just a backup if the first fails", "They have distinct purposes."],
    ],
  }),

  // 14 movie search
  quiz("react-movie-search-01", 2, {
    title: "useDebounce untuk apa?",
    prompt: "Aplikasi pencarian memakai `useDebounce` dengan delay 500ms. Apa manfaatnya?",
    hint: "Pikirkan berapa banyak request yang terjadi kalau tidak ada debounce.",
    options: [
      ["Membuat request lebih cepat 500ms", "Debounce justru menunda request, bukan mempercepatnya."],
      ["Menyimpan hasil pencarian selama 500ms di cache", "Itu caching, bukan debouncing."],
      ["Menunggu 500ms setelah pengguna berhenti mengetik sebelum mengirim request, mengurangi jumlah request", "Betul. Tanpa debounce, setiap ketukan huruf mengirim request baru. Dengan debounce, hanya setelah berhenti mengetik."],
      ["Menampilkan animasi loading selama 500ms", "Debounce tidak ada hubungannya dengan animasi loading."],
    ],
  }, {
    title: "What is useDebounce for?",
    prompt: "The search app uses `useDebounce` with a 500ms delay. What is the benefit?",
    hint: "Think about how many requests happen without debounce.",
    options: [
      ["Makes requests 500ms faster", "Debounce actually delays requests, not speeds them up."],
      ["Caches search results for 500ms", "That's caching, not debouncing."],
      ["Waits 500ms after the user stops typing before sending a request, reducing the number of requests", "Right. Without debounce, every keystroke sends a new request. With debounce, only after typing stops."],
      ["Shows a loading animation for 500ms", "Debounce has nothing to do with loading animations."],
    ],
  }),
  blank("react-movie-search-02", "useEffect(() => {\n  const controller = new AbortController();\n  fetch(url, { signal: controller.[[0]] })\n    .then((res) => res.json())\n    .then(setData);\n  return () => controller.[[1]]();\n}, [url]);", [["signal"], ["abort"]], {
    title: "AbortController untuk fetch",
    prompt: "Lengkapi kode untuk menggunakan AbortController agar fetch bisa dibatalkan saat komponen unmount.",
    hint: "`signal` dikirim ke fetch options. `abort()` membatalkan request.",
    explain: "`controller.signal` memberi fetch cara untuk mendengarkan sinyal pembatalan. `controller.abort()` di cleanup mengirim sinyal itu.",
  }, {
    title: "AbortController for fetch",
    prompt: "Complete the code to use AbortController so the fetch can be cancelled when the component unmounts.",
    hint: "`signal` is sent in the fetch options. `abort()` cancels the request.",
    explain: "`controller.signal` gives fetch a way to listen for a cancellation signal. `controller.abort()` in the cleanup sends that signal.",
  }),
  quiz("react-movie-search-03", 3, {
    title: "Zustand di movie search",
    prompt: "Daftar tonton disimpan di Zustand store. Komponen `KartuFilm` menggunakan `useWatchlist`. Komponen `HeaderDaftarTonton` juga menggunakan `useWatchlist`. Apa yang terjadi kalau film ditambahkan dari `KartuFilm`?",
    hint: "Zustand adalah state global.",
    options: [
      ["Hanya `KartuFilm` yang re-render karena ia yang melakukan perubahan", "Zustand mengirimkan perubahan ke semua subscriber."],
      ["Tidak ada yang re-render karena state ada di store, bukan di komponen", "Zustand tetap memicu re-render pada komponen yang berlangganan."],
      ["Kedua komponen re-render, tapi `HeaderDaftarTonton` butuh prop tambahan untuk melihat perubahan", "Tidak butuh prop tambahan. Keduanya langsung terhubung ke store."],
      ["Kedua komponen re-render karena keduanya berlangganan state yang sama dari store", "Betul. Store Zustand adalah sumber kebenaran tunggal yang dilanggani oleh semua komponen yang memanggilnya."],
    ],
  }, {
    title: "Zustand in movie search",
    prompt: "The watchlist is stored in a Zustand store. The `MovieCard` component uses `useWatchlist`. The `WatchlistHeader` component also uses `useWatchlist`. What happens when a movie is added from `MovieCard`?",
    hint: "Zustand is global state.",
    options: [
      ["Only `MovieCard` re-renders because it made the change", "Zustand notifies all subscribers of the change."],
      ["Nothing re-renders because the state is in the store, not the component", "Zustand still triggers re-renders on subscribed components."],
      ["Both components re-render, but `WatchlistHeader` needs an extra prop to see the change", "No extra prop needed. Both are directly connected to the store."],
      ["Both components re-render because they both subscribe to the same state from the store", "Right. The Zustand store is a single source of truth subscribed to by all components that call it."],
    ],
  }),

  // 15 final project
  quiz("react-final-project-01", 1, {
    title: "Urutan membangun proyek",
    prompt: "Mana urutan yang paling masuk akal saat membangun proyek React besar dari nol?",
    hint: "Mulai dari pondasi, lalu lapisan di atasnya.",
    options: [
      ["Halaman dulu, lalu komponen, lalu tipe data", "Tanpa tipe data dan struktur, halaman akan sering direfaktor."],
      ["Tipe data → store → komponen UI dasar → layout → halaman", "Betul. Fondasi (tipe dan store) dulu membuat semuanya lebih stabil saat membangun ke atas."],
      ["Desain dulu sampai sempurna, baru mulai kode", "Desain dan kode bisa berjalan paralel. Terlalu lama di desain menunda validasi teknis."],
      ["Halaman login dulu karena itu yang paling penting", "Login bukan fondasi teknis proyek. Mulailah dari tipe data dan store."],
    ],
  }, {
    title: "Project build order",
    prompt: "What is the most sensible order when building a large React project from scratch?",
    hint: "Start with the foundation, then layer on top.",
    options: [
      ["Pages first, then components, then data types", "Without data types and structure, pages will often need refactoring."],
      ["Data types → store → base UI components → layout → pages", "Right. The foundation (types and store) first makes everything more stable as you build upward."],
      ["Design everything perfectly first, then start coding", "Design and code can run in parallel. Too long in design delays technical validation."],
      ["Login page first because it's the most important", "Login isn't the technical foundation of the project. Start with data types and the store."],
    ],
  }),
  arrange("react-final-project-02", [
    "const useCart = create<CartStore>((set, get) => ({",
    "  items: [],",
    "  add: (product) => set((state) => ({",
    "    items: [...state.items, { product, quantity: 1 }],",
    "  })),",
    "  total: () => get().items.reduce((acc, i) => acc + i.product.price * i.quantity, 0),",
    "}));",
  ], {
    title: "Susun Zustand cart store",
    prompt: "Susun baris-baris ini menjadi Zustand store untuk keranjang belanja dengan state `items`, action `add`, dan computed `total`.",
    hint: "`create` membungkus definisi store. `set` untuk update state, `get` untuk membaca state saat ini.",
    explain: "`get()` di dalam action memungkinkan membaca state terkini. `total()` adalah computed value yang dihitung dari items.",
  }, {
    title: "Arrange Zustand cart store",
    prompt: "Arrange these lines into a Zustand store for a shopping cart with an `items` state, an `add` action, and a `total` computed value.",
    hint: "`create` wraps the store definition. `set` to update state, `get` to read current state.",
    explain: "`get()` inside an action allows reading the current state. `total()` is a computed value calculated from items.",
  }),
  quiz("react-final-project-03", 0, {
    title: "Checklist sebelum selesai",
    prompt: "Mana yang BUKAN termasuk dalam checklist sebelum menganggap proyek React selesai?",
    hint: "Perhatikan apa yang kira-kira berlebihan atau tidak relevan.",
    options: [
      ["Semua fungsi didokumentasikan dengan JSDoc", "JSDoc berguna tapi bukan syarat minimal untuk proyek yang berfungsi. Checklist biasanya fokus pada fungsi, performa, dan aksesibilitas."],
      ["Navigasi antar halaman berfungsi tanpa reload", "Ini syarat penting untuk SPA dengan React Router."],
      ["Tidak ada error di console browser", "Console yang bersih dari error dan warning adalah syarat minimal."],
      ["Bisa dipakai dengan keyboard saja", "Aksesibilitas keyboard adalah standar minimal untuk aplikasi web yang baik."],
    ],
  }, {
    title: "Pre-completion checklist",
    prompt: "Which is NOT part of the checklist before considering a React project done?",
    hint: "Notice what seems excessive or not relevant.",
    options: [
      ["All functions are documented with JSDoc", "JSDoc is useful but not a minimum requirement for a working project. Checklists usually focus on functionality, performance, and accessibility."],
      ["Navigation between pages works without reloading", "This is an important requirement for an SPA with React Router."],
      ["No errors in the browser console", "A console clean of errors and warnings is the minimum bar."],
      ["Works with keyboard only", "Keyboard accessibility is the minimum standard for a good web application."],
    ],
  }),

];
export default pack;

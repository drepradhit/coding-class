import type { Exercise } from "@/lib/exercise";
import { ask, component, gap, order } from "@/lib/exercise-pack";

export const dasar: Exercise[] = [
  ask(
    "react-intro-04",
    ["Siapa yang memperbarui?", "Who updates the page?"],
    ["Jumlah di keranjang berubah dari 2 menjadi 3. Apa tugasmu di React?", "The number in a cart goes from 2 to 3. What is your job in React?"],
    ["Kamu menjelaskan tampilannya, bukan langkah-langkahnya.", "You describe what it looks like, not the steps."],
    [
      [["Menyimpan nilai baru. React yang mengubah halamannya", "Store the new value. React changes the page"], ["Semua tempat yang menampilkan nilai itu ikut berubah.", "Every place that shows the value changes with it."]],
      [["Mencari elemennya, lalu mengganti teksnya", "Find the element and replace its text"], ["Itu cara tanpa React.", "That is how you do it without React."]],
      [["Memuat ulang halaman", "Reload the page"], ["Tidak perlu, dan datanya akan hilang.", "There is no need, and the data would be lost."]],
      [["Menulis ulang file HTML", "Write the HTML file again"], ["File HTML-nya tidak berubah saat aplikasi berjalan.", "The HTML file does not change while the app runs."]],
    ],
  ),
  ask(
    "react-intro-05",
    ["Perlu React atau tidak?", "React or not?"],
    ["Halaman mana yang paling diuntungkan oleh React?", "Which page gains the most from React?"],
    ["Cari halaman yang isinya sering berubah saat dipakai.", "Look for the page that changes a lot while people use it."],
    [
      [["Keranjang belanja dengan jumlah, diskon, dan total", "A cart with quantities, discounts and a total"], ["Satu perubahan memengaruhi banyak tempat sekaligus.", "One change affects many places at once."]],
      [["Profil toko dengan alamat dan jam buka", "A shop profile with an address and opening hours"], ["Isinya tetap. HTML dan CSS sudah cukup.", "It stays the same. HTML and CSS are enough."]],
      [["Satu artikel resep untuk dibaca", "One recipe to read"], ["Tidak ada yang berubah saat dibaca.", "Nothing changes while you read it."]],
      [["Halaman syarat dan ketentuan", "A page with terms and conditions"], ["Hanya teks panjang. React tidak menambah apa-apa.", "Only a long text. React adds nothing."]],
    ],
  ),
  order(
    "react-intro-06",
    [
      ["Setelah tombol diklik", "After a click"],
      ["Susun apa yang terjadi saat tombol **Tambah** diklik.", "Arrange what happens when someone clicks **Add**."],
      ["State dulu, lalu fungsi komponennya, lalu halamannya.", "The state first, then the component's function, then the page."],
      ["React membandingkan hasil baru dengan yang lama, lalu hanya mengubah bagian yang berbeda.", "React compares the new result with the old one and only changes what differs."],
    ],
    ["setCount menyimpan angka baru", "React menjalankan App lagi", "React membandingkan hasilnya dengan yang lama", "Angka di halaman berubah"],
    ["setCount stores the new number", "React runs App again", "React compares the result with the old one", "The number on the page changes"],
  ),

  order(
    "react-setup-04",
    [
      ["Dari nol sampai terbuka", "From nothing to a page"],
      ["Susun perintah untuk membuat proyek React baru.", "Arrange the commands that create a new React project."],
      ["Buat, masuk ke foldernya, pasang paketnya, lalu nyalakan.", "Create it, enter the folder, install the packages, then start it."],
      ["Lain kali cukup masuk ke folder, lalu jalankan perintah terakhir.", "Next time you only enter the folder and run the last command."],
    ],
    ["npm create vite@latest toko-react -- --template react", "cd toko-react", "npm install", "npm run dev"],
    ["npm create vite@latest shop-react -- --template react", "cd shop-react", "npm install", "npm run dev"],
  ),
  ask(
    "react-setup-05",
    ["File mana yang dibuka?", "Which file do you open?"],
    ["Kamu mau mengganti judul di halaman. File mana yang kamu ubah?", "You want to change the title on the page. Which file do you edit?"],
    ["Cari komponen yang tampil di halaman.", "Look for the component that shows on the page."],
    [
      [["`src/App.jsx`", "`src/App.jsx`"], ["Komponen `App` menentukan isi halamannya.", "The component `App` decides what is on the page."]],
      [["`index.html`", "`index.html`"], ["Isinya hanya tempat kosong bernama `root`.", "It only holds an empty place called `root`."]],
      [["`node_modules/react/index.js`", "`node_modules/react/index.js`"], ["Itu kode React. Perubahannya hilang saat dipasang ulang.", "That is React's code. Your change is lost at the next install."]],
      [["`dist/index.html`", "`dist/index.html`"], ["Itu hasil `build`, dan ditimpa setiap kali.", "That is made by `build` and overwritten each time."]],
    ],
  ),
  ask(
    "react-setup-06",
    ["Tidak bisa dibuka", "It does not open"],
    ["Kemarin `http://localhost:5173` jalan. Hari ini browser berkata tidak bisa tersambung. Apa yang kamu lakukan dulu?", "Yesterday `http://localhost:5173` worked. Today the browser cannot connect. What do you do first?"],
    ["Siapa yang memberikan halaman itu ke browser?", "Who hands that page to the browser?"],
    [
      [["Masuk ke folder proyek dan jalankan `npm run dev` lagi", "Go to the project folder and run `npm run dev` again"], ["Servernya berhenti saat terminal atau laptop dimatikan.", "The server stops when you close the terminal or the laptop."]],
      [["Pasang ulang Node.js", "Install Node.js again"], ["Node masih ada. Yang berhenti hanya servernya.", "Node is still there. Only the server stopped."]],
      [["Buat proyek baru", "Create a new project"], ["Kodemu masih ada di folder yang lama.", "Your code is still in the old folder."]],
      [["Buka `index.html` dengan klik dua kali", "Open `index.html` with a double click"], ["Browser tidak bisa membaca file `.jsx` langsung.", "A browser cannot read `.jsx` files by itself."]],
    ],
  ),

  ask(
    "react-jsx-04",
    ["Apa yang tampil?", "What shows?"],
    ["`<p>Total: {2 + 3} {false} {null}</p>` menampilkan apa?", "What does `<p>Total: {2 + 3} {false} {null}</p>` show?"],
    ["Isi kurung kurawal dihitung dulu. Dua nilai di sini tidak pernah tampil.", "What is in the curly brackets is worked out first. Two values here never show."],
    [
      [["`Total: 5`", "`Total: 5`"], ["`false` dan `null` tidak ditampilkan.", "`false` and `null` do not show."]],
      [["`Total: 2 + 3`", "`Total: 2 + 3`"], ["Itu yang terjadi tanpa kurung kurawal.", "That happens without the curly brackets."]],
      [["`Total: 5 false null`", "`Total: 5 false null`"], ["Untuk menampilkan `false` kamu butuh `String(false)`.", "To show `false` you need `String(false)`."]],
      [["Pesan error", "An error message"], ["Ketiganya nilai yang sah.", "All three are valid values."]],
    ],
  ),
  gap(
    "react-jsx-05",
    [
      ["HTML menjadi JSX", "HTML to JSX"],
      ["Ubah `<label class=\"big\" for=\"age\">` dan `<br>` menjadi JSX.", "Turn `<label class=\"big\" for=\"age\">` and `<br>` into JSX."],
      ["`class` dan `for` sudah dipakai JavaScript, jadi JSX punya nama lain. Setiap tag harus ditutup.", "JavaScript already uses `class` and `for`, so JSX has other names. Every tag has to be closed."],
      ["Nama atribut lain umumnya sama, seperti `id`, `src`, dan `href`.", "Most other attributes keep their names, such as `id`, `src` and `href`."],
    ],
    '<label [[0]]="big" [[1]]="age">Age</label>\n<br [[2]]>',
    [["className"], ["htmlFor"], ["/"]],
  ),
  component(
    "react-jsx-06",
    [
      ["Kartu kue", "A cake card"],
      ["Tampilkan nama kue di `<h2>` dan harga **dua** kue di `<p>`, seperti `Rp14000`. Pakai variabel yang sudah ada.", "Show the cake's name in an `<h2>` and the price of **two** cakes in a `<p>`, like `Rp14000`. Use the variables that are there."],
      ["Kurung kurawal boleh berisi hitungan. `Rp` ditulis di luar kurungnya.", "Curly brackets may hold a sum. `Rp` goes outside them."],
      ["Kalau harganya berubah, halamannya ikut benar tanpa kamu hitung ulang.", "When the price changes, the page stays right without you doing the sum again."],
    ],
    `export default function App() {
  const name = "Donut";
  const price = 7000;

  return (
    <article>
      {/* TODO */}
    </article>
  );
}`,
    `export default function App() {
  const name = "Donut";
  const price = 7000;

  return (
    <article>
      <h2>{name}</h2>
      <p>Rp{price * 2}</p>
    </article>
  );
}`,
    [
      [["Ada satu `h2` di dalam `article`", "There is one `h2` inside `article`"], { selector: "article h2", count: 1 }],
      [["`h2` berisi nama kue", "The `h2` holds the cake's name"], { selector: "article h2", text: "Donut" }],
      [["`p` berisi harga dua kue", "The `p` holds the price of two cakes"], { selector: "article p", text: "Rp14000" }],
    ],
  ),

  ask(
    "react-komponen-04",
    ["Tidak muncul", "It does not show"],
    ["Kamu membuat `function cake() { ... }` dan memakai `<cake />`. Kuenya tidak tampil. Kenapa?", "You made `function cake() { ... }` and use `<cake />`. The cake does not show. Why?"],
    ["Bagaimana React membedakan komponenmu dari tag HTML?", "How does React tell your component from an HTML tag?"],
    [
      [["Huruf kecil dianggap tag HTML", "A small letter means an HTML tag"], ["Ganti menjadi `Cake`, di fungsinya dan saat dipakai.", "Rename it to `Cake`, in the function and where you use it."]],
      [["Komponen harus ditulis di file terpisah", "A component needs its own file"], ["Boleh satu file, asal di luar komponen lain.", "One file is fine, as long as it is outside other components."]],
      [["Tag-nya harus `<cake></cake>`", "The tag has to be `<cake></cake>`"], ["`/>` sudah menutupnya.", "`/>` already closes it."]],
      [["Fungsinya harus memakai `=>`", "The function has to use `=>`"], ["Kedua cara menulis fungsi boleh dipakai.", "Both ways to write a function work."]],
    ],
  ),
  gap(
    "react-komponen-05",
    [
      ["Pindah ke file lain", "Move it to another file"],
      ["Lengkapi supaya `Cake` dari `Cake.jsx` bisa dipakai di `App.jsx`.", "Complete it so `App.jsx` can use `Cake` from `Cake.jsx`."],
      ["Satu file mengirim keluar, file lain memasukkan. `./` berarti folder yang sama.", "One file sends it out, the other brings it in. `./` means the same folder."],
      ["Hanya boleh ada satu ekspor utama di setiap file.", "Each file may have only one main export."],
    ],
    '// Cake.jsx\n[[0]] default function Cake() {\n  return <h2>Donut</h2>;\n}\n\n// App.jsx\n[[1]] Cake [[2]] "./Cake.jsx";',
    [["export"], ["import"], ["from"]],
  ),
  component(
    "react-komponen-06",
    [
      ["Pakai ulang", "Use it again"],
      ["Buat komponen `Star` yang memberi `<li>★</li>`, lalu tampilkan **tiga kali** di dalam `<ul>`.", "Make a component `Star` that returns `<li>★</li>` and show it **three times** inside the `<ul>`."],
      ["Fungsi berhuruf besar di luar `App`, lalu dipakai seperti tag.", "A function with a capital letter outside `App`, used like a tag."],
      ["Mau mengganti bintangnya? Sekarang cukup di satu tempat.", "Want another star? Now you change it in one place."],
    ],
    `// TODO: Star

export default function App() {
  return (
    <ul>
    </ul>
  );
}`,
    `function Star() {
  return <li>★</li>;
}

export default function App() {
  return (
    <ul>
      <Star />
      <Star />
      <Star />
    </ul>
  );
}`,
    [
      [["Ada satu daftar", "There is one list"], { selector: "ul", count: 1 }],
      [["Ada tiga `li` di dalamnya", "It holds three `li`"], { selector: "ul > li", count: 3 }],
      [["Yang terakhir berisi bintang", "The last one holds a star"], { selector: "li:last-child", text: "★" }],
    ],
  ),

  gap(
    "react-props-04",
    [
      ["Kirim dan terima", "Pass and receive"],
      ["Kirim harga sebagai **angka**, lalu terima kedua props.", "Pass the price as a **number**, then receive both props."],
      ["Selain teks, semua nilai dikirim di dalam kurung kurawal.", "Everything except text goes inside curly brackets."],
      ["`price=\"7000\"` akan mengirim teks, dan `+` menyambungnya alih-alih menjumlahkan.", "`price=\"7000\"` would pass text, and `+` would join it instead of adding."],
    ],
    'function Cake({ name, [[0]] }) {\n  return <p>{name}: Rp{price + 500}</p>;\n}\n\n<Cake name="Donut" price=[[1]] />',
    [["price"], ["{7000}", "{ 7000 }"]],
  ),
  ask(
    "react-props-05",
    ["Mengubah props", "Changing a prop"],
    ["Di dalam `Cake`, seseorang menulis `price = price * 0.9` untuk diskon. Bagaimana sebaiknya?", "Inside `Cake`, someone writes `price = price * 0.9` for a discount. What is better?"],
    ["Props milik komponen yang mengirimnya.", "Props belong to the component that passes them."],
    [
      [["Buat nilai baru: `const final = price * 0.9`", "Make a new value: `const final = price * 0.9`"], ["Props tetap utuh, dan hitungannya jelas.", "The prop stays as it was, and the sum is clear."]],
      [["Memang begitu caranya", "That is how it is done"], ["Props hanya dibaca. Mengubahnya membuat asal angkanya sulit dilacak.", "Props are only read. Changing them makes it hard to see where a number came from."]],
      [["Kirim harganya sebagai teks", "Pass the price as text"], ["Hitungannya malah menjadi rawan salah.", "That only makes the sum easier to get wrong."]],
      [["Pakai `props.price = ...`", "Use `props.price = ...`"], ["Itu melempar error saat `dev`, karena props dikunci.", "That throws an error during `dev`, because props are locked."]],
    ],
  ),
  component(
    "react-props-06",
    [
      ["Label ukuran", "A size label"],
      ["Lengkapi `Cake` supaya menampilkan `<p>` seperti `Donut (L)`. Kalau `size` tidak dikirim, pakai `M`.", "Complete `Cake` so it shows a `<p>` like `Donut (L)`. When no `size` is passed, use `M`."],
      ["Nilai bawaan ditulis dengan `=` di dalam kurung kurawal parameter.", "A default goes after an `=` inside the curly brackets of the parameter."],
      ["Nilai bawaan hanya dipakai kalau props-nya tidak dikirim sama sekali.", "The default is only used when the prop is not passed at all."],
    ],
    `function Cake() {
  return <p></p>;
}

export default function App() {
  return (
    <main>
      <Cake name="Donut" size="L" />
      <Cake name="Pie" />
    </main>
  );
}`,
    `function Cake({ name, size = "M" }) {
  return <p>{name} ({size})</p>;
}

export default function App() {
  return (
    <main>
      <Cake name="Donut" size="L" />
      <Cake name="Pie" />
    </main>
  );
}`,
    [
      [["Ada dua kue", "There are two cakes"], { selector: "main p", count: 2 }],
      [["Yang pertama memakai ukuran yang dikirim", "The first uses the size it was given"], { selector: "p:first-child", text: "Donut (L)" }],
      [["Yang kedua memakai ukuran bawaan", "The second uses the default size"], { selector: "p:last-child", text: "Pie (M)" }],
    ],
  ),

  ask(
    "react-children-04",
    ["Isi `children`", "What is in `children`?"],
    ["`<Card title=\"Menu\"><p>Donut</p></Card>`. Apa isi `children` di dalam `Card`?", "`<Card title=\"Menu\"><p>Donut</p></Card>`. What is `children` inside `Card`?"],
    ["Lihat apa yang ada di antara tag pembuka dan penutup.", "Look between the opening and closing tag."],
    [
      [["`<p>Donut</p>`", "`<p>Donut</p>`"], ["Semua yang ada di antara dua tag.", "Everything between the two tags."]],
      [["`\"Menu\"`", "`\"Menu\"`"], ["Itu props `title`.", "That is the prop `title`."]],
      [["Teks `Donut` tanpa tag", "The text `Donut` without its tag"], ["Elemennya dikirim utuh.", "The element is passed as a whole."]],
      [["Seluruh `Card`", "The whole `Card`"], ["`Card` adalah komponen yang menerimanya.", "`Card` is the component that receives it."]],
    ],
  ),
  ask(
    "react-children-05",
    ["Props atau `children`?", "Props or `children`?"],
    ["Komponen `Modal` harus bisa berisi form, gambar, atau teks. Apa yang kamu pakai untuk isinya?", "A `Modal` component has to hold a form, a picture or text. What do you use for its contents?"],
    ["Apakah `Modal` tahu sebelumnya apa isinya?", "Does `Modal` know beforehand what goes inside?"],
    [
      [["`children`", "`children`"], ["`Modal` mengurus bingkainya, pemakainya mengurus isinya.", "`Modal` takes care of the frame, whoever uses it of the contents."]],
      [["Props `text`", "A prop `text`"], ["Form tidak bisa dikirim sebagai teks.", "You cannot pass a form as text."]],
      [["Props `hasForm`, `hasImage`, dan `hasText`", "Props `hasForm`, `hasImage` and `hasText`"], ["Setiap isi baru akan butuh props baru.", "Every new kind of contents would need another prop."]],
      [["Tiga komponen `Modal` yang berbeda", "Three different `Modal` components"], ["Bingkainya akan ditulis tiga kali.", "You would write the frame three times."]],
    ],
  ),
  component(
    "react-children-06",
    [
      ["Kotak pengumuman", "A notice box"],
      ["Buat `Notice` menampilkan `title` di `<h2>`, lalu isinya di bawah judul. Jangan ubah `App`.", "Make `Notice` show `title` in an `<h2>`, with its contents below. Do not change `App`."],
      ["Ambil dua props. Salah satunya punya nama khusus untuk isi di antara tag.", "Take two props. One has a special name for what sits between the tags."],
      ["Komponen yang sama sekarang bisa membungkus isi apa pun.", "The same component can now wrap anything."],
    ],
    `function Notice() {
  return (
    <section>
    </section>
  );
}

export default function App() {
  return (
    <Notice title="Closed">
      <p>Back on Monday.</p>
    </Notice>
  );
}`,
    `function Notice({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  return (
    <Notice title="Closed">
      <p>Back on Monday.</p>
    </Notice>
  );
}`,
    [
      [["Judulnya tampil di `h2`", "The title shows in an `h2`"], { selector: "section > h2", text: "Closed" }],
      [["Isinya tampil di dalam `section`", "The contents show inside `section`"], { selector: "section p", text: "Back on Monday." }],
      [["Isinya ada di bawah judul", "The contents come after the title"], { selector: "h2 ~ p", count: 1 }],
    ],
  ),

  ask(
    "react-kondisi-04",
    ["Angka nol misterius", "A mysterious zero"],
    ["`{cart.length && <p>Checkout</p>}` menampilkan `0` saat keranjang kosong. Bagaimana memperbaikinya?", "`{cart.length && <p>Checkout</p>}` shows `0` when the cart is empty. How do you correct it?"],
    ["Bagian kiri `&&` harus benar atau salah.", "The left side of `&&` has to be true or false."],
    [
      [["`{cart.length > 0 && <p>Checkout</p>}`", "`{cart.length > 0 && <p>Checkout</p>}`"], ["`false` tidak ditampilkan, `0` ditampilkan.", "`false` does not show, `0` does."]],
      [["`{cart.length || <p>Checkout</p>}`", "`{cart.length || <p>Checkout</p>}`"], ["Itu menampilkan tombolnya justru saat kosong.", "That shows it exactly when the cart is empty."]],
      [["`{cart && <p>Checkout</p>}`", "`{cart && <p>Checkout</p>}`"], ["Array kosong tetap dianggap benar, jadi selalu tampil.", "An empty array still counts as true, so it always shows."]],
      [["`{if (cart.length) <p>Checkout</p>}`", "`{if (cart.length) <p>Checkout</p>}`"], ["`if` tidak bisa ditulis di dalam JSX.", "You cannot write `if` inside JSX."]],
    ],
  ),
  gap(
    "react-kondisi-05",
    [
      ["Buka atau tutup", "Open or closed"],
      ["Tampilkan `Open` kalau `isOpen` benar, dan `Closed` kalau tidak.", "Show `Open` when `isOpen` is true, and `Closed` when it is not."],
      ["Dua tanda: satu setelah syaratnya, satu di antara kedua pilihan.", "Two signs: one after the condition, one between the choices."],
      ["Kalau pilihannya lebih dari dua, `if` di atas `return` lebih mudah dibaca.", "With more than two choices, an `if` above the `return` is easier to read."],
    ],
    "<p>{isOpen [[0]] \"Open\" [[1]] \"Closed\"}</p>",
    [["?"], [":"]],
  ),
  component(
    "react-kondisi-06",
    [
      ["Stok kue", "Cakes in stock"],
      ["Lengkapi `Cake`: kalau `stock` nol, tampilkan `<p>Sold out</p>`. Kalau tidak, tampilkan `<p>Left: 3</p>` sesuai jumlahnya.", "Complete `Cake`: when `stock` is zero, show `<p>Sold out</p>`. Otherwise show `<p>Left: 3</p>` with the right number."],
      ["Kembalikan tampilan yang satu lebih awal, atau pilih dengan `? :`.", "Return one view early, or choose with `? :`."],
      ["Memeriksa keadaan khusus lebih dulu membuat sisanya sederhana.", "Checking the special case first keeps the rest simple."],
    ],
    `function Cake({ stock }) {
  // TODO
}

export default function App() {
  return (
    <main>
      <Cake stock={3} />
      <Cake stock={0} />
      <Cake stock={12} />
    </main>
  );
}`,
    `function Cake({ stock }) {
  if (stock === 0) return <p>Sold out</p>;
  return <p>Left: {stock}</p>;
}

export default function App() {
  return (
    <main>
      <Cake stock={3} />
      <Cake stock={0} />
      <Cake stock={12} />
    </main>
  );
}`,
    [
      [["Stok 3 menampilkan `Left: 3`", "A stock of 3 shows `Left: 3`"], { selector: "p:nth-child(1)", text: "Left: 3" }],
      [["Stok 0 menampilkan `Sold out`", "A stock of 0 shows `Sold out`"], { selector: "p:nth-child(2)", text: "Sold out" }],
      [["Stok 12 menampilkan `Left: 12`", "A stock of 12 shows `Left: 12`"], { selector: "p:nth-child(3)", text: "Left: 12" }],
    ],
  ),

  ask(
    "react-list-04",
    ["`key` yang tepat", "The right `key`"],
    ["Pengunjung bisa mengurutkan dan menghapus pesanan. Apa `key` yang tepat?", "Visitors can sort and remove orders. What is the right `key`?"],
    ["Pilih yang tetap menempel pada pesanan yang sama walaupun posisinya berubah.", "Pick what stays with the same order when its position changes."],
    [
      [["`order.id`", "`order.id`"], ["Pesanan yang sama selalu punya tanda yang sama.", "The same order always has the same identity."]],
      [["`index`", "`index`"], ["Setelah diurutkan, nomor yang sama menunjuk pesanan lain.", "After sorting, the same number points at another order."]],
      [["`Math.random()`", "`Math.random()`"], ["Berubah terus, jadi setiap baris dibuat ulang dan isiannya hilang.", "It changes every time, so each row is made again and loses what you typed."]],
      [["`order.customer`", "`order.customer`"], ["Satu orang bisa memesan dua kali.", "One person can order twice."]],
    ],
  ),
  gap(
    "react-list-05",
    [
      ["Dari array ke daftar", "From array to list"],
      ["Tampilkan setiap kue di `<li>` dengan tanda pengenal.", "Show every cake in an `<li>` with an identity."],
      ["Metode array yang mengubah setiap isi menjadi sesuatu yang baru.", "The array method that turns each item into something new."],
      ["`key` hanya dibaca React. Komponenmu tidak menerimanya sebagai props.", "Only React reads the `key`. Your component does not get it as a prop."],
    ],
    "<ul>\n  {cakes.[[0]]((cake) => (\n    <li [[1]]={cake.id}>{cake.name}</li>\n  ))}\n</ul>",
    [["map"], ["key"]],
  ),
  component(
    "react-list-06",
    [
      ["Menu murah", "The cheap menu"],
      ["Tampilkan nama kue yang harganya **di bawah 10000**, masing-masing di `<li>`. Beri `key` dari `id`.", "Show the names of cakes that cost **less than 10000**, each in an `<li>`. Use the `id` as the `key`."],
      ["Saring array-nya dulu, lalu ubah hasilnya menjadi elemen.", "Filter the array first, then turn the result into elements."],
      ["Menyaring data lebih mudah daripada menyembunyikan elemen.", "Filtering data is easier than hiding elements."],
    ],
    `const cakes = [
  { id: 1, name: "Donut", price: 7000 },
  { id: 2, name: "Pie", price: 12000 },
  { id: 3, name: "Tart", price: 9000 },
];

export default function App() {
  return (
    <ul>
    </ul>
  );
}`,
    `const cakes = [
  { id: 1, name: "Donut", price: 7000 },
  { id: 2, name: "Pie", price: 12000 },
  { id: 3, name: "Tart", price: 9000 },
];

export default function App() {
  return (
    <ul>
      {cakes
        .filter((cake) => cake.price < 10000)
        .map((cake) => (
          <li key={cake.id}>{cake.name}</li>
        ))}
    </ul>
  );
}`,
    [
      [["Ada dua kue", "There are two cakes"], { selector: "ul > li", count: 2 }],
      [["Yang pertama `Donut`", "The first is `Donut`"], { selector: "li:first-child", text: "Donut" }],
      [["Yang kedua `Tart`", "The second is `Tart`"], { selector: "li:last-child", text: "Tart" }],
    ],
  ),

  ask(
    "react-event-04",
    ["Jalan terlalu cepat", "Too early"],
    ["Pesan `Added` muncul di console begitu halaman dibuka, padahal tombolnya belum diklik. Kode mana penyebabnya?", "`Added` shows in the console as soon as the page opens, without a click. Which code causes it?"],
    ["Satu pilihan memanggil fungsinya, yang lain hanya menyerahkannya.", "One of these calls the function, the others only hand it over."],
    [
      [["`onClick={add()}`", "`onClick={add()}`"], ["Tanda `()` menjalankannya saat komponen digambar.", "The `()` runs it while the component is drawn."]],
      [["`onClick={add}`", "`onClick={add}`"], ["Ini yang benar: fungsinya diserahkan ke React.", "This is right: you hand the function to React."]],
      [["`onClick={() => add()}`", "`onClick={() => add()}`"], ["Fungsi panahnya baru jalan saat diklik.", "The arrow function only runs on a click."]],
      [["`onClick={() => add(\"Donut\")}`", "`onClick={() => add(\"Donut\")}`"], ["Ini cara mengirim nilai, dan jalan saat diklik.", "This passes a value, and runs on a click."]],
    ],
  ),
  gap(
    "react-event-05",
    [
      ["Form tanpa memuat ulang", "A form without a reload"],
      ["Tangani pengiriman form, dan cegah browser memuat ulang halaman.", "Handle the form, and stop the browser from reloading the page."],
      ["Pasang di `<form>`, bukan di tombol. Metodenya berarti \"cegah yang biasa terjadi\".", "Put it on the `<form>`, not on the button. The method means \"prevent what normally happens\"."],
      ["Dengan cara ini, menekan Enter di isian juga mengirim form.", "This way, pressing Enter in a field sends the form too."],
    ],
    "function handleSubmit(event) {\n  event.[[0]]();\n  // ...\n}\n\n<form [[1]]={handleSubmit}>",
    [["preventDefault"], ["onSubmit"]],
  ),
  component(
    "react-event-06",
    [
      ["Lapor ke atas", "Tell the parent"],
      ["`App` menyimpan nama yang dipilih. Lengkapi `Cake` supaya tombolnya memanggil `onPick` dengan **nama** kuenya saat diklik.", "`App` stores the picked name. Complete `Cake` so its button calls `onPick` with the cake's **name** on a click."],
      ["Butuh nilai? Bungkus panggilannya dalam fungsi panah.", "Need a value? Wrap the call in an arrow function."],
      ["`Cake` tidak perlu tahu apa yang dilakukan `App` dengan namanya.", "`Cake` does not need to know what `App` does with the name."],
    ],
    `import { useState } from "react";

function Cake({ name, onPick }) {
  return <button>{name}</button>;
}

export default function App() {
  const [picked, setPicked] = useState("-");

  return (
    <main>
      <Cake name="Donut" onPick={setPicked} />
      <Cake name="Pie" onPick={setPicked} />
      <p>{picked}</p>
    </main>
  );
}`,
    `import { useState } from "react";

function Cake({ name, onPick }) {
  return <button onClick={() => onPick(name)}>{name}</button>;
}

export default function App() {
  const [picked, setPicked] = useState("-");

  return (
    <main>
      <Cake name="Donut" onPick={setPicked} />
      <Cake name="Pie" onPick={setPicked} />
      <p>{picked}</p>
    </main>
  );
}`,
    [
      [["Sebelum diklik, belum ada yang dipilih", "Nothing is picked before a click"], { selector: "p", text: "-" }],
      [["Klik `Pie`, lalu `Pie` tampil", "Click `Pie`, and `Pie` shows"], { selector: "p", text: "Pie" }, [{ click: "button:nth-of-type(2)" }]],
      [["Klik `Donut`, lalu `Donut` tampil", "Click `Donut`, and `Donut` shows"], { selector: "p", text: "Donut" }, [{ click: "button:nth-of-type(1)" }]],
    ],
  ),

  ask(
    "react-state-04",
    ["Tombol yang diam", "A button that does nothing"],
    ["`let count = 0` di dalam komponen dinaikkan saat diklik. Console menunjukkan 1, 2, 3, tapi halamannya tetap 0. Kenapa?", "A `let count = 0` inside a component goes up on a click. The console shows 1, 2, 3, but the page stays at 0. Why?"],
    ["Apa yang membuat React menggambar ulang?", "What makes React draw again?"],
    [
      [["React tidak tahu bahwa variabel biasa berubah", "React does not know that an ordinary variable changed"], ["Hanya fungsi `set...` dari `useState` yang memberi tahu React.", "Only the `set...` function from `useState` tells React."]],
      [["`let` harus diganti `const`", "`let` has to be `const`"], ["`const` malah tidak bisa dinaikkan.", "A `const` could not go up at all."]],
      [["Console terlambat", "The console is late"], ["Console benar. Yang tidak diperbarui halamannya.", "The console is right. The page is what does not update."]],
      [["Halamannya harus dimuat ulang", "The page has to be reloaded"], ["Setelah dimuat ulang, hitungannya mulai dari 0 lagi.", "After a reload it starts at 0 again."]],
    ],
  ),
  gap(
    "react-state-05",
    [
      ["Isian yang diikuti state", "A field that follows state"],
      ["Buat isian yang menampilkan state dan memperbaruinya saat diketik.", "Make a field that shows the state and updates it while you type."],
      ["Satu props menampilkan nilainya, satu lagi jalan setiap ada ketikan.", "One prop shows the value, the other runs on every key."],
      ["Tanpa bagian kedua, isiannya terkunci dan tidak bisa diketik.", "Without the second part, the field is locked and you cannot type."],
    ],
    'const [name, setName] = [[0]]("");\n\n<input [[1]]={name} [[2]]={(event) => setName(event.target.value)} />',
    [["useState"], ["value"], ["onChange"]],
  ),
  component(
    "react-state-06",
    [
      ["Penghitung donat", "A donut counter"],
      ["Tombol `+` menaikkan jumlah, tombol `−` menurunkan. Jumlahnya tampil di `<p>`, dan **tidak boleh di bawah 0**.", "The `+` button raises the number, the `−` button lowers it. The number shows in the `<p>` and **may not go below 0**."],
      ["Simpan jumlahnya di state. Untuk batas bawah, `Math.max` atau sebuah syarat sama baiknya.", "Keep the number in state. For the lower limit, `Math.max` or a condition works equally well."],
      ["Batasnya dijaga di satu tempat: saat nilainya disimpan.", "You guard the limit in one place: where the value is stored."],
    ],
    `import { useState } from "react";

export default function App() {
  return (
    <main>
      <button>−</button>
      <p>0</p>
      <button>+</button>
    </main>
  );
}`,
    `import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main>
      <button onClick={() => setCount(Math.max(0, count - 1))}>−</button>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </main>
  );
}`,
    [
      [["Mulai dari 0", "It starts at 0"], { selector: "p", text: "0" }],
      [["Dua kali `+` menjadi 2", "`+` twice makes 2"], { selector: "p", text: "2" }, [{ click: "button:last-child" }, { click: "button:last-child" }]],
      [["Sekali `−` menjadi 1", "`−` once makes 1"], { selector: "p", text: "1" }, [{ click: "button:first-child" }]],
      [["Dua kali `−` lagi berhenti di 0", "`−` twice more stops at 0"], { selector: "p", text: "0" }, [{ click: "button:first-child" }, { click: "button:first-child" }]],
    ],
  ),

  ask(
    "react-snapshot-04",
    ["Tiga kali naik", "Up three times"],
    ["`count` bernilai 0. Satu klik menjalankan `setCount(count + 1)` tiga kali. Berapa hasilnya?", "`count` is 0. One click runs `setCount(count + 1)` three times. What is the result?"],
    ["Berapa nilai `count` di setiap baris itu?", "What is `count` on each of those lines?"],
    [
      [["1", "1"], ["Ketiganya berkata \"jadikan 0 + 1\".", "All three say \"make it 0 + 1\"."]],
      [["3", "3"], ["Itu hasilnya kalau memakai `setCount((c) => c + 1)`.", "That is the result with `setCount((c) => c + 1)`."]],
      [["0", "0"], ["Perubahannya tetap disimpan setelah handler selesai.", "The change is still stored once the handler is done."]],
      [["Error", "An error"], ["Memanggilnya beberapa kali boleh.", "Calling it several times is allowed."]],
    ],
  ),
  ask(
    "react-snapshot-05",
    ["Nilai yang dikirim", "The value you send"],
    ["Setelah `setCount(count + 1)`, handler yang sama memanggil `save(count)`. Yang tersimpan selalu tertinggal satu. Apa solusinya?", "After `setCount(count + 1)`, the same handler calls `save(count)`. What it saves is always one behind. What do you do?"],
    ["Hitung nilai barunya sebelum dipakai dua kali.", "Work out the new value before you use it twice."],
    [
      [["`const next = count + 1`, lalu pakai `next` di keduanya", "`const next = count + 1`, then use `next` for both"], ["Kedua baris memakai nilai yang pasti sama.", "Both lines are certain to use the same value."]],
      [["Panggil `save(count)` dua kali", "Call `save(count)` twice"], ["`count` tetap nilai lama selama handler berjalan.", "`count` stays the old value while the handler runs."]],
      [["Tukar urutannya", "Swap the two lines"], ["Nilainya tetap yang lama.", "It is still the old value."]],
      [["Tunggu dengan `setTimeout`", "Wait with `setTimeout`"], ["Fungsi di dalamnya masih memegang nilai yang lama.", "The function inside still holds the old value."]],
    ],
  ),
  component(
    "react-snapshot-06",
    [
      ["Paket isi tiga", "A pack of three"],
      ["Tombol ini memanggil `setCount` tiga kali tapi hanya naik 1. Perbaiki supaya satu klik menambah 3, **tanpa menghapus baris mana pun**.", "This button calls `setCount` three times but only goes up by 1. Correct it so one click adds 3, **without removing any line**."],
      ["Kirim fungsi yang menerima nilai terbaru.", "Pass a function that receives the latest value."],
      ["React menjalankan ketiga fungsi itu berurutan, masing-masing dengan hasil sebelumnya.", "React runs the three functions in turn, each with the previous result."],
    ],
    `import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  function addPack() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  return (
    <main>
      <p>{count}</p>
      <button onClick={addPack}>+3</button>
    </main>
  );
}`,
    `import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  function addPack() {
    setCount((current) => current + 1);
    setCount((current) => current + 1);
    setCount((current) => current + 1);
  }

  return (
    <main>
      <p>{count}</p>
      <button onClick={addPack}>+3</button>
    </main>
  );
}`,
    [
      [["Mulai dari 0", "It starts at 0"], { selector: "p", text: "0" }],
      [["Satu klik menjadi 3", "One click makes 3"], { selector: "p", text: "3" }, [{ click: "button" }]],
      [["Klik kedua menjadi 6", "A second click makes 6"], { selector: "p", text: "6" }, [{ click: "button" }]],
    ],
  ),

  ask(
    "react-immutable-04",
    ["Klik tanpa hasil", "A click without a result"],
    ["`items.push(cake); setItems(items);` tidak mengubah halaman. Kenapa?", "`items.push(cake); setItems(items);` does not change the page. Why?"],
    ["Apakah React menerima array yang berbeda?", "Does React get a different array?"],
    [
      [["Array-nya masih yang sama, jadi React menganggap tidak ada perubahan", "It is still the same array, so React sees no change"], ["Buat yang baru: `setItems([...items, cake])`.", "Make a new one: `setItems([...items, cake])`."]],
      [["`push` tidak bisa dipakai di array state", "`push` does not work on an array in state"], ["Bisa jalan, dan itu yang membuatnya sulit ditemukan.", "It does work, which is what makes this hard to find."]],
      [["`setItems` harus dipanggil dulu", "`setItems` has to come first"], ["Urutannya tidak mengubah apa-apa. Array-nya tetap sama.", "The order changes nothing. It is still the same array."]],
      [["Array tidak bisa disimpan di state", "You cannot keep an array in state"], ["Bisa. Asal diganti dengan array baru.", "You can, as long as you replace it with a new one."]],
    ],
  ),
  gap(
    "react-immutable-05",
    [
      ["Ubah satu, simpan sisanya", "Change one, keep the rest"],
      ["Ubah `quantity` menjadi 2 tanpa kehilangan isi lain, lalu hapus satu barang dari array.", "Set `quantity` to 2 without losing the rest, then remove one item from the array."],
      ["Tiga titik menyalin isinya. Untuk menghapus, simpan semua **kecuali** satu.", "Three dots copy the contents. To remove, keep everything **except** one."],
      ["Yang ditulis belakangan menang, jadi salinannya harus di depan.", "What comes later wins, so the copy has to come first."],
    ],
    "setOrder({ [[0]]order, quantity: 2 });\n\nsetItems(items.[[1]]((item) => item.id [[2]] id));",
    [["..."], ["filter"], ["!==", "!="]],
  ),
  component(
    "react-immutable-06",
    [
      ["Suka satu saja", "Like just one"],
      ["Lengkapi `like` supaya hanya kue yang diklik bertambah satu `likes`-nya. Buat array baru.", "Complete `like` so only the cake you click gets one more in `likes`. Make a new array."],
      ["`map` semua kue: yang `id`-nya cocok disalin dan diubah, sisanya dikembalikan apa adanya.", "`map` over the cakes: copy and change the one with the matching `id`, return the rest as they are."],
      ["Pola `map` ini dipakai untuk hampir semua perubahan satu baris di daftar.", "You use this `map` pattern for nearly every change to one row of a list."],
    ],
    `import { useState } from "react";

export default function App() {
  const [cakes, setCakes] = useState([
    { id: 1, name: "Donut", likes: 0 },
    { id: 2, name: "Pie", likes: 5 },
  ]);

  function like(id) {
    // TODO
  }

  return (
    <main>
      {cakes.map((cake) => (
        <button key={cake.id} onClick={() => like(cake.id)}>
          {cake.name}: {cake.likes}
        </button>
      ))}
    </main>
  );
}`,
    `import { useState } from "react";

export default function App() {
  const [cakes, setCakes] = useState([
    { id: 1, name: "Donut", likes: 0 },
    { id: 2, name: "Pie", likes: 5 },
  ]);

  function like(id) {
    setCakes(cakes.map((cake) => (cake.id === id ? { ...cake, likes: cake.likes + 1 } : cake)));
  }

  return (
    <main>
      {cakes.map((cake) => (
        <button key={cake.id} onClick={() => like(cake.id)}>
          {cake.name}: {cake.likes}
        </button>
      ))}
    </main>
  );
}`,
    [
      [["Kedua kue tampil", "Both cakes show"], { selector: "main button", count: 2 }],
      [["Klik `Pie` menjadi 6", "Click `Pie` and it is 6"], { selector: "button:last-child", text: "Pie: 6" }, [{ click: "button:last-child" }]],
      [["`Donut` tidak ikut berubah", "`Donut` does not change"], { selector: "button:first-child", text: "Donut: 0" }],
      [["Klik `Donut` menjadi 1", "Click `Donut` and it is 1"], { selector: "button:first-child", text: "Donut: 1" }, [{ click: "button:first-child" }]],
    ],
  ),
];

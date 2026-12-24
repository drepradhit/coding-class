import type { Exercise } from "@/lib/exercise";
import { ask, component, gap, order } from "@/lib/exercise-pack";

export const lanjutan: Exercise[] = [
  ask(
    "react-useeffect-04",
    ["Effect atau bukan?", "An effect or not?"],
    ["Mana yang memang butuh `useEffect`?", "Which of these really needs `useEffect`?"],
    ["Cari yang harus tetap tersambung dengan sesuatu di luar React.", "Look for the one that stays connected to something outside React."],
    [
      [["Menyalakan penghitung waktu selama komponennya tampil", "Running a timer while the component is on the page"], ["Dimulai saat muncul, dihentikan saat hilang.", "It starts when it appears and stops when it goes away."]],
      [["Menghitung total dari isi keranjang", "Working out the total of a cart"], ["Bisa dihitung langsung di dalam komponen.", "You can work it out right in the component."]],
      [["Mengirim pesanan saat tombol diklik", "Sending an order on a click"], ["Itu akibat klik, jadi tempatnya di event handler.", "A click causes it, so it belongs in the event handler."]],
      [["Menyaring daftar berdasarkan kata pencarian", "Filtering a list by a search word"], ["Cukup `filter` sebelum `return`.", "A `filter` before the `return` is enough."]],
    ],
  ),
  gap(
    "react-useeffect-05",
    [
      ["Bersihkan setelah selesai", "Clean up afterwards"],
      ["Jalankan timer hanya saat komponen muncul, dan hentikan saat hilang.", "Start the timer only when the component appears, and stop it when it goes away."],
      ["Effect memberi kembali sebuah fungsi. Di akhir ada daftar yang kosong.", "The effect gives back a function. There is an empty list at the end."],
      ["Tanpa pembersihan, setiap kali muncul akan ada satu timer lagi yang berjalan.", "Without the cleanup, one more timer would run each time it appears."],
    ],
    "useEffect(() => {\n  const timer = setInterval(tick, 1000);\n  [[0]] () => [[1]](timer);\n}, [[2]]);",
    [["return"], ["clearInterval"], ["[]", "[ ]"]],
  ),
  component(
    "react-useeffect-06",
    [
      ["Judul tab", "The tab's title"],
      ["Setiap kali `count` berubah, tulis `Cart (1)` ke `document.title` sesuai jumlahnya. Paragrafnya membaca judul itu lewat tombol **Read**.", "Each time `count` changes, write `Cart (1)` to `document.title` with the right number. The paragraph reads the title through the **Read** button."],
      ["Effect dengan `count` di dalam daftarnya. Teksnya bisa dirakit dengan tanda kutip miring.", "An effect with `count` in its list. Backticks can put the text together."],
      ["Judul tab ada di luar React, jadi ini tugas yang pas untuk effect.", "The tab's title is outside React, so this is a proper job for an effect."],
    ],
    `import { useEffect, useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [title, setTitle] = useState("");

  // TODO

  return (
    <main>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <button onClick={() => setTitle(document.title)}>Read</button>
      <p>{title}</p>
    </main>
  );
}`,
    `import { useEffect, useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [title, setTitle] = useState("");

  useEffect(() => {
    document.title = \`Cart (\${count})\`;
  }, [count]);

  return (
    <main>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <button onClick={() => setTitle(document.title)}>Read</button>
      <p>{title}</p>
    </main>
  );
}`,
    [
      [["Judulnya `Cart (0)` saat halaman dibuka", "The title is `Cart (0)` when the page opens"], { selector: "p", text: "Cart (0)" }, [{ click: "button:nth-of-type(2)" }]],
      [["Setelah satu klik menjadi `Cart (1)`", "After one click it is `Cart (1)`"], { selector: "p", text: "Cart (1)" }, [{ click: "button:nth-of-type(1)" }, { click: "button:nth-of-type(2)" }]],
      [["Setelah dua klik lagi menjadi `Cart (3)`", "After two more it is `Cart (3)`"], { selector: "p", text: "Cart (3)" }, [{ click: "button:nth-of-type(1)" }, { click: "button:nth-of-type(1)" }, { click: "button:nth-of-type(2)" }]],
    ],
  ),

  ask(
    "react-fetch-04",
    ["404 yang dianggap berhasil", "A 404 that counts as a success"],
    ["Server menjawab 404, tapi `catch` tidak jalan. Kenapa?", "The server answers 404, but `catch` does not run. Why?"],
    ["Kapan `fetch` sendiri menganggap permintaan gagal?", "When does `fetch` itself call a request failed?"],
    [
      [["`fetch` hanya gagal kalau tidak ada jawaban. 404 tetap sebuah jawaban", "`fetch` only fails when there is no answer. A 404 is still an answer"], ["Karena itu `response.ok` harus diperiksa sendiri.", "That is why you check `response.ok` yourself."]],
      [["`catch` tidak bekerja di dalam effect", "`catch` does not work inside an effect"], ["Bekerja, selama errornya dilempar.", "It does, as long as an error is thrown."]],
      [["404 berarti datanya kosong", "404 means the data is empty"], ["404 berarti alamatnya tidak ada.", "404 means that address does not exist."]],
      [["Lupa menulis `async`", "The `async` is missing"], ["Tanpa itu, `await` langsung menjadi error penulisan.", "Without it, `await` is a syntax error right away."]],
    ],
  ),
  order(
    "react-fetch-05",
    [
      ["Isi fungsi `load`", "The body of `load`"],
      ["Susun isi `try` supaya hanya jawaban yang baik yang disimpan.", "Arrange the body of the `try` so only a good answer is stored."],
      ["Minta, periksa, baca isinya, lalu simpan.", "Ask, check, read the contents, then store."],
      ["`throw` membuat alurnya pindah ke `catch`, tempat keadaan gagal disimpan.", "`throw` moves on to `catch`, where you store the failed state."],
    ],
    ['const response = await fetch("/menu.json");', "if (!response.ok) throw new Error(`HTTP ${response.status}`);", "const cakes = await response.json();", "setCakes(cakes);"],
  ),
  component(
    "react-fetch-06",
    [
      ["Muat menunya", "Load the menu"],
      ["Ambil data dari `URL` saat komponen muncul, lalu tampilkan setiap `name` di `<li>`. Selama belum siap, `<p>Loading</p>` tetap tampil.", "Get the data from `URL` when the component appears and show each `name` in an `<li>`. Until then, `<p>Loading</p>` stays."],
      ["Buat fungsi `async` di dalam effect, panggil, lalu simpan hasilnya di state. Daftarnya kosong.", "Make an `async` function inside the effect, call it, and put the result in state. The list is empty."],
      ["`null` sebagai nilai awal membedakan \"belum datang\" dari \"kosong\".", "Starting with `null` tells \"not here yet\" from \"empty\"."],
    ],
    `import { useEffect, useState } from "react";

const URL = 'data:application/json,[{"id":1,"name":"Donut"},{"id":2,"name":"Pie"},{"id":3,"name":"Tart"}]';

export default function App() {
  const [cakes, setCakes] = useState(null);

  // TODO

  if (cakes === null) return <p>Loading</p>;

  return (
    <ul>
    </ul>
  );
}`,
    `import { useEffect, useState } from "react";

const URL = 'data:application/json,[{"id":1,"name":"Donut"},{"id":2,"name":"Pie"},{"id":3,"name":"Tart"}]';

export default function App() {
  const [cakes, setCakes] = useState(null);

  useEffect(() => {
    async function load() {
      const response = await fetch(URL);
      setCakes(await response.json());
    }
    load();
  }, []);

  if (cakes === null) return <p>Loading</p>;

  return (
    <ul>
      {cakes.map((cake) => (
        <li key={cake.id}>{cake.name}</li>
      ))}
    </ul>
  );
}`,
    [
      [["Ada tiga kue", "There are three cakes"], { selector: "ul > li", count: 3 }],
      [["Yang pertama `Donut`", "The first is `Donut`"], { selector: "li:first-child", text: "Donut" }],
      [["Yang terakhir `Tart`", "The last is `Tart`"], { selector: "li:last-child", text: "Tart" }],
      [["`Loading` sudah hilang", "`Loading` is gone"], { selector: "p", exists: false }],
    ],
  ),

  ask(
    "react-useref-04",
    ["State atau ref?", "State or a ref?"],
    ["Mana yang paling cocok disimpan di `useRef`?", "Which of these fits best in `useRef`?"],
    ["Cari nilai yang tidak pernah tampil di layar.", "Look for a value that never shows on the screen."],
    [
      [["Nomor timer yang dibutuhkan untuk menghentikannya", "The timer's number, needed to stop it"], ["Perlu diingat, tapi tidak ada yang melihatnya.", "It has to be remembered, but nobody sees it."]],
      [["Jumlah donat di keranjang", "The number of donuts in the cart"], ["Tampil di layar, jadi harus state.", "It shows on the screen, so it has to be state."]],
      [["Teks yang sedang diketik dan ditampilkan ulang", "Text that is typed and shown again"], ["Layarnya harus ikut berubah, jadi state.", "The screen has to follow, so state."]],
      [["Apakah menunya sedang terbuka", "Whether the menu is open"], ["Menentukan apa yang tampil, jadi state.", "It decides what shows, so state."]],
    ],
  ),
  ask(
    "react-useref-05",
    ["Layar tidak ikut", "The screen stays behind"],
    ["`countRef.current = countRef.current + 1` jalan di setiap klik, tapi angka di layar tetap. Kenapa?", "`countRef.current = countRef.current + 1` runs on every click, but the number on the screen stays. Why?"],
    ["Apa beda utama ref dan state?", "What is the main difference between a ref and state?"],
    [
      [["Mengubah ref tidak membuat React menggambar ulang", "Changing a ref does not make React draw again"], ["Nilainya berubah. Pindahkan ke state supaya layarnya ikut.", "The value did change. Move it to state so the screen follows."]],
      [["Ref tidak bisa berisi angka", "A ref cannot hold a number"], ["Ref bisa berisi apa saja.", "A ref can hold anything."]],
      [["Ref kembali ke 0 setiap klik", "The ref goes back to 0 on each click"], ["Isinya diingat selama komponen tampil.", "It is remembered while the component is on the page."]],
      [["Harus ditulis `setRef`", "It has to be `setRef`"], ["Fungsi seperti itu tidak ada.", "There is no such function."]],
    ],
  ),
  component(
    "react-useref-06",
    [
      ["Kosongkan dan kembali", "Clear and return"],
      ["Saat **Clear** diklik, kosongkan isian **dan** pindahkan kursornya kembali ke situ. Paragrafnya menampilkan apakah isiannya sedang aktif.", "When **Clear** is clicked, empty the field **and** move the cursor back to it. The paragraph shows whether the field is active."],
      ["Hubungkan ref ke `<input>`, lalu panggil metode `focus` di dalam handler.", "Connect a ref to the `<input>`, then call its `focus` method in the handler."],
      ["Teksnya urusan state, kursornya urusan ref.", "The text is a job for state, the cursor for a ref."],
    ],
    `import { useRef, useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [active, setActive] = useState(false);

  function clear() {
    // TODO
  }

  return (
    <main>
      <input
        aria-label="Search"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
      />
      <button onClick={clear}>Clear</button>
      <p>{active ? "active" : "not active"}</p>
      <output>{text}</output>
    </main>
  );
}`,
    `import { useRef, useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [active, setActive] = useState(false);
  const inputRef = useRef(null);

  function clear() {
    setText("");
    inputRef.current.focus();
  }

  return (
    <main>
      <input
        ref={inputRef}
        aria-label="Search"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
      />
      <button onClick={clear}>Clear</button>
      <p>{active ? "active" : "not active"}</p>
      <output>{text}</output>
    </main>
  );
}`,
    [
      [["Teks yang diketik tampil", "The typed text shows"], { selector: "output", text: "pie" }, [{ type: "input", text: "pie" }]],
      [["**Clear** mengosongkan isian", "**Clear** empties the field"], { selector: "output", text: "" }, [{ click: "button" }]],
      [["Kursornya kembali ke isian", "The cursor is back in the field"], { selector: "p", text: "active" }],
    ],
  ),

  ask(
    "react-usememo-04",
    ["`memo` yang tidak bekerja", "A `memo` that does nothing"],
    ["`Report` dibungkus `memo`, tapi tetap digambar setiap kali. Di `App` tertulis `<Report onPrint={() => print()} />`. Apa penyebabnya?", "`Report` is wrapped in `memo` but is drawn every time. `App` has `<Report onPrint={() => print()} />`. What causes it?"],
    ["`memo` membandingkan props lama dengan yang baru.", "`memo` compares the old props with the new ones."],
    [
      [["Fungsi panahnya dibuat baru setiap kali, jadi props-nya dianggap berubah", "The arrow function is new each time, so the prop counts as changed"], ["`useCallback` menyimpan fungsi yang sama.", "`useCallback` keeps the same function."]],
      [["`memo` hanya untuk komponen tanpa props", "`memo` only works without props"], ["Justru props yang dibandingkannya.", "Props are exactly what it compares."]],
      [["`memo` harus dipanggil di dalam komponen", "`memo` has to be called inside the component"], ["Dipanggil sekali, di luar.", "You call it once, outside."]],
      [["`Report` harus memakai `useMemo`", "`Report` has to use `useMemo`"], ["`useMemo` menyimpan hasil hitungan, bukan mencegah komponen digambar.", "`useMemo` keeps a result. It does not stop a component from being drawn."]],
    ],
  ),
  gap(
    "react-usememo-05",
    [
      ["Simpan hasilnya", "Keep the result"],
      ["Hitung ulang `total` **hanya** kalau `orders` berubah.", "Work out `total` again **only** when `orders` changes."],
      ["Hook untuk menyimpan sebuah nilai, dengan daftar di akhirnya.", "The hook that keeps a value, with a list at the end."],
      ["Kalau ada nilai lain yang dipakai di dalamnya, tulis juga di daftar.", "If you use another value inside, add it to the list too."],
    ],
    "const total = [[0]](() => sum(orders), [[[1]]]);",
    [["useMemo"], ["orders"]],
  ),
  ask(
    "react-usememo-06",
    ["Halaman terasa lambat", "The page feels slow"],
    ["Mengetik di kotak pencarian terasa tersendat. Apa langkah pertamamu?", "Typing in the search box feels slow. What do you do first?"],
    ["Cari tahu dulu bagian mana yang lama.", "Find out which part takes long."],
    [
      [["Rekam di tab **Profiler**, lalu cari komponen yang paling lama", "Record it in the **Profiler** tab and find the slowest component"], ["Perbaikannya jadi tepat sasaran, dan bisa dibuktikan.", "Your fix hits the right spot, and you can prove it."]],
      [["Pasang `useMemo` di semua nilai", "Add `useMemo` to every value"], ["Kodenya makin rumit, dan yang lambat mungkin tetap lambat.", "The code gets harder, and the slow part may stay slow."]],
      [["Bungkus semua komponen dengan `memo`", "Wrap every component in `memo`"], ["Membandingkan props juga butuh waktu.", "Comparing props takes time too."]],
      [["Hapus fitur pencariannya", "Remove the search"], ["Masalahnya belum diketahui.", "You do not know the problem yet."]],
    ],
  ),

  gap(
    "react-usereducer-04",
    [
      ["Kirim aksi", "Send an action"],
      ["Siapkan reducer dengan keranjang kosong, lalu kirim aksi dari tombol.", "Set up the reducer with an empty cart, then send an action from the button."],
      ["Hook ini memberi dua hal: state sekarang, dan fungsi untuk mengirim aksi.", "The hook gives two things: the state now, and a function that sends actions."],
      ["Tombolnya hanya berkata apa yang terjadi. Aturannya ada di reducer.", "The button only says what happened. The rules are in the reducer."],
    ],
    'const [cart, dispatch] = [[0]](cartReducer, {});\n\n<button onClick={() => [[1]]({ [[2]]: "add", id: "donut" })}>Add</button>',
    [["useReducer"], ["dispatch"], ["type"]],
  ),
  ask(
    "react-usereducer-05",
    ["Reducer yang salah", "A wrong reducer"],
    ["Mana yang **melanggar** aturan reducer?", "Which of these **breaks** the rules for reducers?"],
    ["Masukan yang sama harus memberi hasil yang sama, dan yang lama tidak diubah.", "The same input has to give the same result, and the old state stays as it was."],
    [
      [["`cart.donut = 2; return cart;`", "`cart.donut = 2; return cart;`"], ["Mengubah state lama, dan memberi objek yang sama.", "It changes the old state and returns the same object."]],
      [["`return { ...cart, donut: 2 };`", "`return { ...cart, donut: 2 };`"], ["Benar: objek baru dari salinan.", "Right: a new object made from a copy."]],
      [["`return {};`", "`return {};`"], ["Benar: keranjang baru yang kosong.", "Right: a new, empty cart."]],
      [["`throw new Error(\"Unknown action\");`", "`throw new Error(\"Unknown action\");`"], ["Baik, supaya aksi yang salah ketik ketahuan.", "Good, so a mistyped action shows up."]],
    ],
  ),
  component(
    "react-usereducer-06",
    [
      ["Reducer lampu", "A light's reducer"],
      ["Lengkapi reducer: `toggle` membalik `on`, dan `reset` kembali ke `{ on: false, clicks: 0 }`. Setiap `toggle` juga menaikkan `clicks`.", "Complete the reducer: `toggle` flips `on`, and `reset` goes back to `{ on: false, clicks: 0 }`. Every `toggle` also raises `clicks`."],
      ["Beri objek baru untuk setiap aksi. Tanda seru membalik benar dan salah.", "Return a new object for each action. An exclamation mark flips true and false."],
      ["Dua nilai berubah bersama dalam satu aksi. Di situlah reducer membantu.", "Two values change together in one action. That is where a reducer helps."],
    ],
    `import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    // TODO
    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, { on: false, clicks: 0 });

  return (
    <main>
      <p>{state.on ? "on" : "off"} {state.clicks}</p>
      <button onClick={() => dispatch({ type: "toggle" })}>Toggle</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </main>
  );
}`,
    `import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "toggle":
      return { on: !state.on, clicks: state.clicks + 1 };
    case "reset":
      return { on: false, clicks: 0 };
    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, { on: false, clicks: 0 });

  return (
    <main>
      <p>{state.on ? "on" : "off"} {state.clicks}</p>
      <button onClick={() => dispatch({ type: "toggle" })}>Toggle</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </main>
  );
}`,
    [
      [["Satu klik menyalakan", "One click turns it on"], { selector: "p", text: "on 1" }, [{ click: "button:nth-of-type(1)" }]],
      [["Dua klik lagi: menyala, dan hitungannya 3", "Two more clicks: on, and the count is 3"], { selector: "p", text: "on 3" }, [{ click: "button:nth-of-type(1)" }, { click: "button:nth-of-type(1)" }]],
      [["Reset mengembalikan semuanya", "Reset puts everything back"], { selector: "p", text: "off 0" }, [{ click: "button:nth-of-type(2)" }]],
    ],
  ),

  ask(
    "react-custom-hook-04",
    ["Apa yang dibagikan?", "What is shared?"],
    ["Dua komponen memanggil `useToggle(false)`. Yang pertama diubah menjadi `true`. Bagaimana dengan yang kedua?", "Two components call `useToggle(false)`. The first is changed to `true`. What about the second?"],
    ["Hook membagikan logika, bukan data.", "A hook shares logic, not data."],
    [
      [["Tetap `false`. Setiap komponen punya state sendiri", "It stays `false`. Each component has its own state"], ["Untuk berbagi data, simpan di atasnya atau pakai Context.", "To share data, keep it higher up or use Context."]],
      [["Ikut menjadi `true`", "It becomes `true` as well"], ["Itu yang terjadi dengan Context.", "That happens with Context."]],
      [["Menjadi `undefined`", "It becomes `undefined`"], ["State-nya tidak tersentuh.", "Its state is not touched."]],
      [["Muncul error, karena hook hanya boleh dipakai sekali", "An error, because a hook may be used only once"], ["Boleh dipakai sebanyak apa pun.", "You may use it as often as you like."]],
    ],
  ),
  gap(
    "react-custom-hook-05",
    [
      ["Hook untuk buka dan tutup", "A hook to open and close"],
      ["Buat hook yang mengingat benar atau salah, dan memberi fungsi untuk membaliknya.", "Make a hook that remembers true or false and gives a function to flip it."],
      ["Namanya harus diawali kata khusus supaya aturan hook berlaku.", "The name has to start with a special word, so the rules for hooks apply."],
      ["Bentuk array membuat pemakainya bebas memberi nama: `const [open, flip] = ...`.", "Returning an array lets others pick the names: `const [open, flip] = ...`."],
    ],
    "function [[0]]Toggle(start) {\n  const [on, setOn] = [[1]](start);\n  const toggle = () => setOn((current) => !current);\n  [[2]] [on, toggle];\n}",
    [["use"], ["useState"], ["return"]],
  ),
  ask(
    "react-custom-hook-06",
    ["Kapan membuat hook?", "When do you make a hook?"],
    ["Keadaan mana yang paling cocok dijadikan hook sendiri?", "Which situation fits a hook of your own best?"],
    ["Cari logika yang berulang dan memakai hook lain.", "Look for repeated logic that uses other hooks."],
    [
      [["Tiga komponen menulis `useState` dan `useEffect` yang sama untuk mengambil data", "Three components have the same `useState` and `useEffect` to get data"], ["Perbaikannya nanti cukup di satu tempat.", "Later you only fix it in one place."]],
      [["Fungsi yang mengubah `7000` menjadi `Rp7.000`", "A function that turns `7000` into `Rp7.000`"], ["Tidak memakai hook. Fungsi biasa sudah cukup.", "It uses no hooks. An ordinary function is enough."]],
      [["Dua komponen yang tampilannya mirip", "Two components that look alike"], ["Yang sama tampilannya, jadi buat komponen.", "What they share is how they look, so make a component."]],
      [["Satu `useState` di satu komponen", "One `useState` in one component"], ["Tidak ada yang berulang.", "Nothing is repeated."]],
    ],
  ),
  component(
    "react-custom-hook-07",
    [
      ["Buat `useCounter`", "Make `useCounter`"],
      ["Tulis hook `useCounter(start)` yang memberi `{ count, add, reset }`. `reset` kembali ke `start`.", "Write a hook `useCounter(start)` that returns `{ count, add, reset }`. `reset` goes back to `start`."],
      ["Satu `useState` di dalamnya, lalu dua fungsi kecil.", "One `useState` inside, then two small functions."],
      ["`App` sekarang hanya mengurus tampilan.", "`App` now only takes care of what shows."],
    ],
    `import { useState } from "react";

function useCounter(start) {
  // TODO
}

export default function App() {
  const donuts = useCounter(1);
  const pies = useCounter(5);

  return (
    <main>
      <button onClick={donuts.add}>Donut: {donuts.count}</button>
      <button onClick={pies.add}>Pie: {pies.count}</button>
      <button onClick={pies.reset}>Reset pies</button>
    </main>
  );
}`,
    `import { useState } from "react";

function useCounter(start) {
  const [count, setCount] = useState(start);
  const add = () => setCount((current) => current + 1);
  const reset = () => setCount(start);
  return { count, add, reset };
}

export default function App() {
  const donuts = useCounter(1);
  const pies = useCounter(5);

  return (
    <main>
      <button onClick={donuts.add}>Donut: {donuts.count}</button>
      <button onClick={pies.add}>Pie: {pies.count}</button>
      <button onClick={pies.reset}>Reset pies</button>
    </main>
  );
}`,
    [
      [["Donat mulai dari 1, lalu menjadi 2", "Donuts start at 1 and go to 2"], { selector: "button:nth-of-type(1)", text: "Donut: 2" }, [{ click: "button:nth-of-type(1)" }]],
      [["Pai punya hitungan sendiri", "Pies have their own count"], { selector: "button:nth-of-type(2)", text: "Pie: 6" }, [{ click: "button:nth-of-type(2)" }]],
      [["Reset mengembalikan pai ke 5", "Reset takes pies back to 5"], { selector: "button:nth-of-type(2)", text: "Pie: 5" }, [{ click: "button:nth-of-type(3)" }]],
      [["Donat tidak ikut kembali", "Donuts stay where they were"], { selector: "button:nth-of-type(1)", text: "Donut: 2" }],
    ],
  ),

  ask(
    "react-context-04",
    ["Perlu Context?", "Do you need Context?"],
    ["`App` mengirim `price` ke `Cake`, yang langsung menampilkannya. Perlu Context?", "`App` passes `price` to `Cake`, which shows it right away. Do you need Context?"],
    ["Berapa lapis yang dilewati datanya?", "How many layers does the data go through?"],
    [
      [["Tidak. Satu lapis cukup dengan props", "No. Props are enough for one layer"], ["Dari mana datanya berasal langsung terlihat.", "You see at once where the data comes from."]],
      [["Ya, supaya lebih cepat", "Yes, to make it faster"], ["Context tidak membuatnya lebih cepat.", "Context does not make it faster."]],
      [["Ya, props hanya untuk teks", "Yes, props are only for text"], ["Props bisa membawa nilai apa pun.", "Props can carry any value."]],
      [["Ya, setiap aplikasi butuh Context", "Yes, every app needs Context"], ["Banyak aplikasi kecil tidak memerlukannya.", "Many small apps do without it."]],
    ],
  ),
  gap(
    "react-context-05",
    [
      ["Tiga langkah Context", "Three steps of Context"],
      ["Buat salurannya, isi nilainya, lalu baca di komponen lain.", "Make the channel, fill it, then read it in another component."],
      ["Fungsi pertama membuat, hook terakhir membaca. Di tengah ada satu props yang wajib.", "The first function creates, the last hook reads. In between is one required prop."],
      ["Nilai di `createContext(...)` hanya dipakai kalau tidak ada yang mengisinya.", "The value in `createContext(...)` is only used when nobody fills it."],
    ],
    'const ThemeContext = [[0]]("light");\n\n<ThemeContext [[1]]="dark">\n  <Page />\n</ThemeContext>\n\nfunction Page() {\n  const theme = [[2]](ThemeContext);\n}',
    [["createContext"], ["value"], ["useContext"]],
  ),
  component(
    "react-context-06",
    [
      ["Bahasa untuk semua", "One language for all"],
      ["Isi `LangContext` dengan `lang` di `App`, lalu baca di `Greeting`. Tampilkan `Halo` untuk `id` dan `Hello` untuk `en`. Jangan mengirim props lewat `Page`.", "Fill `LangContext` with `lang` in `App` and read it in `Greeting`. Show `Halo` for `id` and `Hello` for `en`. Do not pass props through `Page`."],
      ["Bungkus `<Page />` dengan context-nya. Di `Greeting`, pakai hook untuk membacanya.", "Wrap `<Page />` in the context. In `Greeting`, use the hook that reads it."],
      ["`Page` tidak tahu apa-apa soal bahasa, dan itu tujuannya.", "`Page` knows nothing about the language, and that is the point."],
    ],
    `import { createContext, useContext, useState } from "react";

const LangContext = createContext("id");

function Greeting() {
  return <h1>?</h1>;
}

function Page() {
  return (
    <section>
      <Greeting />
    </section>
  );
}

export default function App() {
  const [lang, setLang] = useState("id");

  return (
    <main>
      <button onClick={() => setLang(lang === "id" ? "en" : "id")}>{lang}</button>
      <Page />
    </main>
  );
}`,
    `import { createContext, useContext, useState } from "react";

const LangContext = createContext("id");

function Greeting() {
  const lang = useContext(LangContext);
  return <h1>{lang === "id" ? "Halo" : "Hello"}</h1>;
}

function Page() {
  return (
    <section>
      <Greeting />
    </section>
  );
}

export default function App() {
  const [lang, setLang] = useState("id");

  return (
    <main>
      <button onClick={() => setLang(lang === "id" ? "en" : "id")}>{lang}</button>
      <LangContext value={lang}>
        <Page />
      </LangContext>
    </main>
  );
}`,
    [
      [["Mulai dengan `Halo`", "It starts with `Halo`"], { selector: "h1", text: "Halo" }],
      [["Klik menjadi `Hello`", "A click makes it `Hello`"], { selector: "h1", text: "Hello" }, [{ click: "button" }]],
      [["Klik lagi kembali ke `Halo`", "Another click makes it `Halo`"], { selector: "h1", text: "Halo" }, [{ click: "button" }]],
    ],
  ),

  gap(
    "react-zustand-04",
    [
      ["Store pertamamu", "Your first store"],
      ["Buat store yang punya `count`, dan fungsi `add` yang menaikkannya.", "Make a store with a `count` and a function `add` that raises it."],
      ["Paketnya memberi satu fungsi pembuat. Di dalamnya ada satu fungsi untuk mengubah.", "The package gives one function that creates. Inside it you get one that changes."],
      ["Hasilnya sebuah hook, jadi namanya diawali `use`.", "The result is a hook, so its name starts with `use`."],
    ],
    "import { [[0]] } from \"zustand\";\n\nexport const useCart = create(([[1]]) => ({\n  count: 0,\n  add: () => set((state) => ({ count: [[2]].count + 1 })),\n}));",
    [["create"], ["set"], ["state"]],
  ),
  ask(
    "react-zustand-05",
    ["Ambil secukupnya", "Take only what you need"],
    ["Tombol hanya butuh fungsi `add`. Cara mana yang tidak menggambarnya ulang setiap keranjang berubah?", "A button only needs the function `add`. Which way does not draw it again each time the cart changes?"],
    ["Ambil satu bagian lewat pemilih.", "Take one part with a selector."],
    [
      [["`useCart((state) => state.add)`", "`useCart((state) => state.add)`"], ["Fungsinya tidak pernah berubah, jadi tombolnya diam.", "The function never changes, so the button stays put."]],
      [["`useCart().add`", "`useCart().add`"], ["Ini mengambil seluruh isi store dulu.", "This takes the whole store first."]],
      [["`useCart((state) => state)`", "`useCart((state) => state)`"], ["Sama saja dengan mengambil semuanya.", "That is the same as taking everything."]],
      [["`useCart((state) => ({ add: state.add }))`", "`useCart((state) => ({ add: state.add }))`"], ["Memberi objek baru setiap kali, dan bisa berputar tanpa henti.", "It returns a new object each time, and can go on forever."]],
    ],
  ),
  ask(
    "react-zustand-06",
    ["Setelah dimuat ulang", "After a reload"],
    ["Keranjang harus tetap ada setelah halaman dimuat ulang. Apa yang kamu tambahkan?", "The cart has to survive a reload. What do you add?"],
    ["Store hidup di memori, dan memori kosong setelah dimuat ulang.", "A store lives in memory, and memory is empty after a reload."],
    [
      [["`persist(...)` di sekitar isi store", "`persist(...)` around the store's contents"], ["Isinya disimpan di browser dengan nama yang kamu pilih.", "It is kept in the browser under a name you choose."]],
      [["`useMemo` di sekitar `useCart`", "`useMemo` around `useCart`"], ["`useMemo` juga hilang saat dimuat ulang.", "`useMemo` is gone after a reload too."]],
      [["Sebuah `<CartProvider>`", "A `<CartProvider>`"], ["Zustand tidak butuh provider, dan provider tidak menyimpan apa-apa.", "Zustand needs no provider, and a provider stores nothing."]],
      [["Tidak ada, store selalu tersimpan", "Nothing, a store is always saved"], ["Tanpa `persist`, isinya mulai dari awal lagi.", "Without `persist` it starts over."]],
    ],
  ),

  gap(
    "react-router-04",
    [
      ["Alamat dan komponen", "Addresses and components"],
      ["Hubungkan `/menu` dengan `Menu`, dan tampilkan `NotFound` untuk alamat lain.", "Connect `/menu` to `Menu`, and show `NotFound` for other addresses."],
      ["Satu props untuk alamatnya. Untuk \"semua yang lain\" dipakai tanda bintang.", "One prop for the address. An asterisk stands for \"everything else\"."],
      ["React Router memilih yang paling cocok, jadi urutannya tidak menentukan.", "React Router picks the best match, so the order does not matter."],
    ],
    '<Routes>\n  <Route [[0]]="/menu" element={<Menu />} />\n  <Route path="[[1]]" element={<NotFound />} />\n</Routes>',
    [["path"], ["*"]],
  ),
  ask(
    "react-router-05",
    ["Keranjang tiba-tiba kosong", "The cart is suddenly empty"],
    ["Setiap pindah halaman lewat menu, isi keranjang hilang. Menunya memakai `<a href=\"/menu\">`. Kenapa?", "Each time you go to another page through the menu, the cart is empty. The menu uses `<a href=\"/menu\">`. Why?"],
    ["Apa yang dilakukan browser saat tautan biasa diklik?", "What does a browser do with an ordinary link?"],
    [
      [["Browser memuat ulang seluruh aplikasi, jadi state mulai dari awal", "The browser loads the whole app again, so state starts over"], ["`<Link to=\"/menu\">` pindah tanpa memuat ulang.", "`<Link to=\"/menu\">` goes there without a reload."]],
      [["React Router mengosongkan state setiap pindah", "React Router clears state at each move"], ["State di luar `Routes` tetap ada kalau memakai `Link`.", "With `Link`, state outside `Routes` stays."]],
      [["Alamatnya harus `/menu.html`", "The address has to be `/menu.html`"], ["Tidak ada file seperti itu di aplikasi ini.", "There is no such file in this app."]],
      [["`href` harus diawali titik", "`href` has to start with a dot"], ["Itu tidak mencegah pemuatan ulang.", "That does not stop the reload."]],
    ],
  ),
  ask(
    "react-router-06",
    ["404 hanya di hosting", "A 404 only on the host"],
    ["Di laptop semuanya jalan. Di hosting, `/menu` jalan lewat tautan, tapi 404 saat dimuat ulang. Apa yang kurang?", "On your laptop all is well. On the host, `/menu` works through the link but gives a 404 on a reload. What is missing?"],
    ["Saat dimuat ulang, siapa yang pertama menerima alamatnya?", "On a reload, who gets the address first?"],
    [
      [["Hosting harus memberi `index.html` untuk semua alamat", "The host has to answer every address with `index.html`"], ["Setelah itu React Router yang memilih halamannya.", "After that, React Router picks the page."]],
      [["Harus ada file `menu.html`", "You need a file `menu.html`"], ["Halamannya dibuat oleh React, bukan oleh file.", "React makes the page, not a file."]],
      [["`BrowserRouter` hanya jalan di laptop", "`BrowserRouter` only works on a laptop"], ["Jalan di mana saja, asal server mengirim aplikasinya.", "It works anywhere, as long as the server sends the app."]],
      [["Route `*` belum ada", "There is no `*` route"], ["Route itu baru dibaca setelah aplikasinya termuat.", "That route is only read once the app has loaded."]],
    ],
  ),

  gap(
    "react-params-04",
    [
      ["Halaman detail", "A detail page"],
      ["Tangkap bagian alamat setelah `/menu/`, lalu baca di komponennya.", "Catch the part of the address after `/menu/` and read it in the component."],
      ["Tanda titik dua menandai bagian yang berubah. Ada hook khusus untuk membacanya.", "A colon marks the part that changes. There is a hook that reads it."],
      ["Nilainya selalu teks, juga kalau isinya angka.", "The value is always text, even when it looks like a number."],
    ],
    '<Route path="/menu/[[0]]cakeId" element={<CakeDetail />} />\n\nfunction CakeDetail() {\n  const { cakeId } = [[1]]();\n}',
    [[":"], ["useParams"]],
  ),
  ask(
    "react-params-05",
    ["Halaman anak hilang", "The child page is missing"],
    ["`/menu/pie` hanya menampilkan judul dari `MenuLayout`, tanpa detail kuenya. Apa yang lupa ditulis?", "`/menu/pie` only shows the title from `MenuLayout`, without the cake. What did you forget?"],
    ["Layout harus menyebut di mana halaman anaknya tampil.", "A layout has to say where its child page goes."],
    [
      [["`<Outlet />` di dalam `MenuLayout`", "`<Outlet />` inside `MenuLayout`"], ["Di situlah halaman anak digambar.", "That is where the child page is drawn."]],
      [["`{children}` di dalam `MenuLayout`", "`{children}` inside `MenuLayout`"], ["React Router tidak mengirim halaman anak lewat `children`.", "React Router does not pass child pages through `children`."]],
      [["`<Routes>` kedua di dalam `MenuLayout`", "A second `<Routes>` inside `MenuLayout`"], ["Route anaknya sudah ditulis. Yang kurang hanya tempatnya.", "The child routes are there. Only their place is missing."]],
      [["`index` di route detail", "`index` on the detail route"], ["`index` untuk alamat induknya, `/menu`.", "`index` is for the parent's own address, `/menu`."]],
    ],
  ),
  ask(
    "react-params-06",
    ["Disimpan di mana?", "Where do you keep it?"],
    ["Pengunjung ingin membagikan hasil pencarian \"pai\" ke temannya. Di mana kata pencariannya disimpan?", "A visitor wants to share the search for \"pie\" with a friend. Where do you keep the search word?"],
    ["Apa yang disalin orang saat membagikan halaman?", "What do people copy when they share a page?"],
    [
      [["Di alamat, seperti `/menu?q=pai`", "In the address, like `/menu?q=pie`"], ["Temannya membuka alamat itu dan melihat hasil yang sama.", "The friend opens that address and sees the same result."]],
      [["Di `useState`", "In `useState`"], ["Hanya ada di browser pengunjung itu, dan hilang saat dimuat ulang.", "It only exists in that visitor's browser and is gone after a reload."]],
      [["Di `localStorage`", "In `localStorage`"], ["Tersimpan, tapi tetap hanya di laptopnya sendiri.", "It is kept, but only on their own laptop."]],
      [["Di `useRef`", "In `useRef`"], ["Tidak tampil dan tidak bisa dibagikan.", "It does not show and cannot be shared."]],
    ],
  ),

  ask(
    "react-css-modules-04",
    ["Dua `.card`", "Two `.card`s"],
    ["`Cake.module.css` dan `Review.module.css` sama-sama punya `.card`. Apa yang terjadi?", "`Cake.module.css` and `Review.module.css` both have a `.card`. What happens?"],
    ["Akhiran file-nya menentukan.", "The ending of the file name decides."],
    [
      [["Keduanya berlaku terpisah, karena namanya dibuat unik", "Each applies on its own, because the names are made unique"], ["Di halaman, namanya menjadi seperti `_card_1x2y3_1`.", "On the page the name becomes something like `_card_1x2y3_1`."]],
      [["Yang dimuat terakhir menang", "The last one loaded wins"], ["Itu yang terjadi dengan file `.css` biasa.", "That happens with ordinary `.css` files."]],
      [["Vite menampilkan error", "Vite shows an error"], ["Nama yang sama di file berbeda memang boleh.", "The same name in different files is allowed."]],
      [["Kedua gaya digabung", "The two styles are merged"], ["Tidak ada elemen yang memakai keduanya.", "No element uses both."]],
    ],
  ),
  gap(
    "react-css-modules-05",
    [
      ["Pasang gayanya", "Apply the style"],
      ["Ambil gaya dari file module, lalu pasang class `card`.", "Bring in the styles from the module file and apply the class `card`."],
      ["Yang diimpor adalah objek. Setiap class menjadi isinya.", "What you import is an object. Every class is one of its parts."],
      ["Karena ini JavaScript, salah ketik nama class menghasilkan `undefined`, bukan error.", "As this is JavaScript, a mistyped class name gives `undefined`, not an error."],
    ],
    'import styles from "./Cake[[0]]css";\n\n<article className={[[1]]}>',
    [[".module."], ["styles.card", 'styles["card"]']],
  ),
  ask(
    "react-css-modules-06",
    ["Di file mana?", "In which file?"],
    ["Kamu mau mengganti font untuk **seluruh** halaman. Di mana kamu menulisnya?", "You want another font for the **whole** page. Where do you write it?"],
    ["CSS Modules untuk satu komponen. Ini bukan satu komponen.", "CSS Modules are for one component. This is not one component."],
    [
      [["`src/index.css`", "`src/index.css`"], ["Gaya di sana berlaku di mana-mana.", "Styles there apply everywhere."]],
      [["`src/Cake.module.css`", "`src/Cake.module.css`"], ["Itu hanya untuk `Cake`.", "That is only for `Cake`."]],
      [["Di `style={{ }}` setiap komponen", "In `style={{ }}` on every component"], ["Harus diulang, dan mudah terlewat.", "You would repeat it and easily miss one."]],
      [["`index.html`, di atribut `font`", "`index.html`, in a `font` attribute"], ["Atribut seperti itu tidak ada di HTML sekarang.", "HTML no longer has such an attribute."]],
    ],
  ),

  order(
    "react-tailwind-04",
    [
      ["Pasang Tailwind", "Set up Tailwind"],
      ["Susun langkah memasang Tailwind di proyek Vite yang sudah ada.", "Arrange the steps to add Tailwind to a Vite project you already have."],
      ["Unduh, hubungkan, muat di CSS, lalu nyalakan ulang.", "Download, connect, load it in the CSS, then restart."],
      ["Perubahan di `vite.config.js` baru pasti terbaca setelah server dinyalakan ulang.", "A change to `vite.config.js` is only sure to be read after you restart the server."],
    ],
    ["npm install tailwindcss @tailwindcss/vite", "Tambahkan tailwindcss() di vite.config.js", 'Tulis @import "tailwindcss"; di src/index.css', "npm run dev"],
    ["npm install tailwindcss @tailwindcss/vite", "Add tailwindcss() in vite.config.js", 'Write @import "tailwindcss"; in src/index.css', "npm run dev"],
  ),
  ask(
    "react-tailwind-05",
    ["Warnanya tidak muncul", "The color does not show"],
    ["`` className={`bg-${color}-700`} `` tidak memberi warna, padahal `color` berisi `green`. Kenapa?", "`` className={`bg-${color}-700`} `` gives no color, although `color` is `green`. Why?"],
    ["Tailwind membaca file-mu sebagai teks, tanpa menjalankannya.", "Tailwind reads your files as text, without running them."],
    [
      [["Tailwind tidak menemukan `bg-green-700` di dalam kode", "Tailwind does not find `bg-green-700` in your code"], ["Simpan nama lengkapnya di sebuah objek, lalu pilih dari situ.", "Keep the full names in an object and pick from it."]],
      [["Tanda kutip miring tidak boleh di `className`", "Backticks are not allowed in `className`"], ["Boleh. Hasilnya tetap teks biasa.", "They are. The result is ordinary text."]],
      [["Angka 700 tidak ada", "There is no 700"], ["Ada, asal namanya ditulis lengkap.", "There is, as long as you write the whole name."]],
      [["Harus memakai `style`", "You have to use `style`"], ["Tidak perlu. Cukup tulis nama class yang utuh.", "No need. Just write the complete class name."]],
    ],
  ),
  gap(
    "react-tailwind-06",
    [
      ["Dari CSS ke Tailwind", "From CSS to Tailwind"],
      ["Tulis class untuk `padding: 1rem`, `font-weight: 700`, dan latar `green-700` **saat disentuh kursor**.", "Write the classes for `padding: 1rem`, `font-weight: 700`, and a `green-700` background **under the mouse**."],
      ["Satu angka sama dengan 0.25rem. Keadaan ditulis di depan, dengan titik dua.", "One step is 0.25rem. The state goes in front, with a colon."],
      ["Awalan lain bekerja sama, seperti `focus:` dan `md:`.", "Other prefixes work the same way, such as `focus:` and `md:`."],
    ],
    '<button className="p-[[0]] font-[[1]] [[2]]bg-green-700">Order</button>',
    [["4"], ["bold"], ["hover:"]],
  ),

  gap(
    "react-lazy-04",
    [
      ["Tunda unduhannya", "Put off the download"],
      ["Muat `Chart` saat dibutuhkan, dan tampilkan pesan selama menunggu.", "Load `Chart` when it is needed, and show a message in the meantime."],
      ["Satu fungsi menunda, satu komponen menampilkan penggantinya.", "One function puts it off, one component shows something instead."],
      ["`import(...)` dengan kurung mengunduh file saat dipanggil, bukan di awal.", "`import(...)` with brackets downloads the file when it is called, not at the start."],
    ],
    'const Chart = [[0]](() => import("./Chart.jsx"));\n\n<[[1]] [[2]]={<p>Loading</p>}>\n  <Chart />\n</Suspense>',
    [["lazy"], ["Suspense"], ["fallback"]],
  ),
  ask(
    "react-lazy-05",
    ["Mana yang dipisah?", "What do you split off?"],
    ["Bagian mana yang paling masuk akal dimuat belakangan?", "Which part makes most sense to load later?"],
    ["Besar, dan tidak dibutuhkan semua orang.", "Large, and not needed by everyone."],
    [
      [["Halaman laporan dengan paket grafik yang besar", "A report page with a large chart package"], ["Pengunjung biasa tidak perlu mengunduhnya.", "Ordinary visitors never have to download it."]],
      [["Tombol **Pesan** di halaman utama", "The **Order** button on the first page"], ["Kecil, dan langsung dibutuhkan.", "Small, and needed right away."]],
      [["Judul toko", "The shop's title"], ["Halaman akan tampil tanpa judul dulu.", "The page would show without a title at first."]],
      [["Semua komponen, satu per satu", "Every component, one by one"], ["Puluhan unduhan kecil malah lebih lambat.", "Dozens of small downloads are slower."]],
    ],
  ),
  ask(
    "react-lazy-06",
    ["Buktinya di mana?", "Where is the proof?"],
    ["Bagaimana kamu memastikan `Chart` benar-benar dipisah?", "How do you make sure `Chart` really is split off?"],
    ["Lihat hasil yang akan dipasang, bukan kodenya.", "Look at what goes online, not at the code."],
    [
      [["Jalankan `npm run build`, lalu cari file `Chart-...js` di daftarnya", "Run `npm run build` and look for a file `Chart-...js` in the list"], ["Tab **Network** juga menunjukkan kapan file itu diunduh.", "The **Network** tab also shows when it is downloaded."]],
      [["Halamannya terasa lebih cepat", "The page feels faster"], ["Perasaan bisa menipu, apalagi di laptop sendiri.", "Feelings can fool you, especially on your own laptop."]],
      [["Tidak ada error di console", "There is no error in the console"], ["Tanpa dipisah pun tidak ada error.", "There is no error without splitting either."]],
      [["Ada kata `lazy` di kode", "The code says `lazy`"], ["Impor biasa di tempat lain bisa tetap menyatukannya.", "An ordinary import somewhere else can still keep it together."]],
    ],
  ),

  ask(
    "react-error-boundary-04",
    ["Ditangkap atau tidak?", "Caught or not?"],
    ["Error mana yang ditangkap error boundary?", "Which error does an error boundary catch?"],
    ["Penjaga ini hanya bekerja saat React menggambar.", "This guard only works while React draws."],
    [
      [["`Reviews` membaca `reviews.length` saat `reviews` bernilai `null`", "`Reviews` reads `reviews.length` while `reviews` is `null`"], ["Terjadi saat komponen digambar.", "It happens while the component is drawn."]],
      [["Error di dalam `handleClick`", "An error inside `handleClick`"], ["Pakai `try` dan `catch` di handler-nya.", "Use `try` and `catch` in the handler."]],
      [["`fetch` yang gagal di dalam effect", "A `fetch` that fails inside an effect"], ["Simpan keadaan gagalnya di state.", "Keep the failed state in state."]],
      [["Error di dalam `setTimeout`", "An error inside a `setTimeout`"], ["Jalan setelah gambarnya selesai.", "It runs after the drawing is done."]],
    ],
  ),
  ask(
    "react-error-boundary-05",
    ["Pasang di mana?", "Where does it go?"],
    ["Kalau **Ulasan** rusak, menu dan keranjang harus tetap bisa dipakai. Di mana kamu memasang penjaganya?", "When **Reviews** breaks, the menu and the cart have to keep working. Where do you put the guard?"],
    ["Yang di dalam penjaga akan diganti seluruhnya.", "Everything inside the guard gets replaced."],
    [
      [["Di sekitar `<Reviews />` saja", "Around `<Reviews />` only"], ["Hanya bagian itu yang diganti pesan.", "Only that part turns into a message."]],
      [["Di sekitar seluruh `<App />` saja", "Around the whole `<App />` only"], ["Menu dan keranjang ikut hilang.", "The menu and the cart would go too."]],
      [["Di dalam `Reviews`", "Inside `Reviews`"], ["Komponen tidak bisa menangkap errornya sendiri.", "A component cannot catch its own error."]],
      [["Di sekitar menu dan keranjang", "Around the menu and the cart"], ["Error di `Reviews` tetap mengosongkan halaman.", "An error in `Reviews` would still empty the page."]],
    ],
  ),
  order(
    "react-error-boundary-06",
    [
      ["Saat sebuah komponen rusak", "When a component breaks"],
      ["Susun yang terjadi saat `<Reviews />` di dalam error boundary rusak.", "Arrange what happens when `<Reviews />` breaks inside an error boundary."],
      ["Error dulu, lalu penjaga terdekat, lalu tampilan pengganti.", "The error first, then the nearest guard, then the replacement."],
      ["Tanpa penjaga sama sekali, React melepas seluruh aplikasi.", "Without any guard, React removes the whole app."],
    ],
    ["Reviews melempar error saat digambar", "React mencari error boundary terdekat di atasnya", "State penjaga berubah menjadi failed", "Pesan pengganti tampil, sisanya tetap jalan"],
    ["Reviews throws an error while drawing", "React looks for the nearest error boundary above it", "The guard's state becomes failed", "The replacement shows, the rest keeps working"],
  ),

  gap(
    "react-ts-props-04",
    [
      ["Tipe untuk props", "Types for props"],
      ["`size` boleh tidak dikirim, dan `onAdd` menerima `id` berupa teks tanpa memberi hasil.", "`size` may be left out, and `onAdd` takes an `id` as text and returns nothing."],
      ["Satu tanda untuk \"boleh kosong\". Fungsi tanpa hasil punya tipe sendiri.", "One sign for \"may be missing\". A function without a result has its own type."],
      ["Lupa mengirim `onAdd` sekarang langsung digarisbawahi.", "Forgetting `onAdd` is now underlined at once."],
    ],
    'type CakeProps = {\n  name: string;\n  size[[0]]: "M" | "L";\n  onAdd: (id: [[1]]) => [[2]];\n};',
    [["?"], ["string"], ["void"]],
  ),
  ask(
    "react-ts-props-05",
    ["State yang mulai kosong", "State that starts empty"],
    ["`const [cakes, setCakes] = useState([])`, lalu `cakes[0].price` memberi `Property 'price' does not exist on type 'never'`. Apa solusinya?", "`const [cakes, setCakes] = useState([])`, and then `cakes[0].price` gives `Property 'price' does not exist on type 'never'`. What do you do?"],
    ["Dari array kosong, TypeScript tidak bisa menebak isinya.", "From an empty array TypeScript cannot guess what goes in."],
    [
      [["`useState<Cake[]>([])`", "`useState<Cake[]>([])`"], ["Sekarang TypeScript tahu isinya nanti.", "Now TypeScript knows what will be in it."]],
      [["`useState<any>([])`", "`useState<any>([])`"], ["Pesannya hilang, tapi pemeriksaannya juga.", "The message is gone, but so is the checking."]],
      [["`useState([]) as Cake`", "`useState([]) as Cake`"], ["Hasil `useState` bukan sebuah kue.", "The result of `useState` is not a cake."]],
      [["`useState(Cake[])`", "`useState(Cake[])`"], ["Tipe tidak bisa dipakai sebagai nilai.", "You cannot use a type as a value."]],
    ],
  ),
  ask(
    "react-ts-props-06",
    ["Siapa yang memeriksa?", "Who checks?"],
    ["Ada props yang salah tipe, tapi `npm run dev` tetap menampilkan halaman tanpa keluhan. Apa yang harus dijalankan untuk melihat kesalahannya?", "A prop has the wrong type, but `npm run dev` shows the page without a word. What do you run to see the mistake?"],
    ["Vite hanya membuang tipenya supaya cepat.", "Vite only removes the types, to be fast."],
    [
      [["`npx tsc -b`", "`npx tsc -b`"], ["`npm run build` juga menjalankannya lebih dulu.", "`npm run build` runs it first as well."]],
      [["`npm run preview`", "`npm run preview`"], ["Itu hanya menampilkan hasil `build`.", "That only shows the result of `build`."]],
      [["`npm install`", "`npm install`"], ["Itu memasang paket.", "That installs packages."]],
      [["Memuat ulang browser", "Reload the browser"], ["Browser tidak pernah melihat tipenya.", "The browser never sees the types."]],
    ],
  ),

  gap(
    "react-ts-events-04",
    [
      ["Handler terpisah", "A separate handler"],
      ["Beri tipe untuk handler `onChange` sebuah `<input>`.", "Add the type for the `onChange` handler of an `<input>`."],
      ["Nama event-nya dulu, lalu elemen HTML-nya di dalam kurung siku.", "First the event's name, then the HTML element inside angle brackets."],
      ["Untuk `<select>`, elemennya `HTMLSelectElement`.", "For a `<select>` the element is `HTMLSelectElement`."],
    ],
    'import type { [[0]] } from "react";\n\nfunction handleName(event: ChangeEvent<[[1]]>) {\n  setName(event.target.value);\n}',
    [["ChangeEvent"], ["HTMLInputElement"]],
  ),
  ask(
    "react-ts-events-05",
    ["Tipe yang tidak perlu", "A type you do not need"],
    ["Handler mana yang **tidak** butuh tipe untuk `event`?", "Which handler needs **no** type for `event`?"],
    ["Di mana React sudah tahu event apa yang datang?", "Where does React already know which event comes?"],
    [
      [["`<input onChange={(event) => setName(event.target.value)} />`", "`<input onChange={(event) => setName(event.target.value)} />`"], ["Ditulis langsung di JSX, jadi tipenya diambil dari `onChange`.", "It is right in the JSX, so the type comes from `onChange`."]],
      [["`function handleName(event) { ... }`", "`function handleName(event) { ... }`"], ["Di sini TypeScript belum tahu akan dipasang di mana.", "Here TypeScript does not know where you will use it."]],
      [["`const handleName = (event) => { ... }` di atas `return`", "`const handleName = (event) => { ... }` above the `return`"], ["Sama saja: terpisah dari JSX, jadi butuh tipe.", "The same: apart from the JSX, so it needs a type."]],
      [["Handler di file lain", "A handler in another file"], ["Lebih jauh lagi dari JSX-nya.", "That is even further from the JSX."]],
    ],
  ),
  ask(
    "react-ts-events-06",
    ["Kenapa ada `null`?", "Why the `null`?"],
    ["`useRef<HTMLInputElement>(null)` membuat TypeScript meminta `ref.current?.focus()`. Apa alasannya?", "With `useRef<HTMLInputElement>(null)`, TypeScript asks for `ref.current?.focus()`. Why?"],
    ["Apa isi ref sebelum komponennya tampil?", "What does the ref hold before the component is on the page?"],
    [
      [["Sebelum elemennya tampil, isinya memang `null`", "Before the element is there, it really is `null`"], ["`?.` melewati panggilannya kalau elemennya belum ada.", "`?.` skips the call when there is no element yet."]],
      [["`focus` tidak ada di `<input>`", "An `<input>` has no `focus`"], ["Ada. Yang diragukan adalah elemennya.", "It has. The element itself is in doubt."]],
      [["Ref selalu berisi `null` di TypeScript", "In TypeScript a ref is always `null`"], ["Setelah tampil, isinya elemen sungguhan.", "Once it shows, it holds the real element."]],
      [["Tipenya salah tulis", "The type is misspelled"], ["Tipenya benar.", "The type is right."]],
    ],
  ),

  order(
    "react-vitest-04",
    [
      ["Tes pertama", "The first test"],
      ["Susun isi `cart.test.js` supaya memeriksa `total`.", "Arrange `cart.test.js` so it checks `total`."],
      ["Ambil alatnya, ambil fungsinya, lalu bungkus pemeriksaannya.", "Bring in the tool, bring in the function, then wrap the check."],
      ["Nama tes yang jelas memberi tahu apa yang rusak tanpa membuka kodenya.", "A clear test name tells what broke without opening the code."],
    ],
    ['import { expect, test } from "vitest";', 'import { total } from "./cart.js";', 'test("two donuts cost 14000", () => {', "  const items = [{ price: 7000, quantity: 2 }];", "  expect(total(items)).toBe(14000);", "});"],
  ),
  gap(
    "react-vitest-05",
    [
      ["Pilih pembandingnya", "Pick the right check"],
      ["Bandingkan angka, isi objek, dan fungsi yang harus melempar error.", "Compare a number, the contents of an object, and a function that has to throw."],
      ["Objek yang isinya sama belum tentu objek yang sama. Untuk error, bungkus panggilannya.", "Two objects with the same contents are not the same object. For an error, wrap the call."],
      ["Tanpa bungkus `() =>`, errornya terjadi sebelum `expect` sempat menangkapnya.", "Without the `() =>`, the error happens before `expect` can catch it."],
    ],
    "expect(total([])).[[0]](0);\nexpect(addDonut({})).[[1]]({ donut: 1 });\nexpect([[2]] discount(-1)).toThrow();",
    [["toBe", "toEqual"], ["toEqual", "toStrictEqual"], ["() =>", "()=>"]],
  ),
  ask(
    "react-vitest-06",
    ["Angka mana yang dites?", "Which numbers do you test?"],
    ["Diskon berlaku mulai dari 50000. Pasangan mana yang paling mungkin menemukan kesalahan `>` dan `>=`?", "The discount starts at 50000. Which pair is most likely to find a mistake between `>` and `>=`?"],
    ["Kesalahan seperti ini bersembunyi tepat di batasnya.", "This kind of mistake hides right at the limit."],
    [
      [["49999 dan 50000", "49999 and 50000"], ["Tepat di kedua sisi batas.", "Right on both sides of the limit."]],
      [["10000 dan 90000", "10000 and 90000"], ["Keduanya lulus, juga kalau tandanya salah.", "Both pass, even with the wrong sign."]],
      [["0 dan 1", "0 and 1"], ["Jauh dari batasnya.", "Far from the limit."]],
      [["50001 dan 60000", "50001 and 60000"], ["Keduanya di atas batas.", "Both are above the limit."]],
    ],
  ),

  gap(
    "react-rtl-04",
    [
      ["Tampilkan, lakukan, periksa", "Show, do, check"],
      ["Tampilkan komponennya, klik tombol **Order**, lalu periksa pesannya.", "Show the component, click the **Order** button, then check the message."],
      ["Tombol dicari lewat perannya. Klik harus ditunggu.", "You find a button by its role. You have to wait for a click."],
      ["Peran `button` juga yang disebut pembaca layar kepada pemakainya.", "The role `button` is also what a screen reader tells its user."],
    ],
    '[[0]](<OrderForm />);\n\n[[1]] user.click(screen.[[2]]("button", { name: "Order" }));\n\nexpect(screen.getByRole("alert")).toHaveTextContent("Enter a name");',
    [["render"], ["await"], ["getByRole"]],
  ),
  ask(
    "react-rtl-05",
    ["Memastikan tidak ada", "Making sure it is not there"],
    ["Kamu mau memeriksa bahwa pesan error **tidak** tampil. Pencari mana yang tepat?", "You want to check that an error message does **not** show. Which query is right?"],
    ["Dua dari pencari ini langsung menggagalkan tes kalau tidak menemukan apa-apa.", "Two of these fail the test as soon as they find nothing."],
    [
      [["`queryByRole(\"alert\")`", "`queryByRole(\"alert\")`"], ["Memberi `null`, yang bisa diperiksa dengan `.not.toBeInTheDocument()`.", "It gives `null`, which `.not.toBeInTheDocument()` can check."]],
      [["`getByRole(\"alert\")`", "`getByRole(\"alert\")`"], ["Tes gagal sebelum sampai ke pemeriksaanmu.", "The test fails before it gets to your check."]],
      [["`findByRole(\"alert\")`", "`findByRole(\"alert\")`"], ["Menunggu, lalu gagal karena tidak ditemukan.", "It waits, then fails because it finds nothing."]],
      [["`document.querySelector(\".error\")`", "`document.querySelector(\".error\")`"], ["Bergantung pada nama class, yang tidak dilihat pengunjung.", "It depends on a class name, which visitors never see."]],
    ],
  ),
  ask(
    "react-rtl-06",
    ["Tes yang tahan lama", "A test that lasts"],
    ["Kamu mengganti nama class dan menyusun ulang `div`. Tampilannya sama. Tes mana yang tetap lulus?", "You rename a class and move some `div`s around. It looks the same. Which test still passes?"],
    ["Cari yang memakai apa yang dilihat pengunjung.", "Look for the one that uses what visitors see."],
    [
      [["`getByLabelText(\"Name\")`", "`getByLabelText(\"Name\")`"], ["Labelnya tetap sama bagi pengunjung.", "For visitors the label is still the same."]],
      [["`container.querySelector(\".form-input\")`", "`container.querySelector(\".form-input\")`"], ["Gagal begitu nama class-nya berubah.", "It fails as soon as the class name changes."]],
      [["`container.firstChild.children[1]`", "`container.firstChild.children[1]`"], ["Gagal begitu susunannya berubah.", "It fails as soon as the order changes."]],
      [["Membandingkan seluruh HTML", "Comparing all of the HTML"], ["Setiap perubahan kecil menggagalkannya.", "Every small change breaks it."]],
    ],
  ),

  ask(
    "react-todo-app-04",
    ["State atau hitungan?", "State or a sum?"],
    ["Mana yang **tidak** perlu disimpan di state?", "Which of these does **not** belong in state?"],
    ["Cari yang bisa didapat dari state lain.", "Look for what you can get from other state."],
    [
      [["Jumlah tugas yang belum selesai", "The number of tasks still to do"], ["Bisa dihitung dari `tasks`, jadi tidak pernah meleset.", "You can work it out from `tasks`, so it is never wrong."]],
      [["Daftar tugas", "The list of tasks"], ["Ini data utamanya.", "This is the main data."]],
      [["Teks yang sedang diketik", "The text you are typing"], ["Tidak bisa didapat dari tempat lain.", "You cannot get it from anywhere else."]],
      [["Saringan yang dipilih", "The chosen filter"], ["Pilihan pengunjung harus diingat.", "The visitor's choice has to be remembered."]],
    ],
  ),
  ask(
    "react-todo-app-05",
    ["Hilang setelah dimuat ulang", "Gone after a reload"],
    ["Effect sudah menyimpan `tasks` ke `localStorage`, tapi setelah dimuat ulang daftarnya kosong. Apa yang lupa dilakukan?", "An effect saves `tasks` to `localStorage`, but after a reload the list is empty. What is missing?"],
    ["Menyimpan baru separuh pekerjaannya.", "Saving is only half the job."],
    [
      [["Membaca penyimpanannya sebagai nilai awal `useState`", "Reading the storage as the first value of `useState`"], ["`useState(() => JSON.parse(...) ?? [])` membacanya sekali di awal.", "`useState(() => JSON.parse(...) ?? [])` reads it once at the start."]],
      [["Memanggil `localStorage.save()`", "Calling `localStorage.save()`"], ["`setItem` sudah langsung menyimpan.", "`setItem` already saves at once."]],
      [["Mengosongkan daftar di akhir effect", "Emptying the list at the end of the effect"], ["Effect-nya malah hanya menyimpan sekali.", "Then the effect would save only once."]],
      [["Memakai `useRef` untuk `tasks`", "Using `useRef` for `tasks`"], ["Ref juga mulai dari awal setelah dimuat ulang.", "A ref starts over after a reload too."]],
    ],
  ),
  component(
    "react-todo-app-06",
    [
      ["Daftar belanja", "A shopping list"],
      ["Saat form dikirim, tambahkan teksnya ke daftar dan kosongkan isiannya. Teks kosong tidak boleh masuk.", "When the form is sent, add the text to the list and empty the field. Empty text may not get in."],
      ["Di `handleSubmit`: cegah pemuatan ulang, periksa teksnya dengan `trim`, buat array baru, lalu kosongkan.", "In `handleSubmit`: prevent the reload, check the text with `trim`, make a new array, then empty it."],
      ["Pola ini sama untuk hampir semua form yang menambah sesuatu.", "It is the same pattern for nearly every form that adds something."],
    ],
    `import { useState } from "react";

export default function App() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");

  function handleSubmit(event) {
    // TODO
  }

  return (
    <form onSubmit={handleSubmit}>
      <input aria-label="Item" value={text} onChange={(event) => setText(event.target.value)} />
      <button>Add</button>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.text}</li>
        ))}
      </ul>
      <p>[{text}]</p>
    </form>
  );
}`,
    `import { useState } from "react";

export default function App() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (text.trim() === "") return;
    setItems([...items, { id: items.length + 1, text: text.trim() }]);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input aria-label="Item" value={text} onChange={(event) => setText(event.target.value)} />
      <button>Add</button>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.text}</li>
        ))}
      </ul>
      <p>[{text}]</p>
    </form>
  );
}`,
    [
      [["`Flour` masuk ke daftar", "`Flour` gets into the list"], { selector: "li:last-child", text: "Flour" }, [{ type: "input", text: "Flour" }, { click: "button" }]],
      [["Isiannya kosong lagi", "The field is empty again"], { selector: "p", text: "[]" }],
      [["`Sugar` ditambahkan di bawahnya", "`Sugar` is added below it"], { selector: "li:last-child", text: "Sugar" }, [{ type: "input", text: "Sugar" }, { click: "button" }]],
      [["Teks berisi spasi saja tidak masuk", "Text with only spaces does not get in"], { selector: "li", count: 2 }, [{ type: "input", text: "   " }, { click: "button" }]],
    ],
  ),

  ask(
    "react-movie-search-04",
    ["Empat huruf, berapa permintaan?", "Four letters, how many requests?"],
    ["Pengunjung mengetik \"bake\" dengan cepat. `useDebounced` menunggu 400 milidetik. Berapa permintaan yang dikirim?", "A visitor types \"bake\" quickly. `useDebounced` waits 400 milliseconds. How many requests are sent?"],
    ["Setiap ketikan membatalkan penghitung waktu sebelumnya.", "Every key cancels the timer before it."],
    [
      [["Satu", "One"], ["Hanya ketikan terakhir yang sempat menunggu sampai selesai.", "Only the last key gets to wait it out."]],
      [["Empat", "Four"], ["Itu yang terjadi tanpa penundaan.", "That happens without the delay."]],
      [["Dua", "Two"], ["Penghitung untuk huruf pertama sudah dibatalkan.", "The timer for the first letter was cancelled."]],
      [["Nol", "None"], ["Setelah berhenti mengetik, permintaannya tetap dikirim.", "Once the typing stops, the request is still sent."]],
    ],
  ),
  ask(
    "react-movie-search-05",
    ["Jawaban yang terlambat", "A late answer"],
    ["Pencarian \"ba\" lambat, \"bake\" cepat. Tanpa `abort`, apa yang bisa terjadi?", "The search for \"ba\" is slow, the one for \"bake\" is fast. What can happen without `abort`?"],
    ["Jawaban tidak selalu datang sesuai urutan permintaan.", "Answers do not always arrive in the order you asked."],
    [
      [["Hasil \"ba\" datang belakangan dan menimpa hasil \"bake\"", "The result for \"ba\" arrives later and overwrites \"bake\""], ["`abort` membatalkan permintaan lama sebelum yang baru dikirim.", "`abort` cancels the old request before the new one goes out."]],
      [["Browser menampilkan kedua hasil", "The browser shows both results"], ["State hanya menyimpan satu daftar.", "The state only holds one list."]],
      [["Server menolak permintaan kedua", "The server refuses the second request"], ["Server menjawab keduanya.", "The server answers both."]],
      [["Tidak ada masalah, urutannya selalu sama", "Nothing, the order is always the same"], ["Internet tidak menjaminnya.", "The internet does not promise that."]],
    ],
  ),
  component(
    "react-movie-search-06",
    [
      ["Data yang bolong", "Data with gaps"],
      ["Lengkapi `ShowCard`: tampilkan tahun dari `premiered` (empat huruf pertama), atau `?` kalau nilainya `null`. Contoh: `<li>Bake Squad (2021)</li>`.", "Complete `ShowCard`: show the year from `premiered` (the first four characters), or `?` when it is `null`. For example `<li>Bake Squad (2021)</li>`."],
      ["`?.` melewati nilai kosong, dan `??` memberi penggantinya.", "`?.` skips an empty value, and `??` gives a replacement."],
      ["Data dari luar jarang selengkap contoh di dokumentasinya.", "Data from outside is rarely as complete as the example in the docs."],
    ],
    `const shows = [
  { id: 1, name: "Bake Squad", premiered: "2021-08-11" },
  { id: 2, name: "Night Oven", premiered: null },
  { id: 3, name: "Sweet Home", premiered: "2009-01-02" },
];

function ShowCard({ show }) {
  return <li></li>;
}

export default function App() {
  return (
    <ul>
      {shows.map((show) => (
        <ShowCard key={show.id} show={show} />
      ))}
    </ul>
  );
}`,
    `const shows = [
  { id: 1, name: "Bake Squad", premiered: "2021-08-11" },
  { id: 2, name: "Night Oven", premiered: null },
  { id: 3, name: "Sweet Home", premiered: "2009-01-02" },
];

function ShowCard({ show }) {
  return <li>{show.name} ({show.premiered?.slice(0, 4) ?? "?"})</li>;
}

export default function App() {
  return (
    <ul>
      {shows.map((show) => (
        <ShowCard key={show.id} show={show} />
      ))}
    </ul>
  );
}`,
    [
      [["Tahunnya tampil", "The year shows"], { selector: "li:nth-child(1)", text: "Bake Squad (2021)" }],
      [["Tanpa tanggal menampilkan `?`", "Without a date it shows `?`"], { selector: "li:nth-child(2)", text: "Night Oven (?)" }],
      [["Yang ketiga juga benar", "The third is right too"], { selector: "li:nth-child(3)", text: "Sweet Home (2009)" }],
    ],
  ),

  order(
    "react-final-project-04",
    [
      ["Urutan membangun", "The order of building"],
      ["Susun langkah membangun toko supaya setiap bagian bisa dicoba sebelum lanjut.", "Arrange the steps to build the shop so you can try each part before you go on."],
      ["Data, aturan, bukti aturannya benar, tampilan, lalu internet.", "Data, rules, proof that the rules are right, what people see, then the internet."],
      ["Kesalahan yang ditemukan di langkah tiga jauh lebih murah daripada di langkah lima.", "A mistake you find in step three costs far less than one in step five."],
    ],
    ["Tulis menu.json", "Tulis aturan keranjang di cart.js", "Tes aturannya dengan Vitest", "Buat Menu, Cart, dan App", "Build, lalu pasang folder dist"],
    ["Write menu.json", "Write the cart's rules in cart.js", "Test the rules with Vitest", "Build Menu, Cart and App", "Run build, then put the folder dist online"],
  ),
  ask(
    "react-final-project-05",
    ["Harga di keranjang", "Prices in the cart"],
    ["Keranjang hanya menyimpan `{ donut: 2 }`, tanpa harga. Apa untungnya?", "The cart only holds `{ donut: 2 }`, without a price. What is good about that?"],
    ["Bayangkan harga di menu berubah besok.", "Imagine the price on the menu changes tomorrow."],
    [
      [["Total selalu memakai harga terbaru dari menu", "The total always uses the latest price from the menu"], ["Tidak ada dua harga yang bisa berbeda.", "There are never two prices that can differ."]],
      [["Kodenya lebih cepat dibaca browser", "The browser reads the code faster"], ["Bedanya tidak terasa.", "You would not notice."]],
      [["`localStorage` tidak bisa menyimpan angka", "`localStorage` cannot hold numbers"], ["`JSON.stringify` menyimpannya tanpa masalah.", "`JSON.stringify` stores them without trouble."]],
      [["Pengunjung tidak bisa melihat harganya", "Visitors cannot see the price"], ["Harganya tetap tampil, diambil dari menu.", "The price still shows, taken from the menu."]],
    ],
  ),
  ask(
    "react-final-project-06",
    ["Folder yang dipasang", "The folder that goes online"],
    ["Apa yang kamu unggah ke hosting?", "What do you upload to the host?"],
    ["Yang dibuat oleh `npm run build`.", "What `npm run build` makes."],
    [
      [["Folder `dist`", "The folder `dist`"], ["Isinya HTML, CSS, dan JavaScript yang dibaca browser.", "It holds the HTML, CSS and JavaScript a browser reads."]],
      [["Folder `src`", "The folder `src`"], ["Browser tidak bisa membaca `.jsx`.", "A browser cannot read `.jsx`."]],
      [["Seluruh proyek dengan `node_modules`", "The whole project with `node_modules`"], ["Ratusan megabyte yang tidak dibutuhkan pengunjung.", "Hundreds of megabytes no visitor needs."]],
      [["Hanya `index.html` dari folder proyek", "Only the `index.html` from the project folder"], ["Halaman itu menunjuk ke `src/main.jsx`, yang tidak ikut diunggah.", "That page points at `src/main.jsx`, which you did not upload."]],
    ],
  ),
  component(
    "react-final-project-07",
    [
      ["Kasir kecil", "A small checkout"],
      ["Lengkapi `add` dan `total`. `add` menaikkan jumlah kue yang diklik di dalam `cart`, dan `total` menjumlahkan harga kali jumlah.", "Complete `add` and `total`. `add` raises the number of the cake you click in `cart`, and `total` adds up price times quantity."],
      ["Kue yang belum ada di keranjang dianggap 0 dengan `??`. Untuk total, `reduce` melewati menu.", "A cake that is not in the cart counts as 0 with `??`. For the total, `reduce` goes over the menu."],
      ["Total tidak disimpan di state, jadi tidak pernah tertinggal.", "The total is not in state, so it is never behind."],
    ],
    `import { useState } from "react";

const menu = [
  { id: "donut", name: "Donut", price: 7000 },
  { id: "pie", name: "Pie", price: 12000 },
];

export default function App() {
  const [cart, setCart] = useState({});

  function add(id) {
    // TODO
  }

  const total = 0; // TODO

  return (
    <main>
      {menu.map((cake) => (
        <button key={cake.id} onClick={() => add(cake.id)}>
          {cake.name} × {cart[cake.id] ?? 0}
        </button>
      ))}
      <p>Rp{total}</p>
    </main>
  );
}`,
    `import { useState } from "react";

const menu = [
  { id: "donut", name: "Donut", price: 7000 },
  { id: "pie", name: "Pie", price: 12000 },
];

export default function App() {
  const [cart, setCart] = useState({});

  function add(id) {
    setCart({ ...cart, [id]: (cart[id] ?? 0) + 1 });
  }

  const total = menu.reduce((sum, cake) => sum + cake.price * (cart[cake.id] ?? 0), 0);

  return (
    <main>
      {menu.map((cake) => (
        <button key={cake.id} onClick={() => add(cake.id)}>
          {cake.name} × {cart[cake.id] ?? 0}
        </button>
      ))}
      <p>Rp{total}</p>
    </main>
  );
}`,
    [
      [["Keranjang kosong bernilai `Rp0`", "An empty cart is `Rp0`"], { selector: "p", text: "Rp0" }],
      [["Dua donat: `Rp14000`", "Two donuts: `Rp14000`"], { selector: "p", text: "Rp14000" }, [{ click: "button:nth-of-type(1)" }, { click: "button:nth-of-type(1)" }]],
      [["Tambah satu pai: `Rp26000`", "Add a pie: `Rp26000`"], { selector: "p", text: "Rp26000" }, [{ click: "button:nth-of-type(2)" }]],
      [["Jumlah donatnya tidak hilang", "The donuts are still there"], { selector: "button:nth-of-type(1)", text: "Donut × 2" }],
    ],
  ),
];

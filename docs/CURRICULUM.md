# CURRICULUM — Coding Class

> Peta lengkap seluruh materi: track → modul → materi.
> Setiap **materi** mengikuti template di `CONTENT_GUIDE.md` dan minimal punya 1 contoh TryIt (jika runner mendukung) serta 2–5 latihan.
> Setiap **modul** ditutup dengan mini project atau kuis bab.
> Setiap **track** ditutup dengan ujian akhir (Fase 3: sertifikat).

Keterangan runner: 🟢 jalan di browser · 🟡 sebagian · ⚪ statis (kode + output tertulis)
Keterangan fase: **F1** MVP · **F2** · **F3**

---

## Ringkasan Track

| # | Track | Runner | Fase |
|---|---|---|---|
| 0 | Mulai Ngoding | 🟢 html/js | F1 |
| 1 | HTML | 🟢 html | F1 |
| 2 | CSS | 🟢 html | F1 |
| 3 | JavaScript | 🟢 html + js | F1 |
| 4 | Git & GitHub | ⚪ (simulasi terminal sederhana) | F2 |
| 5 | TypeScript | 🟡 (transpile di browser, lalu jalan di js runner) | F2 |
| 6 | Struktur Data & Algoritma | 🟢 js + python, visualizer | F2 |
| 7 | Python | 🟢 python (Pyodide) | F2 |
| 8 | SQL & Database | 🟢 sql (sql.js) | F2 |
| 9 | Tailwind CSS | 🟢 html (Tailwind Play CDN di iframe) | F2 |
| 10 | React | 🟢 react (Sandpack) | F2 |
| 11 | Next.js | 🟡 Sandpack (sebagian) + statis | F3 |
| 12 | Vue | 🟢 Sandpack | F3 |
| 13 | Node.js & Express | 🟡 Sandpack node (sebagian) + statis | F3 |
| 14 | PHP | 🟢 php-wasm | F3 |
| 15 | Laravel | ⚪ statis + proyek lokal | F3 |
| 16 | Go | ⚪ statis | F3 |
| 17 | Rust | ⚪ statis | F3 |
| 18 | Java | ⚪ statis | F3 |
| 19 | Web Lanjutan (HTTP, API, Keamanan, Performa, Aksesibilitas) | 🟡 | F3 |
| 20 | Linux, Docker & DevOps | ⚪ | F3 |
| 21 | Persiapan Interview | 🟢 js + python | F3 |

---

## 0. Mulai Ngoding (F1)
1. **Kenalan dengan Dunia Coding**: apa itu programming · bahasa pemrograman · frontend, backend, fullstack · cara belajar yang efektif
2. **Cara Kerja Web**: internet & browser · client & server · HTTP sederhana · domain, DNS, hosting
3. **Siapin Alat Tempur**: install VS Code · extension wajib · browser DevTools · cara pakai Coding Class Playground
4. **Terminal Dasar**: apa itu terminal · cd, ls, mkdir, touch, rm · path relatif vs absolut
5. **Logika Pemrograman**: algoritma sehari-hari · flowchart · pseudocode
- Mini project: tulis algoritma "bikin mie instan" lalu ubah jadi flowchart

## 1. HTML (F1)
1. **Pengenalan**: apa itu HTML · struktur dokumen · elemen, tag, atribut · komentar · editor & live preview
2. **Teks & Format**: heading · paragraf · line break & horizontal rule · format teks (strong, em, mark, small, del, ins, sub, sup) · quotation & citation · `pre` dan `code`
3. **Link & Media**: hyperlink & target · path file · gambar & atribut alt · `picture` & gambar responsif · audio · video · iframe & embed · favicon
4. **List & Tabel**: unordered, ordered, description list · nested list · tabel dasar · thead/tbody/tfoot · colspan & rowspan · caption · styling tabel dasar
5. **Struktur & Semantic**: block vs inline · div & span · class & id · semantic elements (header, nav, main, section, article, aside, footer) · layout halaman
6. **Form**: form & action/method · input text, email, password, number, date, color, range, file, checkbox, radio · label · textarea · select & option · button · fieldset & legend · validasi HTML (required, pattern, min/max) · datalist
7. **Head & SEO**: `<head>` · meta charset & viewport · title & description · Open Graph · link CSS & script
8. **HTML Lanjutan**: entities & simbol · emoji & charset · aksesibilitas (ARIA dasar, landmark, alt) · `details`/`summary` · `dialog` · canvas (intro) · SVG (intro) · HTML APIs (geolocation, drag & drop, web storage — pengantar)
- Mini project modul: kartu profil · resep makanan · formulir pendaftaran
- **Proyek akhir**: halaman portofolio statis

## 2. CSS (F1)
1. **Pengenalan**: cara menulis CSS (inline, internal, eksternal) · sintaks · komentar
2. **Selektor**: elemen, class, id · grouping · combinator · attribute selector · pseudo-class · pseudo-element · `:is`, `:where`, `:not`, `:has`
3. **Cascade**: specificity · inheritance · `!important` · urutan
4. **Warna & Unit**: named, hex, rgb, hsl, oklch · opacity · unit px, %, em, rem, vw/vh, ch · `calc`, `clamp`, `min`, `max`
5. **Box Model**: content, padding, border, margin · `box-sizing` · margin collapse · width/height · overflow
6. **Teks & Font**: font-family · Google Fonts · ukuran & weight · line-height · text-align, decoration, transform · letter & word spacing · text-shadow
7. **Background & Border**: background color, image, size, position, repeat · gradient · border & border-radius · box-shadow · outline
8. **Display & Position**: display (block, inline, inline-block, none) · position (static, relative, absolute, fixed, sticky) · z-index · float & clear (sejarah)
9. **Flexbox**: container & item · direction · justify & align · wrap · gap · flex-grow, shrink, basis · order · pola layout umum
10. **Grid**: template columns & rows · fr unit · gap · grid-area & template areas · auto-fit & minmax · alignment · subgrid
11. **Responsive Design**: mobile first · media query · gambar responsif · container query · typography fluid
12. **Transisi & Animasi**: transition · transform (translate, rotate, scale) · keyframes · timing function · `prefers-reduced-motion`
13. **CSS Modern**: custom properties (variabel) · nesting · `@layer` · logical properties · aspect-ratio · `color-mix` · dark mode dengan `prefers-color-scheme`
14. **Praktik Baik**: penamaan (BEM) · reset/normalize · aksesibilitas visual (kontras, focus) · debugging dengan DevTools
- Mini project: navbar responsif · kartu produk · galeri grid · landing page
- **Proyek akhir**: website portofolio responsif lengkap

## 3. JavaScript (F1)
1. **Pengenalan**: apa itu JS · cara menjalankan (script tag, console) · `console.log` · komentar
2. **Variabel & Tipe Data**: let, const, var · string, number, boolean, null, undefined, bigint, symbol · `typeof` · konversi tipe
3. **Operator**: aritmatika · penugasan · perbandingan (== vs ===) · logika · nullish `??` · optional chaining `?.` · ternary
4. **Kontrol Alur**: if/else · switch · truthy & falsy
5. **Perulangan**: for · while · do…while · break & continue · for…of · for…in
6. **Function**: deklarasi & expression · parameter & return · default parameter · arrow function · callback · scope · hoisting
7. **String**: template literal · method string (slice, split, includes, replace, trim, padStart, dan lainnya)
8. **Number & Math**: method number · `Math` · angka acak · `toFixed` · NaN & Infinity
9. **Array**: membuat & mengakses · push/pop/shift/unshift · slice/splice · `map`, `filter`, `reduce`, `find`, `some`, `every`, `sort`, `flat` · destructuring · spread
10. **Object**: properti & method · destructuring · spread · `Object.keys/values/entries` · JSON
11. **Date**: membuat tanggal · format tanggal (Intl) · menghitung selisih
12. **DOM**: apa itu DOM · memilih elemen · mengubah teks, HTML, atribut, style, class · membuat & menghapus elemen · traversing
13. **Events**: addEventListener · event object · event umum (click, input, submit, keydown) · bubbling & delegation · preventDefault
14. **Form & Validasi**: membaca nilai input · validasi custom · menampilkan pesan error
15. **Penyimpanan Browser**: localStorage & sessionStorage · cookies (pengantar)
16. **Error Handling**: try/catch/finally · throw · jenis error · debugging dengan DevTools
17. **Asynchronous**: sync vs async · setTimeout & setInterval · callback hell · Promise · async/await · event loop (visual)
18. **Fetch & API**: HTTP request · fetch GET/POST · menangani response & error · API publik gratis
19. **ES Modules**: import/export · struktur file proyek
20. **OOP**: class · constructor · method · getter/setter · inheritance · static · private field (#)
21. **Konsep Lanjutan**: `this` · closure · prototype · higher-order function · Map & Set · iterator & generator · regex · immutability
- Mini project: kalkulator · to-do list (localStorage) · kuis interaktif · aplikasi cuaca (API publik gratis) · game tebak angka
- **Proyek akhir**: aplikasi catatan keuangan sederhana

## 4. Git & GitHub (F2)
1. Apa itu version control · install & konfigurasi
2. init, status, add, commit, log, diff
3. branch, switch, merge, konflik
4. remote, push, pull, clone, fork
5. Pull request & code review · `.gitignore` · README yang bagus
6. Alur kerja tim (GitHub Flow) · tag & release · GitHub Pages
- Simulasi terminal di browser (perintah terbatas, hanya untuk latihan)

## 5. TypeScript (F2)
1. Kenapa TypeScript · setup · tipe dasar
2. Array, tuple, enum, union, literal type
3. Type alias & interface · optional & readonly
4. Function types · overload
5. Generics
6. Narrowing · type guard · discriminated union
7. Utility types (Partial, Pick, Omit, Record, dan lainnya)
8. Class & access modifier
9. Modules & declaration file · tsconfig
10. TypeScript dengan React (pengantar)

## 6. Struktur Data & Algoritma (F2)
Contoh kode dalam **JavaScript dan Python** (tab). Semua struktur punya `<Visualizer>`.
1. **Dasar**: apa itu struktur data & algoritma · **Big O** (waktu & ruang) · analisis loop
2. **Array & String**: operasi & kompleksitas · array dinamis · teknik two pointers · sliding window · prefix sum
3. **Hash Table**: hashing · collision · Map/Set/dict · pola frequency counter
4. **Linked List**: singly · doubly · circular · operasi · deteksi siklus (fast & slow pointer)
5. **Stack**: konsep LIFO · implementasi · kasus (cek kurung, undo)
6. **Queue**: konsep FIFO · circular queue · deque · priority queue
7. **Rekursi**: base case · call stack (visual) · rekursi vs iterasi · memoization
8. **Sorting**: bubble · selection · insertion · merge · quick · heap · counting · radix · perbandingan & stabilitas
9. **Searching**: linear · binary search & variasinya
10. **Tree**: terminologi · binary tree · traversal (pre/in/post/level order) · Binary Search Tree · balanced tree (AVL, pengantar)
11. **Heap**: min/max heap · heapify · aplikasi
12. **Trie**: insert, search · autocomplete
13. **Graph**: representasi (adjacency list & matrix) · BFS · DFS · topological sort · Dijkstra · union-find · MST (Kruskal/Prim)
14. **Paradigma Algoritma**: greedy · divide & conquer · backtracking · dynamic programming (top-down & bottom-up, knapsack, LCS)
15. **Bit Manipulation** (bonus)
- Latihan: 5–10 soal per modul, bertingkat mudah → sulit

## 7. Python (F2)
1. Pengenalan & cara menjalankan · print & input · komentar
2. Variabel & tipe data · casting · operator
3. String & f-string · method string
4. Kondisi · perulangan (for, while, range)
5. List · tuple · set · dictionary · comprehension
6. Function · argumen (*args, **kwargs) · lambda · scope
7. Module & package · pip & virtual environment (statis)
8. Error handling · file I/O (sistem file virtual Pyodide)
9. OOP: class, inheritance, magic method, dataclass
10. Iterator, generator, decorator
11. Library standar penting (math, random, datetime, collections, json)
12. Pengantar: web dengan FastAPI/Django (statis) · data dengan pandas (pengantar, opsional)
- Mini project: game batu-gunting-kertas · pengelola kontak · analisis data sederhana

## 8. SQL & Database (F2)
1. Apa itu database · relasional vs non-relasional · tabel, baris, kolom
2. SELECT · WHERE · ORDER BY · LIMIT · DISTINCT
3. Operator: AND/OR/NOT · IN · BETWEEN · LIKE · IS NULL
4. Fungsi agregat · GROUP BY · HAVING
5. JOIN (INNER, LEFT, RIGHT, FULL, SELF)
6. Subquery · CTE (`WITH`) · UNION
7. INSERT · UPDATE · DELETE
8. CREATE TABLE · tipe data · constraint (PK, FK, UNIQUE, NOT NULL, CHECK) · ALTER · DROP
9. Index · view · transaksi (ACID)
10. Desain database: ERD · normalisasi (1NF–3NF) · relasi
11. Window function (ROW_NUMBER, RANK, SUM OVER)
12. Perbedaan MySQL, PostgreSQL, SQLite · pengantar MongoDB & Redis (statis)
- Semua latihan memakai dataset bertema lokal (contoh: toko online, data mahasiswa)

## 9. Tailwind CSS (F2)
1. Konsep utility-first · setup
2. Spacing, warna, tipografi
3. Flex & grid dengan Tailwind
4. Responsive & state (hover, focus) · dark mode
5. Kustomisasi tema · komponen reusable
- Mini project: ulang landing page dari track CSS memakai Tailwind

## 10. React (F2)
1. Kenapa React · setup (Vite) · JSX
2. Komponen & props · children
3. State (`useState`) · event handling
4. Conditional rendering · list & key
5. Form (controlled input)
6. `useEffect` & side effect · fetch data
7. `useRef`, `useMemo`, `useCallback`, `useReducer`
8. Custom hooks
9. Context API · state management (pengantar Zustand)
10. Routing (React Router)
11. Styling di React (CSS Modules, Tailwind)
12. Performa · error boundary · Suspense
13. React + TypeScript
14. Testing dasar
- Mini project: to-do app · movie search (API publik) · keranjang belanja

## 11. Next.js (F3)
App Router · layout & page · server vs client component · data fetching & caching · route handler (API) · metadata & SEO · image & font · autentikasi (pengantar) · deploy ke Vercel
- Proyek: blog MDX

## 12. Vue (F3)
Template syntax · reactivity (ref, reactive) · komponen & props · event & emit · directive (v-if, v-for, v-model) · computed & watch · Composition API · Vue Router · Pinia
- Proyek: to-do app

## 13. Node.js & Express (F3)
1. Apa itu Node · runtime & event loop · npm & package.json
2. Module (CommonJS vs ESM) · fs · path · http
3. Express: routing · middleware · request/response · error handling
4. REST API: CRUD · status code · validasi (Zod)
5. Database: SQL dengan Prisma/Drizzle · MongoDB dengan Mongoose (pengantar)
6. Autentikasi: hashing password · JWT · session
7. Upload file · environment variable · keamanan dasar
8. Testing API · dokumentasi API
9. Deploy
- Proyek: REST API catatan + autentikasi

## 14. PHP (F3)
Sintaks & variabel · tipe data · string & array · kondisi & loop · function · superglobal & form · session & cookie · OOP · namespace & Composer · PDO & database · keamanan (SQL injection, XSS, password_hash)

## 15. Laravel (F3)
1. Install (Composer, Laravel Herd/Sail) · struktur folder · Artisan
2. Routing · controller · request & response
3. Blade templating · layout & komponen
4. Database: migration · seeder & factory · query builder
5. Eloquent ORM: model · relasi (one-to-one, one-to-many, many-to-many) · eager loading
6. Validasi · form request
7. Autentikasi (Breeze) · authorization (gate, policy)
8. File storage · mail · queue (pengantar)
9. REST API dengan Laravel · Sanctum
10. Testing (Pest) · deploy
- Proyek: aplikasi blog/CMS lengkap (dijalankan di komputer sendiri, langkah demi langkah)

## 16. Go (F3)
Sintaks dasar · tipe & variabel · function · struct & method · interface · slice & map · error handling · goroutine & channel · package & module · `net/http` · membuat REST API

## 17. Rust (F3)
Install & Cargo · variabel & mutability · tipe data · function · control flow · **ownership** · borrowing & reference · slice · struct · enum & `match` · `Option` & `Result` · error handling · collection (Vec, String, HashMap) · trait & generic · lifetime (pengantar) · module · testing · proyek CLI

## 18. Java (F3)
Sintaks & JVM · tipe data · kontrol alur · method · OOP (class, inheritance, polymorphism, abstraction, interface) · exception · collection framework · generics · stream & lambda · pengantar Spring Boot

## 19. Web Lanjutan (F3)
HTTP lengkap (method, header, status, CORS) · REST vs GraphQL · WebSocket (pengantar) · **keamanan web** (XSS, CSRF, SQL injection, OWASP Top 10) · **performa web** (Core Web Vitals, lazy load, caching) · **aksesibilitas** (WCAG, screen reader) · SEO teknis · PWA

## 20. Linux, Docker & DevOps (F3)
Linux CLI lanjutan (permission, process, pipe) · SSH · Docker (image, container, Dockerfile, volume, compose) · CI/CD dengan GitHub Actions · deploy (Vercel, VPS) · monitoring dasar

## 21. Persiapan Interview (F3)
Pola soal (two pointers, sliding window, BFS/DFS, DP) · 100 soal bertingkat (Easy/Medium/Hard) · pertanyaan konsep frontend & backend · tips system design dasar · tips CV & portofolio

---

## Roadmap Karier (F2)
Jalur yang menyusun track di atas secara berurutan:
- **Frontend Developer**: 0 → 1 → 2 → 3 → 4 → 9 → 5 → 10 → 11 → 19
- **Backend Laravel**: 0 → 1 → 2 → 3 → 4 → 8 → 14 → 15 → 20
- **Fullstack JavaScript**: 0 → 1 → 2 → 3 → 4 → 5 → 10 → 8 → 13 → 11 → 20
- **Python Developer**: 0 → 7 → 6 → 8 → 4 → 20
- **Siap Interview**: 3 atau 7 → 6 → 21

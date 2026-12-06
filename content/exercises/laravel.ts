import { arrange, blank, quiz } from "@/lib/exercise-pack";

// laravel course. Each exercise: Indonesian first, then English in the same order.
const pack = [
  quiz("laravel-kenalan-01", 2, {
    title: "Siapa yang urus database?",
    prompt: "Laravel memakai pola MVC. Bagian mana yang bertugas membaca dan menyimpan data ke tabel `posts`?",
    hint: "M, V, C: salah satunya mewakili data.",
    options: [
      ["View", "View hanya menampilkan halaman, tidak menyentuh database."],
      ["Controller", "Controller mengatur alur, tapi urusan tabel diserahkan ke bagian lain."],
      ["Model", "Betul. Model (misalnya `Post`) mewakili tabel dan dipakai untuk baca/tulis data."],
      ["Route", "Route hanya memetakan URL ke kode yang menjawabnya."],
    ],
  }, {
    title: "Who handles the database?",
    prompt: "Laravel follows MVC. Which part reads and saves data in the `posts` table?",
    hint: "M, V, C: one of them stands for data.",
    options: [
      ["View", "Views only render pages; they don't touch the database."],
      ["Controller", "Controllers direct the flow, but table work goes to another part."],
      ["Model", "Right. A model (like `Post`) represents a table and reads/writes its data."],
      ["Route", "Routes only map URLs to the code that answers them."],
    ],
  }),
  blank("laravel-kenalan-02", "php [[0]] serve\nphp artisan [[1]]:controller PostController", [["artisan"], ["make"]], {
    title: "Perintah sehari-hari",
    prompt: "Jalankan server lokal, lalu buat controller baru lewat command line Laravel.",
    hint: "Nama alat command line Laravel, lalu kata kerja untuk membuat file baru.",
    explain: "Artisan adalah alat command line bawaan Laravel. `serve` menyalakan server di localhost:8000, dan semua perintah `make:...` membuat file baru dari template.",
  }, {
    title: "Everyday commands",
    prompt: "Start the local server, then create a new controller with Laravel's command line.",
    hint: "The name of Laravel's command-line tool, then the verb for creating a new file.",
    explain: "Artisan is Laravel's built-in command-line tool. `serve` starts a server at localhost:8000, and every `make:...` command creates a new file from a template.",
  }),

  quiz("laravel-route-01", 1, {
    title: "Parameter di URL",
    prompt: "Ada route `Route::get('/produk/{id}', fn ($id) => \"Produk $id\");`. Apa yang tampil saat membuka `/produk/7`?",
    hint: "Bagian `{id}` menangkap potongan URL di posisi itu.",
    options: [
      ["`Produk {id}`", "`{id}` bukan teks biasa, tapi penanda parameter."],
      ["`Produk 7`", "Betul. Laravel mengisi `$id` dengan potongan URL, yaitu 7."],
      ["Error 404", "URL-nya cocok dengan pola route, jadi tidak 404."],
      ["`Produk` saja", "Nilai `$id` ikut dicetak di dalam string."],
    ],
  }, {
    title: "URL parameters",
    prompt: "Given `Route::get('/produk/{id}', fn ($id) => \"Produk $id\");`, what shows when you open `/produk/7`?",
    hint: "The `{id}` part captures the URL segment in that spot.",
    options: [
      ["`Produk {id}`", "`{id}` isn't plain text; it marks a parameter."],
      ["`Produk 7`", "Right. Laravel fills `$id` with the URL segment, which is 7."],
      ["A 404 error", "The URL matches the route pattern, so no 404."],
      ["Just `Produk`", "The value of `$id` is printed inside the string."],
    ],
  }),
  blank("laravel-route-02", "Route::[[0]]('/kontak', [ContactController::class, 'send'])\n    ->[[1]]('kontak.kirim');", [["post"], ["name"]], {
    title: "Route untuk form",
    prompt: "Form kontak mengirim data. Buat route yang menerima kiriman form, lalu beri nama supaya bisa dipanggil dengan `route('kontak.kirim')`.",
    hint: "Method HTTP untuk mengirim data, lalu method untuk memberi nama route.",
    explain: "Form yang mengirim data memakai POST, jadi route-nya `Route::post`. Dengan `->name(...)`, kamu menulis `route('kontak.kirim')` di mana saja dan URL-nya boleh berubah tanpa merusak link.",
  }, {
    title: "A route for a form",
    prompt: "The contact form sends data. Make a route that accepts the form submit, then name it so it can be called with `route('kontak.kirim')`.",
    hint: "The HTTP method for sending data, then the method that names a route.",
    explain: "Forms that send data use POST, so the route is `Route::post`. With `->name(...)` you write `route('kontak.kirim')` anywhere, and the URL can change without breaking links.",
  }),

  quiz("laravel-controller-01", 3, {
    title: "Satu baris, banyak route",
    prompt: "`Route::resource('posts', PostController::class);` membuat berapa route sekaligus?",
    hint: "Hitung aksi CRUD lengkap: daftar, form buat, simpan, lihat, form edit, ubah, hapus.",
    options: [
      ["1", "Resource route membuat jauh lebih dari satu."],
      ["4", "Itu baru C, R, U, D. Ada juga halaman form-nya."],
      ["5", "Masih kurang. Hitung juga form buat dan form edit."],
      ["7", "Betul: index, create, store, show, edit, update, destroy."],
    ],
  }, {
    title: "One line, many routes",
    prompt: "How many routes does `Route::resource('posts', PostController::class);` create at once?",
    hint: "Count the full CRUD actions: list, create form, store, show, edit form, update, delete.",
    options: [
      ["1", "A resource route makes far more than one."],
      ["4", "That's only C, R, U, D. The form pages count too."],
      ["5", "Still short. Count the create form and the edit form."],
      ["7", "Right: index, create, store, show, edit, update, destroy."],
    ],
  }),
  blank("laravel-controller-02", "// routes/web.php\nRoute::get('/posts', [PostController::class, '[[0]]']);\n\n// app/Http/Controllers/PostController.php\npublic function index()\n{\n    $posts = Post::latest()->get();\n    return [[1]]('posts.index', ['posts' => $posts]);\n}", [["index"], ["view"]], {
    title: "Sambungkan route ke controller",
    prompt: "Arahkan `/posts` ke method yang menampilkan daftar, lalu kirim data `$posts` ke file Blade `posts/index.blade.php`.",
    hint: "Nama method harus sama dengan yang ditulis di controller. Fungsi pembuat halaman Blade namanya pendek.",
    explain: "Array `[PostController::class, 'index']` artinya \"panggil method index\". `view('posts.index', [...])` membuka `resources/views/posts/index.blade.php` dan mengirim `$posts` ke sana.",
  }, {
    title: "Connect a route to a controller",
    prompt: "Point `/posts` to the method that lists posts, then pass `$posts` to the Blade file `posts/index.blade.php`.",
    hint: "The method name must match the one in the controller. The Blade page function has a short name.",
    explain: "The array `[PostController::class, 'index']` means \"call the index method\". `view('posts.index', [...])` opens `resources/views/posts/index.blade.php` and passes `$posts` to it.",
  }),

  quiz("laravel-blade-01", 0, {
    title: "Aman dari skrip jahat",
    prompt: "Komentar pengguna berisi `<script>alert('hack')</script>`. Cara menampilkan mana yang aman?",
    hint: "Salah satu sintaks Blade mengubah tanda < > menjadi teks biasa.",
    options: [
      ["`{{ $comment }}`", "Betul. Kurung kurawal ganda meng-escape HTML, jadi skripnya tampil sebagai teks dan tidak jalan."],
      ["`{!! $comment !!}`", "Ini mencetak HTML mentah, jadi skripnya ikut jalan. Pakai hanya untuk HTML yang kamu percaya."],
      ["`<?php echo $comment; ?>`", "echo biasa tidak meng-escape apa pun."],
      ["Semuanya sama saja", "Tidak. Hanya satu yang meng-escape otomatis."],
    ],
  }, {
    title: "Safe from bad scripts",
    prompt: "A user comment contains `<script>alert('hack')</script>`. Which way of printing it is safe?",
    hint: "One Blade syntax turns < > into plain text.",
    options: [
      ["`{{ $comment }}`", "Right. Double curly braces escape HTML, so the script shows as text and never runs."],
      ["`{!! $comment !!}`", "This prints raw HTML, so the script runs. Use it only for HTML you trust."],
      ["`<?php echo $comment; ?>`", "A plain echo escapes nothing."],
      ["They're all the same", "No. Only one escapes automatically."],
    ],
  }),
  blank("laravel-blade-02", "<ul>\n  @[[0]] ($posts as $post)\n    <li>{{ $post->title }}</li>\n  @[[1]]\n</ul>", [["foreach"], ["endforeach"]], {
    title: "Ulangi di Blade",
    prompt: "Tampilkan setiap judul tulisan sebagai item daftar.",
    hint: "Directive perulangan Blade, lalu pasangan penutupnya.",
    explain: "Directive Blade selalu berpasangan: `@foreach` dibuka, `@endforeach` ditutup. Di antaranya, `$post` berisi satu tulisan per putaran.",
  }, {
    title: "Looping in Blade",
    prompt: "Show each post title as a list item.",
    hint: "Blade's loop directive, then its closing pair.",
    explain: "Blade directives come in pairs: `@foreach` opens, `@endforeach` closes. Between them, `$post` holds one post per round.",
  }),
  arrange("laravel-blade-03", [
    "<ul>",
    "  @forelse ($posts as $post)",
    "    <li>{{ $post->title }}</li>",
    "  @empty",
    "    <li>Belum ada tulisan.</li>",
    "  @endforelse",
    "</ul>",
  ], {
    title: "Daftar yang bisa kosong",
    prompt: "Susun daftar tulisan yang menampilkan pesan \"Belum ada tulisan.\" kalau `$posts` kosong.",
    hint: "`@forelse` membuka, isi item per tulisan, lalu `@empty` untuk kasus kosong, dan `@endforelse` menutup.",
    explain: "`@forelse` adalah `@foreach` yang punya cadangan. Bagian sebelum `@empty` diulang per tulisan, bagian sesudahnya tampil hanya kalau koleksinya kosong.",
  }, {
    title: "A list that can be empty",
    prompt: "Arrange a post list that shows \"Belum ada tulisan.\" (no posts yet) when `$posts` is empty.",
    hint: "`@forelse` opens, an item per post, then `@empty` for the empty case, and `@endforelse` closes.",
    explain: "`@forelse` is a `@foreach` with a fallback. The part before `@empty` repeats per post; the part after it shows only when the collection is empty.",
  }),

  quiz("laravel-layout-01", 1, {
    title: "Isi masuk ke mana?",
    prompt: "Halaman memakai `<x-layout><h1>Beranda</h1></x-layout>`. Di file komponen `layout.blade.php`, bagian mana yang menampilkan `<h1>Beranda</h1>`?",
    hint: "Isi di antara tag pembuka dan penutup komponen punya nama variabel khusus.",
    options: [
      ["`@yield('content')`", "Itu gaya layout lama dengan `@extends`, bukan komponen."],
      ["`{{ $slot }}`", "Betul. Semua isi di antara `<x-layout>` dan `</x-layout>` masuk ke `$slot`."],
      ["`{{ $content }}`", "Tidak ada variabel `$content` otomatis di komponen."],
      ["`@include('layout')`", "`@include` menyisipkan file lain, bukan menerima isi."],
    ],
  }, {
    title: "Where does the content go?",
    prompt: "A page uses `<x-layout><h1>Beranda</h1></x-layout>`. In the component file `layout.blade.php`, what prints `<h1>Beranda</h1>`?",
    hint: "Content between a component's opening and closing tags has a special variable name.",
    options: [
      ["`@yield('content')`", "That's the older `@extends` layout style, not components."],
      ["`{{ $slot }}`", "Right. Everything between `<x-layout>` and `</x-layout>` lands in `$slot`."],
      ["`{{ $content }}`", "Components have no automatic `$content` variable."],
      ["`@include('layout')`", "`@include` inserts another file; it doesn't receive content."],
    ],
  }),
  blank("laravel-layout-02", "{{-- resources/views/components/card.blade.php --}}\n@props(['title'])\n<div class=\"card\">\n  <h2>{{ [[0]] }}</h2>\n  {{ $slot }}\n</div>\n\n{{-- pages --}}\n<x-[[1]] title=\"Promo\">Diskon 20% hari ini!</x-[[2]]>", [["$title"], ["card"], ["card"]], {
    title: "Komponen kartu",
    prompt: "Tampilkan judul dari atribut `title`, lalu pakai komponennya di halaman.",
    hint: "Atribut yang didaftarkan di `@props` menjadi variabel PHP. Tag komponen = `x-` + nama file.",
    explain: "`@props(['title'])` mengubah atribut `title=\"Promo\"` menjadi variabel `$title`. File `components/card.blade.php` otomatis dipanggil dengan tag `<x-card>`.",
  }, {
    title: "A card component",
    prompt: "Print the heading from the `title` attribute, then use the component on a page.",
    hint: "Attributes listed in `@props` become PHP variables. The component tag is `x-` + the file name.",
    explain: "`@props(['title'])` turns the attribute `title=\"Promo\"` into a `$title` variable. The file `components/card.blade.php` is used with the tag `<x-card>`.",
  }),

  quiz("laravel-migration-01", 2, {
    title: "Tambah kolom di server",
    prompt: "Migration `create_posts_table` sudah dijalankan di server dan berisi data asli. Kamu butuh kolom baru `slug`. Cara yang benar?",
    hint: "Migration lama dianggap sejarah yang sudah terjadi.",
    options: [
      ["Edit migration lama lalu jalankan `migrate` lagi", "Laravel tidak menjalankan ulang migration yang sudah tercatat, jadi kolomnya tidak muncul."],
      ["Jalankan `migrate:fresh`", "`migrate:fresh` menghapus semua tabel. Data asli ikut hilang!"],
      ["Buat migration baru yang menambah kolom, lalu `migrate`", "Betul. Setiap perubahan struktur = migration baru, jadi semua orang dan server mengikuti urutan yang sama."],
      ["Tambah kolom langsung lewat phpMyAdmin", "Bisa jalan, tapi perubahan itu tidak tercatat di kode dan tidak ikut ke komputer lain."],
    ],
  }, {
    title: "Adding a column on the server",
    prompt: "The `create_posts_table` migration already ran on the server, which holds real data. You need a new `slug` column. What's the right way?",
    hint: "Old migrations count as history that already happened.",
    options: [
      ["Edit the old migration and run `migrate` again", "Laravel doesn't rerun migrations it already recorded, so the column never appears."],
      ["Run `migrate:fresh`", "`migrate:fresh` drops every table. The real data is gone!"],
      ["Make a new migration that adds the column, then `migrate`", "Right. Every structure change is a new migration, so every machine applies the same steps in order."],
      ["Add the column by hand in phpMyAdmin", "It works, but the change isn't in your code and won't reach other machines."],
    ],
  }),
  blank("laravel-migration-02", "Schema::create('posts', function (Blueprint $table) {\n    $table->id();\n    $table->[[0]]('title');\n    $table->text('body');\n    $table->boolean('published')->default(false);\n    $table->[[1]]();\n});", [["string"], ["timestamps"]], {
    title: "Rancang tabel posts",
    prompt: "Kolom `title` berisi teks pendek. Tambahkan juga kolom `created_at` dan `updated_at` dengan satu baris.",
    hint: "Tipe kolom untuk teks pendek (VARCHAR), lalu method jamak untuk dua kolom waktu.",
    explain: "`string` menjadi VARCHAR(255), cocok untuk judul. `timestamps()` membuat `created_at` dan `updated_at`, yang diisi otomatis oleh Eloquent.",
  }, {
    title: "Design the posts table",
    prompt: "The `title` column holds short text. Also add `created_at` and `updated_at` in one line.",
    hint: "The column type for short text (VARCHAR), then a plural method for the two time columns.",
    explain: "`string` becomes VARCHAR(255), good for titles. `timestamps()` creates `created_at` and `updated_at`, which Eloquent fills automatically.",
  }),

  quiz("laravel-eloquent-01", 3, {
    title: "MassAssignmentException",
    prompt: "`Post::create(['title' => 'Halo', 'body' => '...'])` gagal dengan error \"Add [title] to fillable property\". Apa perbaikannya?",
    hint: "Laravel melindungi model dari pengisian kolom sembarangan.",
    options: [
      ["Ganti `create` dengan `insert`", "Itu menghindari pesan, bukan memperbaiki penyebabnya. `insert` juga melewati timestamps."],
      ["Hapus kolom title dari tabel", "Kolomnya dibutuhkan. Masalahnya ada di model."],
      ["Jalankan `php artisan migrate` lagi", "Tabelnya sudah benar; ini soal izin di model."],
      ["Tambah `protected $fillable = ['title', 'body'];` di model Post", "Betul. `$fillable` adalah daftar kolom yang boleh diisi lewat `create` dan `update`."],
    ],
  }, {
    title: "MassAssignmentException",
    prompt: "`Post::create(['title' => 'Halo', 'body' => '...'])` fails with \"Add [title] to fillable property\". What's the fix?",
    hint: "Laravel guards models from filling any column blindly.",
    options: [
      ["Swap `create` for `insert`", "That dodges the message without fixing the cause. `insert` also skips timestamps."],
      ["Drop the title column", "The column is needed. The issue is in the model."],
      ["Run `php artisan migrate` again", "The table is fine; this is about permission in the model."],
      ["Add `protected $fillable = ['title', 'body'];` to the Post model", "Right. `$fillable` lists the columns `create` and `update` may fill."],
    ],
  }),
  blank("laravel-eloquent-02", "$posts = Post::[[0]]('published', true)\n    ->latest()\n    ->take(5)\n    ->[[1]]();", [["where"], ["get"]], {
    title: "Lima tulisan terbaru",
    prompt: "Ambil 5 tulisan terbaru yang sudah terbit.",
    hint: "Method penyaring kolom, lalu method yang benar-benar menjalankan query dan mengembalikan koleksi.",
    explain: "Rantai `where`, `latest`, `take` hanya menyusun query. Query baru dikirim ke database saat `get()` dipanggil, dan hasilnya koleksi model `Post`.",
  }, {
    title: "Five latest posts",
    prompt: "Fetch the 5 latest posts that are published.",
    hint: "The column filter method, then the method that actually runs the query and returns a collection.",
    explain: "The `where`, `latest`, `take` chain only builds the query. It is sent to the database when `get()` is called, returning a collection of `Post` models.",
  }),

  quiz("laravel-relasi-01", 0, {
    title: "Satu user, banyak tulisan",
    prompt: "Setiap tulisan punya kolom `user_id`. Di model `User`, method `posts()` sebaiknya mengembalikan apa?",
    hint: "Dari sisi User, jumlah tulisannya bisa banyak.",
    options: [
      ["`$this->hasMany(Post::class)`", "Betul. User punya banyak Post; Laravel mencari kolom `user_id` di tabel posts."],
      ["`$this->belongsTo(Post::class)`", "`belongsTo` dipakai di sisi yang menyimpan foreign key, yaitu Post."],
      ["`$this->hasOne(Post::class)`", "hasOne hanya untuk satu tulisan per user."],
      ["`Post::all()`", "Itu semua tulisan milik semua orang, bukan relasi."],
    ],
  }, {
    title: "One user, many posts",
    prompt: "Every post has a `user_id` column. In the `User` model, what should the `posts()` method return?",
    hint: "From the User side, there can be many posts.",
    options: [
      ["`$this->hasMany(Post::class)`", "Right. A User has many Posts; Laravel looks for `user_id` in the posts table."],
      ["`$this->belongsTo(Post::class)`", "`belongsTo` goes on the side holding the foreign key, which is Post."],
      ["`$this->hasOne(Post::class)`", "hasOne is for a single post per user."],
      ["`Post::all()`", "That's everyone's posts, not a relationship."],
    ],
  }),
  blank("laravel-relasi-02", "// app/Models/Post.php\npublic function user()\n{\n    return $this->[[0]](User::class);\n}\n\n// Blade\n<p>Ditulis oleh {{ $post->[[1]]->name }}</p>", [["belongsTo"], ["user"]], {
    title: "Siapa penulisnya?",
    prompt: "Hubungkan Post ke pemiliknya, lalu tampilkan nama penulis di Blade.",
    hint: "Post menyimpan `user_id`, jadi Post \"milik\" User. Relasi dipanggil seperti properti, tanpa kurung.",
    explain: "Model yang menyimpan foreign key memakai `belongsTo`. Memanggil `$post->user` (tanpa kurung) menjalankan relasinya dan mengembalikan model User.",
  }, {
    title: "Who wrote it?",
    prompt: "Link Post to its owner, then show the author's name in Blade.",
    hint: "Post stores `user_id`, so a Post \"belongs to\" a User. Relationships are read like properties, without parentheses.",
    explain: "The model that stores the foreign key uses `belongsTo`. Reading `$post->user` (no parentheses) runs the relationship and returns the User model.",
  }),

  quiz("laravel-form-01", 2, {
    title: "419 Page Expired",
    prompt: "Kamu mengirim form POST dan Laravel membalas halaman \"419 Page Expired\". Apa yang paling mungkin terlupa?",
    hint: "Laravel memeriksa token rahasia di setiap form POST.",
    options: [
      ["`method=\"GET\"` di form", "Kalau GET, route POST-mu malah tidak cocok. Bukan penyebab 419."],
      ["`php artisan serve`", "Kalau server mati, halaman tidak terbuka sama sekali."],
      ["`@csrf` di dalam form", "Betul. Tanpa token CSRF, Laravel menolak form demi keamanan dan memberi 419."],
      ["`$fillable` di model", "Itu memicu error lain saat menyimpan, bukan 419."],
    ],
  }, {
    title: "419 Page Expired",
    prompt: "You submit a POST form and Laravel answers with \"419 Page Expired\". What was most likely forgotten?",
    hint: "Laravel checks a secret token on every POST form.",
    options: [
      ["`method=\"GET\"` on the form", "With GET, your POST route wouldn't match at all. Not the cause of 419."],
      ["`php artisan serve`", "If the server were down, the page wouldn't open at all."],
      ["`@csrf` inside the form", "Right. Without the CSRF token, Laravel rejects the form for safety and returns 419."],
      ["`$fillable` on the model", "That causes a different error when saving, not 419."],
    ],
  }),
  blank("laravel-form-02", "// controller\n$data = $request->validate([\n    'title' => '[[0]]|max:100',\n    'email' => 'required|email',\n]);\n\n// Blade, under the input\n@[[1]]('title')\n  <p class=\"text-red\">{{ $message }}</p>\n@enderror", [["required"], ["error"]], {
    title: "Judul wajib diisi",
    prompt: "Pastikan judul tidak boleh kosong, lalu tampilkan pesan error-nya di bawah input.",
    hint: "Aturan validasi untuk \"wajib ada\", lalu directive Blade yang pasangannya `@enderror`.",
    explain: "Kalau validasi gagal, Laravel otomatis kembali ke form dan menyimpan pesannya. `@error('title')` menampilkan blok itu hanya kalau field `title` bermasalah, dengan pesannya di `$message`.",
  }, {
    title: "The title is required",
    prompt: "Make sure the title can't be empty, then show its error message below the input.",
    hint: "The validation rule for \"must be present\", then the Blade directive that pairs with `@enderror`.",
    explain: "When validation fails, Laravel goes back to the form and stores the messages. `@error('title')` shows that block only when the `title` field has a problem, with the text in `$message`.",
  }),
  arrange("laravel-form-03", [
    "public function store(Request $request)",
    "{",
    "    $data = $request->validate(['title' => 'required|max:100']);",
    "    Post::create($data);",
    "    return redirect()->route('posts.index');",
    "}",
  ], {
    title: "Simpan dengan aman",
    prompt: "Susun method `store` yang memvalidasi input, menyimpan tulisan, lalu kembali ke daftar tulisan.",
    hint: "Validasi dulu sebelum menyimpan apa pun. Redirect selalu paling akhir karena `return` menghentikan method.",
    explain: "Urutannya: periksa dulu (validate), simpan data yang sudah bersih (create), baru arahkan pengguna (redirect). Kalau validasi gagal, Laravel berhenti di baris itu dan data tidak pernah tersimpan.",
  }, {
    title: "Save it safely",
    prompt: "Arrange a `store` method that validates the input, saves the post, then goes back to the post list.",
    hint: "Validate before saving anything. The redirect is always last because `return` ends the method.",
    explain: "The order: check first (validate), save the clean data (create), then send the user on (redirect). If validation fails, Laravel stops at that line and nothing is saved.",
  }),

  quiz("laravel-auth-01", 1, {
    title: "Khusus yang sudah login",
    prompt: "Halaman `/dashboard` hanya boleh dibuka pengguna yang sudah login. Apa yang kamu tambahkan ke route-nya?",
    hint: "Lapisan pemeriksa yang berjalan sebelum controller disebut middleware.",
    options: [
      ["`->name('auth')`", "Itu hanya memberi nama route, tidak memeriksa apa pun."],
      ["`->middleware('auth')`", "Betul. Middleware auth mengarahkan tamu ke halaman login sebelum controller dijalankan."],
      ["`@auth` di Blade saja", "Itu hanya menyembunyikan tampilan. Route-nya tetap bisa dibuka langsung."],
      ["Cek password di setiap controller", "Melelahkan dan rawan lupa. Middleware melakukannya di satu tempat."],
    ],
  }, {
    title: "Logged-in users only",
    prompt: "The `/dashboard` page should only open for logged-in users. What do you add to its route?",
    hint: "A checking layer that runs before the controller is called middleware.",
    options: [
      ["`->name('auth')`", "That only names the route; it checks nothing."],
      ["`->middleware('auth')`", "Right. The auth middleware sends guests to the login page before the controller runs."],
      ["Just `@auth` in Blade", "That only hides markup. The route can still be opened directly."],
      ["Check the password in every controller", "Tiring and easy to forget. Middleware does it in one place."],
    ],
  }),
  blank("laravel-auth-02", "@[[0]]\n  <p>Halo, {{ auth()->user()->name }}!</p>\n@else\n  <a href=\"{{ route('login') }}\">Masuk</a>\n@endauth\n\n// controller\nPost::create([...$data, 'user_id' => auth()->[[1]]()]);", [["auth"], ["id"]], {
    title: "Sapa dan catat pemilik",
    prompt: "Di Blade, sapa pengguna yang login (tamu melihat link Masuk). Di controller, simpan id pengguna sebagai pemilik tulisan.",
    hint: "Directive yang pasangannya `@endauth`, lalu method pendek yang mengembalikan id pengguna login.",
    explain: "`@auth ... @else ... @endauth` memilih tampilan berdasarkan status login. `auth()->id()` memberi id pengguna yang sedang login, jadi tulisan tercatat milik orang yang benar.",
  }, {
    title: "Greet and record the owner",
    prompt: "In Blade, greet the logged-in user (guests see a login link). In the controller, store the user's id as the post owner.",
    hint: "The directive that pairs with `@endauth`, then a short method returning the logged-in user's id.",
    explain: "`@auth ... @else ... @endauth` picks markup by login status. `auth()->id()` gives the current user's id, so the post is recorded under the right person.",
  }),

  quiz("laravel-api-01", 3, {
    title: "Langsung jadi JSON",
    prompt: "Route API `Route::get('/posts', fn () => Post::all());` dibuka dari aplikasi mobile. Apa yang diterima aplikasi itu?",
    hint: "Laravel tahu cara mengubah model dan koleksi menjadi format pertukaran data.",
    options: [
      ["Halaman HTML", "Tidak ada view yang dipanggil di sini."],
      ["Error: harus pakai `json_encode`", "Laravel melakukannya sendiri."],
      ["Teks `Collection`", "Koleksi tidak dicetak sebagai nama kelasnya."],
      ["Array JSON berisi semua tulisan", "Betul. Model dan koleksi Eloquent otomatis diubah ke JSON saat dikembalikan dari route."],
    ],
  }, {
    title: "Straight to JSON",
    prompt: "A mobile app opens the API route `Route::get('/posts', fn () => Post::all());`. What does the app receive?",
    hint: "Laravel knows how to turn models and collections into a data exchange format.",
    options: [
      ["An HTML page", "No view is rendered here."],
      ["An error: you must use `json_encode`", "Laravel does that for you."],
      ["The text `Collection`", "A collection isn't printed as its class name."],
      ["A JSON array of every post", "Right. Eloquent models and collections become JSON automatically when returned from a route."],
    ],
  }),
  blank("laravel-api-02", "public function store(Request $request)\n{\n    $post = Post::create($request->validate(['title' => 'required']));\n    return response()->[[0]]($post, [[1]]);\n}", [["json"], ["201"]], {
    title: "Balasan API yang tepat",
    prompt: "Setelah membuat data baru, balas dengan JSON dan kode status yang artinya \"berhasil dibuat\".",
    hint: "Method response untuk JSON, lalu kode HTTP 2xx untuk \"Created\".",
    explain: "`response()->json(...)` mengatur isi dan header JSON sekaligus. Kode 201 Created memberi tahu aplikasi pemanggil bahwa data baru benar-benar dibuat, bukan sekadar \"OK\" (200).",
  }, {
    title: "The right API reply",
    prompt: "After creating a record, reply with JSON and the status code that means \"created\".",
    hint: "The response method for JSON, then the 2xx HTTP code for \"Created\".",
    explain: "`response()->json(...)` sets the JSON body and headers in one go. Status 201 Created tells the calling app that a new record really was made, not just \"OK\" (200).",
  }),
];

export default pack;

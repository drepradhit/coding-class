import type { Locale } from "./i18n/locale";

type Text = { id: string; en: string };
/** A course on the road; `say` is what the character tells you at this stop (defaults to the course description). */
export type Stop = { track: string; say?: Text };
export type Branch = { id: string; title: Text; blurb: Text; stops: Stop[] };
export type Roadmap = {
  slug: string;
  title: Text;
  tagline: Text;
  tone: "teal" | "coral" | "sun" | "sky";
  /** Courses everyone on this road takes first. */
  start: Stop[];
  /** A fork: pick one branch (e.g. React or Laravel). */
  choice?: { question: Text; branches: Branch[] };
  /** Courses after the fork. */
  finish: Stop[];
  /** Nice to have, off the main road. */
  optional: Stop[];
};

const s = (track: string, id?: string, en?: string): Stop => (id && en ? { track, say: { id, en } } : { track });

export const ROADMAPS: Roadmap[] = [
  {
    slug: "frontend",
    title: { id: "Frontend Developer", en: "Frontend Developer" },
    tagline: { id: "Membangun tampilan web yang dilihat dan diklik orang.", en: "Build the web pages people see and click." },
    tone: "sky",
    start: [
      s("mulai-ngoding"),
      s("html", "Semua halaman web dimulai dari HTML. Ini kerangkanya.", "Every web page starts with HTML. It's the skeleton."),
      s("css", "CSS mengubah kerangka jadi tampilan yang rapi di HP dan laptop.", "CSS turns the skeleton into a neat layout on phones and laptops."),
      s("javascript", "JavaScript membuat halamanmu hidup: klik, animasi, data.", "JavaScript makes your page come alive: clicks, animation, data."),
      s("git", "Simpan riwayat kodemu dan kerja bareng tim lewat GitHub.", "Keep your code history and work with a team on GitHub."),
    ],
    choice: {
      question: { id: "Mau lanjut ke mana setelah dasar web?", en: "Where to after the web basics?" },
      branches: [
        { id: "react", title: { id: "React", en: "React" }, blurb: { id: "Framework paling dicari untuk aplikasi web.", en: "The most wanted framework for web apps." }, stops: [s("typescript"), s("react")] },
        { id: "desain", title: { id: "Desain + Kode", en: "Design + Code" }, blurb: { id: "Frontend yang kuat di sisi desain.", en: "A frontend dev who is strong on design." }, stops: [s("uiux"), s("typescript")] },
      ],
    },
    finish: [],
    optional: [s("dsa"), s("node")],
  },
  {
    slug: "backend",
    title: { id: "Backend Developer", en: "Backend Developer" },
    tagline: { id: "Mengurus server, data, dan logika di balik aplikasi.", en: "Run the servers, data and logic behind apps." },
    tone: "teal",
    start: [
      s("mulai-ngoding", "Kenalan dulu dengan cara kerja internet, server, dan terminal.", "First get to know how the internet, servers and the terminal work."),
      s("git"),
      s("sql", "Hampir semua backend menyimpan data di database. SQL bahasanya.", "Almost every backend stores data in a database. SQL is its language."),
    ],
    choice: {
      question: { id: "Pilih bahasa backend-mu:", en: "Pick your backend language:" },
      branches: [
        { id: "node", title: { id: "Node.js", en: "Node.js" }, blurb: { id: "Satu bahasa (JavaScript) untuk depan dan belakang.", en: "One language (JavaScript) front and back." }, stops: [s("javascript"), s("node")] },
        { id: "laravel", title: { id: "PHP + Laravel", en: "PHP + Laravel" }, blurb: { id: "Favorit banyak perusahaan dan freelancer di Indonesia.", en: "A favorite of many companies and freelancers." }, stops: [s("php"), s("laravel")] },
        { id: "python", title: { id: "Python", en: "Python" }, blurb: { id: "Rapi dan mudah dibaca, dekat dengan dunia data.", en: "Clean, readable, close to the data world." }, stops: [s("python")] },
        { id: "go", title: { id: "Go", en: "Go" }, blurb: { id: "Cepat dan sederhana untuk layanan berskala besar.", en: "Fast and simple for large services." }, stops: [s("go")] },
        { id: "java", title: { id: "Java", en: "Java" }, blurb: { id: "Andalan perusahaan besar dan bank.", en: "The workhorse of big companies and banks." }, stops: [s("java")] },
      ],
    },
    finish: [s("dsa", "Struktur data membuat kodemu tetap cepat saat datanya jutaan.", "Data structures keep your code fast when the data hits millions.")],
    optional: [s("typescript"), s("rust")],
  },
  {
    slug: "fullstack",
    title: { id: "Fullstack Developer", en: "Fullstack Developer" },
    tagline: { id: "Menguasai tampilan sekaligus server: bisa bikin aplikasi utuh sendiri.", en: "Handle both the UI and the server: build whole apps yourself." },
    tone: "coral",
    start: [s("mulai-ngoding"), s("html"), s("css"), s("javascript"), s("git"), s("sql")],
    choice: {
      question: { id: "Mau pakai stack yang mana?", en: "Which stack do you want?" },
      branches: [
        { id: "react", title: { id: "React + Node.js", en: "React + Node.js" }, blurb: { id: "JavaScript dari ujung ke ujung.", en: "JavaScript end to end." }, stops: [s("typescript"), s("react"), s("node")] },
        { id: "laravel", title: { id: "Laravel", en: "Laravel" }, blurb: { id: "PHP dengan framework yang lengkap dari awal.", en: "PHP with a batteries-included framework." }, stops: [s("php"), s("laravel")] },
      ],
    },
    finish: [],
    optional: [s("uiux"), s("dsa")],
  },
  {
    slug: "mobile",
    title: { id: "Mobile Developer", en: "Mobile Developer" },
    tagline: { id: "Membuat aplikasi yang ada di HP orang.", en: "Build the apps on people's phones." },
    tone: "sun",
    start: [s("mulai-ngoding"), s("git")],
    choice: {
      question: { id: "Aplikasi untuk HP yang mana?", en: "Apps for which phones?" },
      branches: [
        { id: "android", title: { id: "Android (Kotlin)", en: "Android (Kotlin)" }, blurb: { id: "Bahasa resmi Android dari Google.", en: "Google's official Android language." }, stops: [s("kotlin")] },
        { id: "ios", title: { id: "iOS (Swift)", en: "iOS (Swift)" }, blurb: { id: "Untuk iPhone dan iPad.", en: "For iPhone and iPad." }, stops: [s("swift")] },
        { id: "flutter", title: { id: "Flutter (Dart)", en: "Flutter (Dart)" }, blurb: { id: "Satu kode untuk Android dan iOS sekaligus.", en: "One codebase for Android and iOS." }, stops: [s("dart")] },
      ],
    },
    finish: [s("uiux", "Aplikasi yang enak dipakai butuh desain yang matang.", "An app people enjoy needs thoughtful design.")],
    optional: [s("sql"), s("dsa")],
  },
  {
    slug: "data-analyst",
    title: { id: "Data Analyst", en: "Data Analyst" },
    tagline: { id: "Mengubah data mentah jadi jawaban dan keputusan.", en: "Turn raw data into answers and decisions." },
    tone: "sun",
    start: [
      s("mulai-ngoding"),
      s("sql", "Data perusahaan tinggal di database. SQL cara mengambilnya.", "Company data lives in databases. SQL is how you get it out."),
      s("python", "Python untuk membersihkan, menghitung, dan mengolah data.", "Python to clean, compute and shape data."),
    ],
    finish: [s("dsa")],
    optional: [s("git")],
  },
  {
    slug: "uiux",
    title: { id: "UI/UX Designer", en: "UI/UX Designer" },
    tagline: { id: "Merancang aplikasi yang mudah dan menyenangkan dipakai.", en: "Design apps that are easy and pleasant to use." },
    tone: "coral",
    start: [
      s("uiux"),
      s("html", "Paham HTML bikin desainmu realistis untuk dibangun.", "Knowing HTML keeps your designs buildable."),
      s("css", "Dengan CSS kamu bisa ngobrol dengan developer pakai bahasa yang sama.", "With CSS you can talk to developers in their language."),
    ],
    finish: [],
    optional: [s("javascript"), s("react")],
  },
  {
    slug: "kampus",
    title: { id: "Anak Kampus & Competitive Programming", en: "CS Student & Competitive Programming" },
    tagline: { id: "Bekal mata kuliah pemrograman dan lomba coding.", en: "Ready for programming classes and coding contests." },
    tone: "teal",
    start: [
      s("mulai-ngoding"),
      s("c", "Banyak kampus memulai dari C: kamu jadi paham memori dan cara komputer bekerja.", "Many campuses start with C: you learn memory and how computers work."),
      s("cpp", "C++ adalah bahasa favorit lomba coding karena cepat dan punya STL.", "C++ is the contest favorite: fast, with the STL."),
      s("dsa", "Inti lomba dan wawancara kerja: struktur data dan algoritma.", "The heart of contests and job interviews: data structures and algorithms."),
    ],
    choice: {
      question: { id: "Bahasa OOP di kampusmu?", en: "Your campus's OOP language?" },
      branches: [
        { id: "java", title: { id: "Java", en: "Java" }, blurb: { id: "Paling sering dipakai di mata kuliah OOP.", en: "The most common in OOP classes." }, stops: [s("java")] },
        { id: "csharp", title: { id: "C#", en: "C#" }, blurb: { id: "Dipakai di kampus yang dekat dengan Microsoft dan game.", en: "Used where Microsoft tools and games are big." }, stops: [s("csharp")] },
        { id: "python", title: { id: "Python", en: "Python" }, blurb: { id: "Banyak dipakai di kelas pengantar dan AI.", en: "Common in intro and AI classes." }, stops: [s("python")] },
      ],
    },
    finish: [],
    optional: [s("git"), s("sql")],
  },
];

export const getRoadmap = (slug: string) => ROADMAPS.find((r) => r.slug === slug);
export const t = (text: Text, locale: Locale) => text[locale];

/** The road for a chosen branch (or the first branch before choosing): start, branch, finish. */
export function route(r: Roadmap, branchId?: string): Stop[] {
  const branch = r.choice?.branches.find((b) => b.id === branchId) ?? r.choice?.branches[0];
  const seen = new Set<string>();
  // A course on the road only once, even if a branch repeats one from the start.
  return [...r.start, ...(branch?.stops ?? []), ...r.finish].filter((x) => !seen.has(x.track) && seen.add(x.track));
}

/** The roadmap you started that has `track` on its road, and the course after it (none at the finish line). */
export function nextOnRoad(started: Record<string, string>, track: string) {
  for (const r of ROADMAPS) {
    const branch = started[r.slug];
    if (!branch) continue;
    const road = route(r, branch).map((x) => x.track);
    const i = road.indexOf(track);
    if (i >= 0) return { slug: r.slug, title: r.title, next: road[i + 1] };
  }
  return null;
}

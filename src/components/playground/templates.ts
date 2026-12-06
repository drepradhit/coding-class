import type { Files } from "@/lib/runners/types";
import { STARTER } from "./starter";

type Text = { id: string; en: string };
/** A ready project for the playground gallery, with a small mission so there's something to try. */
export type Template = { id: string; icon: "magic" | "user" | "list" | "dice" | "clock" | "ball"; title: Text; mission: Text; files: Files };

const card = `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: system-ui, sans-serif;
  background: #fff8e7;
}

.card {
  width: min(340px, 90vw);
  padding: 24px;
  background: white;
  border: 3px solid #1f1d3a;
  box-shadow: 6px 6px 0 #1f1d3a;
}

button {
  font: inherit;
  padding: 8px 14px;
  border: 3px solid #1f1d3a;
  background: #ffd23f;
  cursor: pointer;
}

button:active {
  transform: translate(2px, 2px);
}`;

export const TEMPLATES: Template[] = [
  {
    id: "sapa",
    icon: "magic",
    title: { id: "Tombol Ajaib", en: "Magic Button" },
    mission: { id: "Tambahkan tombol ketiga yang menampilkan jam sekarang di paragraf pesan.", en: "Add a third button that shows the current time in the message paragraph." },
    files: STARTER,
  },
  {
    id: "profil",
    icon: "user",
    title: { id: "Kartu Profil", en: "Profile Card" },
    mission: { id: "Ganti nama dan bio jadi milikmu, lalu tambah satu skill baru.", en: "Make the name and bio yours, then add one more skill." },
    files: {
      html: `<main class="card profile">
  <div class="avatar">RA</div>
  <h1>Rani Ayu</h1>
  <p class="role">Calon Frontend Developer</p>
  <p>Suka menggambar, main game, dan bikin website kecil-kecilan.</p>
  <ul class="skills">
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
  </ul>
  <button id="follow">Ikuti</button>
</main>`,
      css: `${card}

.profile {
  text-align: center;
}

.avatar {
  width: 84px;
  height: 84px;
  margin: 0 auto 12px;
  display: grid;
  place-items: center;
  border: 3px solid #1f1d3a;
  border-radius: 50%;
  background: #7ed4c4;
  font-size: 28px;
  font-weight: bold;
}

h1 {
  margin: 0;
}

.role {
  margin: 4px 0 12px;
  color: #e4572e;
  font-weight: bold;
}

.skills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  padding: 0;
  list-style: none;
}

.skills li {
  padding: 4px 10px;
  border: 2px solid #1f1d3a;
  background: #e8f4fd;
}`,
      js: `const button = document.querySelector("#follow");
let following = false;

button.addEventListener("click", () => {
  following = !following;
  button.textContent = following ? "Mengikuti ✓" : "Ikuti";
  button.style.background = following ? "#7ed4c4" : "#ffd23f";
});`,
    },
  },
  {
    id: "todo",
    icon: "list",
    title: { id: "Daftar Tugas", en: "To-do List" },
    mission: { id: "Tampilkan berapa tugas yang belum selesai di bawah daftar.", en: "Show how many tasks are still unfinished below the list." },
    files: {
      html: `<main class="card">
  <h1>Tugas hari ini</h1>
  <form id="form">
    <input id="task" placeholder="Mau mengerjakan apa?" required>
    <button>Tambah</button>
  </form>
  <ul id="list"></ul>
</main>`,
      css: `${card}

form {
  display: flex;
  gap: 8px;
}

input {
  flex: 1;
  padding: 8px;
  border: 3px solid #1f1d3a;
  font: inherit;
}

ul {
  padding: 0;
  list-style: none;
}

li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  border-bottom: 2px dashed #c9c3b3;
  cursor: pointer;
}

li.done span {
  text-decoration: line-through;
  color: #8a8578;
}

li button {
  margin-left: auto;
  padding: 2px 8px;
  background: #ffb4a2;
}`,
      js: `const form = document.querySelector("#form");
const input = document.querySelector("#task");
const list = document.querySelector("#list");

function addTask(text) {
  const item = document.createElement("li");
  item.innerHTML = "<span></span><button>hapus</button>";
  item.querySelector("span").textContent = text;
  item.addEventListener("click", () => item.classList.toggle("done"));
  item.querySelector("button").addEventListener("click", (event) => {
    event.stopPropagation(); // don't also toggle "done"
    item.remove();
  });
  list.append(item);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(input.value);
  input.value = "";
});

addTask("Belajar flexbox");
addTask("Kerjakan latihan JavaScript");`,
    },
  },
  {
    id: "tebak",
    icon: "dice",
    title: { id: "Game Tebak Angka", en: "Number Guessing Game" },
    mission: { id: "Batasi kesempatan jadi 7 kali. Kalau habis, tampilkan angka rahasianya.", en: "Limit the player to 7 tries. When they run out, reveal the secret number." },
    files: {
      html: `<main class="card game">
  <h1>Tebak Angka</h1>
  <p>Aku memikirkan angka 1 sampai 100. Coba tebak!</p>
  <form id="form">
    <input id="guess" type="number" min="1" max="100" required>
    <button>Tebak</button>
  </form>
  <p id="hint" class="hint">Ayo mulai!</p>
  <p>Percobaan: <b id="tries">0</b></p>
  <button id="again" hidden>Main lagi</button>
</main>`,
      css: `${card}

.game {
  text-align: center;
}

form {
  display: flex;
  justify-content: center;
  gap: 8px;
}

input {
  width: 90px;
  padding: 8px;
  border: 3px solid #1f1d3a;
  font: inherit;
  text-align: center;
}

.hint {
  min-height: 1.5em;
  font-size: 20px;
  font-weight: bold;
}

.win {
  color: #2a9d8f;
  animation: pop 0.4s;
}

@keyframes pop {
  50% { transform: scale(1.3); }
}`,
      js: `let secret = Math.floor(Math.random() * 100) + 1;
let tries = 0;

const form = document.querySelector("#form");
const input = document.querySelector("#guess");
const hint = document.querySelector("#hint");
const triesText = document.querySelector("#tries");
const again = document.querySelector("#again");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const guess = Number(input.value);
  tries++;
  triesText.textContent = tries;

  if (guess === secret) {
    hint.textContent = "Benar! Angkanya " + secret;
    hint.className = "hint win";
    again.hidden = false;
  } else if (guess < secret) {
    hint.textContent = "Terlalu kecil ⬆";
  } else {
    hint.textContent = "Terlalu besar ⬇";
  }
  input.select();
});

again.addEventListener("click", () => {
  secret = Math.floor(Math.random() * 100) + 1;
  tries = 0;
  triesText.textContent = 0;
  hint.textContent = "Ayo mulai lagi!";
  hint.className = "hint";
  again.hidden = true;
});`,
    },
  },
  {
    id: "jam",
    icon: "clock",
    title: { id: "Jam Digital", en: "Digital Clock" },
    mission: { id: "Tambahkan tanggal hari ini di bawah jam, misalnya \"Sabtu, 6 Desember\".", en: "Add today's date under the clock, like \"Saturday, 6 December\"." },
    files: {
      html: `<main class="clock">
  <p id="greeting">Halo!</p>
  <h1 id="time">00:00:00</h1>
</main>`,
      css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: ui-monospace, monospace;
  color: white;
  background: #1f1d3a;
  transition: background 1s;
}

.clock {
  text-align: center;
}

#time {
  margin: 0;
  font-size: clamp(48px, 14vw, 96px);
  letter-spacing: 4px;
  text-shadow: 4px 4px 0 #e4572e;
}

#greeting {
  font-size: 22px;
  color: #ffd23f;
}`,
      js: `const time = document.querySelector("#time");
const greeting = document.querySelector("#greeting");

function pad(n) {
  return String(n).padStart(2, "0");
}

function tick() {
  const now = new Date();
  const h = now.getHours();
  time.textContent = pad(h) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());

  if (h < 11) greeting.textContent = "Selamat pagi";
  else if (h < 15) greeting.textContent = "Selamat siang";
  else if (h < 19) greeting.textContent = "Selamat sore";
  else greeting.textContent = "Selamat malam";
}

tick();
setInterval(tick, 1000);`,
    },
  },
  {
    id: "animasi",
    icon: "ball",
    title: { id: "Animasi CSS", en: "CSS Animation" },
    mission: { id: "Buat bolanya berganti warna setiap kali menyentuh lantai.", en: "Make the ball change color every time it touches the floor." },
    files: {
      html: `<div class="stage">
  <div class="ball"></div>
  <div class="shadow"></div>
  <div class="floor"></div>
</div>
<p class="note">Arahkan mouse ke panggung untuk memperlambat.</p>`,
      css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-content: center;
  gap: 16px;
  font-family: system-ui, sans-serif;
  background: #e8f4fd;
}

.stage {
  position: relative;
  width: 260px;
  height: 260px;
  overflow: hidden;
  border: 3px solid #1f1d3a;
  background: #fff8e7;
}

.ball {
  position: absolute;
  left: 105px;
  bottom: 40px;
  width: 50px;
  height: 50px;
  border: 3px solid #1f1d3a;
  border-radius: 50%;
  background: #e4572e;
  animation: bounce 0.8s cubic-bezier(0.5, 0, 0.5, 1) infinite alternate;
}

.shadow {
  position: absolute;
  left: 110px;
  bottom: 32px;
  width: 46px;
  height: 10px;
  border-radius: 50%;
  background: rgba(31, 29, 58, 0.25);
  animation: shrink 0.8s cubic-bezier(0.5, 0, 0.5, 1) infinite alternate;
}

.floor {
  position: absolute;
  inset: auto 0 0;
  height: 36px;
  border-top: 3px solid #1f1d3a;
  background: #7cc576;
}

.stage:hover .ball,
.stage:hover .shadow {
  animation-duration: 2.4s;
}

@keyframes bounce {
  from { transform: translateY(0) scale(1.15, 0.85); }
  to { transform: translateY(-160px) scale(1); }
}

@keyframes shrink {
  to { transform: scale(0.4); opacity: 0.4; }
}

.note {
  text-align: center;
}`,
      js: "",
    },
  },
];

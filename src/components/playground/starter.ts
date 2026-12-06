import type { Files } from "@/lib/runners/types";

// The first thing a new visitor runs: small, styled, and clickable, so there is something to play with right away.
export const STARTER: Files = {
  html: `<main class="card">
  <div class="avatar" id="avatar">:)</div>
  <h1>Halo, Coding Class!</h1>
  <p id="pesan">Ubah kode ini lalu tekan Jalankan.</p>
  <div class="actions">
    <button id="sapa">Sapa aku</button>
    <button id="warna" class="ghost">Ganti warna</button>
  </div>
  <p class="count">Disapa <b id="jumlah">0</b> kali</p>
</main>`,
  css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: system-ui, sans-serif;
  background: #e8f4fd;
  transition: background 0.4s;
}

.card {
  width: min(320px, 90vw);
  padding: 28px;
  text-align: center;
  background: white;
  border: 3px solid #1f1d3a;
  box-shadow: 6px 6px 0 #1f1d3a;
}

.avatar {
  width: 64px;
  height: 64px;
  margin: 0 auto 12px;
  display: grid;
  place-items: center;
  font: bold 24px monospace;
  background: #ffd34e;
  border: 3px solid #1f1d3a;
  animation: bob 1.6s ease-in-out infinite;
}

@keyframes bob {
  50% { transform: translateY(-6px); }
}

h1 { margin: 0 0 8px; font-size: 24px; }
p { color: #4a4868; }

.actions { display: flex; gap: 8px; justify-content: center; }

button {
  padding: 10px 16px;
  font: inherit;
  font-weight: 600;
  background: #3fbf8f;
  border: 3px solid #1f1d3a;
  box-shadow: 3px 3px 0 #1f1d3a;
  cursor: pointer;
}
button:active { transform: translate(3px, 3px); box-shadow: none; }
button.ghost { background: white; }

.count { font-size: 14px; }`,
  js: `const colors = ["#e8f4fd", "#fdeee8", "#fff6d6", "#e6f7ef"];
let count = 0;
let color = 0;

document.getElementById("sapa").addEventListener("click", () => {
  count++;
  document.getElementById("jumlah").textContent = count;
  document.getElementById("pesan").textContent = "Halo juga! Coba ubah teks ini di tab JS.";
  document.getElementById("avatar").textContent = count % 2 ? ":D" : ":)";
  console.log("Disapa", count, "kali");
});

document.getElementById("warna").addEventListener("click", () => {
  color = (color + 1) % colors.length;
  document.body.style.background = colors[color];
});`,
};

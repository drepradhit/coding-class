import type { Files } from "@/lib/runners/types";

export const STARTER: Files = {
  html: '<h1>Halo, Coding Class!</h1>\n<p>Ubah kode ini lalu tekan Jalankan.</p>\n<button id="sapa">Sapa aku</button>',
  css: "body {\n  font-family: system-ui, sans-serif;\n  padding: 24px;\n}\n\nbutton {\n  padding: 10px 20px;\n  border-radius: 999px;\n}",
  js: 'document.getElementById("sapa").addEventListener("click", () => {\n  console.log("Halo juga!");\n});',
};

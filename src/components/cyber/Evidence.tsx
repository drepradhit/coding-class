import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PixelIcon } from "@/components/ui/PixelIcon";
import type { SceneData } from "@/lib/cyber/schema";

const exchanges: Record<string, string[]> = {
  "p1-l05": [
    "→ Cari alamat kelas.test",
    "← 192.0.2.10",
    "→ GET /beranda",
    "← 200 OK · HTML",
  ],
  "p1-l09": ["→ GET /profil", "← 200 OK · JSON", "← 404 Not Found"],
  "p2-l01": [
    "→ GET /kelas",
    "← 200 OK · text/html · Kelas",
    "← 404 · text/plain · Hilang",
  ],
  "p2-l04": [
    "← 401 · Perlu login",
    "← 403 · Akses ditolak",
    "← 404 · Rute hilang",
    "← 500 · Galat server",
  ],
  "p2-l07": [
    "← Set-Cookie · tema gelap",
    "→ GET /profil · Cookie",
    "× HTTP · Secure",
    "× Skrip · HttpOnly",
  ],
  "p2-l08": [
    "← Login · sesi aktif",
    "→ Logout · sesi berakhir",
    "← 401 · perlu login",
  ],
  "p3-l10": ["→ SYN", "← SYN-ACK", "→ ACK", "← Data 1 + Data 2"],
};

function DecisionGrid({ risk }: { risk: boolean }) {
  const [x, chooseX] = useState(0),
    [y, chooseY] = useState(0);
  const columns = risk
    ? ["Dampak kecil", "Dampak besar"]
    : ["Dokumen A", "Dokumen B"];
  const rows = risk ? ["Jarang", "Sering"] : ["Pemilik A", "Admin berizin"];
  const result = risk
    ? ["Rendah", "Sedang", "Tinggi"][x + y]
    : x === 1 && !y
      ? "Ditolak"
      : "Diizinkan";
  return (
    <div
      role="group"
      aria-label={risk ? "Matriks risiko" : "Hak baca"}
      className="grid gap-3"
    >
      <div>
        {risk
          ? "Pilih kemungkinan dan dampak untuk melihat tingkat risiko pada contoh ini."
          : "Pilih akun lalu dokumen untuk melihat izin baca dari server."}
      </div>
      {[rows, columns].map((list, i) => (
        <div className="flex flex-wrap gap-3" key={i}>
          {list.map((label, j) => (
            <Button
              key={label}
              size="sm"
              variant={(i ? x : y) === j ? "accent" : "secondary"}
              aria-pressed={(i ? x : y) === j}
              onClick={() => (i ? chooseX(j) : chooseY(j))}
            >
              {label}
            </Button>
          ))}
        </div>
      ))}
      <div role="status" className="bg-sun-50 p-3 pixel">
        {rows[y]} → {columns[x]} → <strong>{result}</strong>
      </div>
    </div>
  );
}

export function Evidence({ data, at }: { data: SceneData; at: number }) {
  const [filtered, filter] = useState(false);
  const key = data.source;
  const log = exchanges[key];
  if (key === "p6-l04") return <AuditMatrix />;
  if (log)
    return (
      <div className="grid gap-1 bg-ink p-3 font-mono text-small text-white pixel">
        <div className="flex justify-between">
          <span>Klien</span>
          <span>{key === "p1-l05" && at < 2 ? "DNS" : "Server"}</span>
        </div>
        {log.map((line, i) => (
          <div
            key={i}
            className={`px-2 py-1 ${i === at ? "bg-sun-400 font-bold text-ink" : ""} ${line.startsWith("→") ? "text-right" : ""}`}
          >
            {line.startsWith("→") ? line.slice(2) + " →" : line}
          </div>
        ))}
      </div>
    );
  if (key === "p1-l03" || key === "p4-l01")
    return <DecisionGrid risk={key === "p1-l03"} />;
  if (key === "p2-l02")
    return (
      <div className="bg-ink p-3 font-mono text-small text-white pixel">
        https://example.com
        {["/search", "?q=mac", "#top"].map((part, i) => (
          <span key={part} className={i === at ? "bg-sun-400 text-ink" : ""}>
            {part}
          </span>
        ))}
      </div>
    );
  if (key === "p3-l03" || key === "p3-l07") {
    const history = key === "p3-l03";
    return (
      <div className="grid gap-3">
        <div>
          Tekan tombol filter untuk{" "}
          {history
            ? "menampilkan hanya baris galat."
            : "menyembunyikan metadata dinamis."}{" "}
          Rekaman asli tetap sama.
        </div>
        <Button
          size="sm"
          variant="soft"
          aria-pressed={filtered}
          onClick={() => filter(!filtered)}
        >
          {filtered
            ? "Tampilkan semua"
            : history
              ? "Filter 4xx"
              : "Abaikan metadata"}
        </Button>
        <div
          className="bg-surface-muted p-2 font-mono text-small pixel"
          aria-live="polite"
        >
          {data.paths.map(
            (path, i) =>
              (!filtered || (history ? i === 1 : i === 0)) && (
                <div className={i === at ? "bg-sun-400" : ""} key={i}>
                  {path.join(" · ")}
                </div>
              ),
          )}
        </div>
      </div>
    );
  }
  if (
    key === "p2-l03" ||
    key === "p2-l09" ||
    key === "p2-l10" ||
    (key === "p3-l04" && at < 2) ||
    key === "p4-l12"
  )
    return (
      <div className="flex items-center gap-3 bg-surface-muted p-3 pixel">
        <PixelIcon name="pc" size={34} />
        <div>
          <b>Data server</b>
          <div className="font-mono text-small">
            {key === "p2-l03"
              ? "Mac · stok 2 → " + data.paths[at][2]
              : key === "p4-l12"
                ? ["diskon = 1", "diskon = 0", "kupon = tersedia"][at]
                : "Peran awal → " +
                  (key === "p3-l04" ? "tamu" : "pengguna") +
                  " · peran akhir tetap sama"}
          </div>
        </div>
      </div>
    );
  return null;
}

const auditRows = [
  ["A · Pesanan A", "Diizinkan", "Diizinkan", "Diizinkan"],
  ["B · Pesanan A", "Ditolak", "Diizinkan", "Ditolak"],
  ["A · Kupon terpakai", "Ditolak", "Ditolak", "Ditolak"],
  ["B · Sesi dicabut", "Ditolak", "Ditolak", "Ditolak"],
];

function AuditMatrix() {
  const [retest, setRetest] = useState(false);
  const column = retest ? 3 : 2;
  const differences = auditRows.filter((row) => row[1] !== row[column]);
  return (
    <div className="grid gap-3" role="group" aria-label="Laporan toko simulasi">
      <b>Toko simulasi · Rekaman offline</b>
      <p>
        Bandingkan izin menurut kebijakan dengan hasil awal. Tekan Uji ulang
        untuk melihat perubahan setelah server memeriksa pemilik pesanan.
      </p>
      <table className="w-full table-fixed text-left text-small">
        <thead className="bg-surface-muted">
          <tr>
            <th className="w-2/5 p-1">Akun · Objek</th>
            <th>Kebijakan</th>
            <th>{retest ? "Uji ulang" : "Awal"}</th>
          </tr>
        </thead>
        <tbody>
          {auditRows.map((row) => (
            <tr
              key={row[0]}
              className={row[1] !== row[column] ? "bg-coral-50" : "bg-teal-50"}
            >
              <th className="p-1">{row[0]}</th>
              <td>{row[1]}</td>
              <td>{row[column]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p role="status">
        {differences.length
          ? "1 penyimpangan · B bisa membaca pesanan milik A. Periksa izin objek pada server."
          : "4 dari 4 sesuai · A tetap bisa membaca miliknya. B ditolak. Hasil hanya berlaku untuk empat kasus ini."}
      </p>
      <Button size="sm" variant="soft" onClick={() => setRetest(!retest)}>
        {retest ? "Lihat hasil awal" : "Uji ulang"}
      </Button>
    </div>
  );
}

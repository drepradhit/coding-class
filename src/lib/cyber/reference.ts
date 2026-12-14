// Read-only examples. All strings describe synthetic records.
type RecordLine = { tokens: [string, string][]; output: string };
const samples: Record<string, string[][]> = {
  "p1-l06": [["ifconfig", "lo0", "inet 127.0.0.1"]],
  "p1-l08": [["dig", "example.com", "A", "+short", "192.0.2.10"]],
  "p1-l10": [
    ["pwd", "/kelas"],
    ["ls", "catatan.txt"],
    ["printf", '"hello\\n"', "|", "wc", "-l", "1"],
  ],
  "p1-l11": [
    ["ping", "-c", "2", "127.0.0.1", "2 packets received"],
    ["curl", "-I", "https://example.com", "HTTP/2 200"],
  ],
  "p2-l01": [
    [
      "curl",
      "-i",
      "https://example.com",
      "HTTP/2 200 · text/html · <h1>Kelas</h1>",
    ],
    ["curl", "-v", "https://example.com", "TLS · GET / → HTTP/2 200"],
  ],
  "p2-l05": [
    [
      "curl",
      "-H",
      '"User-Agent: AndreBrowser"',
      "https://example.com",
      "User-Agent: AndreBrowser",
    ],
  ],
  "p2-l06": [
    ["curl", "-v", "https://example.com", "TLS · certificate verify ok"],
  ],
  "p3-l01": [["python3", "--version", "Python 3.12.0"]],
  "p3-l05": [
    [
      "curl",
      "-H",
      '"X-Lab-Label: demo"',
      "https://example.com",
      "X-Lab-Label: demo",
    ],
  ],
  "p3-l06": [["printf", "%s", "hello", "|", "base64", "aGVsbG8="]],
  "p3-l11": [
    ["curl", "-i", "https://example.com", "HTTP/2 200 · text/html · Kelas"],
  ],
};
const meanings: Record<string, string> = {
  ifconfig: "Informasi antarmuka jaringan",
  lo0: "Antarmuka loopback Mac",
  dig: "Permintaan informasi DNS",
  "example.com": "Nama domain contoh",
  A: "Record alamat IPv4",
  "+short": "Hanya jawaban singkat",
  pwd: "Lokasi direktori kerja",
  ls: "Daftar isi direktori",
  printf: "Cetak teks",
  '"hello\\n"': "Kata hello dan satu akhir baris",
  "|": "Salurkan keluaran ke masukan berikutnya",
  wc: "Hitung isi teks",
  "-l": "Hitung akhir baris",
  ping: "Pemeriksaan respons ICMP",
  "-c": "Batas jumlah paket",
  "2": "Dua paket",
  "127.0.0.1": "Perangkat sendiri",
  curl: "Klien HTTP",
  "-I": "HEAD, tampilkan header saja",
  "-i": "Sertakan header bersama isi",
  "-v": "Detail koneksi dan pesan",
  "-H": "Header yang ditentukan klien",
  '"User-Agent: AndreBrowser"': "Nama browser contoh",
  '"X-Lab-Label: demo"': "Label latihan",
  "https://example.com": "Alamat HTTPS ilustratif",
  python3: "Interpreter Python",
  "--version": "Nomor versi",
  "%s": "Format teks",
  hello: "Teks masukan",
  base64: "Representasi byte sebagai teks",
};
export function reference(id: string): RecordLine[] {
  return (samples[id] ?? []).map((row) => ({
    tokens: row.slice(0, -1).map((t) => [t, meanings[t]]),
    output: row.at(-1)!,
  }));
}

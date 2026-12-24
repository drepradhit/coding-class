/**
 * The practice shop. `toko.lab` has the weaknesses the Pentest lessons teach;
 * `aman.lab` is the same shop with them fixed. Nothing here touches a real network.
 */
export type WebState = Record<string, string>;
export type Request = { method: string; scheme: string; host: string; port: number; path: string; query: URLSearchParams; headers: [string, string][]; body: string; file?: { name: string; content: string } };
export type Response = { status: number; headers: [string, string][]; body: string };

export const HOSTS: Record<string, { ip: string; ports: Record<number, [service: string, version: string]>; ping: boolean }> = {
  "toko.lab": { ip: "10.10.0.5", ping: true, ports: { 80: ["http", "TokoLab 1.4"], 443: ["https", "TokoLab 1.4"] } },
  "aman.lab": { ip: "10.10.0.6", ping: true, ports: { 80: ["http", "TokoLab 2.0"], 443: ["https", "TokoLab 2.0"] } },
  "kedaluwarsa.lab": { ip: "10.10.0.7", ping: false, ports: { 80: ["http", "TokoLab 1.0"], 443: ["https", "TokoLab 1.0"] } },
  localhost: { ip: "127.0.0.1", ping: true, ports: { 8765: ["http", "LabKelas 1.0"] } },
};
export const RECORDS: Record<string, Record<string, string>> = {
  "toko.lab": { A: "10.10.0.5", AAAA: "fd00::5", MX: "10 surat.toko.lab.", TXT: '"pemilik=kelas-pentest"' },
  "www.toko.lab": { CNAME: "toko.lab.", A: "10.10.0.5" },
  "aman.lab": { A: "10.10.0.6" },
  "kedaluwarsa.lab": { A: "10.10.0.7" },
  localhost: { A: "127.0.0.1" },
};
export function findHost(name: string) {
  const key = Object.hasOwn(HOSTS, name) ? name : name === "www.toko.lab" ? "toko.lab" : Object.keys(HOSTS).find((h) => HOSTS[h]!.ip === name);
  return key ? { name: key, ...HOSTS[key]! } : undefined;
}

export const STATUS: Record<number, string> = { 200: "OK", 201: "Created", 204: "No Content", 302: "Found", 400: "Bad Request", 401: "Unauthorized", 403: "Forbidden", 404: "Not Found", 405: "Method Not Allowed", 413: "Content Too Large", 415: "Unsupported Media Type", 422: "Unprocessable Content", 429: "Too Many Requests", 500: "Internal Server Error" };

const PRODUCTS = [
  { id: 1, nama: "Nastar", harga: 45000 },
  { id: 2, nama: "Bolu Pandan", harga: 38000 },
  { id: 3, nama: "Kastengel", harga: 52000 },
];
const HIDDEN = { id: 99, nama: "Paket Rahasia Lebaran (belum dirilis)", harga: 150000 };
const USERS = [
  { id: 1, user: "admin", password: "kue-admin-2026", peran: "admin", email: "admin@toko.lab" },
  { id: 2, user: "budi", password: "budi123", peran: "pelanggan", email: "budi@toko.lab" },
  { id: 3, user: "siti", password: "siti456", peran: "pelanggan", email: "siti@toko.lab" },
];
const SESSIONS: Record<string, string> = { "a91c-admin": "admin", "7f3a-budi": "budi", "52de-siti": "siti" };
const ORDERS: Record<string, { milik: string; isi: string; total: number; alamat: string; telepon: string }> = {
  1001: { milik: "budi", isi: "2 Nastar", total: 90000, alamat: "Jl. Melati 5", telepon: "0800-000-111" },
  1002: { milik: "siti", isi: "1 Kastengel", total: 52000, alamat: "Jl. Kenanga 8", telepon: "0800-000-222" },
};
const FILES: Record<string, string> = {
  "/publik/katalog.txt": "1 Nastar 45000\n2 Bolu Pandan 38000\n3 Kastengel 52000",
  "/rahasia/config.txt": "DB_USER=toko\nDB_PASSWORD=rahasia-lab-123",
};
const WHOAMI = "uid=33(www-data) gid=33(www-data)";

const encode = (text: string) => btoa(String.fromCharCode(...new TextEncoder().encode(text))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
function decode(text: string) {
  try {
    return new TextDecoder().decode(Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)));
  } catch {
    return "";
  }
}
// Stands in for a real HMAC: enough to notice that a token was edited.
function sign(text: string) {
  let n = 7;
  for (const c of text) n = (n * 31 + c.charCodeAt(0)) >>> 0;
  return encode("lab" + n);
}
const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
function parseJson(text: string): Record<string, unknown> | null {
  try {
    const value: unknown = JSON.parse(text);
    return value && typeof value === "object" ? (value as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

const reply = (status: number, body: string, headers: [string, string][] = [], type = "text/html"): Response => ({ status, body, headers: [["Content-Type", type + "; charset=utf-8"], ...headers] });
const json = (status: number, data: unknown, headers: [string, string][] = []) => reply(status, JSON.stringify(data), headers, "application/json");
const page = (title: string, ...rows: string[]) => reply(200, [`<h1>${title}</h1>`, ...rows].join("\n"));
const no = (status: number, why: string) => reply(status, `<h1>${status} ${STATUS[status]}</h1>\n<p>${why}</p>`);

/** What the database would do when user text is glued into the query. */
function weakLogin(user: string, password: string) {
  const sql = `SELECT * FROM pengguna WHERE user='${user}' AND password='${password}'`;
  if (!user.includes("'")) return { sql, found: USERS.find((u) => u.user === user && u.password === password) };
  const name = user.slice(0, user.indexOf("'"));
  const tail = user.slice(user.indexOf("'") + 1);
  const comment = /(--\s|--$|#)/.test(tail);
  const always = /\bor\s+('?)(\w+)\1\s*=\s*('?)\2/i.test(tail);
  const open = (tail.replace(/(--\s|--$|#)[\s\S]*/, "").match(/'/g) ?? []).length % 2 === (comment ? 1 : 0);
  if (open) return { sql, broken: true };
  return { sql, found: always ? USERS[0] : comment ? USERS.find((u) => u.user === name) : undefined };
}

function run(host: string, command: string) {
  const target = findHost(command.trim());
  return target ? `64 bytes from ${target.ip}: icmp_seq=0 ttl=64 time=0.8 ms` : `ping: ${command.trim()}: Name or service not known`;
}
function injected(command: string) {
  const name = command.trim();
  if (name === "id") return WHOAMI;
  if (name === "whoami") return "www-data";
  const file = /^cat\s+(\S+)$/.exec(name)?.[1];
  return file ? (FILES[file] ?? `cat: ${file}: No such file or directory`) : `sh: ${name.split(" ")[0]}: not found`;
}

export function serve(req: Request, state: WebState): Response {
  const { method, path, query } = req;
  if (req.host === "localhost") return path === "/" ? page("Lab Kelas", "<p>Server latihan milik kelas pentest. Boleh diuji.</p>") : no(404, "Halaman tidak ada.");
  const safe = req.host === "aman.lab";
  const at = (key: string) => `${req.host}:${key}`;
  const header = (name: string) => req.headers.find(([k]) => k.toLowerCase() === name.toLowerCase())?.[1];
  const form = new URLSearchParams(req.body);
  const cookies = new Map((header("Cookie") ?? "").split(/;\s*/).map((c) => [c.slice(0, c.indexOf("=")), c.slice(c.indexOf("=") + 1)] as const));
  const sid = cookies.get("sesi") ?? "";
  const alive = Object.hasOwn(SESSIONS, sid) && !(safe && state[at("logout:" + sid)]);
  let me = alive ? USERS.find((u) => u.user === SESSIONS[sid]) : undefined;
  const origin = header("Origin");
  const foreign = !!origin && !origin.endsWith("//" + req.host);
  const cors: [string, string][] = origin && (!safe || !foreign) ? [["Access-Control-Allow-Origin", origin], ["Access-Control-Allow-Credentials", "true"]] : [];

  const bearer = /^Bearer\s+(\S+)$/i.exec(header("Authorization") ?? "")?.[1];
  let role = me?.peran;
  if (bearer) {
    const [head = "", payload = "", signature = ""] = bearer.split(".");
    const claims = parseJson(decode(payload));
    if (!claims || (safe && signature !== sign(`${head}.${payload}`))) return json(401, { error: "Token tidak valid" });
    me = USERS.find((u) => u.user === claims.user);
    role = String(claims.peran);
  }
  if (me && state[at("role:" + me.user)]) role = state[at("role:" + me.user)];
  const email = (u: (typeof USERS)[number]) => state[at("email:" + u.user)] ?? u.email;
  const only = (...allowed: string[]) => (allowed.includes(method) ? null : reply(405, `<h1>405 ${STATUS[405]}</h1>\n<p>Method yang diterima: ${allowed.join(", ")}.</p>`, [["Allow", allowed.join(", ")]]));

  if (path === "/") return only("GET") ?? page("Toko Kita", '<a href="/produk">Produk</a>', '<a href="/login">Masuk</a>', "<!-- versi " + (safe ? "2.0" : "1.4") + " -->");
  if (path === "/robots.txt") return reply(200, "User-agent: *\nDisallow: /admin\nDisallow: /cadangan", [], "text/plain");
  if (path === "/lama") return reply(302, "", [["Location", "/produk"]]);
  if (path === "/rusak") return no(500, "Terjadi kesalahan di server.");
  if (path === "/produk") {
    const id = query.get("id");
    const row = (p: { id: number; nama: string; harga: number }) => `<li>${p.id} ${p.nama} Rp${p.harga}</li>`;
    if (id === null) return only("GET") ?? page("Produk", ...PRODUCTS.map(row));
    if (/^\d+$/.test(id)) {
      const p = PRODUCTS.find((x) => x.id === Number(id));
      return p ? page("Produk", row(p)) : no(404, "Produk tidak ada.");
    }
    if (safe) return no(400, "Id harus berupa angka.");
    if (/^\d+\s+or\s+(\d+)\s*=\s*\1$/i.test(id.trim())) return page("Produk", ...[...PRODUCTS, HIDDEN].map(row));
    return reply(500, `SQL error di dekat: SELECT * FROM produk WHERE rilis=1 AND id=${id}`, [], "text/plain");
  }
  const product = /^\/produk\/(\d+)$/.exec(path)?.[1];
  if (product) {
    const p = PRODUCTS.find((x) => x.id === Number(product));
    if (!p) return json(404, { error: "Produk tidak ada" });
    const key = at("produk:" + product);
    const now = { ...p, ...parseJson(state[key] ?? "") };
    if (method === "GET") return json(200, now);
    if (role !== "admin" && !cookies.has("lab")) return json(403, { error: "Hanya admin yang boleh mengubah produk" });
    if (method === "DELETE") return reply(204, "");
    const data = parseJson(req.body);
    if (!data) return json(400, { error: "Body harus JSON" });
    if (method !== "PUT" && method !== "PATCH") return only("GET", "PUT", "PATCH", "DELETE")!;
    const next = method === "PUT" ? { id: p.id, nama: null, harga: null, ...data } : { ...now, ...data };
    state[key] = JSON.stringify(next);
    return json(200, next);
  }
  if (path === "/cari") {
    const q = query.get("q") ?? "";
    const found = PRODUCTS.filter((p) => q && p.nama.toLowerCase().includes(q.toLowerCase()));
    return page("Pencarian", `<p>Hasil untuk: ${safe ? escape(q) : q}</p>`, ...(found.length ? found.map((p) => `<li>${p.nama} Rp${p.harga}</li>`) : ["<p>Tidak ada produk yang cocok.</p>"]));
  }
  if (path === "/login" || path === "/api/token") {
    if (path === "/login" && method === "GET") return page("Masuk", '<form method="post"><input name="user"><input name="password" type="password"></form>');
    const wrong = only("POST");
    if (wrong) return wrong;
    const user = form.get("user") ?? "";
    const password = form.get("password") ?? "";
    const tries = at("gagal:" + user);
    if (safe && Number(state[tries] ?? 0) >= 5) return reply(429, "<h1>429 Too Many Requests</h1>\n<p>Terlalu banyak percobaan. Coba lagi nanti.</p>", [["Retry-After", "900"]]);
    const q = safe || path === "/api/token" ? { found: USERS.find((u) => u.user === user && u.password === password) } : weakLogin(user, password);
    if ("broken" in q) return reply(500, "SQL error di dekat: " + q.sql, [], "text/plain");
    if (!q.found) {
      state[tries] = String(Number(state[tries] ?? 0) + 1);
      return no(401, safe ? "User atau password salah." : USERS.some((u) => u.user === user) ? "Password salah." : "User tidak ditemukan.");
    }
    delete state[tries];
    if (path === "/api/token") {
      const unsigned = `${encode('{"alg":"HS256","typ":"JWT"}')}.${encode(JSON.stringify({ user, peran: q.found.peran }))}`;
      return json(200, { token: `${unsigned}.${sign(unsigned)}` });
    }
    const id = Object.keys(SESSIONS).find((s) => SESSIONS[s] === q.found!.user)!;
    delete state[at("logout:" + id)];
    return reply(200, `<h1>Halo, ${q.found.user}</h1>`, [["Set-Cookie", `sesi=${id}; Path=/${safe ? `; HttpOnly${req.scheme === "https" ? "; Secure" : ""}; SameSite=Lax` : ""}`]]);
  }
  if (path === "/logout") {
    if (sid) state[at("logout:" + sid)] = "1";
    return only("POST") ?? reply(200, "<h1>Kamu sudah keluar</h1>", [["Set-Cookie", "sesi=; Path=/; Max-Age=0"]]);
  }
  if (path === "/komentar") {
    const key = at("komentar");
    const all: string[] = JSON.parse(state[key] ?? '["Nastarnya enak."]');
    if (method === "GET") return page("Komentar", ...all.map((c) => `<li>${safe ? escape(c) : c}</li>`));
    if (!me) return no(401, "Masuk dulu.");
    state[key] = JSON.stringify([...all, form.get("isi") ?? ""]);
    return reply(201, "<p>Komentar disimpan.</p>");
  }
  if (path === "/unduh") {
    const name = query.get("file") ?? "";
    const parts: string[] = ["publik"];
    for (const p of name.split("/")) if (p === "..") parts.pop(); else if (p && p !== ".") parts.push(p);
    const full = name.startsWith("/") ? name : "/" + parts.join("/");
    if (safe && !full.startsWith("/publik/")) return no(400, "Nama file tidak diizinkan.");
    return FILES[full] ? reply(200, FILES[full], [], "text/plain") : no(404, "File tidak ada.");
  }
  if (path === "/unggah") {
    if (!me) return no(401, "Masuk dulu.");
    const wrong = only("POST");
    if (wrong) return wrong;
    if (!req.file) return no(400, "Kirim file dengan nama kolom file.");
    if (safe && !/\.(jpg|png)$/i.test(req.file.name)) return no(415, "Hanya menerima .jpg dan .png.");
    state[at("unggah:" + req.file.name)] = req.file.content;
    return reply(201, `<p>Tersimpan di /unggahan/${req.file.name}</p>`);
  }
  if (path.startsWith("/unggahan/")) {
    const file = state[at("unggah:" + path.slice(10))];
    if (file === undefined) return no(404, "File tidak ada.");
    const code = /system\(['"]([^'"]+)['"]\)/.exec(file)?.[1];
    return path.endsWith(".php") ? reply(200, code ? injected(code) : "") : reply(200, file, [["X-Content-Type-Options", "nosniff"]], "image/jpeg");
  }
  if (path === "/cek-server") {
    const host = query.get("host") ?? "";
    if (safe && !/^[a-z0-9.-]+$/i.test(host)) return no(400, "Nama host tidak valid.");
    const [first = "", ...rest] = host.split(/;|&&|\|/);
    return reply(200, [run(req.host, first), ...rest.map(injected)].join("\n"), [], "text/plain");
  }
  if (path === "/pratinjau") {
    const url = /^(https?):\/\/([^/:]+)(?::(\d+))?(\/.*)?$/.exec(query.get("url") ?? "");
    if (!url) return no(400, "Isi url dengan alamat lengkap.");
    const target = findHost(url[2]!);
    if (safe && target?.name !== "aman.lab") return no(403, "Tujuan tidak ada di daftar yang diizinkan.");
    if (target?.name === "localhost" && url[3] === "9000") return page("Panel internal", "<p>Kunci pembayaran: LAB-KUNCI-777</p>");
    if (!target || !target.ports[Number(url[3] ?? (url[1] === "https" ? 443 : 80))]) return no(400, "Tujuan tidak bisa dihubungi.");
    const [to, search = ""] = (url[4] ?? "/").split("?");
    return serve({ ...req, host: target.name, method: "GET", path: to!, query: new URLSearchParams(search), headers: [], body: "" }, state);
  }
  if (path === "/impor") {
    const wrong = only("POST");
    if (wrong) return wrong;
    const note = /<catatan>([\s\S]*?)<\/catatan>/.exec(req.body)?.[1];
    if (note === undefined) return no(400, "XML harus berisi catatan.");
    if (safe && req.body.includes("<!DOCTYPE")) return no(400, "DOCTYPE tidak diizinkan.");
    const entity = /<!ENTITY\s+(\w+)\s+SYSTEM\s+"file:\/\/([^"]+)"/.exec(req.body);
    return page("Pesanan diimpor", `<p>Catatan: ${entity ? note.replace(`&${entity[1]};`, FILES[entity[2]!] ?? "") : note}</p>`);
  }

  if (path === "/cadangan") return no(403, "Folder ini tidak untuk umum.");
  const order = /^\/pesanan\/(\d+)$/.exec(path)?.[1];
  const known = order || ["/akun", "/akun/email", "/admin", "/checkout", "/kupon", "/api/saya", "/api/laporan"].includes(path) || path.startsWith("/api/pengguna/");
  if (!known) return no(404, "Halaman tidak ada.");
  if (!me) return path.startsWith("/api/") ? json(401, { error: "Belum masuk" }, cors) : no(401, "Masuk dulu.");

  if (order) {
    const o = ORDERS[order];
    if (!o || (safe && o.milik !== me.user && role !== "admin")) return no(404, "Pesanan tidak ada.");
    return page("Pesanan " + order, `<p>Pemilik: ${o.milik}</p>`, `<p>Isi: ${o.isi}, total Rp${o.total}</p>`, `<p>Alamat: ${o.alamat}, telepon ${o.telepon}</p>`);
  }
  if (path === "/akun") return page("Akun", `<p>User: ${me.user}</p>`, `<p>Email: ${email(me)}</p>`);
  if (path === "/akun/email") {
    const wrong = only("POST");
    if (wrong) return wrong;
    if (safe && (foreign || form.get("csrf") !== "t0k3n-" + me.user)) return no(403, "Token CSRF tidak ada atau salah.");
    state[at("email:" + me.user)] = form.get("email") ?? "";
    return page("Email diubah", `<p>Email baru: ${escape(email(me))}</p>`);
  }
  if (path === "/admin") {
    // The weak shop also believes a role the browser sends.
    if (role !== "admin" && (safe || cookies.get("peran") !== "admin")) return no(403, "Hanya admin.");
    return page("Panel admin", "<p>3 pengguna, 2 pesanan</p>");
  }
  if (path === "/checkout") {
    const wrong = only("POST");
    if (wrong) return wrong;
    const p = PRODUCTS.find((x) => x.id === Number(form.get("id")));
    const count = Number(form.get("jumlah"));
    if (!p || !Number.isInteger(count) || (safe && (count < 1 || count > 100))) return json(422, { error: "Produk atau jumlah tidak valid" });
    const price = safe ? p.harga : Number(form.get("harga") ?? p.harga);
    return json(201, { produk: p.nama, jumlah: count, total: price * count, status: "dibuat" });
  }
  if (path === "/kupon") {
    const wrong = only("POST");
    if (wrong) return wrong;
    if (form.get("kode") !== "HEMAT10") return json(422, { error: "Kupon tidak ada" });
    const key = at("kupon:" + me.user);
    const used = Number(state[key] ?? 0);
    if (safe && used) return json(422, { error: "Kupon sudah dipakai" });
    state[key] = String(used + 1);
    return json(200, { kupon: "HEMAT10", potongan: 10 * (used + 1) });
  }
  if (path === "/api/laporan") return role === "admin" ? json(200, { judul: "Omzet bulan ini", total: 142000 }, cors) : json(403, { error: "Hanya admin" }, cors);
  if (path === "/api/saya") {
    if (method === "PATCH") {
      const data = parseJson(req.body);
      if (!data) return json(400, { error: "Body harus JSON" });
      if (safe && Object.keys(data).some((k) => k !== "email")) return json(422, { error: "Hanya email yang boleh diubah" });
      if (typeof data.email === "string") state[at("email:" + me.user)] = data.email;
      if (typeof data.peran === "string") role = state[at("role:" + me.user)] = data.peran;
    }
    return json(200, { id: me.id, user: me.user, email: email(me), peran: role }, cors);
  }
  const wanted = USERS.find((u) => u.id === Number(path.slice(14)));
  if (!wanted || (safe && wanted.user !== me.user && role !== "admin")) return json(404, { error: "Pengguna tidak ada" });
  return json(200, { id: wanted.id, user: wanted.user, email: email(wanted), peran: wanted.peran });
}

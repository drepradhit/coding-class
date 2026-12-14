import type { SceneData } from "@/lib/cyber/schema";

// Original pixel silhouettes, shared by the interactive stage and printed notes.
const shapes = {
  pc: "M1 1h14v10H9v2h3v2H4v-2h3v-2H1z M3 3v6h10V3z",
  server: "M1 1h14v6H1z M3 3v2h2V3z M1 9h14v6H1z M3 11v2h2v-2z",
  person: "M5 0h6v2h2v6h-2v2h2v2h2v4H1v-4h2v-2h2V8H3V2h2z M5 4v3h6V4z",
  file: "M2 0h9v2h2v2h1v12H2z M4 6v2h8V6z M4 10v2h6v-2z",
  lock: "M5 0h6v2h2v4h2v10H1V6h2V2h2z M5 2v4h6V2z M7 9v4h2V9z",
  cross: "M1 3l2-2 5 5 5-5 2 2-5 5 5 5-2 2-5-5-5 5-2-2 5-5z",
  check: "M0 8h3v2h2v2h2V9h2V6h2V3h2V1h3v4h-2v3h-2v3h-2v3H8v2H4v-2H2v-2H0z",
  box: "M1 2h14v12H1z M3 4v2h2V4z M5 6v2h2V6z M7 8v2h2V8z M9 6v2h2V6z M11 4v2h2V4z",
};
export function diagramIcon(label: string) {
  // Evaluate exclusions before matching positive words like “cocok”.
  if (
    /\b(?:tidak|tak|belum) (?:cocok|tersedia|diizinkan|sesuai|sah|berhasil|terbuka)\b/i.test(
      label,
    )
  )
    return "cross";
  if (
    /tolak|blocked|gagal|henti|tanpa izin|ditutup|diblokir|karantina|closed|risiko|tidak dikirim|ditolak/i.test(
      label,
    )
  )
    return "cross";
  if (
    /\b(?:diizinkan|sesuai|sah|terbuka|berhasil|cocok|tersedia|sehat)\b/i.test(
      label,
    )
  )
    return "check";
  if (/server|database|router|resolver|layanan|api|proxy|listener/i.test(label))
    return "server";
  if (
    /akun|\bhat\b|pengguna|tamu|admin|pemilik|klien|mira|developer/i.test(label)
  )
    return "person";
  if (
    /izin|sesi|token|tls|aturan|batas|akses|sertifikat|login|aman|kebijakan/i.test(
      label,
    )
  )
    return "lock";
  if (
    /browser|mac|layar|terminal|devtools|localhost|^pwd|^ls|tcp|\bip(?:v[46])?\b/i.test(
      label,
    )
  )
    return "pc";
  if (
    /get|put|patch|data|http|cookie|paket|pesan|header|echo|respons|alarm/i.test(
      label,
    )
  )
    return "box";
  return "file";
}

export function Diagram({
  path,
  hidden = false,
}: {
  path: SceneData["paths"][number];
  hidden?: boolean;
}) {
  const labels = hidden ? [path[0], path[1], "Pilih prediksi"] : path;
  return (
    <svg
      role="img"
      aria-label={labels.join(" → ")}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 330 112"
      width="100%"
      style={{ maxWidth: 590, display: "block", margin: "auto" }}
    >
      <rect width="330" height="112" fill="#cfe8ff" />
      <path fill="white" d="M5 13h8V7h16v6h9v6H5zM270 16h12V8h18v8h11v7h-41z" />
      <path fill="#5fbf4f" d="M0 100h330v12H0z" />
      <path fill="#b07a45" d="M0 106h330v6H0z" />
      {labels.map((label, i) => {
        const name = diagramIcon(label);
        const x = 55 + i * 110;
        const lines =
          label.length <= 13
            ? [label]
            : label.replace(/^(.{5,12}) (.+)$/, "$1\n$2").split("\n");
        return (
          <g key={i} transform={`translate(${x} 0)`}>
            <path
              fill={
                hidden && i === 2 ? "#ebe2c8" : i === 1 ? "#ffc93c" : "#fffbf0"
              }
              stroke="#1f2040"
              strokeWidth="2"
              d="M-22 16h44v3h3v36h-3v3h-44v-3h-3V19h3z"
            />
            <path
              transform="translate(-13 24) scale(1.6)"
              shapeRendering="crispEdges"
              fillRule="evenodd"
              fill={
                name === "cross"
                  ? "#ac3034"
                  : name === "check"
                    ? "#226119"
                    : "#1f2040"
              }
              d={shapes[name]}
            />
            {i !== 2 && (
              <path d="M31 35H67V29L78 37L67 45V39H31Z" fill="#1f2040" />
            )}
            {lines.map((s, j) => (
              <text
                key={j}
                fill="#1f2040"
                y={lines.length === 1 ? 81 : 74 + j * 14}
                textAnchor="middle"
                fontFamily="var(--font-jakarta, Arial),sans-serif"
                fontSize={s.length > 14 ? 10 : s.length > 11 ? 11 : 12}
                fontWeight="bold"
              >
                {s}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

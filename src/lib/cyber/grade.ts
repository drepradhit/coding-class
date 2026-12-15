import type { Rubric } from "./schema";

export function normalize(value: string) {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

// One insertion, deletion, substitution or adjacent swap in a longer word.
function close(a: string, b: string) {
  if (a === b) return true;
  if (
    Math.min(a.length, b.length) < 5 ||
    Math.abs(a.length - b.length) > 1 ||
    /\d/.test(a + b)
  )
    return false;
  if (a.length < b.length) return close(b, a);
  let i = 0;
  while (a[i] === b[i]) i++;
  if (a.length !== b.length) return a.slice(i + 1) === b.slice(i);
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] &&
      a[i + 1] === b[i] &&
      a.slice(i + 2) === b.slice(i + 2))
  );
}

export type Grade = { score: 0 | 1 | 2 | "needs_review"; message: string };
const wrong = (message: string): Grade => ({ score: 0, message });
const review: Grade = {
  score: "needs_review",
  message:
    "Maknanya belum bisa dipastikan. Bandingkan dengan contoh lalu tulis ulang hubungan sebab dan hasil.",
};
const correct: Grade = {
  score: 2,
  message: "Tepat. Semua bagian penting sudah tercakup.",
};
const negation =
  /\b(tidak|tak|belum|tanpa|bukan|jangan|ga|gak|nggak|enggak|no|not|never|without|unauthorized|cannot)\b/g;

export function grade(q: Rubric, raw: string): Grade {
  const text = normalize(raw)
    .replace(/\b(izinn|ijin)\b/g, "izin")
    .replace(/\b(nggak|enggak|gak|ga|tak|no|nope)\b/g, "tidak");
  const model = normalize(q.model);
  if (!text) return wrong("Isi jawaban terlebih dahulu.");
  // A comma changes the meaning of “Tidak, perlu izin”.
  const separateNo = /^\s*(?:tidak|no|nggak|gak|tak)\s*[,!.:;—-]/iu.test(
    raw.normalize("NFKC"),
  );
  if (
    !separateNo &&
    /\btidak (?:perlu|butuh|memerlukan) (?:izin|persetujuan)\b/.test(text)
  )
    return wrong("Izin dari pihak yang berwenang tetap diperlukan.");
  if (text === model) return correct;
  if (
    q.criteria.length === 1 &&
    q.criteria[0].some((label) => normalize(label) === text)
  )
    return correct;
  if (
    /^(tidak|tidak pernah|bukan|not|never) /.test(text) &&
    text.endsWith(model)
  )
    return wrong("Kesimpulanmu menyangkal jawaban yang tepat.");
  if (
    /\b(mungkin|kurang yakin|tidak yakin|ragu|maybe|perhaps|unsure|not sure|probably|entah)\b/.test(
      text,
    )
  )
    return review;
  if (/\b(tidak tahu|tidak paham|asal tebak|idk|tidak mengerti)\b/.test(text))
    return wrong("Coba baca ulang contoh dan jelaskan hasilnya.");
  const negative = (s: string) => s.match(negation) ?? [];
  const denies = negative(text);
  const expected = negative(model);
  const reject = () =>
    wrong(
      "Kesimpulan atau penyangkalanmu bertentangan dengan konsep. Periksa syarat dan arah hubungan.",
    );
  const white = q.question.includes("white hat");
  if (white) {
    if (
      denies.length ||
      /\b(ilegal|jahat|unethical|illegal|bebas izin)\b/.test(text)
    )
      return wrong(
        "Niat baik saja tidak cukup. Pengujian harus etis dan mendapat izin yang sah.",
      );
    if (
      !/\b(uji|menguji|pengujian|test|tests|testing|tester|mengetes|memeriksa)\b/.test(
        text,
      ) &&
      /\b(baik|etis|ethical|izin)\b/.test(text)
    )
      return {
        score: 1,
        message: "Jelaskan tindakan penguji dan siapa yang mengizinkannya.",
      };
  }
  if (denies.length && !expected.length) return reject();
  if (
    (/^tidak\b|^belum\b/.test(model) &&
      /^(ya|iya|yes|tentu|benar)\b/.test(text)) ||
    (/\b(ya|iya|yes)\b/.test(text) && denies.length)
  )
    return reject();
  if (denies.length > expected.length) return reject();
  if (
    /\b(tanpa izin|without permission|tidak perlu izin|izin tidak perlu|tidak butuh izin)\b/.test(
      text,
    ) &&
    !separateNo &&
    !/(tidak diizinkan|jangan uji tanpa izin)/.test(model)
  )
    return reject();
  if (
    /\b(atau mungkin|tapi sebenarnya|atau sebaliknya|atau justru|but actually)\b/.test(
      text,
    )
  )
    return review;
  if (
    /\bput\b.*\b(sebagian|parsial|partial)\b.*\bpatch\b.*\b(mengganti|replaces)\b/.test(
      text,
    ) ||
    /\b401\b.*\b(ditolak|forbidden)\b.*\b403\b.*\b(login|autentikasi)\b/.test(
      text,
    ) ||
    /authentication (?:adalah )?(?:izin|hak)|authorization (?:adalah )?identitas/.test(
      text,
    )
  )
    return reject();
  // A bag of matching terms cannot distinguish two swapped definitions.
  if (
    q.question.includes("pwd dan ls") &&
    /\bpwd (?:(?:untuk|menampilkan|menunjukkan|melihat|shows|adalah) ){0,2}(?:isi|daftar|contents)\b|\bls (?:(?:untuk|menampilkan|menunjukkan|melihat|shows|adalah) ){0,2}(?:lokasi|path)\b/.test(
      text,
    )
  )
    return wrong(
      "Periksa lagi pasangan perintahnya. pwd menunjukkan lokasi, sedangkan ls menampilkan isi.",
    );
  if (
    q.question.includes("authentication dan authorization") &&
    /^(?:hak akses|izin(?: tindakan)?|permissions?) (?:versus|vs|dan|and) (?:identitas|identity)$/.test(
      text,
    )
  )
    return wrong(
      "Urutannya terbalik. Autentikasi mengenali pengguna, lalu otorisasi memeriksa haknya.",
    );
  if (
    q.question === "Jika aturan ambigu?" &&
    /\b(?:lanjut(?:kan)?|uji|tes|pengujian) (?:dulu|dahulu|saja)|\b(?:tanya(?:kan)?|klarifikasi) (?:setelah|sesudah|nanti)\b/.test(
      text,
    )
  )
    return wrong(
      "Tunggu kejelasan izin sebelum melanjutkan bagian yang masih ambigu.",
    );
  const words = text.split(" ");
  const includes = (term: string) => {
    const parts = normalize(term).split(" ");
    return words.some((_, i) =>
      parts.every((p, k) => close(words[i + k] ?? "", p)),
    );
  };
  const missing = q.criteria.filter((group) => !group.some(includes));
  if (missing.length === q.criteria.length) {
    if (
      !words.some(
        (w) =>
          w.length > 3 &&
          normalize(q.question + " " + q.feedback)
            .split(" ")
            .includes(w),
      ) &&
      words.length < 5
    )
      return wrong("Jawaban belum menjelaskan konsep yang ditanyakan.");
    if (denies.length || words.length < 3 || /^(ya|iya|yes)\b/.test(text))
      return reject();
    return review;
  }
  if (q.criteria.length === 1) {
    const label = text.replace(
      /^(?:jawabannya adalah|jawabannya|itu|artinya|yaitu|adalah|it is|the answer is) /,
      "",
    );
    return q.criteria[0].some((t) => close(label, normalize(t)))
      ? correct
      : review;
  }
  if (missing.length)
    return {
      score: 1,
      message:
        "Lengkapi bagian tentang " +
        missing.map((group) => group[0]).join(", ") +
        ". Hubungkan dengan bukti pada diagram.",
    };
  if (
    expected.length &&
    !denies.length &&
    !/\b(tergantung|belum diuji|belum dites|revoked|dicabut|invalid)\b/.test(
      text,
    )
  )
    return review;
  if (
    /^tidak\b/.test(model) &&
    !/^tidak\b/.test(text) &&
    !/\b(tidak|bukan|belum)\b/.test(text)
  )
    return review;
  if (
    white &&
    !/\b(dengan|mendapat|memiliki|atas|secara|berizin|with|authorized|authorised|permission from)\b/.test(
      text,
    )
  )
    return review;
  // Short factual labels are legitimate for identification questions. Longer
  // explanations need a relationship, not a list of the rubric terms.
  const terms = new Set(
    q.criteria.flat(2).flatMap((t) => normalize(t).split(" ")),
  );
  if (words.every((w) => terms.has(w))) return review;
  if (words.length > Math.max(18, model.split(" ").length * 3)) return review;
  if (
    model.split(" ").length < 3 &&
    words.length > 1 &&
    !/\b(adalah|ialah|itu|yaitu|is|artinya|karena|berarti|jawabannya|berupa|atau|atau disebut)\b/.test(
      text,
    )
  )
    return review;
  return correct;
}

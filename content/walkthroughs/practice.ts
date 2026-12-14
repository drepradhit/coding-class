import type { Walk } from "../../src/lib/learning";
import type { Locale } from "../../src/lib/i18n/locale";

// Standalone topics that differ from their nearest chapter, plus drills where
// repeating the chapter trace would give away the answer.
type Example = [string, string, string, string, string, string, string];
const examples: Record<string, Example> = {
  "css-position": [
    "parent x=20, width=100",
    "absolute · left: 8px",
    "x=28",
    "parent x=40, width=100",
    "x=48",
    "Jarak dihitung dari tepi padding induk yang menjadi patokan posisi.",
    "The inset starts at the padding edge of the positioned parent.",
  ],
  "node-deploy": [
    "PORT=8080",
    "listen(Number(process.env.PORT))",
    ":8080",
    "PORT=5000",
    ":5000",
    "Hosting menentukan port saat proses mulai. Baca nilainya dari lingkungan proses.",
    "The host assigns a port at startup. Read it from the process environment.",
  ],
  "node-db": [
    "books = [(7, A), (9, B)] · id=7",
    "SELECT title FROM books WHERE id = ?",
    "A",
    "books = [(7, A), (9, B)] · id=9",
    "B",
    "Parameter id mengisi satu tempat nilai. Kolom title berasal dari baris yang cocok.",
    "Bind the id as one value. Read the title from the matching row.",
  ],
  "node-valid": [
    'city=" Solo "',
    "city.trim().length > 0",
    "true",
    'city="  "',
    "false",
    "Spasi di kedua ujung dihapus sebelum panjang teks diperiksa.",
    "Trim both ends before checking the length of the text.",
  ],
  "node-sec": [
    "origin=https://shop.example",
    "origin === 'https://shop.example'",
    "true",
    "origin=https://news.example",
    "false",
    "Browser hanya boleh membaca respons lintas asal jika server mengizinkan asal tersebut.",
    "The browser can read the cross-origin response only when the server allows that origin.",
  ],
  "node-sec-02": [
    "user A · salt A",
    "hash(password, salt)",
    "digest A",
    "user B · salt B",
    "digest B",
    "Salt unik membuat kata sandi yang sama menghasilkan hash yang berbeda.",
    "Unique salts give different hashes even for equal passwords.",
  ],
  "node-final": [
    "items=[A]",
    "POST /items · B → GET /items",
    "[A, B]",
    "items=[]",
    "[B]",
    "Penambahan mengubah isi penyimpanan yang dibaca permintaan berikutnya.",
    "The next read sees the change made by the write.",
  ],
  "typescript-proyek": [
    "{price:4, qty:3}",
    "(item: Item) => item.price * item.qty",
    "12",
    "{price:4, qty:2}",
    "8",
    "Tipe Item mensyaratkan dua angka. Kalikan keduanya untuk menghitung satu subtotal.",
    "Item requires two numbers. Multiply them for one subtotal.",
  ],
  "javascript-promise-03": [
    "p=Promise.resolve(8)",
    "await Promise.all([p, 3])",
    "[8, 3]",
    "p=Promise.resolve(5)",
    "[5, 3]",
    "Hasil mengikuti urutan masukan, walau waktu selesai berbeda.",
    "Results follow input order even if completion times differ.",
  ],
  "javascript-asyncawait-03": [
    "n=7",
    "await (async x => x+1)(n)",
    "8",
    "n=-1",
    "0",
    "await membuka nilai yang dipenuhi Promise dari fungsi async.",
    "await reads the fulfillment value of the async function's promise.",
  ],
  "javascript-loop-03": [
    "coins=10, cups=0",
    "while (coins>=4) { coins-=4; cups++ }",
    "coins=2, cups=2",
    "coins=7, cups=0",
    "coins=3, cups=1",
    "Setiap iterasi menukar empat koin dengan satu gelas. Berhenti saat koin kurang.",
    "Each iteration trades four coins for one cup. Stop when there are too few coins.",
  ],
  "c-variabel-01": [
    "int a=13, b=5",
    'printf("%d", a / b)',
    "2",
    "int a=-13, b=5",
    "-2",
    "Pembagian int memotong bagian pecahan menuju nol.",
    "Integer division discards the fractional part toward zero.",
  ],
  "c-variabel-02": [
    "int points=6",
    'printf("%d",points)',
    "6",
    "int points=8",
    "8",
    "Huruf setelah persen harus cocok dengan tipe argumen.",
    "Match the letter after the percent sign to the argument type.",
  ],
};
export function practiceExample(key: string, locale: Locale): Partial<Walk> {
  const example = examples[key] ?? examples[key.replace(/-\d+$/, "")];
  if (!example) return {};
  const [start, action, end, variant, other, id, en] = example;
  return {
    start,
    action,
    end,
    variant,
    other,
    recap: [locale === "en" ? en : id],
  };
}

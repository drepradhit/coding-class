"use client";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { normalize } from "@/lib/cyber/grade";

// Free text is never copied verbatim. Keep only words from the lesson vocabulary.
export function safeAnswer(answer: string, vocabulary: string) {
  const known = new Set(normalize(vocabulary).split(" "));
  if (
    /[@=:/]|\d{5}|\b(?:password|sandi|passphrase|secret|rahasia|bearer|api key|token saya)\b/i.test(
      answer,
    )
  )
    return "";
  const words = normalize(answer).split(" ");
  if (words.some((w) => !known.has(w))) return "";
  return words.join(" ").slice(0, 300);
}
export function Ask({
  title,
  concept,
  question,
  answer = "",
  feedback = "",
}: {
  title: string;
  concept: string;
  question: string;
  answer?: string;
  feedback?: string;
}) {
  const { show } = useToast();
  async function copy() {
    const prompt = [
      title,
      concept,
      question,
      answer && "Jawaban saya — " + answer,
      feedback && "Catatan — " + feedback,
      "Jelaskan konsep ini untuk pemula dalam bahasa Indonesia. Gunakan contoh defensif sederhana dan bantu saya memahami alasannya.",
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(prompt);
      show("Prompt copied!");
    } catch {
      show(
        "Gagal menyalin. Izinkan akses papan klip di browser lalu coba lagi.",
      );
    }
  }
  return (
    <Button variant="secondary" size="sm" onClick={copy}>
      Ask GPT
    </Button>
  );
}

import type { Metadata } from "next";
import { PlaygroundLoader } from "@/components/playground/PlaygroundLoader";

export const metadata: Metadata = {
  title: "Playground",
  description: "Tulis HTML, CSS, dan JavaScript lalu lihat hasilnya langsung di browser. Kode tersimpan otomatis dan bisa dibagikan lewat link.",
};

export default function PlaygroundPage() {
  return (
    <div className="flex flex-col gap-4">
      <header>
        <h1 className="text-h2">Playground</h1>
        <p className="text-small text-secondary">Kode tersimpan otomatis di browser ini. Tekan Bagikan untuk membuat link.</p>
      </header>
      <PlaygroundLoader />
    </div>
  );
}

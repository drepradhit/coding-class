import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-[1360px] p-10">
      <h1 className="text-h1">Coding Class</h1>
      <p className="text-secondary mt-2">Sedang dibangun.</p>
      <Link href="/design" className="mt-4 inline-block font-semibold underline">
        Lihat design system
      </Link>
    </main>
  );
}

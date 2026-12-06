import Link from "next/link";
import { ReaderScene } from "@/components/illustrations/ReaderScene";
import { buttonClasses } from "@/components/ui/Button";

export function ComingSoon({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-h1">{title}</h1>
      <div className="grid overflow-hidden rounded-banner bg-sun-50 md:grid-cols-[1fr_auto]">
        <div className="flex flex-col items-start gap-3 p-8">
          <p className="text-h3">Segera hadir</p>
          <p className="max-w-[46ch] text-secondary">{description}</p>
          <Link href="/dashboard" className={buttonClasses("primary")}>
            Kembali ke beranda
          </Link>
        </div>
        <ReaderScene className="mx-auto h-44 w-auto self-end md:mr-8" />
      </div>
    </div>
  );
}

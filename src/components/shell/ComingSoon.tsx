import { Hourglass } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";

export function ComingSoon({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-h1">{title}</h1>
      <div className="flex flex-col items-center gap-3 rounded-card bg-pastel-cream p-10 text-center">
        <Hourglass weight="fill" size={40} aria-hidden="true" />
        <p className="text-title">Segera hadir</p>
        <p className="max-w-[46ch] text-small text-secondary">{description}</p>
        <Link href="/dashboard" className={buttonClasses("primary", "sm")}>
          Kembali ke beranda
        </Link>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { Logo } from "./Logo";

export function MobileTopBar({ name }: { name: string }) {
  return (
    <header className="flex items-center justify-between px-5 pt-5 md:hidden">
      <Link href="/dashboard" className="flex items-center gap-2 rounded-pill font-bold">
        <Logo size={36} />
        Coding Class
      </Link>
      <Link href="/pengaturan" aria-label="Profil dan pengaturan" className="rounded-pill">
        <Avatar name={name} size={40} />
      </Link>
    </header>
  );
}

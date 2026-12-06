import type { Metadata } from "next";
import { AvatarEditor } from "@/components/avatar/AvatarEditor";

export const metadata: Metadata = { title: "Karakter" };

export default function KarakterPage() {
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-h1">Karakter</h1>
        <p className="text-secondary">Atur tampilan karaktermu sesukamu. Setiap perubahan langsung tersimpan di browser ini.</p>
      </header>
      <AvatarEditor />
    </div>
  );
}

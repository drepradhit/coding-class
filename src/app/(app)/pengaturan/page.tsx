import type { Metadata } from "next";
import { SettingsPanel } from "@/components/progress/SettingsPanel";

export const metadata: Metadata = { title: "Pengaturan" };

export default function PengaturanPage() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-h1">Profil & Pengaturan</h1>
      <SettingsPanel />
    </div>
  );
}

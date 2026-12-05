import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/ComingSoon";

export const metadata: Metadata = { title: "Pengaturan" };

export default function Page() {
  return <ComingSoon title="Pengaturan" description="Pengaturan profil dan progres sedang disiapkan." />;
}

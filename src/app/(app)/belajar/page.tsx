import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/ComingSoon";

export const metadata: Metadata = { title: "Jalur Belajar" };

export default function Page() {
  return <ComingSoon title="Jalur Belajar" description="Daftar jalur belajar sedang disiapkan." />;
}

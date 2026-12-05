import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/ComingSoon";

export const metadata: Metadata = { title: "Sertifikat" };

export default function Page() {
  return <ComingSoon title="Sertifikat" description="Sertifikat per jalur belajar akan tersedia setelah fitur ujian akhir rilis." />;
}

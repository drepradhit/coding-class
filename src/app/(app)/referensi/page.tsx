import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/ComingSoon";

export const metadata: Metadata = { title: "Referensi" };

export default function Page() {
  return <ComingSoon title="Referensi" description="Referensi HTML, CSS, dan JavaScript sedang disiapkan." />;
}

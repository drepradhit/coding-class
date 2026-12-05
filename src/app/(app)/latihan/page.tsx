import type { Metadata } from "next";
import { ComingSoon } from "@/components/shell/ComingSoon";

export const metadata: Metadata = { title: "Latihan" };

export default function Page() {
  return <ComingSoon title="Latihan" description="Bank latihan sedang disiapkan." />;
}

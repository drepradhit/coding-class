import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ProgressHydrator } from "@/components/progress/ProgressHydrator";
import { ToastProvider } from "@/components/ui/Toast";
import "@/styles/globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Coding Class", template: "%s · Coding Class" },
  description: "Belajar ngoding gratis dalam bahasa Indonesia, langsung praktik di browser.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${jakarta.variable} ${jetbrains.variable} antialiased`}>
      <body>
        <ToastProvider>{children}</ToastProvider>
        <ProgressHydrator />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Jersey_10, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { ProgressHydrator } from "@/components/progress/ProgressHydrator";
import { CommandPalette } from "@/components/search/CommandPalette";
import { ToastProvider } from "@/components/ui/Toast";
import { SITE_URL } from "@/lib/site";
import "@/styles/globals.css";

// Both are variable fonts: one file covers every weight.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  preload: false, // code font is never the LCP element
  display: "swap",
});

// Headings, buttons and the HUD: the game voice. Single weight; picked over Pixelify Sans, whose "C" reads as "O".
const jersey = Jersey_10({
  variable: "--font-jersey",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: { siteName: "Coding Class", locale: "id_ID", type: "website" },
  title: { default: "Coding Class", template: "%s · Coding Class" },
  description: "Belajar ngoding gratis dalam bahasa Indonesia, langsung praktik di browser.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${jakarta.variable} ${jetbrains.variable} ${jersey.variable} antialiased`}>
      <body>
        <ToastProvider>{children}</ToastProvider>
        <ProgressHydrator />
        <CommandPalette />
      </body>
    </html>
  );
}

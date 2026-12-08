import type { Metadata } from "next";
import { Jersey_10, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import { ProgressSync } from "@/components/progress/ProgressSync";
import { authConfigured } from "@/lib/auth/auth";
import { getLocale, getMessages } from "@/lib/i18n/server";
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

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    metadataBase: new URL(SITE_URL),
    openGraph: { siteName: "Coding Class", locale: locale === "en" ? "en_US" : "id_ID", type: "website" },
    title: { default: "Coding Class", template: "%s · Coding Class" },
    description: (await getMessages()).site.tagline,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={`${jakarta.variable} ${jetbrains.variable} ${jersey.variable} antialiased`}>
      <body>
        <I18nProvider locale={locale}>
          <ToastProvider>{children}</ToastProvider>
          <ProgressSync configured={authConfigured()} />
          <CommandPalette />
        </I18nProvider>
      </body>
    </html>
  );
}

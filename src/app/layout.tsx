import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Serif } from "next/font/google";
import NextAuthProvider from "@/components/auth/NextAuthProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Tinta Tutur – Setiap Karya Punya Cerita",
  description:
    "Platform social commerce berbasis storytelling digital untuk kurasi, branding, dan penjualan produk karya penyandang tunagrahita.",
};

import { SettingsProvider } from "@/contexts/SettingsContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${plusJakartaSans.variable} ${notoSerif.variable} antialiased min-h-screen flex flex-col`}
      >
        <NextAuthProvider>
          <SettingsProvider>
            {children}
          </SettingsProvider>
        </NextAuthProvider>
      </body>
    </html>
  );
}



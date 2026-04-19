import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "@/lib/env";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const display = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL ?? "http://localhost:3000"),
  title: {
    default: "Cerebrovita | Sağlık Profesyonelleri ve Bilinçli Gelecek",
    template: "%s | Cerebrovita",
  },
  description: "Nöroloji, beslenme ve bağışıklık odaklı bilimsel blog ve doktorlara özel canlı yayın arşivi.",
  keywords: ["sağlık", "nöroloji", "beslenme", "doktor", "canlı yayın", "bağışıklık"],
  authors: [{ name: "Cerebrovita Team" }],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://cerebrovita.com",
    siteName: "Cerebrovita",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cerebrovita",
    description: "Sağlık profesyonelleri ve bilinçli gelecek için bilimsel içerik platformu.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${sans.variable} ${display.variable}`} lang="tr">
      <body className="min-h-screen font-sans antialiased bg-[var(--color-bg)]">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

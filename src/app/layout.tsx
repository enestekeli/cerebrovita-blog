import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import "@/lib/env";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { absoluteUrl, getSiteUrl, siteConfig } from "@/lib/site";
import { jsonLdScriptContent } from "@/lib/utils";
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
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: siteConfig.title,
    template: "%s | Bilişsel Rehber",
  },
  description: siteConfig.description,
  keywords: ["sağlık", "nöroloji", "beslenme", "doktor", "canlı yayın", "bağışıklık"],
  authors: [{ name: "Bilişsel Rehber Ekibi" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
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
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    email: siteConfig.email,
    telephone: siteConfig.phone,
    logo: absoluteUrl("/logo.png"),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    inLanguage: "tr-TR",
    potentialAction: {
      "@type": "SearchAction",
      target: `${absoluteUrl("/blog")}?page={page}`,
      "query-input": "required name=page",
    },
  };

  return (
    <ViewTransitions>
      <html className={`${sans.variable} ${display.variable}`} lang="tr">
        <body className="min-h-screen font-sans antialiased bg-[var(--color-bg)]">
          <script
            dangerouslySetInnerHTML={{ __html: jsonLdScriptContent(organizationSchema) }}
            type="application/ld+json"
          />
          <script
            dangerouslySetInnerHTML={{ __html: jsonLdScriptContent(websiteSchema) }}
            type="application/ld+json"
          />
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </body>
      </html>
    </ViewTransitions>
  );
}

import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { absoluteUrl } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "İletişim",
  description: "Cerebrovita ile iletişime geçin. Sorularınız ve iş birlikleriniz için formu doldurun.",
  alternates: { canonical: "/iletisim" },
  openGraph: {
    title: "İletişim | Cerebrovita",
    description: "Cerebrovita ile iletişime geçin. Sorularınız ve iş birlikleriniz için formu doldurun.",
    url: absoluteUrl("/iletisim"),
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <Container className="section-spacing">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="space-y-5">
          <p className="eyebrow">İletişim</p>
          <h1 className="section-title">Sorularınız ve iş birlikleri için doğrudan bize ulaşın.</h1>
          <p className="text-base leading-8 text-[var(--color-text-muted)]">
            Formu doldurmanız yeterli — en kısa sürede geri dönüş yapacağız.
          </p>

          <div className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6">
            <p className="inline-flex items-center gap-3 text-sm text-[var(--color-text-muted)]">
              <Mail className="h-4 w-4 shrink-0 text-[var(--color-accent-dark)]" />
              info@cerebrovita.com
            </p>
            <p className="inline-flex items-center gap-3 text-sm text-[var(--color-text-muted)]">
              <Phone className="h-4 w-4 shrink-0 text-[var(--color-accent-dark)]" />
              +90 212 000 00 00
            </p>
            <p className="inline-flex items-center gap-3 text-sm text-[var(--color-text-muted)]">
              <MapPin className="h-4 w-4 shrink-0 text-[var(--color-accent-dark)]" />
              İstanbul / Türkiye
            </p>
          </div>
        </div>

        <ContactForm />
      </div>
    </Container>
  );
}

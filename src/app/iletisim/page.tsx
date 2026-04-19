import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "İletişim",
  description: "Cerebrovita ile iletişime geçin.",
};

export default function ContactPage() {
  return (
    <Container className="section-spacing">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="space-y-5">
          <p className="eyebrow">İletişim</p>
          <h1 className="section-title">Sorularınız ve iş birlikleri için doğrudan bize ulaşın.</h1>
          <p className="text-base leading-8 text-[var(--color-text-muted)]">
            Bu fazda form backend&apos;e bağlanmıyor; ancak nihai layout ve kullanıcı deneyimi kuruluyor.
          </p>

          <div className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6">
            <p className="inline-flex items-center gap-3 text-sm text-[var(--color-text-muted)]"><Mail className="h-4 w-4" />info@cerebrovita.com</p>
            <p className="inline-flex items-center gap-3 text-sm text-[var(--color-text-muted)]"><Phone className="h-4 w-4" />+90 212 000 00 00</p>
            <p className="inline-flex items-center gap-3 text-sm text-[var(--color-text-muted)]"><MapPin className="h-4 w-4" />İstanbul / Türkiye</p>
          </div>
        </div>

        <form className="space-y-5 rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-[0_4px_24px_rgba(15,23,42,0.06)] md:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium">Ad Soyad</span>
              <input className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10" placeholder="Adınızı girin" type="text" />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium">E-posta</span>
              <input className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10" placeholder="ornek@mail.com" type="email" />
            </label>
          </div>
          <label className="space-y-2">
            <span className="text-sm font-medium">Konu</span>
            <input className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10" placeholder="Mesaj konusu" type="text" />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-medium">Mesaj</span>
            <textarea className="min-h-[160px] w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm outline-none transition focus:border-[var(--color-accent)] focus:ring-2 focus:ring-[var(--color-accent)]/10" placeholder="Mesajınızı yazın" />
          </label>
          <button className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-dark)]" type="button">
            Gönder
          </button>
        </form>
      </div>
    </Container>
  );
}

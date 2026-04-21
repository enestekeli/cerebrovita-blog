import type { Metadata } from "next";
import { BookOpen, Users, Microscope, Tag } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "Cerebrovita marka hikayesi ve blogun editör yaklaşımı.",
  alternates: { canonical: "/hakkimizda" },
  openGraph: {
    title: "Hakkımızda | Cerebrovita",
    description: "Cerebrovita marka hikayesi ve blogun editör yaklaşımı.",
    url: absoluteUrl("/hakkimizda"),
    type: "website",
  },
};

const stats = [
  { icon: BookOpen, value: "500+", label: "Bilimsel Makale" },
  { icon: Users,    value: "12",   label: "Uzman Yazar" },
  { icon: Microscope, value: "50K+", label: "Aylık Okuyucu" },
  { icon: Tag,      value: "8",    label: "Kategori" },
];

const values = [
  {
    title: "Bilimsel Doğruluk",
    body: "Her içerik, uzman hekim ve akademisyenlerin incelemesinden geçerek yayımlanır.",
  },
  {
    title: "Sade Anlatım",
    body: "Karmaşık tıbbi bilgiyi herkesin anlayabileceği bir dile çeviririz.",
  },
  {
    title: "Editöryal Bağımsızlık",
    body: "İçerik kararlarımız tamamen editoryal ilkelere dayanır; reklam baskısından bağımsızdır.",
  },
];

export default function AboutPage() {
  return (
    <Container className="section-spacing">
      {/* Hero başlık */}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-start">
        <div className="space-y-6">
          <p className="eyebrow">Marka Hikayesi</p>
          <h1 className="section-title">
            Cerebrovita blogu bilimsel içeriği daha okunur hale getirmek için tasarlandı.
          </h1>
          <p className="text-base leading-8 text-[var(--color-text-muted)]">
            Bu alan, markanın bilgi aktarımı ile editorial sunum arasında net bir köprü kurar.
            Kanıta dayalı sağlık bilgisini herkes için erişilebilir kılmak temel misyonumuzdur.
          </p>
          <p className="text-base leading-8 text-[var(--color-text-muted)]">
            Cerebrovita Blog; beslenme, vitamin, nöroloji ve genel sağlık başlıklarında içerikleri
            kategori odaklı bir yapıda sunar. Faz 2 ve sonrasında üyelik, profil ve rol bazlı
            deneyim bu platform üzerinden genişletilecektir.
          </p>
        </div>

        {/* Değerler */}
        <div className="space-y-3">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-5"
            >
              <p className="mb-1 text-sm font-semibold text-[var(--color-primary)]">{v.title}</p>
              <p className="text-sm leading-7 text-[var(--color-text-muted)]">{v.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stat blokları */}
      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-white py-8 px-6 text-center shadow-[0_2px_12px_rgba(15,23,42,0.05)]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent)]/10">
              <Icon className="h-5 w-5 text-[var(--color-accent)]" />
            </div>
            <p className="font-display text-3xl font-bold text-[var(--color-primary)]">{value}</p>
            <p className="text-sm text-[var(--color-text-muted)]">{label}</p>
          </div>
        ))}
      </div>
    </Container>
  );
}

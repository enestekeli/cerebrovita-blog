import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { getCategories } from "@/lib/content";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/cerebrovita",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/cerebrovita",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/cerebrovita",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@cerebrovita",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export async function Footer() {
  const categories = await getCategories();

  return (
    <footer className="mt-20 border-t border-[var(--color-border)] bg-[var(--color-primary)]">
      <Container className="py-14">
        {/* Newsletter Banner */}
        <div className="mb-14 grid gap-6 rounded-2xl border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/10 p-8 md:flex md:items-center md:justify-between md:p-12">
          <div className="max-w-xl">
            <h3 className="mb-2 font-display text-2xl font-bold text-white">Haftalık Medikal Bültenimize Katılın</h3>
            <p className="text-sm leading-relaxed text-white/70">
              Sektördeki en son gelişmeleri, yayımlanan son araştırmaları ve doktorlara özel webinarları e-posta kutunuza gönderelim.
            </p>
          </div>
          <form className="flex w-full gap-2 md:w-auto">
            <input
              className="flex-1 rounded-full border border-white/10 bg-black/20 px-5 py-3 text-sm text-white placeholder-white/40 focus:border-[var(--color-accent)] focus:outline-none focus:ring-1 focus:ring-[var(--color-accent)] md:w-72"
              placeholder="E-posta adresiniz"
              required
              type="email"
            />
            <button
              className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-[var(--color-primary)] transition hover:scale-105 hover:bg-[var(--color-accent-dark)] hover:text-white"
              type="submit"
            >
              Kayıt Ol
            </button>
          </form>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        {/* Marka */}
        <div className="space-y-5">
          <Link href="/" aria-label="Cerebrovita Ana Sayfa" className="relative block h-7 w-[140px]">
            <Image
              alt="Cerebrovita"
              className="object-contain object-left brightness-0 invert"
              fill
              sizes="140px"
              src="/image_540.webp"
            />
          </Link>
          <p className="text-sm leading-7 text-white/60">
            Bilimsel bilgi akışını sade, hızlı ve markaya yakın bir editoryal deneyimle sunan blog altyapısı.
          </p>
          {/* Sosyal medya */}
          <div className="flex items-center gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                aria-label={s.label}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white/60 transition hover:bg-[var(--color-accent)] hover:text-white"
                href={s.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Hızlı Linkler */}
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Hızlı Linkler</p>
          <div className="space-y-3 text-sm text-white/60">
            {[
              { label: "Blog", href: "/blog" },
              { label: "Canlı Yayınlar", href: "/videolar" },
              { label: "Hakkımızda", href: "/hakkimizda" },
              { label: "İletişim", href: "/iletisim" },
            ].map((link) => (
              <Link
                key={link.href}
                className="block transition hover:text-white"
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Kategoriler */}
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Kategoriler</p>
          <div className="space-y-3 text-sm text-white/60">
            {categories.length > 0
              ? categories.slice(0, 5).map((category) => (
                  <Link
                    key={category.id}
                    className="block transition hover:text-white"
                    href={`/kategori/${category.slug}`}
                  >
                    {category.name}
                  </Link>
                ))
              : <p className="text-white/40">Kategoriler yükleniyor…</p>}
          </div>
        </div>

        {/* İletişim */}
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">İletişim</p>
          <div className="space-y-3 text-sm text-white/60">
            <p className="inline-flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
              İstanbul merkezli editoryal altyapı
            </p>
            <p className="inline-flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
              info@cerebrovita.com
            </p>
            <p className="inline-flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
              +90 212 000 00 00
            </p>
          </div>
        </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-5 text-sm text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Cerebrovita Blog. Tüm hakları saklıdır.</p>
          <div className="flex gap-5">
            <Link className="transition hover:text-white/70" href="#">Gizlilik</Link>
            <Link className="transition hover:text-white/70" href="#">Kullanım Koşulları</Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}

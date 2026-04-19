import type { Metadata } from "next";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Container } from "@/components/layout/Container";
import { getVideos, getVideoCategories } from "@/lib/videos";
import { VideoListClient } from "./VideoListClient";

export const revalidate = 0; // Dynamic content

export const metadata: Metadata = {
  title: "Canlı Yayın Arşivi",
  description: "Doktor üyelerine özel video arşivi ve canlı yayın kayıtları.",
};

export default async function VideosPage({
  searchParams,
}: {
  searchParams: { search?: string; category?: string };
}) {
  const session = await getServerSession(authOptions);
  const user = session?.user;

  // Case 1: Guest (Not logged in)
  if (!user) {
    return (
      <Container className="section-spacing">
        <div className="mx-auto max-w-4xl rounded-[32px] border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-8 text-center md:p-16 shadow-xl shadow-black/5">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent-dark)] mb-8">
            <span className="text-3xl">🔒</span>
          </div>
          <p className="eyebrow">Özel İçerik</p>
          <h1 className="section-title">Bu İçerik Üyelere Özeldir</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-text-muted)]">
            Canlı yayın arşivimize erişmek için giriş yapın veya üye olun. 
            Doktor üyeleri tüm arşive sınırsız erişim sağlayabilirler.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link 
              className="rounded-full bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-gray-800 shadow-lg" 
              href="/giris"
            >
              Giriş Yap
            </Link>
            <Link 
              className="rounded-full bg-[var(--color-accent)] px-8 py-4 text-sm font-bold text-black transition hover:bg-[var(--color-accent-dark)] shadow-lg" 
              href="/kayit"
            >
              Ücretsiz Üye Ol
            </Link>
          </div>
        </div>
      </Container>
    );
  }

  // Case 2: Logged in but not DOCTOR or ADMIN (MEMBER role)
  if (user.role === "MEMBER") {
    return (
      <Container className="section-spacing">
        <div className="mx-auto max-w-4xl rounded-[32px] border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-8 text-center md:p-16 shadow-xl shadow-black/5">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent-dark)] mb-8">
            <span className="text-3xl">🎥</span>
          </div>
          <p className="eyebrow">Video Arşivi</p>
          <h1 className="section-title text-3xl md:text-4xl">Canlı Yayın Arşivi</h1>
          <div className="mt-8 p-6 rounded-2xl bg-amber-50 border border-amber-100 text-amber-800 text-left">
            <p className="font-semibold text-lg flex items-center gap-2">
              ⚠️ Erişim Kısıtlı
            </p>
            <p className="mt-2 leading-relaxed">
              Bu alandaki bilimsel içerikler yalnızca <strong>doktor üyelerimize</strong> özeldir. 
              Doktor onayınız henüz tamamlanmadıysa veya hesabınızı yükseltmek istiyorsanız bizimle iletişime geçebilirsiniz.
            </p>
          </div>
          <div className="mt-10">
            <Link 
              className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--color-accent)] px-8 py-4 text-sm font-bold text-[var(--color-accent-dark)] transition hover:bg-[var(--color-accent-soft)] shadow-md" 
              href="/iletisim"
            >
              Bizimle İletişime Geçin →
            </Link>
          </div>
        </div>
      </Container>
    );
  }

  // Case 3: Logged in and DOCTOR or ADMIN
  const search = searchParams?.search;
  const category = searchParams?.category;
  
  const videos = await getVideos({ search, category });
  const categories = await getVideoCategories();

  return (
    <Container className="section-spacing">
      <div className="mb-12">
        <p className="eyebrow">Doktorlara Özel</p>
        <h1 className="section-title">Canlı Yayın Arşivi</h1>
        <p className="mt-4 max-w-2xl text-[var(--color-text-muted)]">
          Geçmiş tüm canlı yayınların kayıtlarına, vaka analizlerine ve uzman panellerine buradan ulaşabilirsiniz.
        </p>
      </div>

      <VideoListClient 
        initialVideos={JSON.parse(JSON.stringify(videos))} 
        categories={categories}
        userRole={user.role} 
      />
    </Container>
  );
}

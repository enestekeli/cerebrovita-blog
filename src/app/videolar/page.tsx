import type { Metadata } from "next";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Container } from "@/components/layout/Container";
import { getVideos, getVideoCategories } from "@/lib/videos";
import { absoluteUrl } from "@/lib/site";
import { VideoListClient } from "./VideoListClient";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "Canlı Yayın Arşivi",
  description: "Doktor üyelerine özel video arşivi ve canlı yayın kayıtları.",
  alternates: { canonical: "/videolar" },
  openGraph: {
    title: "Canlı Yayın Arşivi | Cerebrovita",
    description: "Doktor üyelerine özel video arşivi ve canlı yayın kayıtları.",
    url: absoluteUrl("/videolar"),
    type: "website",
  },
};

export default async function VideosPage({
  searchParams,
}: {
  searchParams: { search?: string; category?: string };
}) {
  const session = await getServerSession(authOptions);
  const user = session?.user;

  const hasAccess = user && (user.role === "DOCTOR" || user.role === "ADMIN");

  if (!hasAccess) {
    return (
      <Container className="section-spacing">
        <div className="mx-auto max-w-4xl rounded-[32px] border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-8 text-center shadow-xl shadow-black/5 md:p-16">
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent-dark)]">
            <span className="text-3xl">🔒</span>
          </div>
          <p className="eyebrow">Doktorlara Özel</p>
          <h1 className="section-title">Canlı yayın arşivi yalnızca üye hekimlere açıktır.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-text-muted)]">
            {!user
              ? "Geçmiş yayınlara, vaka analizlerine ve uzman panellerine erişmek için hekim hesabınızla giriş yapın."
              : "Bu içeriğe erişim için hekim üyeliği gerekmektedir. Hesabınızla ilgili destek almak için bizimle iletişime geçin."}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {!user ? (
              <>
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
                  Üye Ol
                </Link>
              </>
            ) : (
              <Link
                className="rounded-full bg-[var(--color-accent)] px-8 py-4 text-sm font-bold text-black transition hover:bg-[var(--color-accent-dark)] shadow-lg"
                href="/iletisim"
              >
                İletişime Geç
              </Link>
            )}
          </div>
        </div>
      </Container>
    );
  }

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
          Geçmiş tüm canlı yayın kayıtlarına, vaka analizlerine ve uzman panellerine buradan
          ulaşabilirsiniz.
        </p>
      </div>

      <VideoListClient
        categories={categories}
        initialVideos={JSON.parse(JSON.stringify(videos))}
        userRole={user.role}
      />
    </Container>
  );
}

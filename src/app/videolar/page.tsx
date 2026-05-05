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
    title: "Canlı Yayın Arşivi | Bilişsel Rehber",
    description: "Doktor üyelerine özel video arşivi ve canlı yayın kayıtları.",
    url: absoluteUrl("/videolar"),
    type: "website",
  },
};

export default async function VideosPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; category?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const session = await getServerSession(authOptions);
  const user = session?.user;

  // Videolara erişim için hem giriş yapmış hem de admin onayı (isApproved) alınmış olmalı
  // Not: next-auth session'da isApproved yoksa DB'den kontrol etmek daha güvenli olabilir
  // ama isApproved auth.ts'de girişi engellediği için (return null) 
  // user objesi varsa zaten isApproved'dır.
  // Yine de emin olmak için db'den çekelim çünkü rolü var ama onaylanmamış olabilir (örneğin session süresi).
  
  let isApprovedUser = false;
  let hasAccessRole = false;

  if (user) {
    hasAccessRole = user.role === "DOCTOR" || user.role === "ADMIN";
    
    // Check DB for approval status directly to be safe
    const dbUser = await import("@/lib/prisma").then(m => 
      m.prismaAdmin.user.findUnique({
        where: { id: Number(user.id) },
        select: { isApproved: true }
      })
    );
    isApprovedUser = !!dbUser?.isApproved;
  }

  const hasAccess = user && hasAccessRole && isApprovedUser;

  if (!hasAccess) {
    return (
      <Container className="section-spacing">
        <div className="mx-auto max-w-4xl rounded-[32px] border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-8 text-center shadow-xl shadow-black/5 md:p-16">
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent-dark)]">
          </div>
          <p className="eyebrow">Doktorlara Özel</p>
          <h1 className="section-title">Canlı yayın arşivi yalnızca onaylı hekimlere açıktır.</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-text-muted)]">
            {!user
              ? "Canlı yayın geçmişine erişmek için hekim hesabınızla giriş yapın."
              : "Hesabınız şu anda onay beklemektedir. Admin onayı tamamlandıktan sonra arşiv içeriğine erişebileceksiniz."}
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

  const search = resolvedSearchParams?.search;
  const category = resolvedSearchParams?.category;
  const videos = await getVideos({ search, category });
  const categories = await getVideoCategories();

  return (
    <Container className="section-spacing">
      <div className="mb-12">
        <p className="eyebrow">Doktorlara Özel</p>
        <h1 className="section-title">Canlı Yayın Arşivi</h1>
      </div>

      <VideoListClient
        categories={categories}
        initialVideos={JSON.parse(JSON.stringify(videos))}
        userRole={user.role}
      />
    </Container>
  );
}

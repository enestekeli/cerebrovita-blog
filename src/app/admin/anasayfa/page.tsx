import { prisma } from "@/lib/prisma";
import { HeroSlidesClient, StatsClient } from "./HomepageClient";

export const metadata = { title: "Anasayfa Ayarları | Admin" };

export default async function HomepageAdminPage() {
  const [slides, stats] = await Promise.all([
    prisma.heroSlide.findMany({ orderBy: [{ order: "asc" }, { createdAt: "asc" }] }),
    prisma.homepageStat.findMany({ orderBy: [{ order: "asc" }, { createdAt: "asc" }] }),
  ]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="font-display text-2xl font-bold text-[var(--color-primary)]">Anasayfa Ayarları</h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          Hero slider slaytlarını ve istatistik kartlarını buradan yönetin. Değişiklikler anında yayına girer.
        </p>
      </div>

      <div className="space-y-12">
        <HeroSlidesClient slides={slides} />
        <div className="border-t border-[var(--color-border)]" />
        <StatsClient stats={stats} />
      </div>
    </div>
  );
}

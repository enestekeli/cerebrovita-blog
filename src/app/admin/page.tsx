import Link from "next/link";
import { ArrowUpRight, FileText, KeyRound, Users, Video, Activity, Archive } from "lucide-react";
import { prismaAdmin } from "@/lib/prisma";
import { Container } from "@/components/layout/Container";

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const [userCount, pendingUsers, activePostCount, archivedPostCount, videoCount, totalVideoViews, activeCodes, recentLogs] =
    await Promise.all([
      prismaAdmin.user.count(),
      prismaAdmin.user.count({ where: { isApproved: false } }),
      prismaAdmin.post.count({ where: { deletedAt: null } }),
      prismaAdmin.post.count({ where: { NOT: { deletedAt: null } } }),
      prismaAdmin.video.count({ where: { isActive: true } }),
      prismaAdmin.video.aggregate({ _sum: { views: true } }),
      prismaAdmin.doctorAccessCode.count({ where: { isActive: true, usedAt: null } }),
      prismaAdmin.auditLog.findMany({
        orderBy: { createdAt: "desc" },
        take: 6,
        include: { user: { select: { name: true } } },
      }),
    ]);

  const stats = [
    {
      label: "Toplam Kullanıcı",
      value: userCount,
      subValue: pendingUsers > 0 ? `${pendingUsers} onay bekliyor` : "Hepsi onaylı",
      href: "/admin/kullanicilar",
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Blog Yazıları",
      value: activePostCount,
      subValue: archivedPostCount > 0 ? `${archivedPostCount} arşivde` : "Arşiv boş",
      href: "/admin/yazilar",
      icon: FileText,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Video Arşivi",
      value: videoCount,
      subValue: `${totalVideoViews._sum.views || 0} toplam izlenme`,
      href: "/admin/videolar",
      icon: Video,
      color: "bg-purple-50 text-purple-600",
    },
    {
      label: "Erişim Kodları",
      value: activeCodes,
      subValue: "Kullanıma hazır kod",
      href: "/admin/kullanicilar/erisim-kodlari",
      icon: KeyRound,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <Container className="py-10">
      <div className="mb-10">
        <h1 className="font-display text-3xl font-bold text-[var(--color-text)]">Kontrol Paneli</h1>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Cerebrovita Blog platformunun genel durumuna hızlı bir bakış.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            className="group relative overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-white p-6 transition-all hover:shadow-xl hover:shadow-black/5"
            href={stat.href}
          >
            <div
              className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${stat.color} transition-transform group-hover:scale-110`}
            >
              <stat.icon className="h-6 w-6" />
            </div>

            <div className="space-y-1">
              <p className="text-sm font-medium text-[var(--color-text-muted)]">{stat.label}</p>
              <p className="text-3xl font-bold text-[var(--color-text)]">{stat.value}</p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border-light)] pt-4">
              <span className="text-xs font-medium text-[var(--color-text-muted)]">{stat.subValue}</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--color-text-light)] transition-colors group-hover:text-[var(--color-accent-dark)]" />
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-[32px] border border-[var(--color-border)] bg-white p-8">
          <h2 className="mb-6 flex items-center gap-2 font-display text-xl font-bold">
            <Activity className="h-5 w-5 text-[var(--color-accent-dark)]" />
            Son Aktiviteler
          </h2>
          {recentLogs.length === 0 ? (
            <p className="py-10 text-center text-sm italic text-[var(--color-text-muted)]">
              Henüz denetim kaydı oluşmadı.
            </p>
          ) : (
            <div className="space-y-4">
              {recentLogs.map((log) => (
                <div
                  key={log.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-3"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[var(--color-text)]">{log.action}</p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      {log.user.name} · {log.entity}
                      {log.entityId ? ` #${log.entityId}` : ""}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">{log.meta || "Detay yok."}</p>
                  </div>
                  <span className="shrink-0 text-xs text-[var(--color-text-light)]">
                    {new Date(log.createdAt).toLocaleDateString("tr-TR", {
                      day: "2-digit",
                      month: "short",
                    })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between rounded-[32px] border border-[var(--color-border)] bg-white p-8">
          <div>
            <h2 className="mb-2 font-display text-xl font-bold">Hızlı İşlemler</h2>
            <p className="mb-8 text-sm text-[var(--color-text-muted)]">
              En sık kullanılan yönetim araçları.
            </p>
          </div>

          <div className="space-y-3">
            <Link
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-black py-4 text-sm font-bold text-white transition hover:bg-gray-800"
              href="/admin/yazilar/yeni"
            >
              <FileText className="h-4 w-4" />
              Yeni Yazı Ekle
            </Link>
            <Link
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--color-border)] py-4 text-sm font-bold text-[var(--color-text)] transition hover:bg-[var(--color-bg-soft)]"
              href="/admin/kullanicilar/erisim-kodlari"
            >
              <KeyRound className="h-4 w-4" />
              Doktor Kodu Üret
            </Link>
            <Link
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--color-border)] py-4 text-sm font-bold text-[var(--color-text)] transition hover:bg-[var(--color-bg-soft)]"
              href="/admin/kullanicilar"
            >
              <Users className="h-4 w-4" />
              Kullanıcıları Yönet
            </Link>
            <Link
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--color-border)] py-4 text-sm font-bold text-[var(--color-text)] transition hover:bg-[var(--color-bg-soft)]"
              href="/admin/yazilar?status=archived"
            >
              <Archive className="h-4 w-4" />
              Yazı Arşivini Aç
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}

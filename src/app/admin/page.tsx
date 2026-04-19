import { prisma } from "@/lib/prisma";
import { Container } from "@/components/layout/Container";
import { 
  Users, 
  FileText, 
  Video, 
  KeyRound, 
  ArrowUpRight,
  UserCheck,
  Eye
} from "lucide-react";
import Link from "next/link";

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const [
    userCount, 
    pendingUsers,
    postCount, 
    videoCount, 
    totalVideoViews,
    activeCodes
  ] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { isApproved: false } }),
    prisma.post.count({ where: { deletedAt: null } }),
    prisma.video.count({ where: { isActive: true } }),
    prisma.video.aggregate({ _sum: { views: true } }),
    prisma.doctorAccessCode.count({ where: { isActive: true, usedAt: null } }),
  ]);

  const stats = [
    {
      label: "Toplam Kullanıcı",
      value: userCount,
      subValue: pendingUsers > 0 ? `${pendingUsers} onay bekliyor` : "Hepsi onaylı",
      icon: Users,
      href: "/admin/kullanicilar",
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Blog Yazıları",
      value: postCount,
      subValue: "Yayında olan içerikler",
      icon: FileText,
      href: "/admin/yazilar",
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Video Arşivi",
      value: videoCount,
      subValue: `${totalVideoViews._sum.views || 0} toplam izlenme`,
      icon: Video,
      href: "/admin/videolar",
      color: "bg-purple-50 text-purple-600",
    },
    {
      label: "Erişim Kodları",
      value: activeCodes,
      subValue: "Kullanıma hazır kod",
      icon: KeyRound,
      href: "/admin/kodlar",
      color: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <Container className="py-10">
      <div className="mb-10">
        <h1 className="font-display text-3xl font-bold text-[var(--color-text)]">Kontrol Paneli</h1>
        <p className="mt-2 text-[var(--color-text-muted)] text-sm">
          Cerebrovita Blog platformunun genel durumuna hızlı bir bakış.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link 
            key={stat.label} 
            href={stat.href}
            className="group relative overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-white p-6 transition-all hover:shadow-xl hover:shadow-black/5"
          >
            <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${stat.color} mb-4 transition-transform group-hover:scale-110`}>
              <stat.icon className="h-6 w-6" />
            </div>
            
            <div className="space-y-1">
              <p className="text-sm font-medium text-[var(--color-text-muted)]">{stat.label}</p>
              <p className="text-3xl font-bold text-[var(--color-text)]">{stat.value}</p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border-light)] pt-4">
              <span className="text-xs text-[var(--color-text-muted)] font-medium">{stat.subValue}</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--color-text-light)] transition-colors group-hover:text-[var(--color-accent-dark)]" />
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-[32px] border border-[var(--color-border)] bg-white p-8">
          <h2 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
             <ArrowUpRight className="h-5 w-5 text-[var(--color-accent-dark)]" />
             Son Aktiviteler
          </h2>
          <div className="space-y-6">
            {/* Placeholder for real activities if needed */}
            <p className="text-sm text-[var(--color-text-muted)] italic text-center py-10">
              Yazı düzenlemeleri, yeni üyelikler ve kritik sistem olayları burada listelenecektir.
            </p>
          </div>
        </div>

        <div className="rounded-[32px] border border-[var(--color-border)] bg-white p-8 flex flex-col justify-between">
           <div>
              <h2 className="font-display text-xl font-bold mb-2">Hızlı İşlemler</h2>
              <p className="text-sm text-[var(--color-text-muted)] mb-8">En sık kullanılan yönetim araçları.</p>
           </div>
           
           <div className="space-y-3">
              <Link 
                href="/admin/yazilar/yeni"
                className="flex items-center justify-center gap-2 w-full rounded-2xl bg-black py-4 text-sm font-bold text-white transition hover:bg-gray-800"
              >
                <FileText className="h-4 w-4" />
                Yeni Yazı Ekle
              </Link>
              <Link 
                href="/admin/kodlar"
                className="flex items-center justify-center gap-2 w-full rounded-2xl border border-[var(--color-border)] py-4 text-sm font-bold text-[var(--color-text)] transition hover:bg-[var(--color-bg-soft)]"
              >
                <KeyRound className="h-4 w-4" />
                Doktor Kodu Üret
              </Link>
              <Link 
                href="/admin/kullanicilar"
                className="flex items-center justify-center gap-2 w-full rounded-2xl border border-[var(--color-border)] py-4 text-sm font-bold text-[var(--color-text)] transition hover:bg-[var(--color-bg-soft)]"
              >
                <UserCheck className="h-4 w-4" />
                Üyelikleri Yönet
              </Link>
           </div>
        </div>
      </div>
    </Container>
  );
}

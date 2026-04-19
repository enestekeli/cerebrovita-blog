import type { Metadata } from "next";
import { prismaAdmin } from "@/lib/prisma";
import { Container } from "@/components/layout/Container";
import { GenerateCodesForm } from "./GenerateCodesForm";

export const metadata: Metadata = {
  title: "Doktor Kodları | Admin",
};

export const dynamic = "force-dynamic";

export default async function AdminKodlarPage() {
  const codes = await prismaAdmin.doctorAccessCode.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    select: {
      id: true,
      isActive: true,
      expiresAt: true,
      createdAt: true,
      usedAt: true,
      createdBy: { select: { name: true } },
      usedBy: { select: { name: true, email: true } },
    },
  });

  const activeCount = codes.filter((c) => c.isActive && !c.usedAt).length;
  const usedCount = codes.filter((c) => c.usedAt).length;

  return (
    <Container className="section-spacing">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Başlık */}
        <div>
          <p className="eyebrow">Admin Paneli</p>
          <h1 className="section-title">Doktor Erişim Kodları</h1>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Aktif: <span className="font-semibold text-emerald-600">{activeCount}</span> &nbsp;|&nbsp;
            Kullanılmış: <span className="font-semibold text-slate-500">{usedCount}</span> &nbsp;|&nbsp;
            Toplam: <span className="font-semibold">{codes.length}</span>
          </p>
        </div>

        {/* Yeni kod oluştur */}
        <GenerateCodesForm />

        {/* Kod listesi */}
        <div className="rounded-[28px] border border-[var(--color-border)] bg-white shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-[var(--color-border)]">
            <h2 className="text-lg font-bold text-[var(--color-primary)]">Kod Geçmişi</h2>
          </div>

          {codes.length === 0 ? (
            <p className="px-6 py-8 text-sm text-[var(--color-text-muted)]">Henüz kod oluşturulmamış.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] text-left text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                    <th className="px-6 py-3">Durum</th>
                    <th className="px-6 py-3">Oluşturulma</th>
                    <th className="px-6 py-3">Oluşturan</th>
                    <th className="px-6 py-3">Kullanım</th>
                    <th className="px-6 py-3">Kullanan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {codes.map((code) => {
                    const isExpired =
                      !code.usedAt && code.expiresAt && code.expiresAt <= new Date();
                    const status = code.usedAt
                      ? "used"
                      : !code.isActive || isExpired
                        ? "inactive"
                        : "active";

                    return (
                      <tr key={code.id} className="hover:bg-[var(--color-bg-soft)] transition-colors">
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              status === "active"
                                ? "bg-emerald-100 text-emerald-700"
                                : status === "used"
                                  ? "bg-slate-100 text-slate-600"
                                  : "bg-red-100 text-red-600"
                            }`}
                          >
                            {status === "active"
                              ? "Aktif"
                              : status === "used"
                                ? "Kullanıldı"
                                : "Devre Dışı"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-[var(--color-text-muted)]">
                          {code.createdAt.toLocaleDateString("tr-TR", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td className="px-6 py-4 text-[var(--color-text-muted)]">
                          {code.createdBy?.name ?? "—"}
                        </td>
                        <td className="px-6 py-4 text-[var(--color-text-muted)]">
                          {code.usedAt
                            ? code.usedAt.toLocaleDateString("tr-TR", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              })
                            : "—"}
                        </td>
                        <td className="px-6 py-4">
                          {code.usedBy ? (
                            <span className="text-[var(--color-text-muted)]">
                              {code.usedBy.name}{" "}
                              <span className="text-xs opacity-60">({code.usedBy.email})</span>
                            </span>
                          ) : (
                            "—"
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}

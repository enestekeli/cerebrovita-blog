import { prismaAdmin } from "@/lib/prisma";
import { GenerateCodesForm } from "@/app/admin/kodlar/GenerateCodesForm";
import { deactivateDoctorAccessCodeAction } from "@/lib/admin-actions";

export async function DoctorAccessCodeManager() {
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

  const activeCount = codes.filter((code) => code.isActive && !code.usedAt).length;
  const usedCount = codes.filter((code) => code.usedAt).length;

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">Admin Paneli</p>
        <h1 className="section-title">Doktor Erişim Kodları</h1>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Doktor hesapları yalnızca admin tarafından üretilen tek kullanımlık 7 haneli kodlarla açılır.
        </p>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Aktif: <span className="font-semibold text-emerald-600">{activeCount}</span> &nbsp;|&nbsp;
          Kullanılmış: <span className="font-semibold text-slate-500">{usedCount}</span> &nbsp;|&nbsp;
          Toplam: <span className="font-semibold">{codes.length}</span>
        </p>
      </div>

      <GenerateCodesForm />

      <div className="overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-white shadow-sm">
        <div className="border-b border-[var(--color-border)] px-6 py-4">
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
                  <th className="px-6 py-3 text-right">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {codes.map((code) => {
                  const isExpired = !code.usedAt && code.expiresAt && code.expiresAt <= new Date();
                  const status = code.usedAt ? "used" : !code.isActive || isExpired ? "inactive" : "active";

                  return (
                    <tr key={code.id} className="transition-colors hover:bg-[var(--color-bg-soft)]">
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
                          {status === "active" ? "Aktif" : status === "used" ? "Kullanıldı" : "Devre Dışı"}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-[var(--color-text-muted)]">
                        {code.createdAt.toLocaleDateString("tr-TR", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                      <td className="px-6 py-4 text-[var(--color-text-muted)]">{code.createdBy?.name ?? "—"}</td>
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
                            {code.usedBy.name} <span className="text-xs opacity-60">({code.usedBy.email})</span>
                          </span>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        {status === "active" ? (
                          <form action={deactivateDoctorAccessCodeAction.bind(null, code.id)}>
                            <button
                              type="submit"
                              className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                            >
                              Devre dışı bırak
                            </button>
                          </form>
                        ) : (
                          <span className="text-xs text-[var(--color-text-light)]">—</span>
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
  );
}

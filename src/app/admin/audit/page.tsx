import { prismaAdmin } from "@/lib/prisma";
import { Container } from "@/components/layout/Container";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import { Activity, User as UserIcon, Calendar, Info } from "lucide-react";

export const revalidate = 0;

export default async function AuditLogPage() {
  const logs = await prismaAdmin.auditLog.findMany({
    include: {
      user: { select: { name: true, email: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return (
    <Container className="py-10">
      <div className="mb-10">
        <h1 className="font-display text-3xl font-bold text-[var(--color-text)]">Sistem Günlükleri</h1>
        <p className="mt-2 text-[var(--color-text-muted)]">
          Platform üzerinde gerçekleştirilen tüm kritik işlemlerin dökümü.
        </p>
      </div>

      <div className="overflow-hidden rounded-[32px] border border-[var(--color-border)] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] text-left text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                <th className="px-6 py-4">Kullanıcı</th>
                <th className="px-6 py-4">İşlem</th>
                <th className="px-6 py-4">Varlık (Entity)</th>
                <th className="px-6 py-4">Tarih</th>
                <th className="px-6 py-4">Detay</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-[var(--color-text-muted)]">
                    Henüz kayıtlı bir işlem bulunmuyor.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-[var(--color-bg-soft)] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent-dark)]">
                          <UserIcon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-semibold text-[var(--color-text)]">{log.user.name}</p>
                          <p className="text-xs text-[var(--color-text-muted)]">{log.user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                        log.action.includes("CREATE") ? "bg-emerald-50 text-emerald-700" :
                        log.action.includes("DELETE") ? "bg-red-50 text-red-700" :
                        "bg-blue-50 text-blue-700"
                      }`}>
                        <Activity className="h-3 w-3" />
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium text-[var(--color-text)]">
                       {log.entity} <span className="text-xs font-normal text-[var(--color-text-muted)]">#{log.entityId}</span>
                    </td>
                    <td className="px-6 py-4 text-[var(--color-text-muted)]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {format(new Date(log.createdAt), "d MMM yyyy, HH:mm", { locale: tr })}
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-[200px]">
                       <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)] truncate" title={log.meta || ""}>
                          <Info className="h-3.5 w-3.5 shrink-0" />
                          {log.meta || "—"}
                       </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Container>
  );
}

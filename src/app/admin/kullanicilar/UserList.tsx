"use client";

import { useTransition } from "react";
import { useFormState } from "react-dom";
import { ShieldCheck, UserX, UserCheck } from "lucide-react";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { idleActionState } from "@/lib/action-state";
import { updateUserRoleAction, toggleUserApprovedAction } from "@/lib/admin-users-actions";

type User = {
  id: number;
  name: string;
  email: string;
  role: "ADMIN" | "DOCTOR" | "MEMBER";
  isApproved: boolean;
  emailVerifiedAt: Date | null;
  createdAt: Date;
};

function RoleForm({ user }: { user: User }) {
  const [state, formAction] = useFormState(updateUserRoleAction, idleActionState);

  return (
    <form action={formAction} className="flex items-center gap-2">
      <input type="hidden" name="userId" value={user.id} />
      <select
        name="role"
        defaultValue={user.role}
        className="rounded-lg border border-[var(--color-border)] bg-white px-2 py-1 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
      >
        <option value="ADMIN">Admin</option>
        <option value="DOCTOR">Doktor</option>
        <option value="MEMBER">Üye</option>
      </select>
      <button
        type="submit"
        className="flex items-center gap-1 rounded-lg bg-[var(--color-primary)] px-2.5 py-1 text-xs font-semibold text-white transition hover:opacity-90"
        title="Rolü güncelle"
      >
        <ShieldCheck className="h-3 w-3" />
        Kaydet
      </button>
      {state.message && (
        <span className={`text-xs ${state.status === "success" ? "text-emerald-600" : "text-red-600"}`}>
          {state.message}
        </span>
      )}
    </form>
  );
}

function ApproveToggle({ user }: { user: User }) {
  const [isPending, startTransition] = useTransition();

  function handleToggle() {
    startTransition(async () => {
      await toggleUserApprovedAction(user.id, user.isApproved);
    });
  }

  return (
    <button
      onClick={handleToggle}
      disabled={isPending}
      className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition disabled:opacity-50 ${
        user.isApproved
          ? "bg-red-50 text-red-600 hover:bg-red-100"
          : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
      }`}
      title={user.isApproved ? "Hesabı devre dışı bırak" : "Hesabı aktifleştir"}
    >
      {user.isApproved ? (
        <>
          <UserX className="h-3 w-3" /> Dondur
        </>
      ) : (
        <>
          <UserCheck className="h-3 w-3" /> Aktifleştir
        </>
      )}
    </button>
  );
}

export function UserList({ users }: { users: User[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white">
      {users.length === 0 ? (
        <p className="px-6 py-8 text-sm text-[var(--color-text-muted)]">Henüz kullanıcı yok.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] text-left text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                <th className="px-6 py-3">Ad</th>
                <th className="px-6 py-3">E-posta</th>
                <th className="px-6 py-3">Doğrulama</th>
                <th className="px-6 py-3">Durum</th>
                <th className="px-6 py-3">Rol</th>
                <th className="px-6 py-3">Kayıt</th>
                <th className="px-6 py-3">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-[var(--color-bg-soft)] transition-colors">
                  <td className="px-6 py-4 font-medium text-[var(--color-primary)]">{user.name}</td>
                  <td className="px-6 py-4 text-[var(--color-text-muted)]">{user.email}</td>
                  <td className="px-6 py-4">
                    {user.emailVerifiedAt ? (
                      <span className="text-xs text-emerald-600">✓ Doğrulandı</span>
                    ) : (
                      <span className="text-xs text-amber-600">Bekliyor</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <AdminStatusBadge status={user.isApproved ? "active" : "inactive"} />
                  </td>
                  <td className="px-6 py-4">
                    <AdminStatusBadge status={user.role} />
                  </td>
                  <td className="px-6 py-4 text-[var(--color-text-muted)]">
                    {user.createdAt.toLocaleDateString("tr-TR", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <RoleForm user={user} />
                      <ApproveToggle user={user} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

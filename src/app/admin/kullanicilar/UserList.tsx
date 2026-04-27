"use client";

import { useState, useTransition } from "react";
import { useFormState } from "react-dom";
import { ShieldCheck, Trash2, UserCheck, UserX } from "lucide-react";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { idleActionState } from "@/lib/action-state";
import { deleteUserAction, toggleUserApprovedAction, updateUserRoleAction } from "@/lib/admin-users-actions";

type User = {
  id: number;
  name: string;
  email: string;
  role: "ADMIN" | "DOCTOR";
  isApproved: boolean;
  emailVerifiedAt: Date | null;
  createdAt: Date | string;
};

function RoleForm({ user }: { user: User }) {
  const [state, formAction] = useFormState(updateUserRoleAction, idleActionState);

  return (
    <form action={formAction} className="flex items-center gap-2">
      <input name="userId" type="hidden" value={user.id} />
      <select
        className="rounded-lg border border-[var(--color-border)] bg-white px-2 py-1 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20"
        defaultValue={user.role}
        name="role"
      >
        <option value="ADMIN">Admin</option>
        <option value="DOCTOR">Doktor</option>
      </select>
      <button
        className="flex items-center gap-1 rounded-lg bg-[var(--color-primary)] px-2.5 py-1 text-xs font-semibold text-white transition hover:opacity-90"
        title="Rolü güncelle"
        type="submit"
      >
        <ShieldCheck className="h-3 w-3" />
        Kaydet
      </button>
      {state.message ? (
        <span className={`text-xs ${state.status === "success" ? "text-emerald-600" : "text-red-600"}`}>
          {state.message}
        </span>
      ) : null}
    </form>
  );
}

function DeleteUserButton({ user }: { user: User }) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function handleDelete() {
    if (!confirm(`"${user.name}" adlı kullanıcıyı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.`)) return;
    setError("");
    startTransition(async () => {
      const result = await deleteUserAction(user.id);
      if (!result.ok) setError(result.message);
    });
  }

  return (
    <div className="flex flex-col gap-1">
      <button
        className="flex items-center gap-1 rounded-lg bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600 transition hover:bg-red-100 disabled:opacity-50"
        disabled={isPending}
        onClick={handleDelete}
        title="Kullanıcıyı sil"
      >
        <Trash2 className="h-3 w-3" />
        Sil
      </button>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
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
      className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition disabled:opacity-50 ${
        user.isApproved
          ? "bg-red-50 text-red-600 hover:bg-red-100"
          : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
      }`}
      disabled={isPending}
      onClick={handleToggle}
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
  // Onay bekleyenleri (emailVerifiedAt var ama isApproved false) en üste al
  const sortedUsers = [...users].sort((a, b) => {
    const aPending = !a.isApproved && a.emailVerifiedAt ? 1 : 0;
    const bPending = !b.isApproved && b.emailVerifiedAt ? 1 : 0;
    return bPending - aPending;
  });

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white">
      {sortedUsers.length === 0 ? (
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
              {sortedUsers.map((user) => (
                <tr key={user.id} className="transition-colors hover:bg-[var(--color-bg-soft)]">
                  <td className="px-6 py-4 font-medium text-[var(--color-primary)]">{user.name}</td>
                  <td className="px-6 py-4 text-[var(--color-text-muted)]">{user.email}</td>
                  <td className="px-6 py-4">
                    {user.emailVerifiedAt ? (
                      <span className="text-xs text-emerald-600">Doğrulandı</span>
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
                    {new Date(user.createdAt).toLocaleDateString("tr-TR", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <RoleForm user={user} />
                      <ApproveToggle user={user} />
                      <DeleteUserButton user={user} />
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

"use server";

import { revalidatePath } from "next/cache";
import { Role } from "@prisma/client";
import { requireAdmin } from "@/lib/admin-guard";
import { prismaAdmin } from "@/lib/prisma";
import { userRoleSchema } from "@/lib/validations";
import type { ActionState } from "@/lib/action-state";
import { createAuditLog } from "@/lib/audit";

export async function updateUserRoleAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const guard = await requireAdmin();
  if (!guard.ok) return { status: "error", message: guard.error };

  const id = Number(formData.get("userId"));
  if (!id) return { status: "error", message: "Geçersiz kullanıcı ID'si." };

  // Admin kendi rolünü değiştiremesin
  if (id === guard.userId) {
    return { status: "error", message: "Kendi rolünüzü değiştiremezsiniz." };
  }

  const parsed = userRoleSchema.safeParse({ role: formData.get("role") });
  if (!parsed.success) {
    return { status: "error", message: "Geçersiz rol." };
  }

  const existingUser = await prismaAdmin.user.findUnique({
    where: { id },
    select: { id: true, name: true, role: true },
  });
  if (!existingUser) return { status: "error", message: "Kullanıcı bulunamadı." };

  await prismaAdmin.user.update({
    where: { id },
    data: { role: parsed.data.role as Role },
  });

  await createAuditLog({
    action: "UPDATE_USER_ROLE",
    entity: "User",
    entityId: id,
    meta: `Kullanıcı rolü güncellendi: ${existingUser.name} (${existingUser.role} -> ${parsed.data.role})`,
  });

  revalidatePath("/admin/kullanicilar");

  return { status: "success", message: "Kullanıcı rolü güncellendi." };
}

export async function deleteUserAction(id: number) {
  const guard = await requireAdmin();
  if (!guard.ok) return { ok: false as const, message: guard.error };

  if (id === guard.userId) {
    return { ok: false as const, message: "Kendi hesabınızı silemezsiniz." };
  }

  const user = await prismaAdmin.user.findUnique({
    where: { id },
    select: { id: true, name: true, role: true },
  });
  if (!user) return { ok: false as const, message: "Kullanıcı bulunamadı." };

  // AuditLog'da onDelete tanımlanmadığı için önce logları sil
  await prismaAdmin.$transaction([
    prismaAdmin.auditLog.deleteMany({ where: { userId: id } }),
    prismaAdmin.user.delete({ where: { id } }),
  ]);

  revalidatePath("/admin/kullanicilar");

  return { ok: true as const };
}

export async function toggleUserApprovedAction(id: number, currentlyApproved: boolean) {
  const guard = await requireAdmin();
  if (!guard.ok) return { ok: false as const, message: guard.error };

  if (id === guard.userId) {
    return { ok: false as const, message: "Kendi hesabınızı devre dışı bırakamazsınız." };
  }

  const user = await prismaAdmin.user.update({
    where: { id },
    data: { isApproved: !currentlyApproved },
    select: { id: true, name: true, isApproved: true },
  });

  await createAuditLog({
    action: user.isApproved ? "APPROVE_USER" : "SUSPEND_USER",
    entity: "User",
    entityId: id,
    meta: `Kullanıcı durumu güncellendi: ${user.name}`,
  });

  revalidatePath("/admin/kullanicilar");

  return { ok: true as const };
}

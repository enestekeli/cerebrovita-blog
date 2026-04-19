"use server";

import { revalidatePath } from "next/cache";
import { Role } from "@prisma/client";
import { requireAdmin } from "@/lib/admin-guard";
import { prismaAdmin } from "@/lib/prisma";
import { userRoleSchema } from "@/lib/validations";
import type { ActionState } from "@/lib/action-state";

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

  await prismaAdmin.user.update({
    where: { id },
    data: { role: parsed.data.role as Role },
  });

  revalidatePath("/admin/kullanicilar");

  return { status: "success", message: "Kullanıcı rolü güncellendi." };
}

export async function toggleUserApprovedAction(id: number, currentlyApproved: boolean) {
  const guard = await requireAdmin();
  if (!guard.ok) return { ok: false as const, message: guard.error };

  if (id === guard.userId) {
    return { ok: false as const, message: "Kendi hesabınızı devre dışı bırakamazsınız." };
  }

  await prismaAdmin.user.update({
    where: { id },
    data: { isApproved: !currentlyApproved },
  });

  revalidatePath("/admin/kullanicilar");

  return { ok: true as const };
}

import "server-only";

import { Role } from "@prisma/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prismaAdmin } from "@/lib/prisma";

export type AdminGuardResult = { ok: true; userId: number } | { ok: false; error: string };

export async function requireAdmin(): Promise<AdminGuardResult> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return { ok: false, error: "Bu işlem için giriş yapmanız gerekiyor." };
  }

  const userId = Number(session.user.id);
  if (!Number.isInteger(userId)) {
    return { ok: false, error: "Geçersiz oturum." };
  }

  const user = await prismaAdmin.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      role: true,
      isApproved: true,
      emailVerifiedAt: true,
    },
  });

  if (!user || user.role !== Role.ADMIN || !user.isApproved || !user.emailVerifiedAt) {
    return { ok: false, error: "Bu işlem için yönetici yetkisi gerekiyor." };
  }

  return { ok: true, userId: user.id };
}

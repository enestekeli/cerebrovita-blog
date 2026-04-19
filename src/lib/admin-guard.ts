import "server-only";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export type AdminGuardResult =
  | { ok: true; userId: number }
  | { ok: false; error: string };

export async function requireAdmin(): Promise<AdminGuardResult> {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return { ok: false, error: "Bu işlem için giriş yapmanız gerekiyor." };
  }

  if (session.user.role !== "ADMIN") {
    return { ok: false, error: "Bu işlem için yönetici yetkisi gerekiyor." };
  }

  return { ok: true, userId: Number(session.user.id) };
}

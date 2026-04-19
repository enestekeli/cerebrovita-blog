import { prismaAdmin } from "./prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth";

export async function createAuditLog({
  action,
  entity,
  entityId,
  meta,
}: {
  action: string;
  entity: string;
  entityId?: number;
  meta?: string;
}) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) return;

    await prismaAdmin.auditLog.create({
      data: {
        userId: Number(session.user.id),
        action,
        entity,
        entityId,
        meta,
      },
    });
  } catch (error) {
    console.error("Failed to create audit log:", error);
  }
}

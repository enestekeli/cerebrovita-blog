import type { Metadata } from "next";
import { prismaAdmin } from "@/lib/prisma";
import { Container } from "@/components/layout/Container";
import { UserList } from "./UserList";

export const metadata: Metadata = { title: "Kullanıcılar | Admin" };
export const dynamic = "force-dynamic";

export default async function AdminKullanicilarPage() {
  const users = await prismaAdmin.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isApproved: true,
      emailVerifiedAt: true,
      createdAt: true,
    },
  });

  const counts = {
    total: users.length,
    admin: users.filter((u) => u.role === "ADMIN").length,
    doctor: users.filter((u) => u.role === "DOCTOR").length,
    member: users.filter((u) => u.role === "MEMBER").length,
  };

  return (
    <Container className="py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="text-2xl font-bold text-[var(--color-primary)]">Kullanıcılar</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            {counts.total} kullanıcı · {counts.admin} admin · {counts.doctor} doktor ·{" "}
            {counts.member} üye
          </p>
        </div>
        <UserList users={users} />
      </div>
    </Container>
  );
}

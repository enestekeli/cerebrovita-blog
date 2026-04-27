import type { Metadata } from "next";
import Link from "next/link";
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
    admin: users.filter((user) => user.role === "ADMIN").length,
    doctor: users.filter((user) => user.role === "DOCTOR").length,
    pending: users.filter((user) => !user.isApproved && user.emailVerifiedAt).length,
  };

  return (
    <Container className="py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="text-2xl font-bold text-[var(--color-primary)]">Kullanıcılar</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            {counts.total} kullanıcı · {counts.admin} admin · {counts.doctor} doktor
            {counts.pending > 0 && (
              <span className="ml-2 font-semibold text-amber-600">
                · {counts.pending} onay bekliyor
              </span>
            )}
          </p>
        </div>
        {/* Erişim kodları menüsü şimdilik gizlendi
        <div className="flex justify-end">
          <Link
            href="/admin/kullanicilar/erisim-kodlari"
            className="inline-flex items-center rounded-xl bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Doktor erişim kodlarını yönet
          </Link>
        </div>
        */}
        <UserList users={users} />
      </div>
    </Container>
  );
}

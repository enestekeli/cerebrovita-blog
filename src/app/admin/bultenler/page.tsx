import type { Metadata } from "next";
import { prismaAdmin } from "@/lib/prisma";
import { Container } from "@/components/layout/Container";
import { BulletinManager } from "./BulletinManager";

export const metadata: Metadata = { title: "Bültenler | Admin" };
export const dynamic = "force-dynamic";

export default async function AdminBultenlerPage() {
  const bulletins = await prismaAdmin.monthlyBulletin.findMany({
    orderBy: [
      { year: "desc" },
      { month: "desc" }
    ],
  });

  return (
    <Container className="py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="text-2xl font-bold text-[var(--color-primary)]">Aylık Bültenler</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Toplam {bulletins.length} bülten mevcut
          </p>
        </div>

        <BulletinManager bulletins={bulletins} />
      </div>
    </Container>
  );
}

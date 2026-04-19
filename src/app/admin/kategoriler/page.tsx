import type { Metadata } from "next";
import { prismaAdmin } from "@/lib/prisma";
import { Container } from "@/components/layout/Container";
import { CategoryList } from "./CategoryList";

export const metadata: Metadata = { title: "Kategoriler | Admin" };
export const dynamic = "force-dynamic";

export default async function AdminKategorilerPage() {
  const categories = await prismaAdmin.category.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { posts: true } } },
  });

  return (
    <Container className="py-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="text-2xl font-bold text-[var(--color-primary)]">Kategoriler</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            {categories.length} kategori
          </p>
        </div>
        <CategoryList categories={categories} />
      </div>
    </Container>
  );
}

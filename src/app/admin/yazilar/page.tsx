import { PostStatus } from "@prisma/client";
import { prismaAdmin } from "@/lib/prisma";
import { Container } from "@/components/layout/Container";
import { PostListClient } from "./PostListClient";
import Link from "next/link";
import { Plus } from "lucide-react";

export const revalidate = 0;

export default async function AdminPostsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status: statusFilter } = await searchParams;
  const [posts, counts] = await Promise.all([
    prismaAdmin.post.findMany({
      where: {
        ...(statusFilter === "archived"
          ? { NOT: { deletedAt: null } }
          : {
              deletedAt: null,
              ...(statusFilter && statusFilter !== "all"
                ? { status: statusFilter as PostStatus }
                : {}),
            }),
      },
      include: {
        category: { select: { name: true } },
        author: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prismaAdmin.post.groupBy({
      by: ["status"],
      where: { deletedAt: null },
      _count: { _all: true },
    }),
  ]);

  const archivedCount = await prismaAdmin.post.count({ where: { NOT: { deletedAt: null } } });
  const publishedCount = counts.find((item) => item.status === "PUBLISHED")?._count._all ?? 0;
  const draftCount = counts.find((item) => item.status === "DRAFT")?._count._all ?? 0;
  const activeTotal = publishedCount + draftCount;

  return (
    <Container className="py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[var(--color-text)]">Blog Yazıları</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            {activeTotal} aktif yazı · {publishedCount} yayında · {draftCount} taslak · {archivedCount} arşivde
          </p>
        </div>
        <Link
          href="/admin/yazilar/yeni"
          className="flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-2.5 text-sm font-bold text-white transition hover:bg-gray-800"
        >
          <Plus className="h-4 w-4" />
          Yeni Yazı Ekle
        </Link>
      </div>

      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {[
          { label: "Hepsi", value: "all" },
          { label: "Yayında", value: "PUBLISHED" },
          { label: "Taslak", value: "DRAFT" },
          { label: "Arşiv", value: "archived" },
        ].map((tab) => {
          const isActive = statusFilter === tab.value || (!statusFilter && tab.value === "all");
          return (
            <Link
              key={tab.value}
              href={`/admin/yazilar?status=${tab.value}`}
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-white text-[var(--color-primary)] shadow-sm ring-1 ring-[var(--color-border)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      <PostListClient posts={JSON.parse(JSON.stringify(posts))} />
    </Container>
  );
}

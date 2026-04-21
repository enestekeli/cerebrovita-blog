"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Pencil, Trash2, ArchiveRestore, Eye, EyeOff } from "lucide-react";
import { PostStatus } from "@prisma/client";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { AdminConfirmModal } from "@/components/admin/AdminConfirmModal";
import {
  deletePostAction,
  restorePostAction,
  permanentDeletePostAction,
  togglePostStatusAction,
} from "@/lib/admin-posts-actions";

type Post = {
  id: number;
  title: string;
  slug: string;
  status: PostStatus;
  deletedAt: Date | string | null;
  createdAt: Date | string;
  category: { name: string } | null;
  author: { name: string } | null;
};

type ConfirmTarget = {
  post: Post;
  action: "archive" | "permanent-delete";
};

export function PostListClient({ posts }: { posts: Post[] }) {
  const [confirmTarget, setConfirmTarget] = useState<ConfirmTarget | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleConfirm() {
    if (!confirmTarget) return;
    const { post, action } = confirmTarget;

    startTransition(async () => {
      if (action === "archive") {
        await deletePostAction(post.id);
      } else {
        await permanentDeletePostAction(post.id);
      }
      setConfirmTarget(null);
    });
  }

  function handleRestore(post: Post) {
    startTransition(async () => {
      await restorePostAction(post.id);
    });
  }

  function handleToggleStatus(post: Post) {
    startTransition(async () => {
      await togglePostStatusAction(post.id, post.status);
    });
  }

  const isArchived = (post: Post) => post.deletedAt !== null;

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white">
        {posts.length === 0 ? (
          <p className="px-6 py-8 text-sm text-[var(--color-text-muted)]">Bu filtrede yazı yok.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] text-left text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                  <th className="px-6 py-3">Başlık</th>
                  <th className="px-6 py-3">Kategori</th>
                  <th className="px-6 py-3">Durum</th>
                  <th className="px-6 py-3">Tarih</th>
                  <th className="px-6 py-3 text-right">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {posts.map((post) => (
                  <tr key={post.id} className="hover:bg-[var(--color-bg-soft)] transition-colors">
                    <td className="max-w-[300px] px-6 py-4">
                      <p className="line-clamp-1 font-medium text-[var(--color-primary)]">
                        {post.title}
                      </p>
                      <p className="text-xs text-[var(--color-text-muted)]">{post.slug}</p>
                    </td>
                    <td className="px-6 py-4 text-[var(--color-text-muted)]">
                      {post.category?.name ?? "—"}
                    </td>
                    <td className="px-6 py-4">
                      <AdminStatusBadge
                        status={isArchived(post) ? "archived" : post.status}
                      />
                    </td>
                    <td className="px-6 py-4 text-[var(--color-text-muted)]">
                      {new Date(post.createdAt).toLocaleDateString("tr-TR", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1">
                        {isArchived(post) ? (
                          <>
                            <button
                              onClick={() => handleRestore(post)}
                              disabled={isPending}
                              className="rounded-lg p-1.5 text-emerald-600 transition hover:bg-emerald-50 disabled:opacity-50"
                              title="Geri yükle"
                            >
                              <ArchiveRestore className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => setConfirmTarget({ post, action: "permanent-delete" })}
                              className="rounded-lg p-1.5 text-red-500 transition hover:bg-red-50"
                              title="Kalıcı olarak sil"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleToggleStatus(post)}
                              disabled={isPending}
                              className="rounded-lg p-1.5 text-[var(--color-text-muted)] transition hover:bg-[var(--color-bg-soft)] hover:text-[var(--color-primary)] disabled:opacity-50"
                              title={post.status === "PUBLISHED" ? "Taslağa al" : "Yayınla"}
                            >
                              {post.status === "PUBLISHED" ? (
                                <EyeOff className="h-4 w-4" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </button>
                            <Link
                              href={`/admin/yazilar/${post.id}/duzenle`}
                              className="rounded-lg p-1.5 text-[var(--color-text-muted)] transition hover:bg-[var(--color-bg-soft)] hover:text-[var(--color-primary)]"
                              title="Düzenle"
                            >
                              <Pencil className="h-4 w-4" />
                            </Link>
                            <button
                              onClick={() => setConfirmTarget({ post, action: "archive" })}
                              className="rounded-lg p-1.5 text-[var(--color-text-muted)] transition hover:bg-red-50 hover:text-red-600"
                              title="Arşivle"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AdminConfirmModal
        open={!!confirmTarget}
        title={
          confirmTarget?.action === "archive"
            ? "Yazıyı arşivle"
            : "Kalıcı olarak sil"
        }
        description={
          confirmTarget?.action === "archive"
            ? `"${confirmTarget?.post.title}" yazısını arşivlemek istediğinizden emin misiniz? Arşivden geri alınabilir.`
            : `"${confirmTarget?.post.title}" yazısını kalıcı olarak silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.`
        }
        confirmLabel={confirmTarget?.action === "archive" ? "Arşivle" : "Kalıcı Sil"}
        loading={isPending}
        onConfirm={handleConfirm}
        onCancel={() => setConfirmTarget(null)}
      />
    </>
  );
}

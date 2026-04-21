"use client";

import { Fragment, useState, useTransition } from "react";
import { useFormState } from "react-dom";
import { Pencil, Trash2, Plus, X, Check } from "lucide-react";
import { AdminField } from "@/components/admin/AdminField";
import { AdminConfirmModal } from "@/components/admin/AdminConfirmModal";
import { idleActionState } from "@/lib/action-state";
import {
  createCategoryAction,
  updateCategoryAction,
  deleteCategoryAction,
} from "@/lib/admin-categories-actions";

type Category = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  color: string;
  _count: { posts: number };
};

function CategoryForm({
  initialData,
  action,
  onCancel,
}: {
  initialData?: Category;
  action: typeof createCategoryAction;
  onCancel?: () => void;
}) {
  const [state, formAction] = useFormState(action, idleActionState);

  return (
    <form action={formAction} className="grid gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-5">
      {initialData && <input type="hidden" name="id" value={initialData.id} />}

      <div className="grid gap-4 sm:grid-cols-2">
        <AdminField
          label="Kategori Adı"
          name="name"
          defaultValue={initialData?.name}
          error={state.fieldErrors?.name?.[0]}
          required
        />
        <AdminField
          label="Renk (HEX)"
          name="color"
          defaultValue={initialData?.color ?? "#8FCAF1"}
          placeholder="#8FCAF1"
          error={state.fieldErrors?.color?.[0]}
          required
        />
      </div>

      <AdminField
        as="textarea"
        label="Açıklama"
        name="description"
        defaultValue={initialData?.description ?? ""}
        rows={2}
        error={state.fieldErrors?.description?.[0]}
      />

      {state.message && (
        <p className={`rounded-xl px-4 py-2.5 text-sm ${state.status === "success" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
          {state.message}
        </p>
      )}

      <div className="flex items-center gap-2">
        <button
          type="submit"
          className="flex items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <Check className="h-4 w-4" />
          {initialData ? "Güncelle" : "Oluştur"}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center gap-1.5 rounded-xl border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text-muted)] transition hover:bg-[var(--color-bg-soft)]"
          >
            <X className="h-4 w-4" />
            İptal
          </button>
        )}
      </div>
    </form>
  );
}

export function CategoryList({ categories }: { categories: Category[] }) {
  const [showCreate, setShowCreate] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!deleteTarget) return;
    startTransition(async () => {
      await deleteCategoryAction(deleteTarget.id);
      setDeleteTarget(null);
    });
  }

  return (
    <div className="space-y-4">
      {/* Yeni kategori */}
      {showCreate ? (
        <CategoryForm action={createCategoryAction} onCancel={() => setShowCreate(false)} />
      ) : (
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 rounded-xl border border-dashed border-[var(--color-border)] px-4 py-3 text-sm font-medium text-[var(--color-text-muted)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
        >
          <Plus className="h-4 w-4" />
          Yeni Kategori Ekle
        </button>
      )}

      {/* Liste */}
      <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white">
        {categories.length === 0 ? (
          <p className="px-6 py-8 text-sm text-[var(--color-text-muted)]">Henüz kategori eklenmemiş.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] text-left text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                <th className="px-6 py-3">Renk</th>
                <th className="px-6 py-3">Ad</th>
                <th className="px-6 py-3">Slug</th>
                <th className="px-6 py-3">Yazı</th>
                <th className="px-6 py-3 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {categories.map((cat) => (
                <Fragment key={cat.id}>
                  <tr className="hover:bg-[var(--color-bg-soft)] transition-colors">
                    <td className="px-6 py-4">
                      <span
                        className="inline-block h-5 w-5 rounded-full border border-black/10"
                        style={{ backgroundColor: cat.color }}
                      />
                    </td>
                    <td className="px-6 py-4 font-medium text-[var(--color-primary)]">{cat.name}</td>
                    <td className="px-6 py-4 text-[var(--color-text-muted)]">{cat.slug}</td>
                    <td className="px-6 py-4 text-[var(--color-text-muted)]">{cat._count.posts}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setEditId(editId === cat.id ? null : cat.id)}
                          className="rounded-lg p-1.5 text-[var(--color-text-muted)] transition hover:bg-[var(--color-bg-soft)] hover:text-[var(--color-primary)]"
                          title="Düzenle"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(cat)}
                          className="rounded-lg p-1.5 text-[var(--color-text-muted)] transition hover:bg-red-50 hover:text-red-600"
                          title="Sil"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  {editId === cat.id && (
                    <tr>
                      <td colSpan={5} className="px-6 py-4">
                        <CategoryForm
                          action={updateCategoryAction}
                          initialData={cat}
                          onCancel={() => setEditId(null)}
                        />
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <AdminConfirmModal
        open={!!deleteTarget}
        title="Kategoriyi sil"
        description={`"${deleteTarget?.name}" kategorisini silmek istediğinizden emin misiniz? Bu kategoriye bağlı yazıların kategorisi kaldırılır.`}
        confirmLabel="Evet, sil"
        loading={isPending}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

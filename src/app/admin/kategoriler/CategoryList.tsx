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

const PALETTE = [
  // Teal / Cyan
  "#0D9488", "#0891B2", "#06B6D4", "#22D3EE",
  // Blue
  "#3B82F6", "#2563EB", "#1D4ED8", "#6366F1",
  // Purple
  "#8B5CF6", "#A855F7", "#D946EF", "#EC4899",
  // Red / Orange
  "#EF4444", "#F97316", "#F59E0B", "#EAB308",
  // Green
  "#22C55E", "#16A34A", "#84CC16", "#10B981",
  // Dark / Neutral
  "#0F172A", "#334155", "#64748B", "#475569",
];

function ColorPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (color: string) => void;
}) {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
        Renk
      </label>

      {/* Swatches */}
      <div className="grid grid-cols-8 gap-1.5">
        {PALETTE.map((color) => (
          <button
            key={color}
            type="button"
            title={color}
            onClick={() => onChange(color)}
            className="relative h-8 w-8 rounded-lg border-2 transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] focus:ring-offset-1"
            style={{
              backgroundColor: color,
              borderColor: value === color ? "white" : "transparent",
              boxShadow: value === color ? `0 0 0 2px ${color}` : "0 1px 3px rgba(0,0,0,0.2)",
            }}
          >
            {value === color && (
              <Check
                className="absolute inset-0 m-auto h-4 w-4"
                style={{ color: isLight(color) ? "#000" : "#fff" }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Preview + hex */}
      <div className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-3 py-2">
        <span
          className="h-6 w-6 shrink-0 rounded-md border border-black/10"
          style={{ backgroundColor: value }}
        />
        <span className="font-mono text-sm font-medium text-[var(--color-primary)]">{value}</span>
        <span className="ml-auto text-xs text-[var(--color-text-muted)]">seçili renk</span>
      </div>
    </div>
  );
}

/** Crude lightness check for checkmark color */
function isLight(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 128;
}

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
  const [color, setColor] = useState(initialData?.color ?? "#0D9488");

  return (
    <form action={formAction} className="grid gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-5">
      {initialData && <input type="hidden" name="id" value={initialData.id} />}
      <input type="hidden" name="color" value={color} />

      <div className="grid gap-4 sm:grid-cols-2">
        <AdminField
          label="Kategori Adı"
          name="name"
          defaultValue={initialData?.name}
          error={state.fieldErrors?.name?.[0]}
          required
        />
        <AdminField
          label="Açıklama"
          name="description"
          defaultValue={initialData?.description ?? ""}
          error={state.fieldErrors?.description?.[0]}
        />
      </div>

      <ColorPicker value={color} onChange={setColor} />

      {state.fieldErrors?.color?.[0] && (
        <p className="text-xs text-red-600">{state.fieldErrors.color[0]}</p>
      )}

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
                  <tr className="transition-colors hover:bg-[var(--color-bg-soft)]">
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

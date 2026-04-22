"use client";

import { useRef, useState, useTransition } from "react";
import { useFormState } from "react-dom";
import { Image as ImageIcon, Pencil, Trash2, Plus, Upload, X, Check, Eye, EyeOff, GripVertical } from "lucide-react";
import { AdminField } from "@/components/admin/AdminField";
import { AdminConfirmModal } from "@/components/admin/AdminConfirmModal";
import { idleActionState } from "@/lib/action-state";
import {
  createHeroSlideAction,
  updateHeroSlideAction,
  deleteHeroSlideAction,
  toggleHeroSlideAction,
  createStatAction,
  updateStatAction,
  deleteStatAction,
} from "@/lib/admin-homepage-actions";

type HeroSlide = {
  id: number;
  title: string;
  description: string;
  href: string;
  image: string;
  order: number;
  isActive: boolean;
};

type Stat = {
  id: number;
  value: string;
  label: string;
  order: number;
};

function HeroSlideForm({
  initialData,
  action,
  onCancel,
}: {
  initialData?: HeroSlide;
  action: typeof createHeroSlideAction;
  onCancel?: () => void;
}) {
  const [state, formAction] = useFormState(action, idleActionState);
  const [imageUrl, setImageUrl] = useState(initialData?.image ?? "");
  const [imageUploading, setImageUploading] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageUploading(true);
    setImageError(null);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data: { url?: string; error?: string } = await res.json();
      if (!res.ok) {
        setImageError(data.error ?? `Hata ${res.status}`);
      } else if (data.url) {
        setImageUrl(data.url);
      }
    } catch (err) {
      setImageError(`Bağlantı hatası: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setImageUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  return (
    <form action={formAction} className="grid gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-5">
      {initialData && <input type="hidden" name="id" value={initialData.id} />}
      <input type="hidden" name="isActive" value={String(initialData?.isActive ?? true)} />
      <input type="hidden" name="order" value={String(initialData?.order ?? 99)} />
      <input type="hidden" name="image" value={imageUrl} />

      <AdminField label="Başlık" name="title" defaultValue={initialData?.title} error={state.fieldErrors?.title?.[0]} required />
      <AdminField label="Açıklama" name="description" defaultValue={initialData?.description} error={state.fieldErrors?.description?.[0]} required />
      <AdminField label="Link (örn: /kategori/beslenme)" name="href" defaultValue={initialData?.href} error={state.fieldErrors?.href?.[0]} required />

      {/* Görsel Yükleme */}
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)]">Görsel</label>
        {imageUrl ? (
          <div className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)]">
            <div className="relative aspect-video">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageUrl} alt="Slayt görseli" className="h-full w-full object-cover" />
            </div>
            <button
              type="button"
              onClick={() => setImageUrl("")}
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={imageUploading}
            className="flex w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[var(--color-border)] bg-[var(--color-bg-soft)] p-8 text-center transition hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/5 disabled:opacity-50"
          >
            {imageUploading ? (
              <>
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-accent)]" />
                <span className="text-sm text-[var(--color-text-muted)]">Yükleniyor...</span>
              </>
            ) : (
              <>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent)]/10">
                  <ImageIcon className="h-6 w-6 text-[var(--color-accent-dark)]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text)]">Görsel yükle</p>
                  <p className="mt-1 text-xs text-[var(--color-text-muted)]">PNG, JPG, WebP — maks. 5 MB</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-black px-4 py-2 text-xs font-semibold text-white">
                  <Upload className="h-3.5 w-3.5" />
                  Görsel Seç
                </span>
              </>
            )}
          </button>
        )}
        <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleImageSelect} className="hidden" />
        {imageError && <p className="text-xs text-red-500">{imageError}</p>}
        {state.fieldErrors?.image?.[0] && <p className="text-xs text-red-500">{state.fieldErrors.image[0]}</p>}
      </div>

      {state.status === "error" && !state.fieldErrors && (
        <p className="text-sm text-red-500">Bir hata oluştu, tekrar deneyin.</p>
      )}

      <div className="flex gap-2 pt-1">
        <button type="submit" disabled={imageUploading} className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50">
          <Check className="h-3.5 w-3.5" />
          {initialData ? "Güncelle" : "Ekle"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border)] px-4 py-2 text-sm font-medium transition hover:bg-[var(--color-bg-soft)]">
            <X className="h-3.5 w-3.5" />
            İptal
          </button>
        )}
      </div>
    </form>
  );
}

function StatForm({
  initialData,
  action,
  onCancel,
}: {
  initialData?: Stat;
  action: typeof createStatAction;
  onCancel?: () => void;
}) {
  const [state, formAction] = useFormState(action, idleActionState);

  return (
    <form action={formAction} className="grid gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-5">
      {initialData && <input type="hidden" name="id" value={initialData.id} />}
      <input type="hidden" name="order" value={String(initialData?.order ?? 99)} />

      <div className="grid grid-cols-2 gap-4">
        <AdminField label="Değer (örn: 15+)" name="value" defaultValue={initialData?.value} error={state.fieldErrors?.value?.[0]} required />
        <AdminField label="Etiket" name="label" defaultValue={initialData?.label} error={state.fieldErrors?.label?.[0]} required />
      </div>

      {state.status === "error" && !state.fieldErrors && (
        <p className="text-sm text-red-500">Bir hata oluştu, tekrar deneyin.</p>
      )}

      <div className="flex gap-2 pt-1">
        <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90">
          <Check className="h-3.5 w-3.5" />
          {initialData ? "Güncelle" : "Ekle"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border)] px-4 py-2 text-sm font-medium transition hover:bg-[var(--color-bg-soft)]">
            <X className="h-3.5 w-3.5" />
            İptal
          </button>
        )}
      </div>
    </form>
  );
}

export function HeroSlidesClient({ slides }: { slides: HeroSlide[] }) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [isPending, startTransition] = useTransition();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[var(--color-primary)]">Hero Slider</h2>
          <p className="text-sm text-[var(--color-text-muted)]">Anasayfanın üst kısmındaki slaytlar</p>
        </div>
        {!adding && (
          <button onClick={() => setAdding(true)} className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90">
            <Plus className="h-3.5 w-3.5" />
            Slayt Ekle
          </button>
        )}
      </div>

      {adding && (
        <HeroSlideForm action={createHeroSlideAction} onCancel={() => setAdding(false)} />
      )}

      <div className="space-y-3">
        {slides.map((slide) =>
          editingId === slide.id ? (
            <HeroSlideForm
              key={slide.id}
              initialData={slide}
              action={updateHeroSlideAction}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <div
              key={slide.id}
              className="flex items-start gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-4"
            >
              <GripVertical className="mt-1 h-4 w-4 shrink-0 text-[var(--color-text-muted)]" />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[var(--color-primary)]">{slide.title}</p>
                    <p className="mt-0.5 line-clamp-1 text-sm text-[var(--color-text-muted)]">{slide.description}</p>
                    <p className="mt-1 text-xs text-[var(--color-text-muted)]">{slide.href}</p>
                  </div>
                  {slide.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={slide.image} alt="" className="h-14 w-20 shrink-0 rounded-xl object-cover" />
                  )}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  onClick={() => startTransition(() => toggleHeroSlideAction(slide.id, slide.isActive))}
                  disabled={isPending}
                  title={slide.isActive ? "Pasife al" : "Aktife al"}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border)] transition hover:bg-[var(--color-bg-soft)]"
                >
                  {slide.isActive
                    ? <Eye className="h-3.5 w-3.5 text-green-600" />
                    : <EyeOff className="h-3.5 w-3.5 text-[var(--color-text-muted)]" />}
                </button>
                <button
                  onClick={() => setEditingId(slide.id)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border)] transition hover:bg-[var(--color-bg-soft)]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setDeletingId(slide.id)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-100 text-red-500 transition hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )
        )}
      </div>

      <AdminConfirmModal
        open={deletingId !== null}
        title="Slaytı sil"
        description="Bu slaytı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz."
        onConfirm={() => {
          if (deletingId === null) return;
          startTransition(() => deleteHeroSlideAction(deletingId));
          setDeletingId(null);
        }}
        onCancel={() => setDeletingId(null)}
      />
    </div>
  );
}

export function StatsClient({ stats }: { stats: Stat[] }) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [isPending, startTransition] = useTransition();

  void isPending;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[var(--color-primary)]">İstatistik Kartları</h2>
          <p className="text-sm text-[var(--color-text-muted)]">Anasayfadaki sayı ve etiket kartları</p>
        </div>
        {!adding && (
          <button onClick={() => setAdding(true)} className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90">
            <Plus className="h-3.5 w-3.5" />
            Kart Ekle
          </button>
        )}
      </div>

      {adding && (
        <StatForm action={createStatAction} onCancel={() => setAdding(false)} />
      )}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) =>
          editingId === stat.id ? (
            <div key={stat.id} className="sm:col-span-2 lg:col-span-3">
              <StatForm
                initialData={stat}
                action={updateStatAction}
                onCancel={() => setEditingId(null)}
              />
            </div>
          ) : (
            <div
              key={stat.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-5"
            >
              <div>
                <p className="font-display text-2xl font-bold text-[var(--color-primary)]">{stat.value}</p>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">{stat.label}</p>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => setEditingId(stat.id)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border)] transition hover:bg-[var(--color-bg-soft)]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setDeletingId(stat.id)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-100 text-red-500 transition hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )
        )}
      </div>

      <AdminConfirmModal
        open={deletingId !== null}
        title="Kartı sil"
        description="Bu istatistik kartını silmek istediğinizden emin misiniz?"
        onConfirm={() => {
          if (deletingId === null) return;
          startTransition(() => deleteStatAction(deletingId));
          setDeletingId(null);
        }}
        onCancel={() => setDeletingId(null)}
      />
    </div>
  );
}

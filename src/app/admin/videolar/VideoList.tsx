"use client";

import { Fragment, useState, useTransition } from "react";
import { useFormState } from "react-dom";
import Image from "next/image";
import { Pencil, Trash2, Plus, X, Check, Eye, EyeOff } from "lucide-react";
import { AdminField } from "@/components/admin/AdminField";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { AdminConfirmModal } from "@/components/admin/AdminConfirmModal";
import { idleActionState } from "@/lib/action-state";
import {
  createVideoAction,
  updateVideoAction,
  deleteVideoAction,
  toggleVideoActiveAction,
} from "@/lib/admin-videos-actions";

type Video = {
  id: number;
  title: string;
  youtubeId: string;
  thumbnail: string | null;
  speaker: string | null;
  category: string | null;
  isActive: boolean;
  views: number;
  broadcastDate: Date | string | null;
};

function VideoForm({
  initialData,
  action,
  onCancel,
}: {
  initialData?: Video;
  action: typeof createVideoAction;
  onCancel?: () => void;
}) {
  const [state, formAction] = useFormState(action, idleActionState);

  return (
    <form action={formAction} className="grid gap-4 rounded-2xl border border-[var(--color-border)] bg-white p-5">
      {initialData && <input type="hidden" name="id" value={initialData.id} />}
      <input
        type="hidden"
        name="isActive"
        value={String(initialData?.isActive ?? true)}
      />

      <AdminField
        label="Video Başlığı"
        name="title"
        defaultValue={initialData?.title}
        error={state.fieldErrors?.title?.[0]}
        required
      />

      <AdminField
        label="YouTube URL"
        name="youtubeUrl"
        placeholder="https://www.youtube.com/watch?v=..."
        defaultValue={initialData ? `https://www.youtube.com/watch?v=${initialData.youtubeId}` : ""}
        error={state.fieldErrors?.youtubeUrl?.[0]}
        required
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <AdminField
          label="Konuşmacı"
          name="speaker"
          defaultValue={initialData?.speaker ?? ""}
          error={state.fieldErrors?.speaker?.[0]}
        />
        <AdminField
          label="Kategori"
          name="category"
          placeholder="Nöroloji, Beslenme..."
          defaultValue={initialData?.category ?? ""}
          error={state.fieldErrors?.category?.[0]}
        />
      </div>

      <AdminField
        label="Yayın Tarihi"
        name="broadcastDate"
        type="date"
        defaultValue={
          initialData?.broadcastDate
            ? new Date(initialData.broadcastDate).toISOString().split("T")[0]
            : ""
        }
        error={state.fieldErrors?.broadcastDate?.[0]}
      />

      <AdminField
        as="textarea"
        label="Açıklama"
        name="description"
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
          {initialData ? "Güncelle" : "Ekle"}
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

export function VideoList({ videos }: { videos: Video[] }) {
  const [showCreate, setShowCreate] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Video | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!deleteTarget) return;
    startTransition(async () => {
      await deleteVideoAction(deleteTarget.id);
      setDeleteTarget(null);
    });
  }

  function handleToggleActive(video: Video) {
    startTransition(async () => {
      await toggleVideoActiveAction(video.id, video.isActive);
    });
  }

  return (
    <div className="space-y-4">
      {showCreate ? (
        <VideoForm action={createVideoAction} onCancel={() => setShowCreate(false)} />
      ) : (
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 rounded-xl border border-dashed border-[var(--color-border)] px-4 py-3 text-sm font-medium text-[var(--color-text-muted)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
        >
          <Plus className="h-4 w-4" />
          Yeni Video Ekle
        </button>
      )}

      <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-white">
        {videos.length === 0 ? (
          <p className="px-6 py-8 text-sm text-[var(--color-text-muted)]">Henüz video eklenmemiş.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] text-left text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                <th className="px-6 py-3">Thumbnail</th>
                <th className="px-6 py-3">Başlık</th>
                <th className="px-6 py-3">Konuşmacı</th>
                <th className="px-6 py-3">İzlenme</th>
                <th className="px-6 py-3">Durum</th>
                <th className="px-6 py-3 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {videos.map((video) => (
                <Fragment key={video.id}>
                  <tr className="hover:bg-[var(--color-bg-soft)] transition-colors">
                    <td className="px-6 py-4">
                      {video.thumbnail ? (
                        <div className="relative h-10 w-16 overflow-hidden rounded-lg">
                          <Image
                            src={video.thumbnail}
                            alt={video.title}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="h-10 w-16 rounded-lg bg-[var(--color-bg-soft)]" />
                      )}
                    </td>
                    <td className="max-w-[240px] px-6 py-4 font-medium text-[var(--color-primary)]">
                      <span className="line-clamp-2">{video.title}</span>
                    </td>
                    <td className="px-6 py-4 text-[var(--color-text-muted)]">
                      {video.speaker ?? "—"}
                    </td>
                    <td className="px-6 py-4 text-[var(--color-text-muted)]">
                      {video.views ?? 0}
                    </td>
                    <td className="px-6 py-4">
                      <AdminStatusBadge status={video.isActive ? "active" : "inactive"} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleToggleActive(video)}
                          disabled={isPending}
                          className="rounded-lg p-1.5 text-[var(--color-text-muted)] transition hover:bg-[var(--color-bg-soft)] hover:text-[var(--color-primary)]"
                          title={video.isActive ? "Pasife al" : "Aktife al"}
                        >
                          {video.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                        <button
                          onClick={() => setEditId(editId === video.id ? null : video.id)}
                          className="rounded-lg p-1.5 text-[var(--color-text-muted)] transition hover:bg-[var(--color-bg-soft)] hover:text-[var(--color-primary)]"
                          title="Düzenle"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(video)}
                          className="rounded-lg p-1.5 text-[var(--color-text-muted)] transition hover:bg-red-50 hover:text-red-600"
                          title="Sil"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  {editId === video.id && (
                    <tr>
                      <td colSpan={6} className="px-6 py-4">
                        <VideoForm
                          action={updateVideoAction}
                          initialData={video}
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
        title="Videoyu sil"
        description={`"${deleteTarget?.title}" videosunu kalıcı olarak silmek istediğinizden emin misiniz?`}
        confirmLabel="Evet, sil"
        loading={isPending}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

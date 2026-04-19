"use client";

import { useEffect, useRef } from "react";
import { AlertTriangle } from "lucide-react";

type AdminConfirmModalProps = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function AdminConfirmModal({
  open,
  title,
  description,
  confirmLabel = "Evet, devam et",
  loading = false,
  onConfirm,
  onCancel,
}: AdminConfirmModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="rounded-[24px] border border-[var(--color-border)] p-0 shadow-[0_32px_80px_rgba(15,23,42,0.18)] backdrop:bg-black/40"
      onClose={onCancel}
    >
      <div className="w-[min(440px,calc(100vw-2rem))] p-8">
        <div className="flex items-start gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100">
            <AlertTriangle className="h-5 w-5 text-red-600" />
          </span>
          <div>
            <h3 className="mb-1 text-base font-semibold text-[var(--color-primary)]">{title}</h3>
            <p className="text-sm leading-6 text-[var(--color-text-muted)]">{description}</p>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            className="rounded-xl border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-text-muted)] transition hover:bg-[var(--color-bg-soft)]"
            onClick={onCancel}
            disabled={loading}
          >
            İptal
          </button>
          <button
            type="button"
            className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "İşleniyor..." : confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}

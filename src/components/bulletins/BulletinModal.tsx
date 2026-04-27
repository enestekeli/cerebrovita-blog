"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface BulletinModalProps {
  pdfUrl: string;
  title: string;
  onClose: () => void;
}

export function BulletinModal({ pdfUrl, title, onClose }: BulletinModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-[var(--color-bg)] shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] px-6 py-4">
          <h2 className="font-semibold text-[var(--color-primary)]">{title}</h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[var(--color-text-muted)] transition-colors hover:bg-black/5 hover:text-[var(--color-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 bg-gray-100">
          <iframe
            src={`${pdfUrl.startsWith("http") ? `/api/pdf?url=${encodeURIComponent(pdfUrl)}` : pdfUrl}#toolbar=0&navpanes=0`}
            className="h-full w-full border-none"
            title={title}
          />
        </div>
      </div>
    </div>,
    document.body
  );
}

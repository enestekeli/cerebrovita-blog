"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CalendarDays, Tag, UserRound, X } from "lucide-react";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import type { Video } from "@prisma/client";

interface VideoModalProps {
  video: Video | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (video) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [video]);

  if (!mounted || !video) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 animate-in fade-in duration-300 md:bg-black/80 md:p-4 md:backdrop-blur-md">
      <div className="absolute inset-0 z-0" onClick={onClose} />

      <div className="relative z-10 flex h-full w-full flex-col overflow-hidden bg-[var(--color-bg)] shadow-2xl animate-in zoom-in-95 duration-300 md:h-[90vh] md:max-w-5xl md:rounded-[24px]">
        <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-3 md:px-6 md:py-4">
          <div className="flex items-center gap-2 md:gap-3">
            {video.category && (
              <span className="rounded-full bg-[var(--color-accent)] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-black md:text-[10px]">
                {video.category}
              </span>
            )}
            <h2 className="line-clamp-1 text-sm font-semibold text-[var(--color-primary)] md:text-base">{video.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[var(--color-text-muted)] transition-colors hover:bg-black/5 hover:text-red-500"
          >
            <X className="h-5 w-5 md:h-6 md:w-6" />
          </button>
        </div>

        <div className="relative flex min-h-[30vh] flex-1 items-center justify-center overflow-hidden bg-black">
          <div className="absolute inset-0 bg-[var(--color-accent)] opacity-5 blur-[120px]" />

          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3`}
            title={video.title}
            className="relative z-10 h-full w-full border-none"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="shrink-0 border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] p-4 md:p-6">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3">
              <p className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                <UserRound className="h-3.5 w-3.5" />
                Konusmaci
              </p>
              <p className="line-clamp-1 text-sm font-semibold text-[var(--color-text)]">
                {video.speaker || "Uzman Konusmaci"}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3">
              <p className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                <CalendarDays className="h-3.5 w-3.5" />
                Yayin Tarihi
              </p>
              <p className="text-sm font-semibold text-[var(--color-text)]">
                {video.broadcastDate
                  ? format(new Date(video.broadcastDate), "d MMMM yyyy", { locale: tr })
                  : "Tarih bilgisi yok"}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-white px-4 py-3">
              <p className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                <Tag className="h-3.5 w-3.5" />
                Kategori
              </p>
              <p className="line-clamp-1 text-sm font-semibold text-[var(--color-text)]">{video.category || "Genel"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

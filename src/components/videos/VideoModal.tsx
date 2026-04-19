"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Video } from "@prisma/client";

interface VideoModalProps {
  video: Video | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (video) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [video]);

  if (!isMounted || !video) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
        onClick={onClose} 
      />
      
      <div className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-[var(--color-bg)] shadow-2xl animate-in zoom-in-95 duration-300">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/10 text-[var(--color-text)] transition-colors hover:bg-black/20"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="relative aspect-video w-full">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            className="absolute inset-0 h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="p-6 md:p-8 bg-[var(--color-bg-soft)]">
          <div className="flex flex-wrap items-center gap-3 mb-3">
             {video.category && (
              <span className="rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-accent-dark)] border border-[var(--color-accent)]/20">
                {video.category}
              </span>
            )}
             <span className="text-xs text-[var(--color-text-muted)]">
              📅 {video.broadcastDate ? new Date(video.broadcastDate).toLocaleDateString("tr-TR") : ""}
            </span>
          </div>
          
          <h2 className="font-display text-2xl font-bold text-[var(--color-text)] md:text-3xl">
            {video.title}
          </h2>
          
          <p className="mt-4 text-gray-600 leading-relaxed max-w-3xl">
            {video.description || "Video açıklaması bulunmuyor."}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white font-bold">
              {video.speaker?.charAt(0) || "U"}
            </div>
            <div>
              <div className="text-sm font-bold text-[var(--color-text)]">{video.speaker || "Uzman Konuşmacı"}</div>
              <div className="text-xs text-[var(--color-text-muted)]">Panelist / Eğitmen</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

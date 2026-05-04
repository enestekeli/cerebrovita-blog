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
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 animate-in fade-in duration-300">
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-md" 
        onClick={onClose} 
      />
      
      <div className="relative w-full max-w-5xl overflow-hidden rounded-[32px] bg-[var(--color-bg)] shadow-2xl animate-in zoom-in-95 duration-500 flex flex-col max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute right-6 top-6 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-black/20 text-white transition-all hover:bg-black/40 hover:scale-110 backdrop-blur-md border border-white/10"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Video Bölümü */}
        <div className="relative aspect-video w-full bg-black shadow-2xl">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            className="absolute inset-0 h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Bilgi Bölümü - Kaydırılabilir alan */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-10 bg-gradient-to-b from-[var(--color-bg)] to-[var(--color-bg-soft)]">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              {video.category && (
                <span className="rounded-full bg-[var(--color-accent)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-black">
                  {video.category}
                </span>
              )}
              <div className="h-1 w-1 rounded-full bg-[var(--color-border)]" />
              <span className="text-sm font-medium text-[var(--color-text-muted)]">
                {video.broadcastDate ? new Date(video.broadcastDate).toLocaleDateString("tr-TR", { day: 'numeric', month: 'long', year: 'numeric' }) : ""}
              </span>
            </div>
            
            <h2 className="font-display text-3xl font-bold text-[var(--color-text)] md:text-4xl leading-tight mb-6">
              {video.title}
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
              <div className="lg:col-span-2">
                <h4 className="text-sm font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-3">Video Hakkında</h4>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                  {video.description || "Bu eğitim videosu için henüz detaylı bir açıklama girilmemiş."}
                </p>
              </div>

              <div className="lg:col-span-1">
                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5 shadow-sm">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-text-muted)] mb-4">Konuşmacı</h4>
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-[var(--color-accent)] to-[var(--color-accent-dark)] flex items-center justify-center text-white text-xl font-bold shadow-inner">
                      {video.speaker?.charAt(0) || "U"}
                    </div>
                    <div>
                      <div className="text-base font-bold text-[var(--color-text)] leading-tight">{video.speaker || "Uzman Konuşmacı"}</div>
                      <div className="text-xs text-[var(--color-accent-dark)] font-medium mt-1">Panelist / Eğitmen</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

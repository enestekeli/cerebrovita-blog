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
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-10 animate-in fade-in duration-300 overflow-hidden">
      {/* Tam Karartılmış Arka Plan */}
      <div 
        className="absolute inset-0 bg-black/95 backdrop-blur-2xl z-0" 
        onClick={onClose} 
      />
      
      {/* Dışarıdaki Kapatma Butonu */}
      <button
        onClick={onClose}
        className="absolute right-6 top-6 md:right-10 md:top-10 z-[110] flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-white/20 hover:rotate-90 hover:scale-110 backdrop-blur-xl border border-white/10"
        title="Kapat"
      >
        <X className="h-8 w-8" />
      </button>

      <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-[32px] bg-[var(--color-bg)] shadow-[0_0_100px_rgba(0,0,0,0.5)] animate-in zoom-in-95 duration-500 flex flex-col max-h-[95vh]">
        {/* Video Bölümü with Ambient Glow - Yüksekliği Sınırlandı */}
        <div className="relative aspect-video w-full bg-black overflow-hidden group/video max-h-[60vh]">
          {/* Ambient Glow Effect */}
          <div className="absolute -inset-10 bg-[var(--color-accent)] opacity-20 blur-[100px] transition-opacity duration-1000 group-hover/video:opacity-30" />
          
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3&showinfo=0`}
            title={video.title}
            className="absolute inset-0 h-full w-full border-0 z-10"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Bilgi Bölümü - Artık her zaman görünür ve kaydırılabilir */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-10 bg-gradient-to-b from-[var(--color-bg)] to-[var(--color-bg-soft)]">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              {video.category && (
                <span className="rounded-full bg-[var(--color-accent)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-black shadow-sm">
                  {video.category}
                </span>
              )}
              <div className="h-1 w-1 rounded-full bg-[var(--color-border)]" />
              <span className="text-sm font-semibold text-[var(--color-text-muted)]">
                {video.broadcastDate ? new Date(video.broadcastDate).toLocaleDateString("tr-TR", { day: 'numeric', month: 'long', year: 'numeric' }) : ""}
              </span>
            </div>
            
            <h2 className="font-display text-3xl font-bold text-[var(--color-text)] md:text-4xl leading-tight mb-8">
              {video.title}
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
              <div className="lg:col-span-2">
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent-dark)] mb-4">Eğitim Detayları</h4>
                <div className="prose prose-slate max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                    {video.description || "Bu eğitim içeriği için henüz detaylı bir açıklama girilmemiş."}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg)] p-6 shadow-xl shadow-black/5">
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-5">Eğitmen / Konuşmacı</h4>
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-[var(--color-accent)] to-[var(--color-accent-dark)] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                      {video.speaker?.charAt(0) || "U"}
                    </div>
                    <div>
                      <div className="text-lg font-bold text-[var(--color-text)] leading-tight">{video.speaker || "Uzman Konuşmacı"}</div>
                      <div className="text-xs text-[var(--color-accent-dark)] font-bold mt-1 uppercase tracking-wider">Panelist</div>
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

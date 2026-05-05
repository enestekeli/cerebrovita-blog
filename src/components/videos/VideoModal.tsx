"use client";
 
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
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
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 md:bg-black/80 md:p-4 md:backdrop-blur-md animate-in fade-in duration-300">
      <div 
        className="absolute inset-0 z-0" 
        onClick={onClose} 
      />
      
      <div className="relative z-10 flex h-full w-full md:h-[90vh] md:max-w-5xl flex-col overflow-hidden md:rounded-[24px] bg-[var(--color-bg)] shadow-2xl animate-in zoom-in-95 duration-300">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-3 md:px-6 md:py-4">
          <div className="flex items-center gap-2 md:gap-3">
             {video.category && (
               <span className="rounded-full bg-[var(--color-accent)] px-2.5 py-0.5 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-black">
                 {video.category}
               </span>
             )}
             <h2 className="font-semibold text-[var(--color-primary)] text-sm md:text-base line-clamp-1">{video.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[var(--color-text-muted)] transition-colors hover:bg-black/5 hover:text-red-500"
          >
            <X className="h-5 w-5 md:h-6 md:w-6" />
          </button>
        </div>

        {/* Video Alanı - Mobilde daha esnek */}
        <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[30vh]">
          {/* Ambient Glow */}
          <div className="absolute inset-0 bg-[var(--color-accent)] opacity-5 blur-[120px]" />
          
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3`}
            title={video.title}
            className="relative z-10 h-full w-full border-none"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Bilgi Alanı Yerine Bülten Banner'ı */}
        <div className="border-t border-[var(--color-border)] bg-[var(--color-bg-soft)] p-4 md:p-6 shrink-0">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-sm md:text-base font-bold text-[var(--color-primary)]">Haftalık Medikal Bültenimize Katılın</h4>
              <p className="text-[10px] md:text-xs text-[var(--color-text-muted)] mt-1">En güncel bilimsel içerikleri ve canlı yayın duyurularını kaçırmayın.</p>
            </div>
            <a 
              href="/bulten" 
              className="inline-flex h-10 items-center px-6 rounded-full bg-[var(--color-accent)] text-xs font-bold text-black transition hover:scale-105 active:scale-95"
            >
              Şimdi Katıl
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

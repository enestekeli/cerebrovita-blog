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

        {/* Bilgi Alanı - Mobilde daha az yer kaplasın */}
        <div className="custom-scrollbar h-auto md:max-h-[30%] overflow-y-auto border-t border-[var(--color-border)] bg-[var(--color-bg)] p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 items-start">
            <div className="md:col-span-3">
              <h4 className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-accent-dark)] mb-1 md:mb-2">Eğitim Detayı</h4>
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed line-clamp-4 md:line-clamp-none">
                {video.description || "Video içeriği hakkında detaylı bilgi bulunmuyor."}
              </p>
            </div>
            <div className="md:col-span-1 md:border-l md:border-[var(--color-border)] md:pl-6 pt-2 md:pt-0">
              <h4 className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-1 md:mb-2">Eğitmen</h4>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 md:h-10 md:w-10 shrink-0 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white text-xs md:text-sm font-bold">
                  {video.speaker?.charAt(0) || "U"}
                </div>
                <div className="overflow-hidden">
                  <div className="text-xs md:text-sm font-bold text-[var(--color-text)] truncate">{video.speaker || "Uzman"}</div>
                  <div className="text-[9px] md:text-[10px] text-[var(--color-text-muted)] font-medium">Panelist</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

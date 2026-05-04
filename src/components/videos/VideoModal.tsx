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
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-in fade-in duration-300">
      <div 
        className="absolute inset-0 z-0" 
        onClick={onClose} 
      />
      
      <div className="relative z-10 flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[24px] bg-[var(--color-bg)] shadow-2xl animate-in zoom-in-95 duration-300">
        {/* Modal Header - Bülten Modalı gibi temiz */}
        <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg-soft)] px-6 py-4">
          <div className="flex items-center gap-3">
             {video.category && (
               <span className="rounded-full bg-[var(--color-accent)] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-black">
                 {video.category}
               </span>
             )}
             <h2 className="font-semibold text-[var(--color-primary)] line-clamp-1">{video.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-[var(--color-text-muted)] transition-colors hover:bg-black/5 hover:text-red-500"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Video Alanı */}
        <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute inset-0 bg-[var(--color-accent)] opacity-10 blur-[120px]" />
          
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1&iv_load_policy=3`}
            title={video.title}
            className="relative z-10 h-full w-full max-h-full max-w-full border-none"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Bilgi Alanı - Daraltıldı ve daha derli toplu yapıldı */}
        <div className="custom-scrollbar max-h-[30%] overflow-y-auto border-t border-[var(--color-border)] bg-[var(--color-bg)] p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
            <div className="md:col-span-3">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-accent-dark)] mb-2">Açıklama</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                {video.description || "Video içeriği hakkında detaylı bilgi bulunmuyor."}
              </p>
            </div>
            <div className="md:col-span-1 border-l border-[var(--color-border)] pl-6">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-2">Konuşmacı</h4>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 shrink-0 rounded-full bg-[var(--color-accent)] flex items-center justify-center text-white font-bold">
                  {video.speaker?.charAt(0) || "U"}
                </div>
                <div className="overflow-hidden">
                  <div className="text-sm font-bold text-[var(--color-text)] truncate">{video.speaker || "Uzman"}</div>
                  <div className="text-[10px] text-[var(--color-text-muted)] font-medium">Eğitmen</div>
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

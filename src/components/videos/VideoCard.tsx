import Image from "next/image";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import { Play } from "lucide-react";
import type { Video } from "@prisma/client";

interface VideoCardProps {
  video: Video & { views?: number };
  onClick: (video: Video) => void;
  userRole?: string;
}

export function VideoCard({ video, onClick, userRole }: VideoCardProps) {
  const thumbnailUrl =
    video.thumbnail || `https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`;
  const isAdmin = userRole === "ADMIN";

  return (
    <div
      className="group cursor-pointer overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-[var(--color-bg)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
      onClick={() => onClick(video)}
    >
      {/* Thumbnail Section */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          alt={video.title}
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          fill
          src={thumbnailUrl}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 scale-75 group-hover:opacity-100 group-hover:scale-100">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-accent)] text-black shadow-2xl backdrop-blur-sm">
            <Play className="ml-1 h-7 w-7 fill-current" />
          </div>
        </div>

        {/* Badges */}
        <div className="absolute left-4 top-4 flex flex-col gap-2">
          {video.category ? (
            <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md border border-white/10">
              {video.category}
            </span>
          ) : null}
          {isAdmin ? (
            <span className="w-fit rounded-full border border-black/5 bg-[var(--color-accent)] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-black shadow-lg">
              {video.views || 0} İzlenme
            </span>
          ) : null}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[var(--color-accent-dark)]">
          <span>{video.speaker || "Uzman Konuşmacı"}</span>
          <span className="h-1 w-1 rounded-full bg-[var(--color-border)]" />
          <span className="text-[var(--color-text-muted)] font-medium">
            {video.broadcastDate
              ? format(new Date(video.broadcastDate), "d MMM yyyy", { locale: tr })
              : "Yeni"}
          </span>
        </div>

        <h3 className="font-display line-clamp-2 text-xl font-bold leading-snug text-[var(--color-text)] transition-colors group-hover:text-[var(--color-accent-dark)]">
          {video.title}
        </h3>

        <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4 opacity-0 transition-all duration-500 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
           <span className="text-xs font-bold uppercase tracking-tighter text-[var(--color-text-muted)]">Hemen İzle</span>
           <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-bg-soft)] text-[var(--color-accent-dark)] transition-colors group-hover:bg-[var(--color-accent)] group-hover:text-black">
             <Play className="h-3 w-3 fill-current ml-0.5" />
           </div>
        </div>
      </div>
    </div>
  );
}

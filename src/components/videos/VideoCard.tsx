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
      className="group cursor-pointer overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] transition-all hover:-translate-y-1 hover:shadow-lg"
      onClick={() => onClick(video)}
    >
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          alt={video.title}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          fill
          src={thumbnailUrl}
        />
        <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[var(--color-accent-dark)] shadow-xl backdrop-blur-sm">
            <Play className="ml-1 h-6 w-6 fill-current" />
          </div>
        </div>

        <div className="absolute left-4 top-4 flex flex-col gap-2">
          {video.category ? (
            <span className="w-fit rounded-full bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
              {video.category}
            </span>
          ) : null}
          {isAdmin ? (
            <span className="w-fit rounded-full border border-white/20 bg-[var(--color-accent)] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
              {video.views || 0} izlenme
            </span>
          ) : null}
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display line-clamp-2 text-lg font-semibold leading-tight text-[var(--color-text)] transition-colors group-hover:text-[var(--color-accent-dark)]">
          {video.title}
        </h3>

        <div className="mt-4 flex flex-col gap-2 text-sm text-[var(--color-text-muted)]">
          <div className="flex items-center gap-2">
            <span className="font-medium text-[var(--color-accent-dark)]">
              {video.speaker || "Uzman konuşmacı"}
            </span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <div className="flex items-center gap-1.5 opacity-80">
              <span>
                {video.broadcastDate
                  ? format(new Date(video.broadcastDate), "d MMMM yyyy", { locale: tr })
                  : "Tarih belirtilmedi"}
              </span>
            </div>
            <div className="flex items-center gap-1 font-semibold text-[var(--color-accent-dark)] transition-transform group-hover:translate-x-1">
              <span>İzle</span>
              <Play className="h-3 w-3 fill-current" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

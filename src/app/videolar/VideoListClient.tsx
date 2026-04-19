"use client";

import { useState } from "react";
import type { Video } from "@prisma/client";
import { VideoCard } from "@/components/videos/VideoCard";
import { VideoModal } from "@/components/videos/VideoModal";
import { VideoSearch } from "@/components/videos/VideoSearch";
import { incrementVideoView } from "@/lib/video-actions";

interface VideoListClientProps {
  initialVideos: Video[];
  categories: string[];
  userRole?: string;
}

export function VideoListClient({ initialVideos, categories, userRole }: VideoListClientProps) {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);

  const handleVideoClick = async (video: Video) => {
    setSelectedVideo(video);
    // Increment view count in background
    incrementVideoView(video.id);
  };

  const handleCloseModal = () => {
    setSelectedVideo(null);
  };

  return (
    <div className="space-y-10">
      <VideoSearch categories={categories} />

      {initialVideos.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {initialVideos.map((video) => (
            <VideoCard 
              key={video.id} 
              video={video} 
              onClick={handleVideoClick}
              userRole={userRole} 
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-[var(--color-border)] bg-[var(--color-bg-soft)] py-20 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-2xl mb-4">
            🔍
          </div>
          <h3 className="text-xl font-semibold text-[var(--color-text)]">Sonuç Bulunamadı</h3>
          <p className="mt-2 text-[var(--color-text-muted)]">
            Arama kriterlerinize uygun video bulunamadı. Lütfen farklı anahtar kelimeler deneyin.
          </p>
        </div>
      )}

      <VideoModal 
        video={selectedVideo} 
        onClose={handleCloseModal} 
      />
    </div>
  );
}

import type { Metadata } from "next";
import { prismaAdmin } from "@/lib/prisma";
import { Container } from "@/components/layout/Container";
import { VideoList } from "./VideoList";

export const metadata: Metadata = { title: "Videolar | Admin" };
export const dynamic = "force-dynamic";

export default async function AdminVideolarPage() {
  const videos = await prismaAdmin.video.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <Container className="py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="text-2xl font-bold text-[var(--color-primary)]">Videolar</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            {videos.length} video · {videos.filter((v) => v.isActive).length} aktif
          </p>
        </div>
        <VideoList videos={videos} />
      </div>
    </Container>
  );
}

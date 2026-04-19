import { prisma } from "./prisma";

export async function getVideos({
  search,
  category,
}: {
  search?: string;
  category?: string;
} = {}) {
  const where: any = {
    isActive: true,
  };

  if (search) {
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
      { speaker: { contains: search, mode: "insensitive" } },
    ];
  }

  if (category && category !== "Tümü") {
    where.category = category;
  }

  try {
    const videos = await prisma.video.findMany({
      where,
      orderBy: {
        broadcastDate: "desc",
      },
    });

    return videos;
  } catch (error) {
    console.error("Error fetching videos:", error);
    return [];
  }
}

export async function getVideoCategories() {
  try {
    const videos = await prisma.video.findMany({
      where: { isActive: true },
      select: { category: true },
      distinct: ["category"],
    });

    const categories = videos
      .map((v) => v.category)
      .filter((c): c is string => !!c);
    
    return ["Tümü", ...categories];
  } catch (error) {
    console.error("Error fetching video categories:", error);
    return ["Tümü"];
  }
}

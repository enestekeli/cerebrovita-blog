import { prisma } from "./prisma";

export async function getVideos({
  search,
  category,
}: {
  search?: string;
  category?: string;
} = {}) {
  const where: {
    isActive: boolean;
    OR?: Array<Record<string, unknown>>;
    category?: string;
  } = {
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
    return await prisma.video.findMany({
      where,
      orderBy: {
        broadcastDate: "desc",
      },
    });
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

    const categories = videos.map((video) => video.category).filter((category): category is string => !!category);

    return ["Tümü", ...categories];
  } catch (error) {
    console.error("Error fetching video categories:", error);
    return ["Tümü"];
  }
}

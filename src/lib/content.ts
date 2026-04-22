import { prisma } from "@/lib/prisma";

const postInclude = {
  category: true,
} as const;

export type PublicCategory = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  color: string;
  createdAt: Date;
};

export type PublicPost = {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  featuredImage: string | null;
  status: "PUBLISHED" | "DRAFT";
  views: number;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  categoryId: number | null;
  category: PublicCategory | null;
};

export type HeroSlide = {
  id: number;
  title: string;
  description: string;
  href: string;
  image: string;
  isActive: boolean;
  order: number;
};

export type HomepageStat = {
  id: number;
  value: string;
  label: string;
  order: number;
};

export async function getHeroSlides(): Promise<HeroSlide[]> {
  try {
    return await prisma.heroSlide.findMany({
      where: { isActive: true },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    });
  } catch {
    return [];
  }
}

export async function getHomepageStats(): Promise<HomepageStat[]> {
  try {
    return await prisma.homepageStat.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    });
  } catch {
    return [];
  }
}



export async function getCategories() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
    });

    return categories;
  } catch {
    return [];
  }
}

export async function getPublishedPosts({
  page = 1,
  take = 6,
}: {
  page?: number;
  take?: number;
} = {}) {
  const skip = (page - 1) * take;

  try {
    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where: { status: "PUBLISHED" },
        include: postInclude,
        orderBy: { createdAt: "desc" },
        skip,
        take,
      }),
      prisma.post.count({
        where: { status: "PUBLISHED" },
      }),
    ]);

    return {
      posts,
      total,
      totalPages: Math.max(1, Math.ceil(total / take)),
      currentPage: page,
    };
  } catch {
    return { posts: [], total: 0, totalPages: 1, currentPage: page };
  }
}

export async function getFeaturedPosts() {
  try {
    const posts = await prisma.post.findMany({
      where: { status: "PUBLISHED" },
      include: postInclude,
      orderBy: { createdAt: "desc" },
      take: 5,
    });

    return posts;
  } catch {
    return [];
  }
}

export async function getLatestPosts(take = 3) {
  try {
    const posts = await prisma.post.findMany({
      where: { status: "PUBLISHED" },
      include: postInclude,
      orderBy: { createdAt: "desc" },
      take,
    });

    return posts;
  } catch {
    return [];
  }
}

export async function getPostBySlug(slug: string) {
  try {
    const post = await prisma.post.findUnique({
      where: { slug },
      include: postInclude,
    });

    return post ?? null;
  } catch {
    return null;
  }
}

export async function getRelatedPosts(postId: number, categoryId?: number | null) {
  if (!categoryId) {
    return [];
  }

  try {
    const posts = await prisma.post.findMany({
      where: {
        status: "PUBLISHED",
        categoryId,
        id: { not: postId },
      },
      include: postInclude,
      orderBy: { createdAt: "desc" },
      take: 3,
    });

    return posts;
  } catch {
    return [];
  }
}

export async function getPostsByCategory(slug: string, page = 1, take = 9) {
  const skip = (page - 1) * take;

  try {
    const category = await prisma.category.findUnique({
      where: { slug },
    });

    if (category) {
      const [posts, total] = await Promise.all([
        prisma.post.findMany({
          where: {
            status: "PUBLISHED",
            categoryId: category.id,
          },
          include: postInclude,
          orderBy: { createdAt: "desc" },
          skip,
          take,
        }),
        prisma.post.count({
          where: {
            status: "PUBLISHED",
            categoryId: category.id,
          },
        }),
      ]);

      return {
        category,
        posts,
        total,
        totalPages: Math.max(1, Math.ceil(total / take)),
        currentPage: page,
      };
    }
  } catch {
    return null;
  }

  return null;
}

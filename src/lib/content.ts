import { prisma } from "@/lib/prisma";
import { mockCategories, mockPosts } from "@/lib/mock-content";

const postInclude = {
  category: true,
  author: {
    select: {
      name: true,
    },
  },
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
  authorId: number | null;
  category: PublicCategory | null;
  author: { name: string } | null;
};

export type HeroSlide = {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
};

export const heroSlides: HeroSlide[] = [
  {
    id: "brain-health",
    title: "Beyin sağlığını destekleyen bilimsel içerikler tek merkezde.",
    description: "Bilişsel destek, odak ve hafıza üzerine uzman hekim ve akademisyenlerin derlediği kanıta dayalı içerik akışı.",
    href: "/kategori/bilissel-destek",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "nutrition",
    title: "Beslenme bilimini günlük hayata taşıyan editoryal içerikler.",
    description: "Akdeniz diyetinden aralıklı oruca, protein kalitesinden bağırsak sağlığına uzanan kapsamlı beslenme rehberleri.",
    href: "/kategori/beslenme-diyet",
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "vitamins",
    title: "Vitamin ve minerallerin vücut üzerindeki rolünü keşfedin.",
    description: "D vitamini, magnezyum, B12 ve çinko gibi temel mikro besinlerin eksiklik belirtileri ve takviye rehberleri.",
    href: "/kategori/vitamin-mineral",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80",
  },
];

function paginatePosts(posts: PublicPost[], page: number, take: number) {
  const start = (page - 1) * take;
  const sliced = posts.slice(start, start + take);

  return {
    posts: sliced,
    total: posts.length,
    totalPages: Math.max(1, Math.ceil(posts.length / take)),
    currentPage: page,
  };
}

function getMockPublishedPosts() {
  return [...mockPosts].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

// Curated cross-category selection for the featured / editor picks section.
// [0] = left hero, [1] = left secondary, [2-4] = right column cards
function getMockFeaturedPosts(): PublicPost[] {
  const featuredIds = [105, 111, 110, 100, 113]; // Akdeniz Diyeti, Magnezyum, D Vitamini, Kıril Yağı, Çinko
  const byId = Object.fromEntries(mockPosts.map((p) => [p.id, p]));
  return featuredIds.map((id) => byId[id]).filter(Boolean) as PublicPost[];
}

export async function getCategories() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
    });

    return categories.length > 0 ? categories : mockCategories;
  } catch {
    return mockCategories;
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
    return paginatePosts(getMockPublishedPosts(), page, take);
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

    return posts.length > 0 ? posts : getMockFeaturedPosts();
  } catch {
    return getMockFeaturedPosts();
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

    return posts.length > 0 ? posts : getMockPublishedPosts().slice(0, take);
  } catch {
    return getMockPublishedPosts().slice(0, take);
  }
}

export async function getPostBySlug(slug: string) {
  try {
    const post = await prisma.post.findUnique({
      where: { slug },
      include: postInclude,
    });

    return post ?? mockPosts.find((item) => item.slug === slug) ?? null;
  } catch {
    return mockPosts.find((item) => item.slug === slug) ?? null;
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

    return posts.length > 0
      ? posts
      : getMockPublishedPosts().filter((post) => post.categoryId === categoryId && post.id !== postId).slice(0, 3);
  } catch {
    return getMockPublishedPosts().filter((post) => post.categoryId === categoryId && post.id !== postId).slice(0, 3);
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
    // Fall through to mock data below.
  }

  const category = mockCategories.find((item) => item.slug === slug);

  if (!category) {
    return null;
  }

  const filtered = getMockPublishedPosts().filter((post) => post.category?.slug === slug);
  const paginated = paginatePosts(filtered, page, take);

  return {
    category,
    posts: paginated.posts,
    total: paginated.total,
    totalPages: paginated.totalPages,
    currentPage: paginated.currentPage,
  };
}

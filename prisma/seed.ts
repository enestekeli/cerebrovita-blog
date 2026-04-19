import bcrypt from "bcryptjs";
import { PostStatus, PrismaClient, Role } from "@prisma/client";
import { hashDoctorAccessCode } from "../src/lib/auth-tokens";
import { mockCategories, mockPosts, mockVideos } from "../src/lib/mock-content";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.SEED_ADMIN_EMAIL;
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  const doctorAccessCode = process.env.SEED_DOCTOR_ACCESS_CODE?.trim();

  if (!adminEmail || !adminPassword) {
    throw new Error("SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be defined.");
  }

  for (const category of mockCategories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
        color: category.color,
      },
      create: {
        name: category.name,
        slug: category.slug,
        description: category.description,
        color: category.color,
      },
    });
  }

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: "Cerebrovita Ekibi",
      passwordHash,
      role: Role.ADMIN,
      specialty: "Yönetim",
      emailVerifiedAt: new Date(),
    },
    create: {
      name: "Cerebrovita Ekibi",
      email: adminEmail,
      passwordHash,
      role: Role.ADMIN,
      specialty: "Yönetim",
      emailVerifiedAt: new Date(),
    },
  });

  if (doctorAccessCode) {
    await prisma.doctorAccessCode.upsert({
      where: { codeHash: hashDoctorAccessCode(doctorAccessCode) },
      update: {
        isActive: true,
        usedAt: null,
        usedById: null,
        createdById: admin.id,
        expiresAt: null,
      },
      create: {
        codeHash: hashDoctorAccessCode(doctorAccessCode),
        createdById: admin.id,
      },
    });
  }

  for (const post of mockPosts) {
    const category = post.category?.slug
      ? await prisma.category.findUnique({ where: { slug: post.category.slug } })
      : null;

    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        content: post.content,
        excerpt: post.excerpt,
        featuredImage: post.featuredImage,
        status: post.status === "PUBLISHED" ? PostStatus.PUBLISHED : PostStatus.DRAFT,
        categoryId: category?.id ?? null,
        authorId: admin.id,
        createdAt: post.createdAt,
      },
      create: {
        title: post.title,
        slug: post.slug,
        content: post.content,
        excerpt: post.excerpt,
        featuredImage: post.featuredImage,
        status: post.status === "PUBLISHED" ? PostStatus.PUBLISHED : PostStatus.DRAFT,
        categoryId: category?.id ?? null,
        authorId: admin.id,
        createdAt: post.createdAt,
      },
    });
  }

  for (const video of mockVideos) {
    await prisma.video.upsert({
      where: { id: video.id },
      update: {
        title: video.title,
        description: video.description,
        youtubeUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
        youtubeId: video.youtubeId,
        category: video.category,
        speaker: video.speaker,
        broadcastDate: video.broadcastDate,
      },
      create: {
        id: video.id,
        title: video.title,
        description: video.description,
        youtubeUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
        youtubeId: video.youtubeId,
        category: video.category,
        speaker: video.speaker,
        broadcastDate: video.broadcastDate,
      },
    });
  }

  console.log(
    `Seed tamamlandı: ${mockCategories.length} kategori, admin kullanıcı, ${mockPosts.length} yazı ve ${mockVideos.length} video eklendi.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

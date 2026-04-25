/**
 * Test seed temizleyici
 * Çalıştır: node prisma/cleanup-test.mjs
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🧹 Test verileri temizleniyor…\n");

  // 1. Newsletter aboneleri (@cerebrovita-test.com)
  const { count: subCount } = await prisma.newsletterSubscriber.deleteMany({
    where: { email: { endsWith: "@cerebrovita-test.com" } },
  });
  console.log(`  ✓ ${subCount} newsletter abonesi silindi`);

  // 2. Test adminlerin yazdığı yazıları bul ve sil
  const testAdmins = await prisma.user.findMany({
    where: { email: { endsWith: "@cerebrovita-test.com" } },
    select: { id: true },
  });
  const testAdminIds = testAdmins.map((u) => u.id);

  const { count: postCount } = await prisma.post.deleteMany({
    where: { authorId: { in: testAdminIds } },
  });
  console.log(`  ✓ ${postCount} blog yazısı silindi`);

  // 3. Test kullanıcılarını sil (admin + doktor)
  const { count: userCount } = await prisma.user.deleteMany({
    where: { email: { endsWith: "@cerebrovita-test.com" } },
  });
  console.log(`  ✓ ${userCount} kullanıcı silindi (admin + doktor)`);

  // 4. Tüm videolar (seed öncesi 0 video vardı, hepsi test verisi)
  const { count: videoCount } = await prisma.video.deleteMany({});
  console.log(`  ✓ ${videoCount} video silindi`);

  // 5. Test kategorileri — SPECIALTIES listesinden türetilen sluglar
  const testCategorySlugs = [
    "kardiyoloji", "noroloji", "onkoloji", "pediatri", "ortopedi",
    "dermatoloji", "psikiyatri", "gastroenteroloji", "endokrinoloji",
    "gogus-hastaliklari", "uroloji", "hematoloji", "romatoloji",
    "nefroloji", "enfeksiyon-hastaliklari", "acil-tip", "radyoloji",
    "anesteziyoloji", "genel-cerrahi", "kadin-hastaliklari",
  ];
  const { count: catCount } = await prisma.category.deleteMany({
    where: { slug: { in: testCategorySlugs } },
  });
  console.log(`  ✓ ${catCount} kategori silindi`);

  // Sonuç özeti
  console.log("\n📊 Kalan veritabanı:");
  const [cats, users, posts, videos, subs] = await Promise.all([
    prisma.category.count(),
    prisma.user.count(),
    prisma.post.count(),
    prisma.video.count(),
    prisma.newsletterSubscriber.count(),
  ]);
  console.log(`  Kategori  : ${cats}`);
  console.log(`  Kullanıcı : ${users}`);
  console.log(`  Yazı      : ${posts}`);
  console.log(`  Video     : ${videos}`);
  console.log(`  Newsletter: ${subs}`);

  console.log("\n✅ Temizlik tamamlandı!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());

/**
 * Test seed — 20 kategori, 60 yazı, 20 admin, 50 doktor,
 *             50 video, 50 newsletter abonesi, 3 hero slide
 * Çalıştır: node prisma/seed-test.mjs
 */

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();
const PASSWORD_HASH = await bcrypt.hash("Test1234!", 10);

// ─── Yardımcılar ──────────────────────────────────────────
const slug = (str, suffix = "") =>
  str
    .toLowerCase()
    .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s")
    .replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    + (suffix ? `-${suffix}` : "");

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const range = (n) => Array.from({ length: n }, (_, i) => i);

// ─── Veri havuzları ───────────────────────────────────────
const SPECIALTIES = [
  "Kardiyoloji", "Nöroloji", "Onkoloji", "Pediatri", "Ortopedi",
  "Dermatoloji", "Psikiyatri", "Gastroenteroloji", "Endokrinoloji",
  "Göğüs Hastalıkları", "Üroloji", "Hematoloji", "Romatoloji",
  "Nefroloji", "Enfeksiyon Hastalıkları", "Acil Tıp", "Radyoloji",
  "Anesteziyoloji", "Genel Cerrahi", "Kadın Hastalıkları",
];

const CATEGORY_COLORS = [
  "#0D9488","#3B82F6","#8B5CF6","#EC4899","#EF4444",
  "#F97316","#22C55E","#06B6D4","#6366F1","#F59E0B",
  "#10B981","#2563EB","#A855F7","#D946EF","#16A34A",
  "#0891B2","#1D4ED8","#84CC16","#EAB308","#0F172A",
];

const CATEGORY_DESCS = [
  "Kalp ve damar sistemi hastalıklarına yönelik güncel klinik içerikler.",
  "Beyin ve sinir sistemi üzerine derinlemesine araştırmalar.",
  "Kanser tedavisinde yenilikçi yaklaşımlar ve vaka analizleri.",
  "Çocuk sağlığı ve gelişimi üzerine uzman değerlendirmeleri.",
  "Kas-iskelet sistemi hastalıkları ve cerrahi teknikler.",
  "Cilt hastalıkları ve kozmetik dermatoloji uygulamaları.",
  "Ruh sağlığı ve psikiyatrik bozukluklar üzerine klinik yazılar.",
  "Sindirim sistemi hastalıkları ve endoskopik yaklaşımlar.",
  "Hormon bozuklukları ve metabolik hastalıklar.",
  "Solunum sistemi hastalıkları ve yoğun bakım yönetimi.",
];

const POST_TITLES = [
  "Hipertansiyon Yönetiminde Güncel Kılavuzlar",
  "Tip 2 Diyabette İnsülin Direnci Mekanizmaları",
  "COVID-19 Sonrası Kardiyovasküler Komplikasyonlar",
  "Multipl Skleroz Tedavisinde Biyolojik Ajanlar",
  "Meme Kanserinde Erken Tanı Yöntemleri",
  "Pediatrik Sepsis Yönetimi: Yeni Protokoller",
  "Osteoporoz ve Vitamin D Eksikliği İlişkisi",
  "Atriyal Fibrilasyon: Antikoagülan Seçimi",
  "Gut Hastalığında Ürik Asit Hedefleri",
  "Kronik Böbrek Hastalığı: Beslenme Önerileri",
  "Alzheimer Hastalığında Yeni Biyobelirteçler",
  "Non-Alkolik Yağlı Karaciğer Hastalığı",
  "Pnömoni Tedavisinde Antibiyotik Seçimi",
  "Romatoid Artrit ve Biyolojik Tedaviler",
  "Anemi Tanı ve Tedavi Algoritmaları",
  "Kolorektal Kanser Tarama Protokolleri",
  "Tiroid Nodüllerinde Ultrason Değerlendirmesi",
  "Kronik Ağrı Yönetiminde Multidisipliner Yaklaşım",
  "Parkinson Hastalığında Nöroprotektif Stratejiler",
  "İnflamatuar Barsak Hastalığında Biyolojikler",
  "Böbrek Taşı Hastalığında Metafilatik Tedavi",
  "Kalp Yetmezliğinde SGLT2 İnhibitörleri",
  "Pediatrik Obezite: Müdahale Stratejileri",
  "Diyabetik Nefropati Önleme Yaklaşımları",
  "Lupus Eritematozus: Klinik Sunum ve Tanı",
  "Akciğer Kanseri Taramasında LDCT",
  "Migrenin Profilaktik Tedavisinde Yeni Seçenekler",
  "Hepatit C Eliminasyon Stratejileri",
  "Psoriyazis Tedavisinde Biyolojik Ajanlar",
  "Koroner Arter Hastalığında PCSK9 İnhibitörleri",
  "Epilepside Farmakolojik Olmayan Yaklaşımlar",
  "Uyku Apnesinde Kardiyovasküler Risk",
  "Yenidoğan Sarılığı Yönetimi",
  "Kronik Obstrüktif Akciğer Hastalığı Akutizasyonları",
  "Sistemik Skleroz: Klinik Özellikler",
  "Derin Ven Trombozu Profilaksisi",
  "Çocuklarda Dikkat Eksikliği Hiperaktivite Bozukluğu",
  "Menopoz ve Hormon Replasman Tedavisi",
  "Akut Miyokard Enfarktüsü: Perkütan Girişim",
  "Anksiyete Bozukluklarında Bilişsel Davranışçı Terapi",
  "Hashimoto Tiroiditi: Tanı ve Tedavi",
  "Prostat Kanseri Tarama Tartışmaları",
  "Septik Artrit: Acil Yönetim",
  "Hiperlipidemi Tedavisinde Kombine Stratejiler",
  "Demir Eksikliği Anemisinde İntravenöz Demir",
  "Nöropati Tanı ve Tedavi Yaklaşımları",
  "Kardiyak Resenkronizasyon Tedavisi",
  "Çölyak Hastalığı: Tanı Kriterleri",
  "Osteoartrit: Güncel Tedavi Seçenekleri",
  "Panik Bozukluğu Tedavisinde Farmakoterapi",
  "Viral Hepatitte Karaciğer Biyopsisi Endikasyonları",
  "Pulmoner Hipertansiyon: Tanı ve Tedavi",
  "Geriatrik Hastalarda Çoklu İlaç Kullanımı",
  "Pediatrik Astım Yönetimi",
  "İmmün Trombositopeni: Güncel Yaklaşım",
  "Renal Tübüler Asidoz Tipleri",
  "Diyabetik Ayak Enfeksiyonu Yönetimi",
  "Hipotiroidizm Tedavisinde Levotiroksin Dozu",
  "Serviks Kanseri Tarama ve Aşılama",
  "Obezite Cerrahisi: Uzun Dönem Sonuçlar",
];

const LOREM_PARAGRAPHS = [
  "<p>Güncel klinik çalışmalar, bu hastalık grubunda mortalite ve morbiditeyi anlamlı şekilde etkileyen faktörleri ortaya koymaktadır. Randomize kontrollü çalışmalardan elde edilen veriler, erken müdahalenin hasta prognozunu belirgin biçimde iyileştirdiğini göstermektedir.</p>",
  "<p>Patofizyolojik mekanizmalar incelendiğinde, oksidatif stres ve inflamatuvar yolakların hastalık ilerlemesinde kritik rol oynadığı anlaşılmaktadır. Bu bulgular ışığında hedefe yönelik tedavi stratejilerinin geliştirilmesi gündeme gelmektedir.</p>",
  "<p>Klinik pratikte sıkça karşılaşılan bu durumun yönetiminde multidisipliner yaklaşım esas alınmalıdır. Kardiyoloji, nöroloji ve dahiliye konsültasyonlarının koordinasyonu, hasta sonuçlarını doğrudan etkilemektedir.</p>",
  "<p>Biyobelirteç çalışmaları, hastalığın erken evrelerinde tanı koymayı mümkün kılmaktadır. Özellikle yüksek riskli popülasyonlarda tarama protokollerinin uygulanması, tedaviye yanıt oranlarını artırmaktadır.</p>",
  "<p>Farmakolojik tedavinin yanı sıra yaşam tarzı modifikasyonlarının önemi giderek artmaktadır. Düzenli fiziksel aktivite, dengeli beslenme ve stres yönetimi, hastalık kontrolünde ilaç tedavisini destekleyen unsurlardır.</p>",
  "<p>Son yıllarda gündeme gelen biyolojik ajanlar ve hedefe yönelik küçük moleküller, tedavi seçeneklerini genişletmiş ve yanıt oranlarını anlamlı ölçüde artırmıştır. Bu gelişmeler, hasta seçiminde biyobelirteç kullanımını zorunlu kılmaktadır.</p>",
  "<p>Ulusal ve uluslararası kılavuzlar, kanıta dayalı tedavi önerilerini düzenli aralıklarla güncellemektedir. Klinisyenlerin bu güncellemeleri takip etmesi ve pratiğe yansıtması hasta bakımı açısından büyük önem taşımaktadır.</p>",
];

const FIRST_NAMES = [
  "Ahmet","Mehmet","Mustafa","Ali","Hüseyin","İbrahim","Hasan","Ömer","Yusuf","İsmail",
  "Ayşe","Fatma","Zeynep","Emine","Hatice","Elif","Merve","Selin","Ceren","Neslihan",
  "Burak","Emre","Kemal","Serkan","Volkan","Oğuz","Cenk","Tarık","Arda","Berk",
];
const LAST_NAMES = [
  "Yılmaz","Kaya","Demir","Şahin","Çelik","Yıldız","Erdoğan","Arslan","Doğan","Kılıç",
  "Aslan","Çetin","Aydın","Özdemir","Şimşek","Bulut","Korkmaz","Polat","Güneş","Acar",
  "Kurt","Koç","Özkan","Güler","Yavuz","Tekin","Bozkurt","Çakır","Şen","Karaca",
];

const VIDEO_TITLES = [
  "Kardiyovasküler Hastalıklarda Yeni Tedavi Yaklaşımları",
  "Nörodejeneratif Hastalıklar Sempozyumu 2024",
  "Onkolojide İmmünoterapi: Klinik Deneyimler",
  "Pediatrik Acil Yaklaşımlar Webinar",
  "Diyabet Yönetiminde Teknolojik Gelişmeler",
  "Romatoloji Güncel: Biyolojik Tedaviler",
  "Gastroenteroloji Sempozyumu: Endoskopi",
  "Pulmoner Hipertansiyon Kongresi",
  "Nefroloji Güncel Yaklaşımlar",
  "Hematoloji: Kan Kanserlerinde Yeni Tedaviler",
  "Dermatoloji Zirvesi 2024",
  "Psikiyatri ve Beyin Sağlığı Kongresi",
  "Ortopedi: Eklem Replasmanı Teknikleri",
  "Endokrinoloji: Tiroid Hastalıkları Webinar",
  "Enfeksiyon Hastalıkları: COVID Sonrası Dönem",
  "Acil Tıp Güncel Protokoller",
  "Radyoloji: Yapay Zeka Uygulamaları",
  "Anestezi ve Ağrı Yönetimi Sempozyumu",
  "Genel Cerrahi: Laparoskopik Teknikler",
  "Kadın Hastalıkları: Minimal İnvaziv Cerrahi",
  "İç Hastalıkları Güncelleme Kursu",
  "Nöroloji: İnme Yönetimi 2024",
  "Kardiyoloji Canlı Yayın: Aritmiler",
  "Pediatri: Aşı Takvimi Güncellemesi",
  "Onkoloji: Hedefe Yönelik Tedaviler",
  "Romatoid Artrit Klinik Deneyimler",
  "Böbrek Hastalıkları Webinar Serisi",
  "Akciğer Hastalıkları Kongresi",
  "Karaciğer Hastalıkları Sempozyumu",
  "Nöropediatri: Epilepsi Yönetimi",
  "Kardiyak Görüntüleme Teknikleri",
  "Metabolik Sendrom ve Obezite",
  "Geriatri: Yaşlı Hasta Yönetimi",
  "Yenidoğan Yoğun Bakım Webinar",
  "Onkolojik Aciller Yönetimi",
  "Hematooloji: Transfüzyon Tıbbı",
  "Psöriyazis Tedavi Algoritmaları",
  "Migren ve Baş Ağrısı Kongresi",
  "Diyabetik Komplikasyon Yönetimi",
  "Kardiyopulmoner Resüsitasyon Güncelleme",
  "İnflamatuvar Barsak Hastalığı Webinar",
  "Tiroid Kanseri: Güncel Yaklaşım",
  "Osteoporoz Tanı ve Tedavi",
  "Panik Bozukluğu ve Anksiyete",
  "Viral Hepatit Eliminasyon Programı",
  "Lupus Tedavisinde Yeni Ajanlar",
  "Kronik Ağrı Multidisipliner Yaklaşım",
  "Üroloji: Robotik Cerrahi Deneyimleri",
  "Alerji ve İmmünoloji Sempozyumu",
  "Endoskopik Ultrason Uygulamaları",
];

const YT_IDS = [
  "dQw4w9WgXcQ","9bZkp7q19f0","kJQP7kiw5Fk","OPf0YbXqDm0","JGwWNGJdvx8",
  "fJ9rUzIMcZQ","hT_nvWreIhg","M7lc1UVf-VE","pRpeEdMmmQ0","aBkTkxKoS-M",
  "60ItHLz5WEA","YVkUvmDQ3HY","RgKAFK5djSk","CevxZvSJLk8","Ke1XT3l0wqE",
  "nfWlot6h_JM","ejjfOnKmKn8","Opqgf4Nxy5M","aJOTlE1K90k","d-diB65scQU",
];

// ─── SEED ────────────────────────────────────────────────
async function main() {
  console.log("🌱 Test seed başlıyor…\n");

  // 1. Kategoriler (20)
  console.log("📂 Kategoriler oluşturuluyor…");
  const categories = [];
  for (let i = 0; i < 20; i++) {
    const name = SPECIALTIES[i];
    const desc = CATEGORY_DESCS[i % CATEGORY_DESCS.length];
    const color = CATEGORY_COLORS[i];
    const cat = await prisma.category.upsert({
      where: { slug: slug(name) },
      update: {},
      create: { name, slug: slug(name), description: desc, color },
    });
    categories.push(cat);
  }
  console.log(`  ✓ ${categories.length} kategori`);

  // 2. Admin kullanıcılar (20)
  console.log("👨‍💼 Admin kullanıcılar oluşturuluyor…");
  const admins = [];
  for (let i = 0; i < 20; i++) {
    const firstName = FIRST_NAMES[i % FIRST_NAMES.length];
    const lastName = LAST_NAMES[i % LAST_NAMES.length];
    const email = `admin${i + 1}@cerebrovita-test.com`;
    const user = await prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        name: `${firstName} ${lastName}`,
        email,
        passwordHash: PASSWORD_HASH,
        role: "ADMIN",
        specialty: pick(SPECIALTIES),
        emailVerifiedAt: new Date(),
        isApproved: true,
      },
    });
    admins.push(user);
  }
  console.log(`  ✓ ${admins.length} admin  (şifre: Test1234!)`);

  // 3. Doktor kullanıcılar (50)
  console.log("👨‍⚕️ Doktorlar oluşturuluyor…");
  const doctors = [];
  for (let i = 0; i < 50; i++) {
    const firstName = FIRST_NAMES[(i + 5) % FIRST_NAMES.length];
    const lastName = LAST_NAMES[(i + 7) % LAST_NAMES.length];
    const email = `doktor${i + 1}@cerebrovita-test.com`;
    const user = await prisma.user.upsert({
      where: { email },
      update: {},
      create: {
        name: `Dr. ${firstName} ${lastName}`,
        email,
        passwordHash: PASSWORD_HASH,
        role: "DOCTOR",
        specialty: pick(SPECIALTIES),
        emailVerifiedAt: new Date(),
        isApproved: true,
      },
    });
    doctors.push(user);
  }
  console.log(`  ✓ ${doctors.length} doktor  (şifre: Test1234!)`);

  // 4. Blog yazıları (60)
  console.log("📝 Blog yazıları oluşturuluyor…");
  let postCount = 0;
  for (let i = 0; i < 60; i++) {
    const title = POST_TITLES[i % POST_TITLES.length];
    const uniqueTitle = i < POST_TITLES.length ? title : `${title} — Bölüm ${Math.floor(i / POST_TITLES.length) + 1}`;
    const postSlug = slug(uniqueTitle, String(i + 1));
    const content = range(4).map(() => pick(LOREM_PARAGRAPHS)).join("\n");
    const category = pick(categories);
    const author = pick([...admins]);

    const daysAgo = Math.floor(Math.random() * 180);
    const createdAt = new Date(Date.now() - daysAgo * 86400000);

    await prisma.post.upsert({
      where: { slug: postSlug },
      update: {},
      create: {
        title: uniqueTitle,
        slug: postSlug,
        content,
        excerpt: `${uniqueTitle} konusunda güncel klinik yaklaşımlar ve kanıta dayalı öneriler.`,
        status: Math.random() > 0.15 ? "PUBLISHED" : "DRAFT",
        categoryId: category.id,
        authorId: author.id,
        views: Math.floor(Math.random() * 2000),
        createdAt,
        updatedAt: createdAt,
      },
    });
    postCount++;
  }
  console.log(`  ✓ ${postCount} yazı`);

  // 5. Videolar (50)
  console.log("🎥 Videolar oluşturuluyor…");
  // Önceki test videolarını temizle (idempotent çalışma için)
  await prisma.video.deleteMany({});
  let videoCount = 0;
  for (let i = 0; i < 50; i++) {
    const title = VIDEO_TITLES[i % VIDEO_TITLES.length];
    const uniqueTitle = i < VIDEO_TITLES.length ? title : `${title} ${Math.floor(i / VIDEO_TITLES.length) + 2}. Bölüm`;
    const ytId = YT_IDS[i % YT_IDS.length];
    const daysAgo = Math.floor(Math.random() * 365);
    const broadcastDate = new Date(Date.now() - daysAgo * 86400000);

    await prisma.video.create({
      data: {
        title: uniqueTitle,
        description: `${uniqueTitle} konusunu ele alan bu canlı yayın arşivinde uzman hekimlerin klinik deneyimlerine ulaşabilirsiniz.`,
        youtubeUrl: `https://www.youtube.com/watch?v=${ytId}`,
        youtubeId: ytId,
        thumbnail: `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`,
        category: pick(SPECIALTIES),
        speaker: `Prof. Dr. ${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`,
        isActive: Math.random() > 0.1,
        views: Math.floor(Math.random() * 5000),
        broadcastDate,
      },
    });
    videoCount++;
  }
  console.log(`  ✓ ${videoCount} video`);

  // 6. Newsletter aboneleri (50)
  console.log("📧 Newsletter aboneleri oluşturuluyor…");
  let subCount = 0;
  for (let i = 0; i < 50; i++) {
    const firstName = FIRST_NAMES[i % FIRST_NAMES.length];
    const lastName = LAST_NAMES[i % LAST_NAMES.length];
    const email = `abone${i + 1}@cerebrovita-test.com`;
    await prisma.newsletterSubscriber.upsert({
      where: { email },
      update: {},
      create: { email },
    });
    subCount++;
    void firstName; void lastName;
  }
  console.log(`  ✓ ${subCount} newsletter abonesi`);

  // 7. Özet
  console.log("\n✅ Seed tamamlandı!\n");
  const counts = await Promise.all([
    prisma.category.count(),
    prisma.user.count({ where: { role: "ADMIN" } }),
    prisma.user.count({ where: { role: "DOCTOR" } }),
    prisma.post.count(),
    prisma.video.count(),
    prisma.newsletterSubscriber.count(),
  ]);
  console.log("📊 Veritabanı özeti:");
  console.log(`  Kategori  : ${counts[0]}`);
  console.log(`  Admin     : ${counts[1]}`);
  console.log(`  Doktor    : ${counts[2]}`);
  console.log(`  Yazı      : ${counts[3]}`);
  console.log(`  Video     : ${counts[4]}`);
  console.log(`  Newsletter: ${counts[5]}`);
  console.log("\n🔑 Test şifresi: Test1234!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());

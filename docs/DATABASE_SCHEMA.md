# 🗃️ Cerebrovita Blog — VERİTABANI ŞEMASI

> **ORM:** Prisma  
> **Dev & Production:** PostgreSQL (Neon.tech)  
> **Son Güncelleme:** Nisan 2026 (Faz 3 hazırlığı — iki rol modeli)  
> **Faz2 Eklentileri:** VerificationToken, PasswordResetToken, DoctorAccessCode modelleri  
> **Faz2.1 Değişiklikleri:** Erişim kodu zorunlu, yalnızca `ADMIN/DOCTOR` rol sistemi, admin paneli

---

## Entity İlişki Diyagramı

```
┌──────────────────┐       ┌──────────────┐       ┌───────────────┐
│      users       │       │    posts     │       │  categories   │
├──────────────────┤       ├──────────────┤       ├───────────────┤
│ id               │───┐   │ id           │──┐    │ id            │
│ name             │   │   │ title        │  │    │ name          │
│ email            │   │   │ slug         │  └───►│ slug          │
│ pending_email    │   │   │ content      │       │ description   │
│ email_verified_at│   │   │ excerpt      │       │ color         │
│ password_hash    │   └──►│ author_id    │       │ created_at    │
│ specialty        │       │ category_id  │◄──────└───────────────┘
│ role             │       │ status       │
│ is_approved      │       │ views        │
│ created_at       │       │ featured_img │
│ updated_at       │       │ deleted_at   │
└───────┬──────────┘       │ created_at   │
        │                  │ updated_at   │
        │                  └──────────────┘
        │
        ├──────────────────────────────────────────────────────┐
        │                                                      │
        ▼                                                      ▼
┌──────────────────────┐   ┌──────────────────┐   ┌─────────────────────┐
│  verification_tokens │   │password_reset_tok│   │  doctor_access_codes│
├──────────────────────┤   ├──────────────────┤   ├─────────────────────┤
│ id                   │   │ id               │   │ id                  │
│ user_id  ───────────►│   │ user_id ────────►│   │ code_hash           │
│ token_hash           │   │ token_hash       │   │ is_active           │
│ type (VERIFY/CHANGE) │   │ expires_at       │   │ expires_at          │
│ target_email         │   │ consumed_at      │   │ created_at          │
│ expires_at           │   │ created_at       │   │ used_at             │
│ consumed_at          │   └──────────────────┘   │ created_by_id ─────►│
│ created_at           │                          │ used_by_id  ───────►│
└──────────────────────┘                          └─────────────────────┘

┌──────────────────────────────┐
│           videos             │
├──────────────────────────────┤
│ id                           │
│ title                        │
│ description                  │
│ youtube_url                  │
│ youtube_id                   │
│ thumbnail                    │
│ category                     │
│ speaker                      │
│ is_active                    │
│ broadcast_date               │
│ created_at                   │
└──────────────────────────────┘
```

---

## Prisma Schema (prisma/schema.prisma)

```prisma
// =====================================================
// Cerebrovita Blog — Prisma Schema
// =====================================================

generator client {
  provider = "prisma-client-js"
}

datasource db {
  // Hem dev hem prod PostgreSQL — SQLite kullanılmıyor
  // Dev: Neon.tech ücretsiz branch veya local Docker postgres
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ─────────────────────────────────────────────────────
// KULLANICILAR
// ─────────────────────────────────────────────────────
model User {
  id            Int       @id @default(autoincrement())
  name          String
  email         String    @unique
  passwordHash  String    @map("password_hash")
  specialty     String?   // Uzmanlık alanı (opsiyonel)
  role          Role
  isApproved    Boolean   @default(true) @map("is_approved")
  createdAt     DateTime  @default(now()) @map("created_at")
  updatedAt     DateTime  @updatedAt @map("updated_at")

  // İlişkiler
  posts         Post[]
  auditLogs     AuditLog[]

  @@index([role])   // Kullanıcı listesi rol filtresi
  @@map("users")
}

enum Role {
  ADMIN
  DOCTOR
}

// ─────────────────────────────────────────────────────
// KATEGORİLER
// ─────────────────────────────────────────────────────
model Category {
  id          Int      @id @default(autoincrement())
  name        String
  slug        String   @unique
  description String?
  color       String   @default("#8FCAF1")  // Cerebrovita mavi
  createdAt   DateTime @default(now()) @map("created_at")

  // İlişkiler
  posts       Post[]

  @@map("categories")
}

// ─────────────────────────────────────────────────────
// BLOG YAZILARI
// ─────────────────────────────────────────────────────
model Post {
  id             Int        @id @default(autoincrement())
  title          String
  slug           String     @unique
  content        String     // HTML içerik (TipTap çıktısı)
  excerpt        String?    // Kısa özet (kart görünümü için)
  featuredImage  String?    @map("featured_image")  // URL (upload yok — MVP kararı)
  status         PostStatus @default(DRAFT)
  views          Int        @default(0)
  // Soft delete: gerçekten silinmez, arşive taşınır
  deletedAt      DateTime?  @map("deleted_at")  // null = aktif, dolu = silindi
  createdAt      DateTime   @default(now()) @map("created_at")
  updatedAt      DateTime   @updatedAt @map("updated_at")

  // İlişkiler
  category       Category?  @relation(fields: [categoryId], references: [id], onDelete: SetNull)
  categoryId     Int?       @map("category_id")
  author         User?      @relation(fields: [authorId], references: [id], onDelete: SetNull)
  authorId       Int?       @map("author_id")

  // ⚠️ deletedAt filtresi varsayılan Prisma client extension'ı ile OTOMATIK eklenir
  // (src/lib/prisma.ts) — manuel where: { deletedAt: null } yazmak gerekmez
  // Admin arşiv sorgularında yalnızca prismaAdmin (extension'sız client) kullanılır
  @@index([status, deletedAt, createdAt(sort: Desc)])  // Ana sayfa + blog listesi
  @@index([slug])                                       // Tekil yazı URL routing
  @@index([categoryId, status, deletedAt])             // Kategori sayfası
  @@map("posts")
}

enum PostStatus {
  PUBLISHED
  DRAFT
}

// ─────────────────────────────────────────────────────
// VİDEO ARŞİVİ (CANLI YAYINLAR)
// ─────────────────────────────────────────────────────
model Video {
  id            Int      @id @default(autoincrement())
  title         String
  description   String?
  youtubeUrl    String   @map("youtube_url")  // Tam YouTube URL'i (admin girer)
  youtubeId     String   @map("youtube_id")   // Server action'da parse edilir
  // ⚠️ youtubeId zorunlu alan — null dönerse kayıt REDDEDİLİR
  // Server Action: const id = parseYouTubeId(url);
  //   if (!id) throw new Error("Invalid YouTube URL");
  thumbnail     String?  // Özel thumbnail (boşsa YouTube CDN'den otomatik)
  category      String?  // Serbest metin (Nöroloji, Beslenme, vb.)
  speaker       String?  // Konuşmacı adı
  isActive      Boolean  @default(true) @map("is_active")
  broadcastDate DateTime? @map("broadcast_date")
  createdAt     DateTime  @default(now()) @map("created_at")

  @@index([isActive, broadcastDate(sort: Desc)])  // Video listesi sorgusu
  @@map("videos")
}

// ─────────────────────────────────────────────────────
// DENETİM LOGU (AUDİT LOG)
// ─────────────────────────────────────────────────────
model AuditLog {
  id         Int      @id @default(autoincrement())
  userId     Int      @map("user_id")      // İşlemi yapan admin
  action     String                         // 'POST_DELETE', 'USER_ROLE_CHANGE', 'USER_BAN' vb.
  entity     String                         // 'Post', 'User', 'Video'
  entityId   Int?     @map("entity_id")    // Etkilenen kaydın ID'si
  meta       String?                        // JSON string — ek bilgi (eski rol, yeni rol vb.)
  createdAt  DateTime @default(now()) @map("created_at")

  user       User     @relation(fields: [userId], references: [id])

  @@index([userId])
  @@index([createdAt(sort: Desc)])
  @@map("audit_logs")
}

```

---

## Tablo Detayları

### `users` Tablosu

| Kolon | Tip | Zorunlu | Varsayılan | Açıklama |
|-------|-----|---------|------------|----------|
| `id` | INT AUTO_INCREMENT | ✅ | — | Primary key |
| `name` | VARCHAR(150) | ✅ | — | Ad soyad |
| `email` | VARCHAR(200) UNIQUE | ✅ | — | Giriş için e-posta |
| `pending_email` | VARCHAR(200) UNIQUE | ❌ | NULL | E-posta değişikliği bekleyen adres |
| `email_verified_at` | DATETIME | ❌ | NULL | **NULL = doğrulanmamış** (giriş engellenir) |
| `password_hash` | VARCHAR(255) | ✅ | — | bcrypt hash |
| `specialty` | VARCHAR(100) | ❌ | NULL | Uzmanlık alanı |
| `role` | ENUM | ✅ | — | ADMIN / DOCTOR |
| `is_approved` | BOOLEAN | ✅ | true | Hesap aktif mi? |
| `created_at` | DATETIME | ✅ | NOW() | Kayıt tarihi |
| `updated_at` | DATETIME | ✅ | NOW() | Son güncelleme |

**Index'ler:**
- `email` — UNIQUE (giriş sorguları için)
- `pending_email` — UNIQUE (e-posta değişikliği çakışma önlemi)
- `role` — INDEX (kullanıcı listesi filtreleme için)

**Rol Açıklamaları:**
- `ADMIN` → Tam yetki, admin paneline erişir. Kayıtta `ADMIN_ACCESS_CODE` env değeri (varsayılan: `0101010`) girilince atanır.
- `DOCTOR` → Blog + video arşivi erişimi. Kayıtta geçerli 7 haneli `DoctorAccessCode` ile atanır.

**Rol Modeli Notu:**
- Aktif sistemde yalnızca `ADMIN` ve `DOCTOR` rolleri bulunur.
- Kayıt için erişim kodu zorunludur; kodsuz genel üyelik yoktur.

**Kayıt Kodu Mantığı:**

| Girilen Kod | Sonuç |
|-------------|-------|
| `ADMIN_ACCESS_CODE` ile eşleşiyor | Kullanıcı `ADMIN` oluşturulur (DB sorgusu yok) |
| DB'de geçerli `DoctorAccessCode` kaydı var | Kullanıcı `DOCTOR` oluşturulur, kod tüketilir |
| Geçersiz / tüketilmiş / süresi dolmuş | Kayıt reddedilir |

**E-posta Doğrulama Kuralı:**  
`email_verified_at IS NULL` olan kullanıcılar NextAuth authorize'dan geçemez — giriş yapamaz.
Kayıt sonrası e-posta doğrulama linki gönderilir (`verification_tokens` tablosu).  
Token süresi 24 saattir. `/dogrulama-gonder` üzerinden yeniden gönderilebilir.

---

### `categories` Tablosu

| Kolon | Tip | Zorunlu | Varsayılan | Açıklama |
|-------|-----|---------|------------|----------|
| `id` | INT AUTO_INCREMENT | ✅ | — | Primary key |
| `name` | VARCHAR(150) | ✅ | — | Görünen ad |
| `slug` | VARCHAR(150) UNIQUE | ✅ | — | URL için (`beslenme-diyet`) |
| `description` | TEXT | ❌ | NULL | Kategori açıklaması |
| `color` | VARCHAR(10) | ✅ | `#8FCAF1` | Kart rengi (HEX) |
| `created_at` | DATETIME | ✅ | NOW() | Oluşturma tarihi |

**Başlangıç Kategorileri (Seed — Production):**

| ID | Name | Slug | Color |
|----|------|------|-------|
| 1 | Beslenme & Diyet | `beslenme-diyet` | `#8FCAF1` |
| 2 | Vitamin & Mineral | `vitamin-mineral` | `#5BADD4` |
| 3 | Nöroloji | `noroloji` | `#3A8FBF` |
| 4 | Bağışıklık Sistemi | `bagisiklik-sistemi` | `#2B7AA8` |
| 5 | Genel Sağlık | `genel-saglik` | `#1A6080` |

**Mock Kategoriler (src/lib/mock-content.ts — Geliştirme):**

| ID | Name | Slug | Color |
|----|------|------|-------|
| 1 | Bilişsel Destek | `bilissel-destek` | `#0D9488` |
| 2 | Beslenme & Diyet | `beslenme-diyet` | `#2E7D5E` |
| 3 | Vitamin & Mineral | `vitamin-mineral` | `#B45309` |

> Mock veri, gerçek DB olmadan geliştirme ortamında kullanılır.  
> `src/lib/content.ts` içindeki `USE_MOCK` sabiti `true` olduğunda devreye girer.

---

### `posts` Tablosu

| Kolon | Tip | Zorunlu | Varsayılan | Açıklama |
|-------|-----|---------|------------|----------|
| `id` | INT AUTO_INCREMENT | ✅ | — | Primary key |
| `title` | VARCHAR(300) | ✅ | — | Yazı başlığı |
| `slug` | VARCHAR(300) UNIQUE | ✅ | — | URL slug (otomatik üretilir) |
| `content` | LONGTEXT | ✅ | — | HTML içerik (TipTap) |
| `excerpt` | TEXT | ❌ | NULL | Kısa özet (max 200 karakter) |
| `featured_image` | VARCHAR(500) | ❌ | NULL | Kapak görsel URL'i |
| `category_id` | INT FK | ❌ | NULL | → categories.id |
| `author_id` | INT FK | ❌ | NULL | → users.id |
| `status` | ENUM | ✅ | 'DRAFT' | PUBLISHED / DRAFT |
| `views` | INT | ✅ | 0 | Görüntülenme sayısı |
| `deleted_at` | DATETIME | ❌ | NULL | **Soft delete** — NULL=aktif, dolu=silindi |
| `created_at` | DATETIME | ✅ | NOW() | Yayın tarihi |
| `updated_at` | DATETIME | ✅ | NOW() | Son düzenleme |

**Index'ler:**
- `slug` — UNIQUE (URL routing)
- `status + created_at + deleted_at` — INDEX (ana sayfa / blog listesi sorguları)
- `category_id` — INDEX (kategori sayfası)

**Soft Delete Kuralı:**
- Admin "Sil" butonuna basarsa: `UPDATE posts SET deleted_at = NOW()`
- Hiçbir public sorgu `deleted_at IS NOT NULL` kaydı döndürmez
- Admin panelinde "Arşiv" sekmesi ile silinmiş yazılar görüntülenebilir
- Kalıcı silme: sadece özel "Kalıcı Sil" butonu ile (onay modal'ı ile)

**Prisma Extension Kuralı:**
- `src/lib/prisma.ts` içinde varsayılan `prisma` client'ı `Post` sorgularına global `deletedAt: null` filtresi uygular
- Bu davranış `findMany`, `findFirst`, `findUnique`, `count` için geçerlidir
- Silinmiş kayıtları görmek gereken admin arşiv ekranlarında `prismaAdmin` kullanılır
- `prismaAdmin` extension'sız olduğu için bypass yalnızca açıkça bu client seçildiğinde yapılmış olur

**Önemli Notlar:**
- `content` alanı TipTap editöründen gelen HTML içerir
- Render sırasında **DOMPurify** ile XSS temizleme aktiftir
  - `PostContent.tsx` `"use client"` direktifiyle client component yapıldı
  - Böylece `isomorphic-dompurify` browser'da çalışır; Vercel serverless uyumsuzluğu ortadan kalktı
  - (`jsdom` → `html-encoding-sniffer` → `@exodus/bytes` ESM-only zinciri artık sunucu tarafında yüklenmiyor)
  - Dosya: `src/components/blog/PostContent.tsx`
- `slug` format: **SADECE ASCII karakterler** — Türkçe harfler dönüştürülmeli  
  - Yanlış: `aralıklı-oruc` → Doğru: `aralikli-oruc`
  - Türkçe URL'ler Next.js'de 400/500 hatasına yol açar
- `excerpt` admin girerse kullanılır, girilmezse `content`'in ilk 200 karakteri alınır

---

### `videos` Tablosu

| Kolon | Tip | Zorunlu | Varsayılan | Açıklama |
|-------|-----|---------|------------|----------|
| `id` | INT AUTO_INCREMENT | ✅ | — | Primary key |
| `title` | VARCHAR(300) | ✅ | — | Video başlığı |
| `description` | TEXT | ❌ | NULL | Kısa açıklama |
| `youtube_url` | VARCHAR(500) | ✅ | — | Tam URL (admin girer) |
| `youtube_id` | VARCHAR(20) | ✅ | — | Parse edilmiş video ID |
| `thumbnail` | VARCHAR(500) | ❌ | NULL | Özel thumbnail (yoksa YouTube) |
| `category` | VARCHAR(100) | ❌ | NULL | Serbest metin kategori |
| `speaker` | VARCHAR(150) | ❌ | NULL | Konuşmacı adı |
| `is_active` | BOOLEAN | ✅ | true | Aktif/Pasif |
| `broadcast_date` | DATE | ❌ | NULL | Yayın tarihi |
| `created_at` | DATETIME | ✅ | NOW() | Eklenme tarihi |

**YouTube ID Parse Mantığı:**
```typescript
// lib/youtube.ts
export function parseYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([^&\n?#]+)/,
    /(?:youtube\.com\/embed\/)([^&\n?#]+)/,
    /(?:youtu\.be\/)([^&\n?#]+)/,
    /(?:youtube\.com\/v\/)([^&\n?#]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

// Thumbnail URL üretimi
export function getYouTubeThumbnail(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

// Embed URL üretimi (GDPR uyumlu)
export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}`;
}
```

**Zorunlu Validation Guard:**
```typescript
const id = parseYouTubeId(input.youtubeUrl);

if (!id) {
  throw new Error("Invalid YouTube URL");
}
```

---

---

### `verification_tokens` Tablosu (Faz2)

| Kolon | Tip | Zorunlu | Açıklama |
|-------|-----|---------|----------|
| `id` | INT | ✅ | Primary key |
| `user_id` | INT FK | ✅ | → users.id (Cascade delete) |
| `token_hash` | VARCHAR UNIQUE | ✅ | SHA-256(plainToken) — plain asla saklanmaz |
| `type` | ENUM | ✅ | `EMAIL_VERIFY` veya `EMAIL_CHANGE` |
| `target_email` | VARCHAR | ❌ | E-posta değişikliğinde yeni adres |
| `expires_at` | DATETIME | ✅ | Token geçerlilik süresi (24 saat) |
| `consumed_at` | DATETIME | ❌ | NULL = kullanılmamış, dolu = tüketilmiş |
| `created_at` | DATETIME | ✅ | Oluşturulma zamanı |

**Index'ler:** `(user_id, type)`, `expires_at`

---

### `password_reset_tokens` Tablosu (Faz2)

| Kolon | Tip | Zorunlu | Açıklama |
|-------|-----|---------|----------|
| `id` | INT | ✅ | Primary key |
| `user_id` | INT FK | ✅ | → users.id (Cascade delete) |
| `token_hash` | VARCHAR UNIQUE | ✅ | SHA-256(plainToken) |
| `expires_at` | DATETIME | ✅ | 1 saat geçerli |
| `consumed_at` | DATETIME | ❌ | Tek kullanımlık — tüketilince dolu |
| `created_at` | DATETIME | ✅ | — |

**Index'ler:** `user_id`, `expires_at`

**Token Güvenlik Kuralı:**
- Yeni token istendiğinde eski `consumedAt: null` tokenler silinir (tek aktif token)
- Rate limit: 3 istek / saat / e-posta (Upstash Redis veya in-memory)

---

### `doctor_access_codes` Tablosu (Faz2)

| Kolon | Tip | Zorunlu | Açıklama |
|-------|-----|---------|----------|
| `id` | INT | ✅ | Primary key |
| `code_hash` | VARCHAR UNIQUE | ✅ | SHA-256(7 haneli kod) |
| `is_active` | BOOLEAN | ✅ | false = iptal edilmiş |
| `expires_at` | DATETIME | ❌ | NULL = süresiz |
| `created_at` | DATETIME | ✅ | — |
| `used_at` | DATETIME | ❌ | Kullanılma zamanı |
| `created_by_id` | INT FK | ❌ | → users.id (admin) |
| `used_by_id` | INT FK UNIQUE | ❌ | → users.id (bir koda bir kullanıcı) |

**Index'ler:** `(is_active, expires_at)`

**İş Kuralları:**
- Kod kayıtta kullanılınca aynı transaction içinde `used_at`, `used_by_id` set edilir ve `is_active: false` yapılır
- `is_active: false` veya `expires_at` geçmişse kod geçersiz
- Her kod tek kullanımlık (`used_by_id` UNIQUE)
- Plain kod veritabanında saklanmaz — yalnızca SHA-256 karması (`code_hash`) tutulur
- Plain kod yalnızca admin paneli üretim anında (`/admin/kullanicilar/erisim-kodlari`) bir kez gösterilir
- Admin kodu (`ADMIN_ACCESS_CODE` env) `DoctorAccessCode` tablosuna kaydedilmez; yalnızca env değeriyle karşılaştırılır

**Kod Üretme Akışı (admin paneli):**
```text
Admin → /admin/kullanicilar/erisim-kodlari → "Rastgele Kod Üret" butonu
  -> generateDoctorAccessCodeAction(count)
  -> Her kod için: Math.floor(1_000_000 + Math.random() * 9_000_000)
  -> hashDoctorAccessCode(plain) → codeHash
  -> DoctorAccessCode.create({ codeHash, isActive: true, createdById })
  -> Plain kodlar ekranda bir kez gösterilir → sonra erişilemez
```

---

## Seed Verisi (prisma/seed.ts)

```typescript
// Otomatik oluşturulacak başlangıç verisi:
// - 1 admin kullanıcı
// - 5 kategori
// - 3 örnek blog yazısı
// - 2 örnek video

// ⚠️ Şifre ve e-posta .env.local'den okunur — repo'ya yazılmaz
const adminPassword = process.env.SEED_ADMIN_PASSWORD;
const adminEmail    = process.env.SEED_ADMIN_EMAIL;

if (!adminPassword || !adminEmail) {
  throw new Error(
    "SEED_ADMIN_PASSWORD ve SEED_ADMIN_EMAIL .env.local dosyasında tanımlanmalı"
  );
}

const adminUser = {
  name:      "Cerebrovita Admin",
  email:     adminEmail,
  password:  adminPassword,   // bcrypt ile hash'lenerek DB'ye yazılır
  role:      "ADMIN",
  specialty: "Yönetim",
}

// Seed çalıştırma komutu:
// npx prisma db seed
// (package.json'da "prisma.seed" alanı tanımlanmalı)
```

**package.json eklentisi:**
```json
{
  "prisma": {
    "seed": "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts"
  }
}
```

---

## Migration Stratejisi

### Development → Production Akışı

Bu projede development ve production ortamları için aynı Prisma provider kullanılır:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

**Adım 1:** Development ortamında migration oluştur
```bash
npx prisma migrate dev --name init
```

**Adım 2:** Production ortamında migration deploy et
```bash
DATABASE_URL="postgresql://..." npx prisma migrate deploy
```

**Adım 3:** Gerekirse seed çalıştır
```bash
DATABASE_URL="postgresql://..." npx prisma db seed
```

### Dikkat Edilecekler
- Dev ve prod arasında provider değişimi yoktur; fark sadece `DATABASE_URL` değeridir
- `ENUM` tipler PostgreSQL'de native olarak desteklenir
- `Boolean` varsayılan değerleri ortamlarda aynı çalışır
- JSON alanı kullanılmıyor (uyumluluk sorunu olmamalı)

---

## Sorgu Örnekleri

### Ana Sayfa — Son 6 Yayınlanmış Yazı
```typescript
const posts = await prisma.post.findMany({
  where: { status: 'PUBLISHED' },
  orderBy: { createdAt: 'desc' },
  take: 6,
  include: {
    category: { select: { name: true, slug: true, color: true } },
    author: { select: { name: true } }
  }
});
```

### Kategori Sayfası — Sayfalama
```typescript
const [posts, total] = await prisma.$transaction([
  prisma.post.findMany({
    where: { status: 'PUBLISHED', category: { slug: categorySlug } },
    orderBy: { createdAt: 'desc' },
    skip: (page - 1) * 9,
    take: 9,
    include: { category: true, author: { select: { name: true } } }
  }),
  prisma.post.count({
    where: { status: 'PUBLISHED', category: { slug: categorySlug } }
  })
]);
```

### Video Listesi — Aktif Videolar (Doktor+Admin)
```typescript
const videos = await prisma.video.findMany({
  where: { isActive: true },
  orderBy: { broadcastDate: 'desc' }
});
```

### Admin — Kullanıcı Rol Güncelleme
```typescript
await prisma.user.update({
  where: { id: userId },
  data: { role: 'DOCTOR' }
});
```

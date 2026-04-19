# Cerebrovita Blog - Mimari Dokümantasyonu

> Proje: `blog.cerebrovita.com`  
> Son güncelleme: 20 Nisan 2026 (Faz 2.1 — Rol sistemi + Admin panel başlangıcı)

## 1. Mevcut Mimari Durum

Proje `Next.js 14 App Router` üstünde çalışan bir içerik ve üyelik platformu haline geldi. Public frontend, gerçek Neon veritabanı, FAZE 2 auth akışları ve admin doktor kodu yönetim paneli aktif durumda. Video arşivi yönetimi ve tam kapsamlı admin CRUD henüz tamamlanmadı.

Ana teknoloji seti:

- `Next.js 14`
- `React 18`
- `TypeScript`
- `Tailwind CSS v3`
- `Prisma 5`
- `NextAuth.js v4`
- `PostgreSQL / Neon`
- `Next/Image`
- `bcryptjs`
- `Zod`
- `Resend`
- `@upstash/redis`

## 2. Uygulama Katmanları

### App Router

Aktif route'lar:

- `/`
- `/blog`
- `/blog/[slug]`
- `/kategori/[slug]`
- `/hakkimizda`
- `/iletisim`
- `/videolar`
- `/giris`
- `/kayit`
- `/profil`
- `/email-dogrula`
- `/dogrulama-gonder`
- `/sifremi-unuttum`
- `/sifre-sifirla`
- `/admin` (→ redirect)
- `/admin/kodlar` (ADMIN rolü zorunlu)
- `/api/auth/[...nextauth]`

### Layout Katmanı

Ana layout bileşenleri:

- `Header`
- `MobileMenu`
- `CategoriesDropdown`
- `Footer`
- `Container`
- `Breadcrumb`

Header davranışı:

- Sticky üst navigasyon
- Gerçek logo: `public/image_540.webp`
- Desktop nav + mobile drawer
- Session varsa kullanıcı menüsü
- Session yoksa giriş/kayıt CTA

### Public İçerik Katmanı

Ana public bileşenler:

- `HeroSlider`
- `FeaturedSection`
- `LatestPosts`
- `CategoryStrip`
- `VideoTeaser`
- `PostCard`
- `PostContent`
- `RelatedPosts`
- `Pagination`
- `ParallaxHero`
- `ReadingProgressBar`

### Auth Katmanı

Yeni auth yüzeyleri:

- `RegisterForm`
- `SignInForm`
- `ForgotPasswordForm`
- `ResetPasswordForm`
- `ProfileDetailsForm`
- `ChangePasswordForm`
- `ResendVerificationForm`
- `UserMenu`

### Admin Katmanı

- `src/app/admin/layout.tsx` — ADMIN rolü dışındaki kullanıcıları `/profil`'e yönlendirir
- `src/app/admin/kodlar/page.tsx` — Doktor kodu listeleme ve üretme (server component)
- `src/app/admin/kodlar/GenerateCodesForm.tsx` — Kod üretme formu (client component)
- `src/lib/admin-actions.ts` — `generateDoctorAccessCodeAction`, `deactivateDoctorAccessCodeAction`

## 3. Veri Akışı

### Public İçerik Akışı

```text
Route Server Component
  -> src/lib/content.ts
  -> Prisma query denenir
  -> Veri varsa DB sonucu döner
  -> Veri yoksa fallback mock veri döner
  -> Sayfa render edilir
```

### Auth Akışı

```text
Register form
  -> Zod validation (erişim kodu zorunlu)
  -> Rate limit (kayıt + erişim kodu)
  -> Erişim kodu kontrolü:
       - ADMIN_ACCESS_CODE eşleşirse → Role.ADMIN (DB sorgusu yok)
       - DB'de geçerli DoctorAccessCode varsa → Role.DOCTOR + kodu tüket
       - Geçersiz kod → kayıt reddedilir (MEMBER rolü artık atanmaz)
  -> bcrypt hash
  -> Prisma user create (transaction içinde)
  -> Verification token create
  -> Resend mail gönderimi

Verify link
  -> token hash compare
  -> user.emailVerifiedAt update
  -> token consumedAt update

Login form
  -> NextAuth CredentialsProvider
  -> Rate limit
  -> user lookup
  -> isApproved + emailVerifiedAt check
  -> bcrypt compare
  -> JWT session oluştur
```

## 4. Content Helper Katmanı

Dosya: `src/lib/content.ts`

Ana helper'lar:

- `getCategories`
- `getPublishedPosts`
- `getFeaturedPosts`
- `getLatestPosts`
- `getPostBySlug`
- `getRelatedPosts`
- `getPostsByCategory`

Fallback kaynağı:

- `src/lib/mock-content.ts`

Strateji:

- DB doluysa gerçek Prisma verisi kullanılır.
- DB boşsa fallback mock veri döner.
- Seed ile mock veri aynı editoryal setten beslendiği için iki akış uyumludur.

## 5. Veritabanı ve Prisma

Veritabanı: `PostgreSQL / Neon Free`

Prisma client kararı:

- `prisma`: post sorgularında soft-delete filtreli default client
- `prismaAdmin`: extension'sız bypass client

Client kullanım kuralı:

- Public frontend: `prisma`
- Auth / user yönetimi: `prismaAdmin`
- Arşiv / restore / hard delete: `prismaAdmin`

### Aktif modeller

- `User`
- `Category`
- `Post`
- `Video`
- `AuditLog`
- `VerificationToken`
- `PasswordResetToken`
- `DoctorAccessCode`

### User modeli ekleri

- `emailVerifiedAt`
- `pendingEmail`

### VerificationToken

Amaç:

- İlk hesap doğrulaması
- E-posta değişikliği doğrulaması

Tip alanı:

- `EMAIL_VERIFY`
- `EMAIL_CHANGE`

Alanlar:

- `tokenHash`
- `targetEmail`
- `expiresAt`
- `consumedAt`

### PasswordResetToken

Alanlar:

- `tokenHash`
- `expiresAt`
- `consumedAt`

### DoctorAccessCode

Alanlar:

- `codeHash`
- `isActive`
- `expiresAt`
- `createdById`
- `usedById`
- `usedAt`

Kurallar:

- Kod plaintext tutulmaz.
- Kod `7 haneli` olmalıdır.
- Kod tek kullanımlıktır.
- Kayıt sırasında valid ise aynı transaction içinde kullanıcıya bağlanır ve tüketilir.

### Migration durumu

Aktif migration'lar:

- `prisma/migrations/0001_init/migration.sql`
- `prisma/migrations/20260420_faze2_auth/migration.sql`

Son doğrulama:

- Migration Neon DB'ye uygulandı.
- Seed tekrar çalıştırıldı.
- Admin hesabı doğrulanmış hale getirildi.

## 6. Auth Mimarisi

Kullanılan paket: `NextAuth.js v4`

Session stratejisi:

- `JWT`

Login şartları:

- kullanıcı bulunmalı
- `isApproved === true`
- `emailVerifiedAt` dolu olmalı
- parola doğrulanmalı

### Register davranışı

- Kayıt için 7 haneli **erişim kodu zorunludur** (`doctorAccessCode` alanı required)
- Kod `ADMIN_ACCESS_CODE` ile eşleşirse kullanıcı `ADMIN` olur (env: `ADMIN_ACCESS_CODE`, varsayılan: `0101010`)
- Kod DB'deki geçerli `DoctorAccessCode` kaydıyla eşleşirse kullanıcı `DOCTOR` olur
- Geçersiz / tüketilmiş / süresi dolmuş kod → kayıt reddedilir
- `MEMBER` rolü yeni kayıtlarda artık atanmaz (Prisma enum'da hâlâ mevcut, eski kayıtlar için korunuyor)
- Kayıt sonrası otomatik login yok
- Önce e-posta doğrulama gerekiyor

### E-posta değişikliği davranışı

- Profil ekranında e-posta güncellenebilir
- Yeni adres doğrudan ana `email` alanına yazılmaz
- Önce `pendingEmail` alanına alınır
- Yeni doğrulama maili gönderilir
- Doğrulanınca `email` alanı değiştirilir

### Şifre sıfırlama davranışı

- `/sifremi-unuttum` üzerinden token üretilir
- Mail gönderilir
- `/sifre-sifirla` üzerinden yeni parola alınır
- Token tek kullanımlıktır

## 7. Güvenlik Kararları

Aktif güvenlik kararları:

- `bcryptjs` ile hashleme
- Zod ile form validasyonu
- NextAuth JWT session
- Prisma soft delete extension
- YouTube ID guard
- `next/image` domain kısıtı
- `isomorphic-dompurify` sanitization
- Auth rate-limit helper
- Token hashleme (`sha256`)

### Rate limit

Dosya: `src/lib/rate-limit.ts`

Çalışma şekli:

- Upstash env varsa gerçek Redis üstünden çalışır
- Env yoksa local geliştirmeyi kırmamak için geçici local store fallback kullanır

Korunan yüzeyler:

- `login` — 10 / 15 dakika / (IP + e-posta)
- `register` — 6 / saat / IP
- `access-code` — 5 / 15 dakika / (IP + e-posta) — hem admin hem doktor kodu
- `forgot-password` — 5 / saat / (IP + e-posta)
- `change-password` — 10 / 15 dakika / (IP + kullanıcı ID)
- `resend-verify` — 3 / saat / (IP + e-posta)

### Mail

Dosya: `src/lib/email.ts`

Çalışma şekli:

- `RESEND_API_KEY` varsa gerçek mail gönderir
- Env yoksa local debug için console fallback kullanır

## 8. Performans ve Cache

Public sayfa standardı:

```ts
export const revalidate = 60;
```

Kararlar:

- Public liste ve içerik sayfalarında ISR kullanılır
- Auth ve kullanıcıya özel sayfalarda server-rendered dinamik akış kullanılır
- Mutation sonrası ilgili route'lar `revalidatePath` ile yenilenir

## 9. Tipografi ve Görsel Kararlar

Mevcut durum:

- `src/app/layout.tsx` içinde `Montserrat`
- `latin` + `latin-ext`
- UTF-8 normalize edilmiş kaynak dosyalar

Teknik not:

- Terminalde görülen bozuk karakterler shell encoding kaynaklı olabilir
- Kaynak dosyalar UTF-8 olduğundan uygulama içinde Türkçe metinler korunur

## 10. Image Optimization

Kararlar:

- Tüm ana görseller `next/image`
- Header logosu local public asset
- Remote kaynaklar yalnızca izinli domainlerden

Aktif remote kaynaklar:

- Unsplash
- YouTube thumbnails
- Cloudinary
- İkas CDN

## 11. SEO

Aktif SEO parçaları:

- Root metadata
- Blog detail metadata
- Canonical URL
- JSON-LD `Article`

Açık kalan SEO işleri:

- `Organization` schema
- `WebSite` schema
- Sitemap
- Robots
- Daha zengin kategori metadata

## 12. Sonraki Öncelikler

1. ~~Gerçek Upstash env tanımları~~ ✅ Vercel'e eklendi
2. ~~Gerçek Resend env tanımları~~ ✅ Vercel'e eklendi
3. ~~Admin paneli doktor kodu üretim yüzeyi~~ ✅ `/admin/kodlar` aktif
4. Admin paneli tam CRUD (yazı, video, kategori, kullanıcı)
5. Video arşivi erişim modeli
6. Sitemap, robots, SEO şema tamamlaması

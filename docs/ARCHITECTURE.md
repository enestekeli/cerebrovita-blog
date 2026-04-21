# Cerebrovita Blog - Mimari Dokümantasyonu

> Proje: `blog.cerebrovita.com`  
> Son güncelleme: 21 Nisan 2026 (rev 2)

## 1. Mevcut Mimari Durum

Proje `Next.js 14 App Router` üstünde çalışan bir içerik ve üyelik platformu haline geldi. Public frontend, gerçek Neon veritabanı, FAZE 2 auth akışları, video arşivi ve admin tarafının ilk kapsamlı yüzeyleri repo içinde mevcut.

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

Repo içinde görülen aktif route yüzeyleri:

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
- `/admin`
- `/admin/kodlar`
- `/admin/kullanicilar/erisim-kodlari`
- `/admin/yazilar`
- `/admin/yazilar/yeni`
- `/admin/yazilar/[id]/duzenle`
- `/admin/kategoriler`
- `/admin/videolar`
- `/admin/kullanicilar`
- `/admin/audit`
- `/api/auth/[...nextauth]`
- `/api/health`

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

Auth yüzeyleri:

- `RegisterForm`
- `SignInForm`
- `ForgotPasswordForm`
- `ResetPasswordForm`
- `ProfileDetailsForm`
- `ChangePasswordForm`
- `ResendVerificationForm`
- `UserMenu`

Production davranışı:

- Vercel production ortamında `UPSTASH_*`, `RESEND_*` ve güçlü `ADMIN_ACCESS_CODE` zorunludur.
- Bu env'lerden biri eksikse uygulama fail-fast durur; local geliştirme fallback'leri yalnızca production dışı ortamda çalışır.

### Video Katmanı

Video yüzeyleri:

- `src/app/videolar/page.tsx`
- `src/components/videos/VideoListClient.tsx`
- `src/components/videos/VideoModal.tsx`
- `src/lib/videos.ts`

Davranış:

- Guest kullanıcı CTA görür
- Giriş yapmış yetkisiz kullanıcı senaryosu artık yoktur
- `DOCTOR` ve `ADMIN` kullanıcı video arşivine erişir

### Admin Katmanı

Repo içinde bulunan admin yüzeyleri:

- `src/app/admin/layout.tsx`
- `src/app/admin/page.tsx`
- `src/app/admin/kodlar/page.tsx`
- `src/app/admin/yazilar/*`
- `src/app/admin/kategoriler/page.tsx`
- `src/app/admin/videolar/page.tsx`
- `src/app/admin/kullanicilar/page.tsx`
- `src/app/admin/kullanicilar/erisim-kodlari/page.tsx`
- `src/app/admin/audit/page.tsx`

İlgili action katmanları:

- `src/lib/admin-actions.ts`
- `src/lib/admin-posts-actions.ts`
- `src/lib/admin-categories-actions.ts`
- `src/lib/admin-videos-actions.ts`
- `src/lib/admin-users-actions.ts`

Durum:

- Admin dashboard gerçek sayaçlar ve son aktivitelerle çalışır.
- Yazılar için arşiv, geri yükleme ve kalıcı silme akışı aktiftir.
- Kategori, video, kullanıcı ve erişim kodu mutasyonları audit log üretir.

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
  -> Zod validation
  -> Rate limit
  -> Erişim kodu kontrolü
  -> bcrypt hash
  -> Prisma user create
  -> Verification token create
  -> Mail gönderimi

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

### Video Akışı

```text
/videolar
  -> getServerSession(authOptions)
  -> rol kontrolü
  -> getVideos / getVideoCategories
  -> client-side arama / filtre / modal
```

### Admin Akışı

```text
/admin/*
  -> getServerSession(authOptions)
  -> ADMIN guard
  -> ilgili Prisma sorguları / server action'lar
  -> mutation sonrası revalidatePath
```

```text
/admin/kullanicilar/erisim-kodlari
  -> tek tuşla rastgele 7 haneli plain kod üretilir
  -> DB'ye yalnızca hash yazılır
  -> doktor kayıt ekranı bu kodu doğrular
  -> kod kullanıldığında usedById / usedAt ile tüketilir
```

```text
/api/health
  -> Prisma bağlantısı `SELECT 1` ile doğrulanır
  -> app status + env mode + db status JSON olarak döner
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

## 5. Video Helper Katmanı

İlgili dosyalar:

- `src/lib/videos.ts`
- `src/lib/video-actions.ts`
- `src/lib/mock-content.ts`

Durum:

- Video arşivi aktif.
- Veri katmanı hâlâ mock ağırlıklı.
- Admin video CRUD yüzeyleri repo içinde mevcut.

## 6. Veritabanı ve Prisma

Veritabanı: `PostgreSQL / Neon`

Prisma client kararı:

- `prisma`: post sorgularında soft-delete filtreli default client
- `prismaAdmin`: extension'sız bypass client

Client kullanım kuralı:

- Public frontend: `prisma`
- Auth / admin / user yönetimi: `prismaAdmin`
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

### PasswordResetToken

Amaç:

- Şifre sıfırlama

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
- Kayıt sırasında valid ise transaction içinde kullanıcıya bağlanır ve tüketilir.
- Plain kod yalnızca admin üretim ekranında bir kez gösterilir.

### Migration durumu

Aktif migration'lar:

- `prisma/migrations/0001_init/migration.sql`
- `prisma/migrations/20260420_faze2_auth/migration.sql`
- `prisma/migrations/20260420_remove_member_role/migration.sql`
- `prisma/migrations/20260420_add_video_views/migration.sql`

### Operasyon script'leri

- `npm run users:clear`: kullanıcılar, token'lar, audit log'lar ve doktor erişim kodlarını temizler
- `npm run prisma:seed`: temiz admin hesabı ve içerik seed'ini yeniden kurar
- `npm run smoke:production`: canlı URL üzerinde temel public ve korumalı route kontrollerini yapar

20 Nisan 2026 itibarıyla kullanıcı verisi temizlenmiş ve yeniden seed edilmiştir:

- `1 ADMIN`
- `0 DOCTOR`
- `0 aktif erişim kodu`

21 Nisan 2026 itibarıyla Faz 4 doğrulaması:

- Local `lint` ve `build` başarılı
- Strict production env rollout tamamlandı
- Yeni production deploy başarılı geçti
- `npm run smoke:production` production URL üzerinde başarılı geçti

## 7. Auth Mimarisi

Kullanılan paket: `NextAuth.js v4`

Session stratejisi:

- `JWT`

Login şartları:

- kullanıcı bulunmalı
- `isApproved === true`
- `emailVerifiedAt` dolu olmalı
- parola doğrulanmalı

### Register davranışı

- Kayıt için erişim kodu zorunlu
- Kod `ADMIN_ACCESS_CODE` ile eşleşirse kullanıcı `ADMIN` olur
- Kod geçerli `DoctorAccessCode` ile eşleşirse kullanıcı `DOCTOR` olur
- Geçersiz / tüketilmiş / süresi dolmuş kod kayıt reddeder
- Kayıt sonrası otomatik login yok
- Önce e-posta doğrulama gerekiyor

Not:

- Aktif rol modeli yalnızca `ADMIN` ve `DOCTOR` olarak çalışır.
- Kayıt akışında erişim kodu zorunlu olduğu için kodsuz genel üyelik yoktur.

### E-posta değişikliği davranışı

- Profil ekranında e-posta güncellenebilir
- Yeni adres önce `pendingEmail` alanına alınır
- Yeni doğrulama maili gönderilir
- Doğrulanınca `email` alanı değiştirilir

### Şifre sıfırlama davranışı

- `/sifremi-unuttum` üzerinden token üretilir
- Mail gönderilir
- `/sifre-sifirla` üzerinden yeni parola alınır
- Token tek kullanımlıktır

## 8. Güvenlik Kararları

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
- `callbackUrl` için relatif path doğrulaması

### Rate limit

Dosya: `src/lib/rate-limit.ts`

Çalışma şekli:

- Upstash env varsa gerçek Redis üstünden çalışır
- Env yoksa local geliştirmeyi kırmamak için local store fallback kullanır

Korunan yüzeyler:

- `login`
- `register`
- `access-code`
- `forgot-password`
- `change-password`
- `resend-verify`

### Mail

Dosya: `src/lib/email.ts`

Çalışma şekli:

- `RESEND_API_KEY` varsa gerçek mail gönderir
- Env yoksa local debug için console fallback kullanır

## 9. Performans ve Cache

Public içerik standardı:

```ts
export const revalidate = 60;
```

Kararlar:

- Public liste ve içerik sayfalarında ISR kullanılır
- Auth ve kullanıcıya özel sayfalarda server-rendered dinamik akış kullanılır
- Mutation sonrası ilgili route'lar `revalidatePath` ile yenilenir

Video notu:

- `/videolar` sayfası dinamik davranır ve role göre içerik üretir

## 10. Tipografi ve Görsel Kararlar

Mevcut durum:

- `src/app/layout.tsx` içinde `Montserrat`
- `latin` + `latin-ext`
- UTF-8 normalize edilmiş kaynak dosyalar

Teknik not:

- Terminalde görülen bozuk karakterler shell encoding kaynaklı olabilir
- Kaynak dosyalar UTF-8 olduğundan uygulama içinde Türkçe metinler korunur

## 11. Image Optimization

Kararlar:

- Tüm ana görseller `next/image`
- Header logosu local public asset
- Remote kaynaklar yalnızca izinli domainlerden

Aktif remote kaynaklar:

- Unsplash
- YouTube thumbnails
- Cloudinary
- İkas CDN

## 12. SEO

Aktif SEO parçaları:

- Root metadata
- Blog detail metadata
- Canonical URL
- JSON-LD `Article`
- JSON-LD `Organization`
- JSON-LD `WebSite`
- `robots.txt`
- `sitemap.xml`

Açık kalan SEO işleri:

- Open Graph görsellerinin standardizasyonu
- Daha zengin kategori metadata

## 13. Production Notu

Kod tabanı production env ve dış servis entegrasyonlarını destekliyor. Bu turda canlı `robots.txt`, `sitemap.xml` ve `/api/health` doğrulandı; production alias `https://cerebrovita-blog-hazel.vercel.app` üstünde erişilebilir. Custom domain tarafı ise hâlâ ayrıca kapanmalıdır.

Lighthouse son ölçümü:

- Performance: `94`
- Accessibility: `92`
- Best Practices: `100`
- SEO: `100`
- LCP: `2.9s`
- CLS: `0`

## 14. Sonraki Öncelikler

1. Admin yüzeylerinin QA ve UX rafinesi
2. Video verisini admin akışıyla daha gerçek hale getirme
3. Custom domain ve DNS kapanışı
4. Open Graph görsel standardizasyonu
5. Son görsel rafine turu

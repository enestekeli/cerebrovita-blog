# Cerebrovita Blog

Production-ready Next.js 14 blog projesi. Cerebrovita markasına ait sağlık içerikleri için tasarlanmıştır.

---

## Tech Stack

| Katman | Teknoloji |
|--------|-----------|
| Framework | Next.js 14 (App Router) |
| Stil | Tailwind CSS v3 + `@tailwindcss/typography` |
| ORM | Prisma + PostgreSQL (Neon.tech) |
| Auth | NextAuth.js v4 (Credentials + JWT) |
| Email | Resend (console fallback geliştirmede) |
| Rate Limiting | Upstash Redis (in-memory fallback geliştirmede) |
| Sanitasyon | isomorphic-dompurify (`"use client"` ile browser-side render) |
| Font | Plus Jakarta Sans (body) + Outfit (başlıklar) |
| İkonlar | lucide-react |
| Animasyon | Tailwind keyframes (ken-burns, fade-in-up) |
| Deploy | Vercel |

---

## Geliştirme Ortamı

### Gereksinimler
- Node.js 18+
- PostgreSQL (Neon.tech ücretsiz tier veya lokal Docker)
- `.env.local` dosyası (aşağıya bak)

### Kurulum

```bash
npm install
```

### Ortam Değişkenleri

`.env.local` dosyası oluştur (`.env.example` şablonundan kopyala):

```env
# Zorunlu
DATABASE_URL="postgresql://user:pass@host/dbname?sslmode=require"
NEXTAUTH_SECRET="rastgele-gizli-anahtar-en-az-32-karakter"
NEXTAUTH_URL="http://localhost:3000"

# Opsiyonel — email gönderimi (yoksa console'a log basar)
RESEND_API_KEY=""
RESEND_FROM_EMAIL="Cerebrovita <onboarding@resend.dev>"

# Opsiyonel — rate limiting (yoksa in-memory fallback kullanılır)
UPSTASH_REDIS_REST_URL=""
UPSTASH_REDIS_REST_TOKEN=""

# Seed için
SEED_ADMIN_EMAIL="admin@cerebrovita.com"
SEED_ADMIN_PASSWORD="GüçlüŞifre123"
SEED_DOCTOR_ACCESS_CODE=""
```

> **Not:** Startup'ta `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL` yoksa uygulama hata fırlatır (`src/lib/env.ts`).

### Geliştirme Sunucusu

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) adresinde açılır.

### Build (Production)

```bash
npm run build
```

> **Not:** Build scripti `dotenv -e .env.local -- prisma generate && next build` çalıştırır.  
> `dotenv-cli` paketi lokal build'lerin `.env.local`'i okumasını sağlar.  
> Vercel build'lerinde env değişkenleri Vercel Dashboard'dan okunur, `dotenv-cli` devreye girmez.

---

## Proje Yapısı

```
src/
├── app/                        # Next.js App Router sayfaları
│   ├── layout.tsx              # Root layout (font, metadata)
│   ├── page.tsx                # Ana sayfa
│   ├── blog/[slug]/page.tsx    # Blog yazısı detay
│   ├── blog/page.tsx           # Blog listesi
│   ├── kategori/[slug]/page.tsx
│   ├── videolar/page.tsx
│   ├── hakkimizda/page.tsx
│   ├── iletisim/page.tsx
│   ├── giris/page.tsx          # Giriş
│   ├── kayit/page.tsx          # Kayıt (zorunlu erişim kodu)
│   ├── email-dogrula/page.tsx  # E-posta doğrulama (token)
│   ├── dogrulama-gonder/page.tsx # Doğrulama maili yeniden gönder
│   ├── sifremi-unuttum/page.tsx# Şifre sıfırlama isteği
│   ├── sifre-sifirla/page.tsx  # Şifre sıfırlama (token)
│   ├── profil/page.tsx         # Kullanıcı profili (korumalı)
│   ├── admin/layout.tsx        # Admin-only guard (ADMIN rolü zorunlu)
│   ├── admin/page.tsx          # /admin/kodlar'a redirect
│   ├── admin/kodlar/page.tsx   # Doktor kodu yönetimi
│   └── api/auth/[...nextauth]/ # NextAuth API handler
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Glass-effect sticky header (server)
│   │   ├── CategoriesDropdown.tsx  # Kategori dropdown (client)
│   │   ├── MobileMenu.tsx      # Mobil menü (client)
│   │   ├── Footer.tsx
│   │   └── Container.tsx
│   ├── auth/
│   │   ├── SignInForm.tsx       # Giriş formu (client)
│   │   ├── RegisterForm.tsx     # Kayıt formu (client)
│   │   ├── ForgotPasswordForm.tsx
│   │   ├── ResetPasswordForm.tsx
│   │   ├── ProfileDetailsForm.tsx
│   │   ├── ChangePasswordForm.tsx
│   │   ├── ResendVerificationForm.tsx # Doğrulama maili yeniden gönderme
│   │   ├── UserMenu.tsx        # Kullanıcı dropdown (client)
│   │   ├── AuthField.tsx       # Form input + hata bileşeni
│   │   └── AuthSubmitButton.tsx
│   ├── home/
│   │   ├── HeroSlider.tsx      # Ken-burns animasyonlu slider
│   │   ├── FeaturedSection.tsx # 2+3 asimetrik grid
│   │   ├── LatestPosts.tsx     # Yatay accordion (client)
│   │   ├── CategoryStrip.tsx
│   │   └── VideoTeaser.tsx
│   └── blog/
│       ├── PostContent.tsx     # DOMPurify sanitize + Tailwind prose
│       ├── PostCard.tsx
│       ├── RelatedPosts.tsx
│       ├── Pagination.tsx
│       ├── ReadingProgressBar.tsx
│       └── ParallaxHero.tsx
├── lib/
│   ├── auth.ts                 # NextAuth config (Credentials provider)
│   ├── auth-actions.ts         # Server Actions (register, login, vb.)
│   ├── auth-service.ts         # Auth iş mantığı
│   ├── auth-tokens.ts          # Token üretimi ve hash
│   ├── admin-actions.ts        # Admin Server Actions (kod üretme)
│   ├── rate-limit.ts           # Upstash Redis / in-memory rate limiting
│   ├── email.ts                # Resend / console log email
│   ├── env.ts                  # Startup env doğrulama + adminAccessCode
│   ├── validations.ts          # Zod şemaları
│   ├── content.ts              # Veri sorgulama
│   ├── mock-content.ts         # Mock veri
│   ├── prisma.ts               # Prisma client (soft-delete extension)
│   ├── utils.ts
│   └── youtube.ts
├── middleware.ts               # /profil, /admin route koruması
└── types/
    └── next-auth.d.ts          # NextAuth type extensions (role)
```

---

## Mock Veri

DB bağlantısı olmadan geliştirmek için `src/lib/mock-content.ts` kullanılır.

### Mevcut Mock Kategoriler

| ID | Ad | Slug | Renk |
|----|----|------|------|
| 1 | Bilişsel Destek | `bilissel-destek` | `#0D9488` |
| 2 | Beslenme & Diyet | `beslenme-diyet` | `#2E7D5E` |
| 3 | Vitamin & Mineral | `vitamin-mineral` | `#B45309` |

### Mock Yazılar (ID Aralığı)

| Aralık | Kategori |
|--------|----------|
| 100–104 | Bilişsel Destek (5 yazı) |
| 105–109 | Beslenme & Diyet (5 yazı) |
| 110–114 | Vitamin & Mineral (5 yazı) |

### Öne Çıkan Yazılar (Editor Seçimi)

`getMockFeaturedPosts()` sabit bir kürasyon döndürür: `[105, 111, 110, 100, 113]`  
Bu, farklı kategorilerden dengeli bir seçim sağlar.

---

## Deployment (Vercel)

### Vercel Hesap & Proje Bilgisi

- **Vercel Hesap:** `tekelienesmalik-2415`
- **Proje adı:** `cerebrovita-blog`
- **Production URL:** `https://cerebrovita-blog-hazel.vercel.app`

### İlk Deploy (CLI)

```bash
vercel login
vercel --prod --scope tekelienesmalik-2415 --yes --project cerebrovita-blog
```

### Sonraki Deploy'lar

```bash
vercel --prod
```

### Vercel Ortam Değişkenleri

Vercel Dashboard → Project Settings → Environment Variables:

```
DATABASE_URL          = postgresql://...
NEXTAUTH_SECRET       = ...
NEXTAUTH_URL          = https://cerebrovita-blog-hazel.vercel.app
RESEND_API_KEY        = re_...
RESEND_FROM_EMAIL     = Cerebrovita <onboarding@resend.dev>
UPSTASH_REDIS_REST_URL   = https://...
UPSTASH_REDIS_REST_TOKEN = ...
ADMIN_ACCESS_CODE     = 0101010   # (veya farklı bir 7 haneli kod)
```

---

## Auth Akışı

```
Kayıt Ol → E-posta Doğrulama → Giriş Yap → Profil
              ↓ /email-dogrula?token=...
              ↓ Token tüketilir, emailVerifiedAt set edilir

Şifremi Unuttum → E-posta Gönderilir → /sifre-sifirla?token=...
                    ↓ Token tüketilir, yeni şifre set edilir
```

**Rate Limiting kuralları:**
- Giriş: 10 deneme / 15 dakika / (IP + e-posta)
- Kayıt: 6 deneme / saat / IP
- Erişim kodu: 5 deneme / 15 dakika / (IP + e-posta)
- Şifre sıfırlama: 5 istek / saat / (IP + e-posta)
- Şifre değiştirme: 10 deneme / 15 dakika / (IP + kullanıcı ID)
- Doğrulama maili yeniden gönderme: 3 istek / saat / (IP + e-posta)

**Rol sistemi (yalnızca 2 rol):**

| Kod | Rol |
|-----|-----|
| `ADMIN_ACCESS_CODE` env değeri (varsayılan: `0101010`) | `ADMIN` |
| DB'deki geçerli `DoctorAccessCode` kaydı | `DOCTOR` |

Kayıt sırasında 7 haneli erişim kodu **zorunludur**. Geçersiz kod → kayıt reddedilir.  
`MEMBER` rolü yeni kayıtlarda artık atanmaz.

Admin kodları admin panelinden üretilir: `/admin/kodlar`  
Her kod üretildiğinde plain metin **yalnızca bir kez** gösterilir; DB'de SHA-256 karması saklanır.

---

## Bilinen Kısıtlamalar & Kararlar

### DOMPurify — Client Component Çözümü

`isomorphic-dompurify` → `jsdom` → `html-encoding-sniffer` → `@exodus/bytes` (ESM-only) zinciri  
Vercel serverless ortamında `jsdom` çalışmaz ve `ERR_REQUIRE_ESM` hatasına yol açar.

**Çözüm:** `PostContent.tsx` bileşeni `"use client"` direktifi ile client component yapıldı.  
Böylece DOMPurify browser ortamında çalışır, `jsdom` bağımlılığına gerek kalmaz.

```tsx
// src/components/blog/PostContent.tsx
"use client";
import DOMPurify from "isomorphic-dompurify";
```

`next.config.mjs`'de herhangi bir `serverExternalPackages` tanımına gerek yoktur.

### Slug Kuralı — ASCII Zorunluluğu

URL slug'ları mutlaka ASCII karakterler içermelidir. Türkçe harfler (ı, ş, ğ, ü, ö, ç) 400/500 hatasına yol açar.

**Yanlış:** `aralıklı-oruc-metabolik-saglik`  
**Doğru:** `aralikli-oruc-metabolik-saglik`

Bu kural mock-content.ts'deki tüm slug'lara uygulanmıştır.

### Prisma Generate (Build)

Vercel üzerinde build esnasında `prisma generate` çalıştırılmalıdır.  
`package.json` build scripti: `"build": "prisma generate && next build"`

---

## Geliştirme Notları

- `src/lib/content.ts` — `USE_MOCK` sabiti `true` ise mock veri kullanılır, `false` ise Prisma DB'den veri çeker
- Kategori dropdown'ı CSS hover ile çalışmaz (fare gap'i sorunu); `CategoriesDropdown.tsx` client component olarak click toggle kullanır
- `LatestPosts.tsx` — desktop'ta `transition-[flex]` ile yatay genişleme animasyonu kullanır; mobil'de grid liste gösterilir

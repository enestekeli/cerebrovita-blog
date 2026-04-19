# Cerebrovita Blog - Roadmap

> Proje: `blog.cerebrovita.com`  
> Referans yön: Cerebrovita marka dili + Nobel benzeri içerik mimarisi  
> Stack: `Next.js 14`, `TypeScript`, `Tailwind CSS`, `Prisma`, `NextAuth.js v4`, `PostgreSQL/Neon`, `Vercel`  
> Son güncelleme: 20 Nisan 2026

## Genel Durum

Proje artık plan seviyesini geçti. Public frontend, gerçek Neon veritabanı ve seed içerikleri çalışıyor. FAZE 2 ile birlikte üyelik ve auth altyapısı da gerçek akışa geçti.

Şu anda aktif durumda olan ana katmanlar:

- Public frontend
- Neon veritabanı (production)
- Prisma migration ve seed akışı
- Credentials tabanlı NextAuth girişi
- Kayıt, e-posta doğrulama, şifre sıfırlama ve profil yönetimi
- Header kullanıcı menüsü
- Resend transactional email (production aktif)
- Upstash Redis rate limiting (production aktif)
- Admin doktor kodu yönetim paneli (`/admin/kodlar`)
- Vercel production deployment (`cerebrovita-blog-hazel.vercel.app`)

Not:

- `Upstash Redis` ve `Resend` Vercel env'lerine eklendi — production'da gerçek servisler kullanılıyor.
- Local geliştirmede env yoksa in-memory rate limit ve console mail fallback devreye giriyor.

## Faz Özeti

| Faz | Başlık | Durum | Not |
| --- | --- | --- | --- |
| FAZE 0 | Planlama ve altyapı | Tamamlandı | Neon bağlantısı, migration ve seed uygulandı |
| FAZE 1 | Public frontend | Tamamlandı | Ana public sayfalar aktif |
| FAZE 1.1 | İçerik ve UI rafine | Büyük ölçüde tamamlandı | Logo, tipografi, mock içerik ve blog detay iyileştirmeleri eklendi |
| FAZE 2 | Üyelik ve auth | Tamamlandı | Kayıt, giriş, doğrulama, profil, şifre ve güvenlik akışları aktif |
| FAZE 2.1 | Güvenlik + Rol sistemi | Tamamlandı | Erişim kodu zorunlu, 2 rol (ADMIN/DOCTOR), admin panel başlangıcı |
| FAZE 3 | Admin paneli | Kısmen Tamamlandı | Doktor kodu yönetimi aktif; CRUD ekranları devam ediyor |
| FAZE 4 | Deploy ve production | Tamamlandı | Vercel canlıda, env'ler tanımlı, production aktif |

## FAZE 0 - Planlama ve Altyapı

Durum: Tamamlandı.

Tamamlananlar:

- Next.js 14 App Router iskeleti kuruldu.
- TypeScript, Tailwind CSS v3, ESLint ve PostCSS yapılandırıldı.
- Prisma schema, client ve seed akışı kuruldu.
- `src/lib/prisma.ts` içinde soft delete extension ve `prismaAdmin` bypass yapısı kuruldu.
- `src/lib/youtube.ts` içinde YouTube ID guard mantığı eklendi.
- `next.config.mjs` içinde image `remotePatterns` tanımlandı.
- İlk migration üretildi ve Neon veritabanına uygulandı.
- Veritabanı temiz reset sonrası yeniden seed edildi.
- Son temiz DB durumu:
  - `users`: 1
  - `categories`: 3
  - `posts`: 15
- `npm run lint` ve `npm run build` temiz geçti.

## FAZE 1 - Public Frontend

Durum: Tamamlandı.

Aktif route'lar:

- `/`
- `/blog`
- `/blog/[slug]`
- `/kategori/[slug]`
- `/hakkimizda`
- `/iletisim`
- `/videolar`

Uygulanan ana bileşenler:

- `Header`
- `MobileMenu`
- `CategoriesDropdown`
- `Footer`
- `Container`
- `Breadcrumb`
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

Teknik kararlar:

- Public sayfalarda `revalidate = 60`
- Prisma-first query helper yaklaşımı
- DB yoksa fallback içerik desteği
- Blog detail sayfasında canonical + JSON-LD
- Görsellerde `next/image`
- Header logosu: `public/image_540.webp`

## FAZE 1.1 - İçerik, Tipografi ve Görsel Rafine

Durum: Büyük ölçüde tamamlandı.

Tamamlananlar:

- Logo header ve mobil menüye yerleştirildi.
- Ana font canlı site ile hizalanarak `Montserrat` yapıldı.
- `latin-ext` subset aktif edildi.
- Blog detay sayfasına hero, meta bar ve progress bar eklendi.
- İçerik sanitizasyonu `isomorphic-dompurify` ile aktif hale getirildi.
- Mock içerik havuzu seed kaynağı ile birleştirildi.
- Kaynak dosyalar UTF-8 olarak normalize edildi.

Açık kalanlar:

- İkinci tur görsel rafine hâlâ gerekli.

## FAZE 2 - Üyelik ve Auth

Durum: Tamamlandı.

Tamamlananlar:

- `/kayit` gerçek kayıt formuna çevrildi.
- `/giris` gerçek giriş formuna çevrildi.
- `/sifremi-unuttum` eklendi.
- `/sifre-sifirla` eklendi.
- `/email-dogrula` eklendi.
- `/profil` eklendi.
- NextAuth credentials flow uçtan uca bağlandı.
- `bcryptjs` ile parola hashleme aktif.
- Zod tabanlı auth validasyonları eklendi.
- Header kullanıcı menüsü gerçek oturum durumuna bağlandı.
- Mobil menü session-aware hale getirildi.
- Şifre değiştirme akışı eklendi.
- E-posta değişikliği için pending email + yeniden doğrulama akışı eklendi.
- Doktor kayıtları için `7 haneli tek kullanımlık kod` modeli eklendi.
- Doktor kodu hashlenmiş olarak `doctor_access_codes` tablosunda tutuluyor.
- E-posta doğrulama token modeli eklendi.
- Şifre sıfırlama token modeli eklendi.
- Auth migration üretildi ve Neon veritabanına uygulandı.
- Seed admin hesabı doğrulanmış hale getirildi.
- Resend transactional email production'da aktif edildi.
- Upstash Redis rate limiting production'da aktif edildi.
- Open redirect güvenlik açığı kapatıldı (`callbackUrl` validasyonu).
- `changePassword` rate limit eklendi.
- Doğrulama maili yeniden gönderme akışı eklendi (`/dogrulama-gonder`).

Yeni aktif route'lar:

- `/giris`
- `/kayit`
- `/profil`
- `/email-dogrula`
- `/dogrulama-gonder`
- `/sifremi-unuttum`
- `/sifre-sifirla`

Veri modeli ekleri:

- `users.email_verified_at`
- `users.pending_email`
- `verification_tokens`
- `password_reset_tokens`
- `doctor_access_codes`

## FAZE 2.1 - Güvenlik ve Rol Sistemi

Durum: Tamamlandı.

Tamamlananlar:

- Kayıt kodu zorunlu hale getirildi (`doctorAccessCode` required).
- İki rol sistemi uygulandı: `ADMIN` ve `DOCTOR` (yeni kayıtlarda `MEMBER` artık atanmaz).
- Admin kodu (`ADMIN_ACCESS_CODE` env, varsayılan: `0101010`) → `ADMIN` rolü.
- Geçerli `DoctorAccessCode` → `DOCTOR` rolü + kodu tüket.
- `registerUser()` işlevi transaction içinde roller ayrıştırılacak şekilde yeniden yazıldı.
- Kayıt formu güncellendi: "Doktor Kodu (Opsiyonel)" → "Erişim Kodu" (zorunlu).
- `ADMIN_ACCESS_CODE` `env.ts`'e eklendi (env yoksa `0101010` fallback).
- Admin layout guard oluşturuldu (`src/app/admin/layout.tsx`).
- DOMPurify ESM sorunu çözüldü: `PostContent.tsx` `"use client"` direktifi ile client component yapıldı.

Yeni aktif route'lar:

- `/admin` (redirect)
- `/admin/kodlar`

## FAZE 3 - Admin Paneli

Durum: Kısmen Tamamlandı.

Tamamlananlar:

- Admin-only route guard → `src/app/admin/layout.tsx` (ADMIN dışı roller `/profil`'e yönlendirilir)
- Doktor kodu üretim ekranı → `/admin/kodlar`
  - 1-20 arası toplu kod üretme
  - Plain kod yalnızca üretim anında gösterilir (DB'de hash saklanır)
  - Kod geçmişi tablosu (durum, oluşturan, kullanan bilgileri)
- `generateDoctorAccessCodeAction` ve `deactivateDoctorAccessCodeAction` server action'ları

Devam Eden / Bekleyen:

- Admin dashboard (istatistik kartları)
- Yazı CRUD
- Kategori CRUD
- Video CRUD
- Kullanıcı yönetimi ve rol değiştirme
- Audit log görüntüleme
- Soft delete arşiv ekranı
- Mutation sonrası `revalidatePath`

## FAZE 4 - Deploy ve Production

Durum: Tamamlandı (temel deploy).

Tamamlananlar:

- Vercel proje bağlantısı kuruldu.
- Production env tanımları yapıldı (`DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`).
- `prisma generate && next build` Vercel build komutuna bağlandı.
- Neon DB production'a migration uygulandı.
- `NEXTAUTH_URL` production URL'sine güncellendi.
- Production URL: `https://cerebrovita-blog-hazel.vercel.app`

Bekleyen:

- `blog.cerebrovita.com` DNS/CNAME kurulumu
- Sitemap ve robots.txt
- Lighthouse / Core Web Vitals kontrolü

## Güncel Riskler

| Risk | Etki | Durum | Çözüm |
| --- | --- | --- | --- |
| ~~Upstash env henüz yok~~ | Orta | ✅ Çözüldü | Vercel env'e eklendi |
| ~~Resend env henüz yok~~ | Orta | ✅ Çözüldü | Vercel env'e eklendi |
| ~~Admin ekranı henüz yok~~ | Orta | ⚠️ Kısmen | `/admin/kodlar` aktif; CRUD ekranları bekliyor |
| ~~DOMPurify ESM crash~~ | Yüksek | ✅ Çözüldü | `PostContent.tsx` `"use client"` yapıldı |
| ~~NEXTAUTH_URL localhost~~ | Yüksek | ✅ Çözüldü | Production URL'ye güncellendi |
| ~~DATABASE_URL yanlış (Vercel)~~ | Yüksek | ✅ Çözüldü | Neon URL Vercel'e doğru eklendi |
| Admin CRUD ekranları yok | Orta | Açık | FAZE 3 devam ediyor |
| Görsel rafine ikinci tur istiyor | Düşük-Orta | Açık | UI iterasyonu yapılmalı |
| Windows `.next` cache problemi | Düşük | Tekrarlayabilir | `.next` temizlenip dev server yeniden başlatılmalı |
| `ADMIN_ACCESS_CODE` env tanımsızsa | Düşük | Açık | Varsayılan `0101010` — production'da özel bir değer ile override edilmeli |

## Son Doğrulama

Son başarılı kontroller:

- `npm run lint` — temiz
- `npx tsc --noEmit` — temiz
- `vercel --prod` — başarılı
- Production URL erişilebilir: `https://cerebrovita-blog-hazel.vercel.app`

Son DB durumu (production - Neon):

- Kullanıcılar sıfırlandı (temiz başlangıç)
- 5 kategori (seed)
- Blog yazıları (seed)
- Doktor erişim kodları: Admin panelinden üretilir

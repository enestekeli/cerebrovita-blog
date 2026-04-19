# Cerebrovita Blog - Proje Yönetim Planı

> Metodoloji: Sprint bazlı geliştirme  
> Sprint süresi: 3-5 gün  
> Son güncelleme: 20 Nisan 2026

## Proje Özeti

| Alan | Detay |
| --- | --- |
| Proje adı | Cerebrovita Blog |
| Domain | `blog.cerebrovita.com` |
| Tip | Blog, üyelik, doktorlara özel video arşivi |
| Stack | `Next.js 14`, `TypeScript`, `Tailwind`, `Prisma`, `NextAuth.js v4` |
| Veritabanı | `PostgreSQL / Neon` |
| Deploy | `Vercel` |
| Mevcut aşama | FAZE 0 tamamlandı, FAZE 1 tamamlandı, FAZE 1.1 büyük ölçüde tamamlandı, FAZE 2 uygulandı |

## Sprint 0 - Ortam ve Altyapı

Hedef: Çalışan Next.js uygulama iskeleti, gerçek DB bağlantısı ve temel auth/Prisma altyapısı.

| Görev | Durum | Not |
| --- | --- | --- |
| Next.js 14 App Router kurulumu | Tamamlandı | Proje kökte çalışıyor |
| TypeScript kurulumu | Tamamlandı | Build içinde type kontrolü var |
| Tailwind v3 kurulumu | Tamamlandı | Marka CSS değişkenleri aktif |
| Prisma schema | Tamamlandı | Temel modeller kurulu |
| Prisma client | Tamamlandı | `src/lib/prisma.ts` |
| Soft delete extension | Tamamlandı | `prisma` default, `prismaAdmin` bypass |
| NextAuth v4 altyapısı | Tamamlandı | Credentials provider temel yapısı hazır |
| Middleware iskeleti | Tamamlandı | Korumalı route hazırlığı var |
| Env validasyonu | Tamamlandı | `src/lib/env.ts` |
| YouTube URL guard | Tamamlandı | Invalid ID reject davranışı var |
| Image remotePatterns | Tamamlandı | `next.config.mjs` |
| İlk migration | Tamamlandı | `0001_init` |
| Neon bağlantısı | Tamamlandı | Gerçek Neon Free DB ile doğrulandı |
| Seed | Tamamlandı | Gerçek DB üzerinde çalıştı |
| Lint/build doğrulaması | Tamamlandı | Güncel durumda geçiyor |

Kapanış çıktısı:

- 1 admin kullanıcı
- 3 kategori
- 15 yazı

## Sprint 1 - Public Frontend

Hedef: Kullanıcının gezebildiği ve içerik okuyabildiği public site.

| Görev | Durum | Not |
| --- | --- | --- |
| Global layout | Tamamlandı | Header, main, footer |
| Header | Tamamlandı | Sticky, logo, nav |
| Mobile menu | Tamamlandı | Drawer yaklaşımı |
| Category dropdown | Tamamlandı | Prisma kategori verisi |
| Footer | Tamamlandı | Çok kolonlu yapı |
| Breadcrumb | Tamamlandı | Blog ve kategori sayfaları |
| Homepage | Tamamlandı | Hero, featured, latest, category strip, video teaser |
| `/blog` | Tamamlandı | Liste ve pagination |
| `/blog/[slug]` | Tamamlandı | Detail, metadata, JSON-LD |
| `/kategori/[slug]` | Tamamlandı | Kategori listesi |
| `/hakkimizda` | Tamamlandı | Statik sayfa |
| `/iletisim` | Tamamlandı | Backend'siz form UI |
| `/videolar` | Tamamlandı | Placeholder public sayfa |
| Responsive kontrol | Kısmen | Temel yapı var, ikinci UI turu açık |

## Sprint 1.1 - İçerik ve Görsel Rafine

Hedef: Boş ve yapay görünen ilk public halden çıkıp daha markalı, daha dolu ve daha okunabilir bir yüzey oluşturmak.

| Görev | Durum | Not |
| --- | --- | --- |
| Gerçek logo entegrasyonu | Tamamlandı | `public/image_540.webp` |
| Font güncellemesi | Tamamlandı | `Montserrat` |
| Türkçe subset | Tamamlandı | `latin-ext` |
| UTF-8 normalizasyonu | Tamamlandı | Kaynak dosyalar normalize edildi |
| Mock blog içerikleri | Tamamlandı | Seed kaynağı ile birleşti |
| Mock kategori yapısı | Tamamlandı | 3 ana kategori |
| Blog detail hero | Tamamlandı | `ParallaxHero` |
| Reading progress | Tamamlandı | `ReadingProgressBar` |
| İçerik sanitizasyonu | Tamamlandı | `isomorphic-dompurify` |
| Görsel rafine ikinci tur | Açık | Daha editorial tasarım gerekiyor |

## Sprint 2 - Üyelik ve Auth

Hedef: Kullanıcıların kayıt olduğu, giriş yaptığı, hesap doğruladığı ve profilini yönettiği sistem.

| Görev | Durum | Not |
| --- | --- | --- |
| `/kayit` gerçek form | Tamamlandı | Zod + bcrypt + Prisma |
| `/giris` gerçek form | Tamamlandı | NextAuth credentials |
| Register flow | Tamamlandı | E-posta doğrulama zorunlu |
| Login flow | Tamamlandı | `emailVerifiedAt` ve `isApproved` kontrolü var |
| Header kullanıcı menüsü | Tamamlandı | Desktop dropdown + mobil menu |
| `/profil` | Tamamlandı | Profil + güvenlik ekranı |
| Şifre değiştirme | Tamamlandı | Profil içinde ayrı form |
| Şifremi unuttum | Tamamlandı | `/sifremi-unuttum` |
| Şifre sıfırlama | Tamamlandı | `/sifre-sifirla` |
| E-posta doğrulama | Tamamlandı | `/email-dogrula` |
| E-posta değişikliği | Tamamlandı | `pendingEmail` + yeniden doğrulama |
| Doktor erişim kodu modeli | Tamamlandı | Hashlenmiş, tek kullanımlık |
| Doktor koduyla kayıt | Tamamlandı | Geçerli kodla `DOCTOR` rolü |
| Upstash rate-limit helper | Tamamlandı | Env yoksa local fallback ile |
| Resend helper | Tamamlandı | Env girildiğinde gerçek mail gönderir |
| Auth migration | Tamamlandı | `20260420_faze2_auth` |

Sprint 2 notları:

- Doktor kodu plaintext tutulmuyor.
- Seed tarafında opsiyonel `SEED_DOCTOR_ACCESS_CODE` desteği var.
- Upstash ve Resend için gerçek production env henüz girilmedi.

## Sprint 3 - Video Arşivi
+
+Hedef: Doktor ve admin rolündeki kullanıcıların arşivlenmiş yayınlara erişmesi.
+
+| Görev | Durum | Not |
+| --- | --- | --- |
+| `/videolar` gerçek liste | Tamamlandı | Rol bazlı, arama ve filtreleme var |
+| Rol bazlı erişim | Tamamlandı | Guest / Member / Doctor ayrımı |
+| Kilitli CTA | Tamamlandı | Üyelik ve doktorluk teşvik mesajları |
+| Video card sistemi | Tamamlandı | Thumbnail, konuşmacı, tarih, kategori |
+| YouTube embed modal | Tamamlandı | `youtube-nocookie.com` |
+| Video arama | Tamamlandı | Başlık + konuşmacı + açıklama |
+
+Sprint 3 notları:
+
+- Video verileri `mockVideos` üzerinden besleniyor.
+- Sadece `DOCTOR` ve `ADMIN` rolleri videoları izleyebilir.
+
+## Sprint 4 - Admin Paneli
+
+Hedef: Adminin yazı, kategori, kullanıcı, doktor kodu ve video yönetebilmesi.
+
| Görev | Durum | Not |
| --- | --- | --- |
| Admin layout | Bekliyor | Sidebar/topbar |
| Dashboard | Bekliyor | İstatistik kartları |
| Yazı CRUD | Bekliyor | Rich editor + mutation flow |
| Kategori CRUD | Bekliyor | Renk ve slug yönetimi |
| Video CRUD | Bekliyor | YouTube ID parse |
| Kullanıcı yönetimi | Bekliyor | Rol değiştirme |
| Doktor kodu üretimi | Bekliyor | Admin paneli üzerinden |
| Soft delete arşivi | Bekliyor | `prismaAdmin` burada kullanılacak |
| Audit log | Bekliyor | Admin aksiyonları |

## Sprint 5 - Production

Hedef: Canlı siteyi production ortamında çalıştırmak.

| Görev | Durum | Not |
| --- | --- | --- |
| Vercel import | Bekliyor | Repo temizlenince |
| Production env tanımları | Bekliyor | Neon, NextAuth, Upstash, Resend |
| Production migrate | Bekliyor | `prisma migrate deploy` |
| Production seed stratejisi | Bekliyor | Admin ve doktor kodu politikası netleşecek |
| DNS/CNAME | Bekliyor | `blog.cerebrovita.com` |
| Sitemap/robots | Bekliyor | SEO fazı |
| Lighthouse | Bekliyor | Performans kontrolü |

## Güncel Teknik Borçlar

- Gerçek Upstash env henüz girilmedi.
- Gerçek Resend env henüz girilmedi.
- Admin paneli ve doktor kodu üretim ekranı henüz yok.
- Video arşivi FAZE 3 öncesi placeholder durumda.
- Görsel rafine için ikinci tur tasarım işi açık.

## Definition of Done

Bir iş tamamlandı sayılmadan önce:

- `npm run lint` geçmeli.
- `npm run build` geçmeli.
- İlgili route mobil ve desktop genişlikte kontrol edilmeli.
- Türkçe metinler uygulama içinde bozulmadan görünmeli.
- DB bağlıyken gerçek Prisma verisi kullanılmalı.
- HTML içerik yalnızca sanitize edilmiş halde render edilmeli.

# Cerebrovita Blog - Roadmap

> Proje: `blog.cerebrovita.com`  
> Referans yön: Cerebrovita marka dili + Nobel benzeri içerik mimarisi  
> Stack: `Next.js 14`, `TypeScript`, `Tailwind CSS`, `Prisma`, `NextAuth.js v4`, `PostgreSQL/Neon`, `Vercel`  
> Son güncelleme: 21 Nisan 2026 (rev 4)

## Genel Durum

Proje production-ready seviyeye ulaştı. Public frontend, gerçek Neon veritabanı, üyelik/auth akışları, admin paneli ve güvenlik sertleştirmeleri tamamlandı. Faz 5 tarafında SEO kapanışı uygulandı; custom domain geçişi hâlâ DNS tarafında bekliyor.

Repo içinden doğrulanabilen aktif alanlar:

- Public frontend (tek-bar header, Montserrat/latin-ext, mock içerik)
- Neon veritabanı + Prisma migration/seed akışı
- Credentials tabanlı NextAuth girişi (type-safe session callback)
- Kayıt, e-posta doğrulama, şifre sıfırlama ve profil yönetimi
- Header kullanıcı menüsü (tek-bar, session-aware)
- Admin route guard
- Admin doktor kodu yönetimi
- Video arşivi için rol bazlı erişim (DOCTOR | ADMIN zorunlu)
- Admin yazı, kategori, video, kullanıcı ve audit route yüzeyleri
- Kullanıcı verisini temizleyip seed ile yeniden kurma akışı
- Audit log: admin dashboard'da canlı son aktiviteler

Operasyonel not:

- `Upstash Redis` ve `Resend` entegrasyon kodu mevcut.
- Production env ve Vercel deploy bilgileri kullanıcı tarafından güncellendi; bu repo içinden ayrıca yeniden doğrulanmadı.
- Local geliştirmede env eksikse rate-limit için local fallback ve mail için console fallback çalışır.

## Faz Özeti

| Faz | Başlık | Durum | Not |
| --- | --- | --- | --- |
| FAZE 0 | Planlama ve altyapı | Tamamlandı | Neon bağlantısı, migration ve seed uygulandı |
| FAZE 1 | Public frontend | Tamamlandı | Ana public sayfalar aktif |
| FAZE 1.1 | İçerik ve UI rafine | Tamamlandı | Mock içerik, Türkçe karakter fix, tek-bar header ve hero kart düzenlemeleri eklendi |
| FAZE 2 | Üyelik ve auth | Tamamlandı | Kayıt, giriş, doğrulama, profil ve güvenlik akışları aktif |
| FAZE 2.1 | Rol sistemi ve güvenlik sertleştirmesi | Tamamlandı | Erişim kodu mantığı, admin guard, callback güvenliği ve ek rate-limitler aktif |
| FAZE 3 | Admin paneli | Tamamlandı | Dashboard, doktor kodları, yazı arşivi, kategori, video, kullanıcı ve audit yüzeyleri çalışır durumda |
| FAZE 4 | Deploy ve production hazırlığı | Tamamlandı | Strict production env, Vercel logs, health check, smoke test ve production deploy doğrulandı |
| FAZE 5 | Domain, SEO ve son production kapanışları | Kısmen Tamamlandı | Sitemap, robots, structured data ve Lighthouse tamam; custom domain ve son DNS kapanışı açık |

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
- Auth migration üretildi ve uygulandı.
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

Durum: Tamamlandı.

Tamamlananlar:

- Logo header ve mobil menüye yerleştirildi.
- Ana font canlı site ile hizalanarak `Montserrat` yapıldı.
- `latin-ext` subset aktif edildi.
- `tailwind.config.ts` içindeki `--font-inter` referansı `--font-sans` olarak düzeltildi; Türkçe karakterler artık Montserrat'tan render ediliyor.
- Blog detay sayfasına hero, meta bar ve progress bar eklendi.
- İçerik sanitizasyonu `isomorphic-dompurify` ile aktif hale getirildi.
- Mock içerik havuzu `src/lib/mock-content.ts` içinde ayrı tutuldu (seed.ts'den bağımsız).
- cerebrovita.com/blog referans içeriğinden 5 makale mock verisi olarak eklendi: Kıril Yağı, Safran, Balık Yağı & Omega-3, Fosfatidilserin, Sitikolin.
- Görseller `cdn.myikas.com` CDN'inden alınacak şekilde güncellendi; `next.config.mjs` remotePatterns ve `validations.ts` allowedImageDomains eklendi.
- Header iki-çubuklu yapıdan tek `h-14` çubuğa dönüştürüldü; tüm nav öğeleri `inline-flex items-center leading-none` ile hizalandı.
- `PostCard` bileşenine `featured` prop varyantı eklendi (overlay + gradient).
- `FeaturedSection` hero kartı sabit `h-[400px]` yüksekliğe getirildi; `items-stretch` kaldırıldı.
- Kaynak dosyalar UTF-8 olarak normalize edildi.

## FAZE 2 - Üyelik ve Auth

Durum: Tamamlandı.

Tamamlananlar:

- `/kayit` gerçek kayıt formuna çevrildi.
- `/giris` gerçek giriş formuna çevrildi.
- `/sifremi-unuttum` eklendi.
- `/sifre-sifirla` eklendi.
- `/email-dogrula` eklendi.
- `/dogrulama-gonder` eklendi.
- `/profil` eklendi.
- NextAuth credentials flow uçtan uca bağlandı.
- `bcryptjs` ile parola hashleme aktif.
- Zod tabanlı auth validasyonları eklendi.
- Header kullanıcı menüsü gerçek oturum durumuna bağlandı.
- Mobil menü session-aware hale getirildi.
- Şifre değiştirme akışı eklendi.
- E-posta değişikliği için `pendingEmail` + yeniden doğrulama akışı eklendi.
- Doktor kayıtları için `7 haneli tek kullanımlık kod` modeli eklendi.
- E-posta doğrulama ve şifre sıfırlama token modelleri eklendi.
- `callbackUrl` güvenliği sıkılaştırıldı.
- `change-password` ve `resend-verify` rate-limitleri eklendi.

## FAZE 2.1 - Rol Sistemi ve Güvenlik Sertleştirmesi

Durum: Tamamlandı.

Tamamlananlar:

- Kayıt için erişim kodu zorunlu hale getirildi.
- Admin kayıt kodu desteği eklendi: `ADMIN_ACCESS_CODE`
- Geçerli doktor kodu ile `DOCTOR`, admin kodu ile `ADMIN` rolü atanıyor.
- Geçersiz / tüketilmiş / süresi dolmuş kodlarda kayıt reddediliyor.
- Admin layout guard eklendi.
- Video arşivi erişimi role göre ayrıldı.

Not:

- Rol sistemi iki tipe indirildi: `ADMIN` ve `DOCTOR`.
- Erişim kodu zorunlu olduğu için kodsuz genel üyelik akışı yok.

Güvenlik düzeltmeleri (bu turda uygulandı):

- `auth.ts` session callback: `token.role` artık `as import("@prisma/client").Role` ile type-safe cast ediliyor; önceki `=== "ADMIN" ? "ADMIN" : "DOCTOR"` fallback mantığı kaldırıldı.
- `/videolar/page.tsx` rol kontrolü: Yalnızca `user` varlığı değil, `user.role === "DOCTOR" || user.role === "ADMIN"` kontrolü yapılıyor. Giriş yapmış ama yetkisiz kullanıcılar için ayrı CTA eklendi.
- Admin dashboard audit log: `prismaAdmin.auditLog.findMany` zaten bağlıydı; düzeltme gerekli değildi.

## FAZE 3 - Admin Paneli

Durum: Tamamlandı.

Repo içinde mevcut admin yüzeyleri:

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

Tamamlananlar:

- Admin-only route guard
- Admin navigation
- Doktor kodu üretim ve pasifleştirme action'ları
- Doktor erişim kodları kullanıcı yönetimi içine taşındı: `/admin/kullanicilar/erisim-kodlari`
- Eski `/admin/kodlar` adresi yeni erişim kodu sayfasına yönleniyor
- Admin panelinde tek tuşla rastgele, tek kullanımlık 7 haneli doktor kodu üretimi aktif
- Aktif erişim kodları panelden devre dışı bırakılabiliyor
- Yazı yönetimi için route ve form yapısı
- Yazı arşivi ve geri yükleme akışı aktif
- Kategori yönetimi için route ve action yapısı
- Video yönetimi için route ve action yapısı
- Kullanıcı yönetimi için route ve action yapısı
- Audit görüntüleme route'u
- Dashboard gerçek sayaçlar ve son aktivitelerle çalışıyor
- Mutation sonrası `revalidatePath` kullanımı çeşitli admin action'larda mevcut
- Kullanıcı verisi temizlenip seed ile yeniden kuruldu; mevcut temel durum `1 admin / 0 doktor / 0 aktif erişim kodu`
- Admin mutation'larının audit log kapsaması genişletildi

Açık kalanlar:
- Son production smoke test ile canlı doğrulama

## FAZE 4 - Deploy ve Production Hazırlığı

Durum: Tamamlandı.

Repo içinden doğrulanabilen tamamlananlar:

- Production env kullanan yapı hazır
- Strict production env kontrolü eklendi
- `GET /api/health` endpoint'i eklendi
- Otomatik smoke test scripti eklendi: `npm run smoke:production`
- `NEXTAUTH_URL`, `NEXTAUTH_SECRET` ve `DATABASE_URL` odaklı startup yapısı hazır
- Build akışı production derlemesini geçiyor
- `ADMIN_ACCESS_CODE` production ortamına eklendi
- `UPSTASH_REDIS_REST_URL` ve `UPSTASH_REDIS_REST_TOKEN` production ortamına eklendi
- Vercel logs üzerinden deploy/build hata takibi kullanılacak

Bu turda doğrulananlar:

- Vercel deploy aktif
- Yeni production deploy başarılı geçti
- Alias tekrar `https://cerebrovita-blog-hazel.vercel.app` üstüne oturdu
- `/api/health` production'da `200` döndü
- Otomatik smoke test production üzerinde temiz geçti

Açık kalanlar:
- Production manuel uçtan uca auth doğrulaması

## FAZE 5 - Domain, SEO ve Son Production Kapanışları

Durum: Kısmen tamamlandı.

Kapsam:

- `blog.cerebrovita.com` DNS/CNAME kurulumu
- Sitemap üretimi
- `robots.txt`
- `Organization` schema
- `WebSite` schema
- Open Graph görsellerinin standardizasyonu
- Lighthouse / Core Web Vitals kontrolü
- Son mobil/desktop QA turu

Bu turda tamamlananlar:

- `src/app/sitemap.ts` ile canlı `sitemap.xml` üretimi eklendi.
- `src/app/robots.ts` ile canlı `robots.txt` üretimi eklendi.
- Root layout seviyesinde `Organization` ve `WebSite` JSON-LD eklendi.
- Public route metadata'larına canonical ve Open Graph URL standardizasyonu eklendi.
- Blog detail `Article` schema publisher ve `mainEntityOfPage` alanlarıyla genişletildi.
- Production `NEXTAUTH_URL` değeri artık kod tarafında `trim()` ile normalize ediliyor; sitemap ve robots URL satır kırılması sorunu kapatıldı.
- Production deploy tekrar alındı ve `robots.txt`, `sitemap.xml`, `/api/health` canlıda doğrulandı.
- Lighthouse raporu alındı. Son ölçüm:
  - Performance: `94`
  - Accessibility: `92`
  - Best Practices: `100`
  - SEO: `100`
  - LCP: `2.9s`
  - CLS: `0`

Açık kalanlar:

- Vercel projesinde henüz custom domain tanımlı değil; `npx vercel domains ls` çıktısı boş dönüyor.
- `blog.cerebrovita.com` için DNS / CNAME yönlendirmesi tamamlanmalı.
- Open Graph görselleri için tek tip paylaşım görseli üretimi hâlâ açık.

## Güncel Riskler

| Risk | Etki | Durum | Çözüm |
| --- | --- | --- | --- |
| Doküman ve kod durumu zaman zaman ayrışabiliyor | Orta | Kapatıldı | ROADMAP rev 2 ile eşitlendi |
| Admin yüzeyleri var ama henüz tam kapanmış değil | Orta | Açık | FAZE 3 QA ve UX rafinesi yapılmalı |
| Production auth akışları manuel olarak uçtan uca test edilmedi | Düşük-Orta | Açık | Admin ve doktor hesaplarıyla canlı oturum testi yapılmalı |
| Görsel rafine ikinci tur istiyor | Düşük-Orta | Açık | UI iterasyonu yapılmalı |
| Windows `.next` cache problemi | Düşük | Tekrarlayabilir | `.next` temizlenip dev server yeniden başlatılmalı |
| `ADMIN_ACCESS_CODE` env tanımsızsa fallback kullanılıyor | Düşük | Kapatıldı | Production'a özel değer eklendi |
| Session callback'te `token.role` MEMBER içerirse patlıyordu | Düşük | Kapatıldı | Type-safe cast ile düzeltildi |
| `/videolar` MEMBER rolü görüntüleyebiliyordu | Orta | Kapatıldı | Rol kontrolü sıkılaştırıldı |

## Son Doğrulama

Son repo içi doğrulanmış kontroller:

- `npm run lint`
- `npm run build`
- `npm run smoke:production`
- Faz 1.1 UI düzeltmeleri: tek-bar header, Türkçe karakter fix, mock içerik, hero kart yüksekliği
- Güvenlik: session callback type-safety, video erişim rol kontrolü
- Faz 4: strict env, health endpoint, production deploy, otomatik smoke test

Son veri modeli durumu:

- Auth token tabloları aktif
- Doctor access code modeli aktif
- Video modeli aktif
- Admin route yüzeyleri repo içinde mevcut

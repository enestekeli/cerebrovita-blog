# Cerebrovita Blog - Proje Yönetim Planı

> Metodoloji: Sprint bazlı geliştirme  
> Sprint süresi: 3-5 gün  
> Son güncelleme: 21 Nisan 2026 (rev 2)

## Proje Özeti

| Alan | Detay |
| --- | --- |
| Proje adı | Cerebrovita Blog |
| Domain | `blog.cerebrovita.com` |
| Tip | Blog, üyelik, doktorlara özel video arşivi |
| Stack | `Next.js 14`, `TypeScript`, `Tailwind`, `Prisma`, `NextAuth.js v4` |
| Veritabanı | `PostgreSQL / Neon` |
| Deploy | `Vercel` |
| Mevcut aşama | FAZE 0-4 tamamlandı, FAZE 5 kısmen tamamlandı |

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
| Auth migration | Tamamlandı | `20260420_faze2_auth` |
| Neon bağlantısı | Tamamlandı | Gerçek DB ile çalışıyor |
| Seed | Tamamlandı | Gerçek DB üzerinde çalıştı |
| Lint/build doğrulaması | Tamamlandı | Güncel durumda geçiyor |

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
| Doğrulama maili yeniden gönderme | Tamamlandı | `/dogrulama-gonder` |
| E-posta değişikliği | Tamamlandı | `pendingEmail` + yeniden doğrulama |
| Doktor erişim kodu modeli | Tamamlandı | Hashlenmiş, tek kullanımlık |
| Admin kayıt kodu desteği | Tamamlandı | `ADMIN_ACCESS_CODE` |
| Upstash rate-limit helper | Tamamlandı | Env yoksa local fallback |
| Resend helper | Tamamlandı | Env yoksa console fallback |

Sprint 2 notları:

- Doktor kodu plaintext tutulmuyor.
- Aktif rol modeli `ADMIN` ve `DOCTOR` ile sınırlı.
- Yeni kayıt akışı erişim kodu zorunluluğuna alınmış durumda.

## Sprint 3 - Video Arşivi

Hedef: Doktor ve admin rolündeki kullanıcıların arşivlenmiş yayınlara erişmesi.

| Görev | Durum | Not |
| --- | --- | --- |
| `/videolar` gerçek liste | Tamamlandı | Rol bazlı, arama ve filtreleme var |
| Rol bazlı erişim | Tamamlandı | Guest / Doctor / Admin ayrımı var |
| Kilitli CTA | Tamamlandı | Guest için erişim çağrısı, yetkili kullanıcılar için arşiv görünümü |
| Video card sistemi | Tamamlandı | Thumbnail, konuşmacı, tarih, kategori |
| YouTube embed modal | Tamamlandı | `youtube-nocookie.com` kullanılıyor |
| Video arama | Tamamlandı | Başlık + konuşmacı + açıklama |
| Veri kaynağı | Kısmen | Şu an `mockVideos`, daha sonra gerçek admin akışıyla beslenecek |

## Sprint 4 - Admin Paneli

Hedef: Adminin yazı, kategori, kullanıcı, doktor kodu, video ve audit akışlarını yönetebilmesi.

| Görev | Durum | Not |
| --- | --- | --- |
| Admin layout | Tamamlandı | Route guard + admin nav var |
| Dashboard | Tamamlandı | Gerçek sayaçlar ve son aktiviteler bağlı |
| Doktor kodu üretimi | Tamamlandı | `/admin/kodlar` |
| Doktor kodu yönetim ekranı | Tamamlandı | `/admin/kullanicilar/erisim-kodlari`, eski `/admin/kodlar` redirect |
| Yazı CRUD | Tamamlandı | Oluşturma, düzenleme, arşivleme, geri yükleme, kalıcı silme |
| Kategori CRUD | Tamamlandı | Oluşturma, düzenleme, silme |
| Video CRUD | Tamamlandı | Oluşturma, düzenleme, görünürlük, silme |
| Kullanıcı yönetimi | Tamamlandı | Rol ve aktiflik yönetimi |
| Audit log | Tamamlandı | Admin işlemleri loglanıyor ve listeleniyor |
| Kullanıcı verisi temizleme scripti | Tamamlandı | `npm run users:clear` |
| Soft delete arşivi | Tamamlandı | Yazılar için arşiv filtresi ve geri yükleme var |
| Son UX/test turu | Tamamlandı | Lint/build ve admin akış kapanışları alındı |

Sprint 4 notları:

- Doktorlar yalnızca admin tarafından üretilen tek kullanımlık erişim koduyla kayıt olur.
- Kod üretimi tek tuşla rastgele `7` haneli değer üretir ve plain kod yalnızca oluşturulduğu anda gösterilir.
- Kullanıcı verisi temizlendikten sonra seed yeniden çalıştırılmış ve sistem tek admin hesapla normalize edilmiştir.
- Dashboard üzerindeki son aktiviteler doğrudan audit log verisinden beslenir.

## Sprint 5 - Production ve Son Kapanışlar

Hedef: Canlı siteyi production ortamında tam kapatmak.

| Görev | Durum | Not |
| --- | --- | --- |
| Production env yapısı | Tamamlandı | Strict env ve production rollout doğrulandı |
| Strict production env validasyonu | Tamamlandı | Upstash/Resend/Admin code production'da zorunlu kılındı |
| Health check endpoint | Tamamlandı | `/api/health` |
| Otomatik smoke test scripti | Tamamlandı | `npm run smoke:production` |
| Vercel deploy | Tamamlandı | Yeni production deploy başarılı |
| Production migrate | Kısmen | Kullanıcı güncellemesine göre uygulanmış, ayrıca teyit edilmedi |
| Production seed stratejisi | Açık | Son policy netleştirilmeli |
| DNS/CNAME | Bekliyor | Vercel tarafında custom domain henüz tanımlı değil |
| Sitemap/robots | Tamamlandı | Canlıda `robots.txt` ve `sitemap.xml` üretiliyor |
| SEO structured data kapanışı | Tamamlandı | `Organization`, `WebSite`, `Article` schema aktif |
| Lighthouse | Tamamlandı | Son ölçüm: Perf `94`, Acc `92`, BP `100`, SEO `100` |
| Final smoke test | Tamamlandı | Public + health canlı doğrulandı; auth/admin manuel tur ayrıca yapılmalı |

Sprint 5 notları:

- Production deploy 21 Nisan 2026'da strict env ile başarıyla alındı.
- Otomatik smoke test production URL üzerinde başarılı geçti.
- Vercel log takibi tercih edildi; Sentry entegrasyonu yapılmadı.
- SEO kapanış turunda `NEXTAUTH_URL` normalize edildi; sitemap ve robots URL kırılması düzeltildi.
- Custom domain için Vercel projesinde domain kaydı hâlâ yapılmadı.

## Güncel Teknik Borçlar

- Doküman ve kod durumu birlikte güncellenmeli; ayrışma riski var.
- Admin yüzeyleri var ama henüz tam kapanmış değil.
- Video verisi hâlâ mock ağırlıklı akıyor.
- Production iddiaları ayrıca canlı ortamda tekrar doğrulanmalı.
- Görsel rafine için ikinci tur tasarım işi açık.

## Definition of Done

Bir iş tamamlandı sayılmadan önce:

- `npm run lint` geçmeli.
- `npm run build` geçmeli.
- İlgili route mobil ve desktop genişlikte kontrol edilmeli.
- Türkçe metinler uygulama içinde bozulmadan görünmeli.
- DB bağlıyken gerçek Prisma verisi kullanılmalı.
- HTML içerik yalnızca sanitize edilmiş halde render edilmeli.

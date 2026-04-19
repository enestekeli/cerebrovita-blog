# 🎨 Cerebrovita Blog — UI TASARIM SPESİFİKASYONU

> **Referans Layout:** nobelyum.com  
> **Renk & Font Kaynağı:** cerebrovita.com (doğrudan siteden extract edildi)  
> **Son Güncelleme:** Nisan 2026

---

## Değişiklik Geçmişi

| Tarih | Değişiklik |
|-------|-----------|
| Nisan 2026 | İlk spesifikasyon (Inter + Playfair Display) |
| Nisan 2026 | **Font değişikliği:** Inter → Plus Jakarta Sans, Playfair Display → Outfit |
| Nisan 2026 | Glass-effect header, CategoriesDropdown client component |
| Nisan 2026 | HeroSlider — ken-burns animasyonu, radial gradient overlay, fade-in-up girişler |
| Nisan 2026 | FeaturedSection — 2+3 asimetrik grid (5 yazı, sol kolon 2 kart) |
| Nisan 2026 | LatestPosts — yatay genişleyen kart accordion (transition-[flex]) |
| Nisan 2026 | Nav link underline animasyonu, cubic-bezier geçişler |
| Nisan 2026 | Faz2 auth form bileşenleri, UserMenu, şifre sıfırlama, e-posta doğrulama |
| Nisan 2026 | **Kayıt formu:** "Doktor Kodu (Opsiyonel)" → "Erişim Kodu" (zorunlu alan) |
| Nisan 2026 | `/dogrulama-gonder` yeni sayfası (ResendVerificationForm) |
| Nisan 2026 | Admin paneli başlangıcı: `/admin/kodlar` sayfası |

---

## 0. Marka Kimliği Kaynağı

Bu spesifikasyon cerebrovita.com sitesinden **doğrudan extract** edilmiştir.

| Element | Cerebrovita.com Değeri | Uygulanan Değer |
|---------|----------------------|----------------|
| **Body font** | Inter, Segoe UI (system-ui fallback) | **Plus Jakarta Sans** (Google Fonts) |
| **Başlık font** | — | **Outfit** (Google Fonts) |
| **Font boyutları** | 13px–18px (hiyerarşik) | Body: 16px, Small: 14px |
| **Font ağırlıkları** | 400 regular, 600 semibold | Başlıklar 700, gövde 400 |
| **Satır aralığı** | 1.6 | Body metin |
| **Ana renk** | `#000000` siyah | Logo, nav, başlıklar |
| **Vurgu rengi** | `#8FCAF1` açık mavi | Buton, badge, ikon accent |
| **Arka plan** | `#FFFEFE` beyaz | Sayfa arka planı |
| **Soft arka plan** | `#F9FBFC` → `#F1F5F9` (Slate-100) | Bölüm arka planları |
| **Border** | `#E0E0E0` | Genel ayırıcı çizgiler |
| **Body metin** | `#444444` | Genel içerik metni |
| **İkincil metin** | `#777777` | Meta, tarih, yazar |

> **Font Kararı:** Projede **Plus Jakarta Sans** body fontu ve **Outfit** başlık fontu kullanılır.
> Her ikisi de Google Fonts üzerinden `next/font/google` ile yüklenir.
> CSS değişkenleri: `--font-sans` (Plus Jakarta Sans), `--font-display` (Outfit)

---

## 1. Renk Paleti

### Ana Renkler

```css
/* Cerebrovita Brand Colors */
--color-primary:       #000000;   /* Siyah — logo, başlıklar, nav */
--color-accent:        #8FCAF1;   /* Açık mavi — vurgu, butonlar, badge */
--color-accent-dark:   #5BADD4;   /* Koyu mavi — hover state */
--color-accent-darker: #3A8FBF;   /* Daha koyu — active state */

/* Arka Planlar */
--color-bg:            #FFFFFF;   /* Ana arka plan */
--color-bg-soft:       #F9FBFC;   /* Bölüm arka planları */
--color-bg-blue:       #EBF5FB;   /* Mavi tonlu soft bg */

/* Yazı */
--color-text:          #1A1A1A;   /* Ana yazı */
--color-text-muted:    #777777;   /* İkincil yazı, meta bilgiler */
--color-text-light:    #AAAAAA;   /* Placeholder, disabled */

/* Sınırlar */
--color-border:        #E0E0E0;   /* Genel border */
--color-border-light:  #F0F0F0;   /* Hafif separator */

/* Durum Renkleri */
--color-success:       #48BB78;   /* Başarı */
--color-error:         #FC8181;   /* Hata */
--color-warning:       #F6AD55;   /* Uyarı */
```

### Tailwind Config Uzantısı

```typescript
// tailwind.config.ts
extend: {
  colors: {
    brand: {
      black:   '#000000',
      blue:    '#8FCAF1',
      'blue-dark':   '#5BADD4',
      'blue-darker': '#3A8FBF',
      'blue-soft':   '#EBF5FB',
    },
    surface: {
      DEFAULT: '#F8FAFC',   // Slate-50 (güncellendi)
      soft:    '#F1F5F9',   // Slate-100 (güncellendi)
    }
  },
  fontFamily: {
    sans:    ['var(--font-sans)', 'system-ui', 'sans-serif'],     // Plus Jakarta Sans
    display: ['var(--font-display)', 'Arial', 'sans-serif'],      // Outfit
  },
  keyframes: {
    'fade-in-up': {
      '0%':   { opacity: '0', transform: 'translateY(20px)' },
      '100%': { opacity: '1', transform: 'translateY(0)' },
    },
    'ken-burns': {
      '0%, 100%': { transform: 'scale(1) translate(0, 0)' },
      '50%':      { transform: 'scale(1.08) translate(-1%, -1%)' },
    },
  },
  animation: {
    'fade-in-up': 'fade-in-up 0.6s cubic-bezier(0.25, 1, 0.5, 1) both',
    'ken-burns':  'ken-burns 12s ease-in-out infinite',
  },
}
```

### Font Yükleme (app/layout.tsx)

```typescript
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

// Body className:
// `${plusJakarta.variable} ${outfit.variable}`
```

---

## 2. Tipografi

| Element | Font | Boyut | Ağırlık | Renk |
|---------|------|-------|---------|------|
| H1 (sayfa başlığı) | **Outfit** | 2.25rem (36px) | 700 | `#1A1A1A` |
| H2 (bölüm başlığı) | **Outfit** | 1.75rem (28px) | 700 | `#1A1A1A` |
| H3 (kart başlığı) | **Outfit** | 1.25rem (20px) | 600 | `#1A1A1A` |
| Body (normal metin) | **Plus Jakarta Sans** | 1rem (16px) | 400 | `#334155` |
| Small (meta, tarih) | **Plus Jakarta Sans** | 0.875rem (14px) | 400 | `#777777` |
| Caption | **Plus Jakarta Sans** | 0.75rem (12px) | 400 | `#AAAAAA` |
| Buton | **Plus Jakarta Sans** | 0.9375rem (15px) | 500 | — |
| Nav link | **Plus Jakarta Sans** | 0.875rem (14px) | 500 | `#1A1A1A` |

> **Tailwind sınıfları:**  
> - Başlık fontu: `font-display` → Outfit  
> - Body fontu: `font-sans` → Plus Jakarta Sans (varsayılan)

---

## 3. Spacing & Grid

```css
/* Sayfa maksimum genişliği */
.container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }

/* Bölüm dikey boşlukları */
.section { padding: 60px 0; }
.section-sm { padding: 40px 0; }

/* Grid sistemleri */
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }

/* Mobil breakpoint'ler */
/* sm: 640px, md: 768px, lg: 1024px, xl: 1280px */
```

---

## 4. Komponent Kütüphanesi

---

### 4.1 Header (Üst Bar)

```
┌──────────────────────────────────────────────────────────────────┐
│  ÜST BAR (bg: white/70 blur, border-bottom: 1px black/5)        │
│  • Canlı Yayınlar  • Blog  • Kategoriler          [Giriş Yap] [Üye Ol] │
├──────────────────────────────────────────────────────────────────┤
│  ANA NAV (glass effect)                                          │
│  [LOGO]    BLOG    KATEGORİLER ▼    VİDEOLAR    HAKKIMIZDA     │
└──────────────────────────────────────────────────────────────────┘
```

**Özellikler:**
- `sticky top-0 z-40` — sayfa scroll edilince yapışık kalır
- **Glass effect:** `bg-white/70 backdrop-blur-lg border-b border-black/5`
- **Nav link underline animasyonu:** hover'da `width: 0 → 100%` alt çizgi geçişi
  - Çizgi: `absolute -bottom-2.5 h-[2px] bg-[var(--color-accent)] transition-all duration-300`
  - Nav link: `group relative inline-flex items-center leading-none`
- **Kategoriler dropdown:** `CategoriesDropdown.tsx` — client component, click toggle
  - Hover tabanlı CSS dropdown KULLANILMAZ (fare gap'i sorunu)
  - `useState(false)` + `useRef` ile dış tıklama algılama
  - Chevron ikonu açıkken 180° döner
- Giriş yapıldığında: `[Giriş Yap]` → `[👤 Ad Soyad ▼]` kullanıcı dropdown menüsü
- Mobil: Logo + hamburger ikonu, drawer slide menü (sağdan)

**Renk:**
- Arka plan: `bg-white/70 backdrop-blur-lg` (cam efekti)
- Alt sınır: `border-b border-black/5`
- Logo: Cerebrovita siyah logo
- Aktif/hover nav link: `var(--color-accent)` altı çizgili
- CTA Buton "Üye Ol": `bg-brand-blue, text-black, hover:bg-brand-blue-dark`

**Dosya:** `src/components/layout/Header.tsx` + `src/components/layout/CategoriesDropdown.tsx`

---

### 4.2 Hero Slider

```
┌──────────────────────────────────────────────────────────────────┐
│  [Görsel — ken-burns animasyonu]                                  │
│  ████████████████████████████████████████████████████████████   │
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░   │
│                                                                  │
│   [Kategori badge]   ← fade-in-up 0ms delay                     │
│   Yazı Başlığı       ← fade-in-up 150ms delay                   │
│   Kısa açıklama...   ← fade-in-up 300ms delay                   │
│   [Oku →]  [Kategori →]  ← fade-in-up 450ms delay               │
│                                                                  │
│   ← Önceki                              Sonraki →               │
│                          ● ○ ○                                   │
└──────────────────────────────────────────────────────────────────┘
```

**Özellikler:**
- **Ken-Burns animasyonu:** `animate-ken-burns` — 12s döngü, scale 1→1.08 + hafif translate
- **Radial gradient overlay:** `bg-[radial-gradient(ellipse_at_left_bottom,rgba(5,10,20,0.85)_0%,...)]`
  - Sol alt köşeden sağ üste doğru kararan gradient (metin okunabilirliği için)
- **Staggered fade-in-up:** Slide değiştiğinde badge, başlık, açıklama, butonlar sırayla belirir
  - `animate-fade-in-up` + `animationDelay` inline style
- Otomatik geçiş: 5 saniye
- 3 slide (content.ts'deki `heroSlides` dizisinden)
- Slide görselleri: `priority` yükleme
- Ok butonları: `bg-white/20 hover:bg-white/40`
- Nokta indikatörler: aktif `bg-brand-blue`, diğerleri `bg-white/50`
- Primary buton: `hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(13,148,136,0.45)]`

**Dosya:** `src/components/home/HeroSlider.tsx`

---

### 4.3 PostCard (Yazı Kartı)

```
┌─────────────────────────────┐
│  [Featured Image — 16:9]    │
│                             │
├─────────────────────────────┤
│  [Kategori Badge]           │
│                             │
│  Yazı Başlığı               │
│  (2 satır, truncate)        │
│                             │
│  Kısa özet... (2 satır)     │
│                             │
│  👤 Yazar  ·  📅 Tarih      │
└─────────────────────────────┘
```

**Özellikler:**
- Hover: kart hafif yukarı kalkar (`hover:-translate-y-1 transition`)
- Hover: görsel hafif zoom (`group-hover:scale-105`)
- Kategori badge: `bg-brand-blue-soft text-brand-blue-dark`
- Başlık: 2 satır sınırı (`line-clamp-2`)
- Özet: 2 satır sınırı (`line-clamp-2`)
- Tüm kart tıklanabilir (NextLink)

---

### 4.4 VideoCard (Video Kartı)

```
┌─────────────────────────────┐
│  [YouTube Thumbnail]        │
│  ────────────── [▶ Oynat]   │
│  (overlay gradient + icon)  │
├─────────────────────────────┤
│  Video Başlığı              │
│                             │
│  👨‍⚕️ Konuşmacı Adı          │
│  📅 Yayın Tarihi            │
│  🏷️ Kategori                │
└─────────────────────────────┘
```

**Özellikler:**
- Hover: thumbnail üzerinde siyah/70 overlay + beyaz play ikonu
- Tıklandığında: `VideoEmbed` modal açılır
- Sadece `doctor` ve `admin` rolü görebilir
- Kilitli icon (`🔒`) member rolünde görünür, tıklanınca "Bu içerik doktor üyelerine özeldir" mesajı

---

### 4.5 VideoEmbed Modal

```
┌──────────────────────────────────────────────────────────────────┐
│  [X Kapat]                                                       │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│      [YouTube iframe — 16:9 responsive]                          │
│      youtube-nocookie.com/embed/VIDEO_ID                        │
│      ?autoplay=1&rel=0                                           │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│  Video Başlığı                                                   │
│  Konuşmacı · Tarih · Kategori                                    │
└──────────────────────────────────────────────────────────────────┘
```

---

### 4.6 Kategori Badge

```
[Beslenme & Diyet]  ← bg: #EBF5FB, text: #3A8FBF, border: #8FCAF1
```

- `rounded-full px-3 py-1 text-xs font-medium`
- Her kategorinin rengi `categories.color`'dan gelir

---

### 4.7 UserMenu (Kullanıcı Dropdown — Faz2)

Header'da oturum açık kullanıcı için gösterilir. Kategoriler dropdown ile aynı click-toggle mantığını kullanır.

```
┌─────────────────────┐
│  [A] Ad Soyad    ▼  │  ← Avatar (baş harf) + isim + chevron
└─────────────────────┘
          ↓ (tıklandığında)
┌─────────────────────────┐
│  Ad Soyad               │
│  MEMBER / DOCTOR / ADMIN│  ← Rol (uppercase)
├─────────────────────────┤
│  Profil                 │  → /profil
│  Admin                  │  → /admin  (sadece ADMIN'e görünür)
│  Çıkış Yap              │  → signOut()
└─────────────────────────┘
```

**Bileşen:** `src/components/auth/UserMenu.tsx` (`"use client"`)  
**Dosya:** Avatar = `name.slice(0,1).toUpperCase()`, baş harf dairesi `bg-[var(--color-bg-soft)]`

---

### 4.8 Auth Form Bileşenleri (Faz2)

**AuthField** — Standart form input:
```
Label
┌─────────────────────────────────────────┐
│ Placeholder...                          │
└─────────────────────────────────────────┘
Hata mesajı (kırmızı, field-level)
```

**AuthSubmitButton** — `useFormStatus()` ile pending state:
- Beklerken: spinner + "İşleniyor..." metni
- Normal: slot içeriği

**Form state yönetimi:** `useFormState(serverAction, idleActionState)` pattern
- `ActionState: { status: "idle"|"success"|"error", message?, fieldErrors? }`

**Auth Sayfaları Layout:**
```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  [eyebrow text — küçük label]                            │   │
│  │  Büyük başlık                                            │   │
│  │  Alt açıklama                                            │   │
│  │  ──────────────────────────────────────────              │   │
│  │  [Form alanları]                                         │   │
│  │  [Submit butonu]                                         │   │
│  │                                                          │   │
│  │  Hata/başarı mesajı (banner)                             │   │
│  └──────────────────────────────────────────────────────────┘   │
│  max-w-2xl, rounded-[32px], shadow-[0_24px_80px_...]           │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

### 4.10 Button Varyantları

```typescript
// Primary — koyu mavi
<Button variant="primary">Giriş Yap</Button>
// bg-brand-blue text-black hover:bg-brand-blue-dark

// Secondary — siyah
<Button variant="secondary">Üye Ol</Button>
// bg-black text-white hover:bg-gray-800

// Outline — çerçeveli
<Button variant="outline">Daha Fazla</Button>
// border border-brand-blue text-brand-blue hover:bg-brand-blue-soft

// Ghost — arka plansız
<Button variant="ghost">İptal</Button>
// text-gray-600 hover:bg-gray-100
```

---

### 4.11 Form Elemanları

```
Label
┌─────────────────────────────────────────┐
│ Placeholder...                          │
└─────────────────────────────────────────┘
```

- Normal: `border: 1px solid #E0E0E0`, `bg: white`
- Focus: `border: 1px solid #8FCAF1`, `ring: 2px #8FCAF1/20`
- Error: `border: 1px solid #FC8181`, hata mesajı altında

---

## 5. Sayfa Layout'ları

---

### 5.1 Ana Sayfa Yapısı

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER (sticky, glass effect)                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│ ████████  HERO SLIDER (ken-burns + radial gradient + fade-in)   │
│ ████████  tam genişlik, 480px+ yükseklik                        │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│  HAFTANIN EDİTÖR SEÇİMİ (FeaturedSection — 5 yazı)             │
│  ┌────────────────────┐  ┌──────────────────────────────────┐   │
│  │  Büyük kart 1      │  │ Küçük kart 1 (sağ üst)          │   │
│  │  (hero)            │  ├──────────────────────────────────┤   │
│  │                    │  │ Küçük kart 2                     │   │
│  ├────────────────────┤  ├──────────────────────────────────┤   │
│  │  Orta kart 2       │  │ Küçük kart 3                     │   │
│  │  (heroSecond)      │  └──────────────────────────────────┘   │
│  └────────────────────┘                                         │
│  Sol kolon: flex-col, 2 kart (hero + heroSecond)               │
│  Sağ kolon: grid, 3 kart                                        │
├─────────────────────────────────────────────────────────────────┤
│  KATEGORİ ŞERİDİ                                                 │
│  [Bilişsel Destek] [Beslenme & Diyet] [Vitamin & Mineral]       │
├─────────────────────────────────────────────────────────────────┤
│  GÜNCEL YAYINDAKI İÇERİKLER (LatestPosts — yatay accordion)     │
│                                                                  │
│  Desktop (md+):                                                  │
│  ┌──┬──────────────────────────────────────────────┬──┬──┐      │
│  │░░│ [AKTİF KART — genişlemiş, flex: 4]           │░░│░░│      │
│  │░░│ Kategori badge                                │░░│░░│      │
│  │░░│ Başlık                                        │░░│░░│      │
│  │░░│ Özet                                          │░░│░░│      │
│  │░░│ Tarih  [Oku →]                                │░░│░░│      │
│  └──┴──────────────────────────────────────────────┴──┴──┘      │
│  (Daralmış kartlarda dikey kategori yazısı: writingMode: rl)    │
│                                                                  │
│  Mobil: grid liste (thumbnail + başlık)                         │
├─────────────────────────────────────────────────────────────────┤
│  VİDEO ARŞİVİ TEASER                                            │
├─────────────────────────────────────────────────────────────────┤
│ FOOTER                                                           │
└─────────────────────────────────────────────────────────────────┘
```

#### FeaturedSection Bileşeni

```typescript
// src/components/home/FeaturedSection.tsx
const [hero, heroSecond, ...secondary] = posts;  // 5 yazı, 2+3 bölünmesi

// Dış grid: lg:grid-cols-2 lg:items-stretch gap-6
// Sol: flex flex-col gap-6
//   - hero: flex-1 min-h-[280px]
//   - heroSecond: sabit yükseklik kart
// Sağ: grid gap-6 sm:grid-cols-2 lg:grid-cols-1 (3 kart)
```

#### LatestPosts Bileşeni — Yatay Accordion

```typescript
// src/components/home/LatestPosts.tsx
// "use client" — useState ile aktif kart takibi

// Desktop container: hidden h-[460px] gap-2 md:flex
// Her kart: transition-[flex] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]
//   - Aktif: style={{ flex: 4 }}  → genişlemiş
//   - Pasif: style={{ flex: 1 }}  → dar, dikey kategori yazısı

// Dikey yazı (pasif kart):
//   writingMode: "vertical-rl", transform: "rotate(180deg)"

// Aktif kart içeriği opacity ile fade-in:
//   opacity: isActive ? 1 : 0, transition-opacity duration-500

// Mobil fallback: grid gap-4 md:hidden (thumbnail + başlık listesi)
// ⚠️ Grayscale filtre KALDIRILMIŞTIR — tüm kartlar tam renk görünür
```

---

### 5.2 Blog Yazısı Sayfası

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                           │
├─────────────────────────────────────────────────────────────────┤
│  Anasayfa > Blog > Kategori > Yazı Başlığı  ← Breadcrumb        │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────┐  ┌────────────────────────┐  │
│  │                              │  │                        │  │
│  │  YAZININ BAŞLIĞI             │  │  YAN PANEL (sticky)    │  │
│  │  ────────────────            │  │  ────────────────────  │  │
│  │  Yazar · Tarih · Kategori    │  │  Son Yazılar (5 adet)  │  │
│  │                              │  │  ────────────────────  │  │
│  │  [Kapak Görseli — tam geniş] │  │  Kategoriler           │  │
│  │                              │  │                        │  │
│  │  ─── İÇERİK (HTML) ─────    │  └────────────────────────┘  │
│  │  Lorem ipsum...              │                              │
│  │  <h2>, <p>, <ul>, <img>     │                              │
│  │                              │                              │
│  │  PAYLAŞ: [Twitter] [WA] [🔗]│                              │
│  │                              │                              │
│  │  ─── İLGİLİ YAZILAR ─────   │                              │
│  │  ┌──────┐ ┌──────┐ ┌──────┐ │                              │
│  │  │ Yazı │ │ Yazı │ │ Yazı │ │                              │
│  │  └──────┘ └──────┘ └──────┘ │                              │
│  └──────────────────────────────┘                              │
├─────────────────────────────────────────────────────────────────┤
│ FOOTER                                                           │
└─────────────────────────────────────────────────────────────────┘
```

---

### 5.3 Video Arşivi Sayfası

**Giriş yapmamış kullanıcı:**
```
┌───────────────────────────────────────────────────────────────┐
│  🔒 Bu İçerik Üyelere Özeldir                                 │
│  Canlı yayın arşivimize erişmek için giriş yapın veya         │
│  üye olun. Doktor üyeleri tüm arşive erişebilir.             │
│  [Giriş Yap]  [Üye Ol — Ücretsiz]                            │
└───────────────────────────────────────────────────────────────┘
```

**Giriş yapmış — MEMBER rolü:**
```
┌───────────────────────────────────────────────────────────────┐
│  🎥 Canlı Yayın Arşivi                                        │
│  ───────────────────                                          │
│  ⚠️ Bu içerikler doktor üyelerimize özeldir.                  │
│  Erişim için bizimle iletişime geçin.                         │
│  [İletişim →]                                                  │
└───────────────────────────────────────────────────────────────┘
```

**Giriş yapmış — DOCTOR veya ADMIN rolü:**
```
┌───────────────────────────────────────────────────────────────┐
│  🎥 Canlı Yayın Arşivi                    [Arama 🔍]         │
│  ────────────────────────────────────────────────────────    │
│  Filtrele: [Tümü] [Nöroloji] [Beslenme] [Bağışıklık]         │
├───────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                    │
│  │ Video 1  │  │ Video 2  │  │ Video 3  │                    │
│  └──────────┘  └──────────┘  └──────────┘                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                    │
│  │ Video 4  │  │ Video 5  │  │ Video 6  │                    │
│  └──────────┘  └──────────┘  └──────────┘                    │
└───────────────────────────────────────────────────────────────┘
```

---

### 5.4 Giriş / Kayıt Sayfaları

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER                                                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────┐                   │
│  │  [Logo]                                  │                   │
│  │  Cerebrovita Blog'a Hoş Geldiniz         │                   │
│  │  ──────────────────────────────          │                   │
│  │  Ad Soyad    [________________]          │  ← sadece kayıt   │
│  │  Uzmanlık    [________________]          │  ← sadece kayıt   │
│  │  E-posta     [________________]          │                   │
│  │  Şifre       [________________]          │                   │
│  │  Erişim Kodu [________________]          │  ← sadece kayıt (ZORUNLU) │
│  │                                          │                   │
│  │  [   Giriş Yap / Üye Ol   ]              │                   │
│  │                                          │                   │
│  │  Hesabın yok mu? Üye Ol →                │                   │
│  └──────────────────────────────────────────┘                   │
│                                                                  │
│  Sol panel (geniş ekran): Cerebrovita görseli + slogan          │
└─────────────────────────────────────────────────────────────────┘
```

**Kayıt Formu Notları:**
- "Erişim Kodu" alanı zorunludur (`required`, Zod: `regex(/^\d{7}$/)`)
- Admin kodu (`0101010`) → `ADMIN` rolü
- Doktor kodu (DB'de kayıtlı) → `DOCTOR` rolü
- Geçersiz kod → form hata mesajı ("Erişim kodu geçersiz, süresi dolmuş veya daha önce kullanılmış.")

**`/dogrulama-gonder` Sayfası:**
```
┌────────────────────────────────────────────────┐
│  E-posta adresinizi girin                      │
│  [________________________]                    │
│  [Doğrulama Maili Gönder]                      │
│                                                │
│  Bu e-posta sistemde ve doğrulanmamış durumda  │
│  ise yeni bir bağlantı gönderilir.             │
└────────────────────────────────────────────────┘
```
Rate limit: 3 istek / saat / (IP + e-posta)

---

### 5.5 Admin Panel Layout

Mevcut aktif admin sayfası: `/admin/kodlar`

```
┌─────────────────────────────────────────────────────────────────┐
│ HEADER (standart site header — Admin linki UserMenu'de görünür) │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Admin Paneli                                                    │
│  Doktor Erişim Kodları                                           │
│  Aktif: 3  |  Kullanılmış: 7  |  Toplam: 10                    │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │ Yeni Doktor Kodu Oluştur                                │    │
│  │  Adet [  1  ] [Oluştur]                                 │    │
│  │                                                         │    │
│  │  ✅ 2 adet kod oluşturuldu. Bu kodları kaydedin...      │    │
│  │  ┌────────────────────┐                                 │    │
│  │  │  3847291           │ ← plain kod, yalnızca 1 kez    │    │
│  │  │  5012847           │   görüntülenir                  │    │
│  │  └────────────────────┘                                 │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Kod Geçmişi                                              │   │
│  ├───────────┬────────────┬──────────┬──────────┬────────── │   │
│  │ Durum     │ Oluşturulma│ Oluşturan│ Kullanım │ Kullanan  │   │
│  ├───────────┼────────────┼──────────┼──────────┼────────── │   │
│  │ [Aktif]   │ 20 Nis 26 │ Admin    │ —        │ —         │   │
│  │ [Kullanıldı]│ 19 Nis  │ Admin    │ 20 Nis  │ Dr. Ahmet │   │
│  └───────────┴────────────┴──────────┴──────────┴────────── │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

**Erişim:**
- Sadece `ADMIN` rolündeki kullanıcılar erişebilir (`src/app/admin/layout.tsx` guard)
- ADMIN dışı kullanıcılar `/profil`'e yönlendirilir
- UserMenu'de "Admin" linki yalnızca `role === "ADMIN"` kullanıcılara görünür

**Güvenlik Notu:**
- Plain kodlar DB'de saklanmaz (yalnızca SHA-256 karması)
- Plain kod yalnızca üretim anında ekranda gösterilir
- Kod bir kez kullanıldıktan sonra `is_active: false` + `used_at` + `used_by_id` set edilir

**Planlanan Ek Admin Sayfaları (henüz yapılmadı):**
```
/admin/yazilar    ← Yazı CRUD
/admin/videolar   ← Video CRUD
/admin/kategoriler← Kategori CRUD
/admin/kullanicilar← Kullanıcı yönetimi
/admin/audit      ← Denetim logu
```

---

### 5.6 Footer

```
┌─────────────────────────────────────────────────────────────────┐
│  bg: #000000 (siyah)                                            │
│                                                                  │
│  [Logo — beyaz]   Hızlı Bağlantılar   Kategoriler   Hakkımızda │
│                    Anasayfa            Beslenme       Hakkımızda│
│                    Blog                Vitamin        İletişim  │
│                    Videolar            Nöroloji                  │
│                    Kayıt Ol            Bağışıklık                │
│                                                                  │
│  ─────────────────────────────────────────────────────────────  │
│  [FB] [IG] [TW] [YT]         © 2026 Cerebrovita Blog           │
│                               Tüm hakları saklıdır.             │
│  Bu içerikler genel bilgi amaçlıdır,                           │
│  tıbbi tavsiye niteliği taşımaz.                                │
└─────────────────────────────────────────────────────────────────┘
```

---

## 6. Animasyonlar & Etkileşimler

| Eleman | Animasyon | Süre | Easing |
|--------|-----------|------|--------|
| Kart hover | `translateY(-4px)` | 200ms | ease |
| Görsel hover | `scale(1.05)` | 300ms | ease |
| Header dropdown | fade-in + slideDown | 150ms | ease |
| Modal açılış | fade-in + scale(0.95→1) | 200ms | ease |
| Sayfa geçişi | fade (Next.js varsayılan) | — | — |
| Hero slider | slide + crossfade | 500ms | ease |
| Buton tıklama | `scale(0.97)` | 100ms | ease |
| **Hero görsel** | **ken-burns (scale + translate)** | **12s loop** | **ease-in-out** |
| **Hero içerik girişi** | **fade-in-up (opacity + translateY)** | **600ms** | **cubic-bezier(0.25, 1, 0.5, 1)** |
| **Nav link underline** | **width: 0 → 100%** | **300ms** | **ease** |
| **LatestPosts accordion** | **flex genişleme (transition-[flex])** | **700ms** | **cubic-bezier(0.25, 1, 0.5, 1)** |
| **Hero slider buton** | **translateY(-4px) + shadow** | **200ms** | **ease** |

### Tanımlı Keyframe Animasyonlar (tailwind.config.ts)

#### `fade-in-up`
```css
@keyframes fade-in-up {
  0%   { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}
/* Kullanım: animate-fade-in-up */
/* Süre: 0.6s cubic-bezier(0.25, 1, 0.5, 1) both */
```

#### `ken-burns`
```css
@keyframes ken-burns {
  0%, 100% { transform: scale(1) translate(0, 0); }
  50%       { transform: scale(1.08) translate(-1%, -1%); }
}
/* Kullanım: animate-ken-burns */
/* Süre: 12s ease-in-out infinite */
```

### Staggered Animasyon Örüntüsü

HeroSlider'da slide değiştikçe içerik sırayla belirir:

```tsx
// Sıralama: badge → h1 → açıklama → butonlar
<span className="animate-fade-in-up" style={{ animationDelay: "0ms" }}>
<h1   className="animate-fade-in-up" style={{ animationDelay: "150ms" }}>
<p    className="animate-fade-in-up" style={{ animationDelay: "300ms" }}>
<div  className="animate-fade-in-up" style={{ animationDelay: "450ms" }}>
```

---

## 7. Responsive Davranış

| Breakpoint | Değişiklik |
|------------|-----------|
| `< 768px` (mobile) | Tek kolon grid, hamburger menü, hero 300px |
| `768–1024px` (tablet) | 2 kolon grid, header nav yatay kalır |
| `> 1024px` (desktop) | 3 kolon grid, tam layout |

### Kritik Mobil Davranışlar
- Hero slider: küçük ekranda metin gizlenir, sadece görsel
- Header üst bar: mobilde gizlenir, sadece ana nav gösterilir
- Admin sidebar: mobilde toggle edilebilir drawer olur
- Video embed modal: tam ekran `fullscreen` formatına geçer
- Footer: 4 kolon → 2 kolon → 1 kolon

---

## 8. İkonlar

**Kütüphane:** `lucide-react`

| Kullanım | İkon |
|---------|------|
| Kullanıcı menüsü | `User`, `UserCircle` |
| Navigasyon | `ChevronDown`, `ChevronRight`, `Menu`, `X` |
| Blog | `BookOpen`, `Calendar`, `Clock` |
| Video | `Play`, `Video`, `Lock` |
| Admin | `LayoutDashboard`, `FileText`, `Users`, `Settings` |
| Sosyal medya | `Twitter`, `Instagram`, `Youtube`, `Facebook` |
| Aksiyon | `Plus`, `Edit`, `Trash2`, `Eye`, `Check` |
| Bildirim | `AlertCircle`, `CheckCircle`, `Info` |

---

## 9. İçerik Stilleri (Blog Yazısı)

```css
/* Yazı içeriği (prose) stilleri */
.prose h2 { font-size: 1.5rem; font-weight: 600; margin: 2rem 0 1rem; color: #1A1A1A; }
.prose h3 { font-size: 1.25rem; font-weight: 600; margin: 1.5rem 0 0.75rem; }
.prose p  { margin-bottom: 1.25rem; line-height: 1.8; color: #444; }
.prose ul { list-style: disc; padding-left: 1.5rem; margin-bottom: 1.25rem; }
.prose ol { list-style: decimal; padding-left: 1.5rem; margin-bottom: 1.25rem; }
.prose blockquote {
  border-left: 4px solid #8FCAF1;
  padding-left: 1rem;
  color: #777;
  font-style: italic;
}
.prose img {
  border-radius: 8px;
  max-width: 100%;
  margin: 1.5rem auto;
}
.prose a { color: #5BADD4; text-decoration: underline; }
```

**Not:** Tailwind Typography (`@tailwindcss/typography`) eklentisi kullanılacak, `prose` sınıflarıyla yukarıdaki özelleştirmeler yapılacak.

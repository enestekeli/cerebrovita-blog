# Cerebrovita Blog — Sistem Dökümantasyonu

## Kullanılan Altyapı

| Servis | Ne İçin | Plan |
|--------|---------|------|
| **Vercel** | Hosting, deployment, görsel depolama (Blob) | Hobby (Ücretsiz) |
| **Neon** | PostgreSQL veritabanı | Free Tier |
| **Upstash** | Rate limiting (Redis) | Free |
| **Resend** | E-posta gönderimi | Free |

---

## Fiyatlandırma & Ücretsiz Limitleri Ne Kadar Götürür?

### Vercel — Hosting & Görsel Depolama
| | Ücretsiz | Ücretli ($20/ay) |
|-|----------|-----------------|
| Bant genişliği | 100 GB/ay | 1 TB/ay |
| Görsel depolama (Blob) | 1 GB | 100 GB |

**Ücretsizde ne kadar gider?**  
Aylık ~50.000–100.000 ziyaretçiye kadar rahatça taşır. 1 GB Blob ise yaklaşık 500–800 adet blog görseli demek. Erken-orta aşama için yıllar boyu yeterli.

---

### Neon — Veritabanı
| | Ücretsiz | Ücretli ($19/ay) |
|-|----------|-----------------|
| Depolama | 0.5 GB | 10 GB |
| Uyku modu | 5 dk hareketsizlikte | Yok |

**Ücretsizde ne kadar gider?**  
0.5 GB, binlerce yazı + kullanıcı kaydını karşılar. Metin tabanlı veri çok az yer kaplar. Büyük ihtimalle yıllarca ücretsiz planda kalınabilir. Uyku modu aktif kullanımda fark edilmez.

---

### Upstash — Rate Limiting
| | Ücretsiz | Ücretli |
|-|----------|---------|
| Günlük istek | 10.000 | Sınırsız |

**Ücretsizde ne kadar gider?**  
Rate limiting sadece giriş, kayıt ve form gönderimlerinde devreye girer. Günde 10.000 komut, binlerce form etkileşimine denk gelir. Büyük olasılıkla hiç ücretli plana geçilmez.

---

### Resend — E-posta
| | Ücretsiz | Ücretli ($20/ay) |
|-|----------|-----------------|
| Aylık e-posta | 3.000 | 50.000 |
| Günlük limit | 100 | Sınırsız |

**Ücretsizde ne kadar gider?**  
Sistem e-postayı şu an için şunlara kullanıyor: kayıt doğrulama, şifre sıfırlama, iletişim formu ve bülten aboneliği. Günde 100 e-posta, aktif bir platform için yeterli. Bülten abonesi çok artarsa veya toplu gönderim gerekirse ücretli plana geçmek gerekir.

---

## Maliyet Özeti

| Senaryo | Aylık Maliyet |
|---------|--------------|
| Şu an (tüm servisler ücretsiz) | **$0** |
| Sadece Vercel ücretli plana geçince | **$20** |
| Tüm servisler ücretli plana geçince | **~$60** |

> **Gerçekçi beklenti:** İlk 1–2 yıl boyunca $0'da kalmak mümkün. Büyüme olduğunda ilk geçiş muhtemelen Vercel ($20/ay) veya Resend ($20/ay) olur. İkisi birden maksimum **$40/ay**.

---

## Admin Hesabı Nasıl Oluşturulur

Admin hesabı normal kayıt akışından oluşturulur, tek fark erişim kodu alanına özel admin kodunun girilmesidir.

**Adım 1:** `/kayit` sayfasına gidin.

**Adım 2:** Bilgileri doldurun. Erişim kodu alanına `ADMIN_ACCESS_CODE` değişkeninde tanımlı kodu girin.  
*(Bu kod Vercel → Settings → Environment Variables altında bulunur. Varsayılan değeri `0101010` olup production'da mutlaka değiştirilmelidir.)*

**Adım 3:** Kayıt sonrası gelen doğrulama e-postasını onaylayın.

**Adım 4:** `/giris` sayfasından giriş yapın. Hesap otomatik olarak ADMIN rolüyle açılmış olacak.

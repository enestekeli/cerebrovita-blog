import { z } from "zod";
import { parseYouTubeId } from "@/lib/youtube";

const allowedImageDomains = [
  "img.youtube.com",
  "images.unsplash.com",
  "res.cloudinary.com",
  "upload.wikimedia.org",
  "cdn.myikas.com",
  "lh3.googleusercontent.com",
];

export const imageUrlSchema = z
  .string()
  .url()
  .refine((url) => allowedImageDomains.some((domain) => new URL(url).hostname.endsWith(domain)), {
    message: "Görsel yalnızca izin verilen domainlerden alınabilir.",
  })
  .optional()
  .or(z.literal(""));

const passwordSchema = z
  .string()
  .min(8, "Şifre en az 8 karakter olmalıdır.")
  .regex(/[A-Z]/, "Şifre en az bir büyük harf içermelidir.")
  .regex(/[0-9]/, "Şifre en az bir rakam içermelidir.");

export const loginSchema = z.object({
  email: z.string().email("Geçerli bir e-posta girin."),
  password: z.string().min(8, "Şifre en az 8 karakter olmalıdır."),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Ad en az 2 karakter olmalıdır.").max(150),
  email: z.string().email("Geçerli bir e-posta girin."),
  password: passwordSchema,
  specialty: z.string().trim().max(100).optional().or(z.literal("")),
  doctorAccessCode: z
    .string()
    .trim()
    .regex(/^\d{7}$/, "Erişim kodu 7 haneli rakamdan oluşmalıdır."),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Geçerli bir e-posta girin."),
});

export const resendVerificationSchema = z.object({
  email: z.string().email("Geçerli bir e-posta girin."),
});

export const resetPasswordSchema = z
  .object({
    token: z.string().min(20, "Geçersiz sıfırlama bağlantısı."),
    password: passwordSchema,
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Şifre tekrarı eşleşmiyor.",
    path: ["confirmPassword"],
  });

export const updateProfileSchema = z.object({
  name: z.string().min(2, "Ad en az 2 karakter olmalıdır.").max(150),
  email: z.string().email("Geçerli bir e-posta girin."),
  specialty: z.string().trim().max(100).optional().or(z.literal("")),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(8, "Mevcut şifre gereklidir."),
    password: passwordSchema,
    confirmPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Şifre tekrarı eşleşmiyor.",
    path: ["confirmPassword"],
  });

export const videoSchema = z.object({
  title: z.string().min(3).max(300),
  youtubeUrl: z.string().url().refine((value) => Boolean(parseYouTubeId(value)), {
    message: "Geçersiz YouTube URL'si.",
  }),
});

// Admin post şemasında görsel URL doğrulaması:
// Upload API'den gelen Vercel Blob URL'leri veya boş string kabul edilir.
function isAllowedUploadedImageUrl(value: string) {
  if (!value) return true;

  try {
    const parsed = new URL(value, "http://localhost");

    if (parsed.pathname === "/api/img") {
      const proxiedUrl = parsed.searchParams.get("url");
      if (!proxiedUrl) return false;

      const blobUrl = new URL(proxiedUrl);
      return (
        blobUrl.protocol === "https:" &&
        (blobUrl.hostname === "blob.vercel-storage.com" ||
          blobUrl.hostname.endsWith(".blob.vercel-storage.com")) &&
        blobUrl.pathname.startsWith("/posts/")
      );
    }

    return (
      parsed.protocol === "https:" &&
      allowedImageDomains.some((domain) => parsed.hostname === domain || parsed.hostname.endsWith(`.${domain}`))
    );
  } catch {
    return false;
  }
}

const adminImageUrlSchema = z
  .string()
  .trim()
  .refine(isAllowedUploadedImageUrl, {
    message: "Gorsel yalnizca izin verilen domainlerden veya upload proxy'sinden alinabilir.",
  })
  .optional()
  .or(z.literal(""));

export const postSchema = z.object({
  title: z.string().min(3, "Başlık en az 3 karakter olmalıdır.").max(300),
  content: z.string().min(1, "İçerik boş olamaz."),
  excerpt: z.string().max(500).optional().or(z.literal("")),
  featuredImage: adminImageUrlSchema,
  categoryId: z.string().optional().or(z.literal("")),
  status: z.enum(["PUBLISHED", "DRAFT"]),
});

export const adminVideoSchema = z.object({
  title: z.string().min(3, "Başlık en az 3 karakter olmalıdır.").max(300),
  youtubeUrl: z.string().url("Geçerli bir URL girin.").refine(
    (value) => Boolean(parseYouTubeId(value)),
    { message: "Geçersiz YouTube URL'si." },
  ),
  description: z.string().max(1000).optional().or(z.literal("")),
  speaker: z.string().max(150).optional().or(z.literal("")),
  category: z.string().max(100).optional().or(z.literal("")),
  broadcastDate: z.string().optional().or(z.literal("")),
  isActive: z.boolean().optional(),
});

export const categorySchema = z.object({
  name: z.string().min(2, "Kategori adı en az 2 karakter olmalıdır.").max(100),
  description: z.string().max(500).optional().or(z.literal("")),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Geçerli bir HEX renk kodu girin. (Örnek: #8FCAF1)"),
});

export const userRoleSchema = z.object({
  role: z.enum(["ADMIN", "DOCTOR"]),
});

"use server";

import { z } from "zod";
import { sendContactEmail } from "@/lib/email";
import { enforceRateLimit } from "@/lib/rate-limit";
import { headers } from "next/headers";

const contactSchema = z.object({
  name: z.string().min(2, "Ad en az 2 karakter olmalıdır.").max(100),
  email: z.string().email("Geçerli bir e-posta adresi girin."),
  subject: z.string().min(3, "Konu en az 3 karakter olmalıdır.").max(200),
  message: z.string().min(10, "Mesaj en az 10 karakter olmalıdır.").max(5000),
});

export type ContactFormState = {
  success: boolean;
  error?: string;
  fieldErrors?: Partial<Record<keyof z.infer<typeof contactSchema>, string>>;
};

export async function sendContactAction(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  };

  const parsed = contactSchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: ContactFormState["fieldErrors"] = {};
    for (const [field, issues] of Object.entries(parsed.error.flatten().fieldErrors)) {
      fieldErrors[field as keyof typeof fieldErrors] = issues?.[0];
    }
    return { success: false, fieldErrors };
  }

  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headersList.get("x-real-ip") ??
    "127.0.0.1";

  const rateLimit = await enforceRateLimit({
    key: `contact:${ip}`,
    limit: 3,
    windowSeconds: 60 * 60,
  });

  if (!rateLimit.success) {
    return { success: false, error: "Çok fazla istek gönderdiniz. Lütfen bir süre bekleyin." };
  }

  try {
    await sendContactEmail(parsed.data);
    return { success: true };
  } catch {
    return { success: false, error: "Mesajınız gönderilemedi. Lütfen daha sonra tekrar deneyin." };
  }
}

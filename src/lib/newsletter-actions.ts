"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendNewsletterConfirmationEmail } from "@/lib/email";
import { enforceRateLimit } from "@/lib/rate-limit";

const emailSchema = z.string().email("Geçerli bir e-posta adresi girin.");

async function getRequestIp() {
  const headersList = await headers();
  return (
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headersList.get("x-real-ip") ??
    "127.0.0.1"
  );
}

export async function subscribeNewsletterAction(email: string) {
  const parsed = emailSchema.safeParse(email);
  if (!parsed.success) {
    return { ok: false as const, message: parsed.error.issues[0]?.message ?? "Geçersiz e-posta." };
  }

  const normalizedEmail = parsed.data.trim().toLowerCase();
  const limit = await enforceRateLimit({
    key: `newsletter:${await getRequestIp()}:${normalizedEmail}`,
    limit: 3,
    windowSeconds: 60 * 60,
  });

  if (!limit.success) {
    return { ok: false as const, message: "Çok fazla istek gönderdiniz. Lütfen daha sonra tekrar deneyin." };
  }

  const existing = await prisma.newsletterSubscriber.findUnique({
    where: { email: normalizedEmail },
  });

  if (existing) {
    return { ok: true as const };
  }

  try {
    await prisma.newsletterSubscriber.create({ data: { email: normalizedEmail } });
    await sendNewsletterConfirmationEmail(normalizedEmail);
    return { ok: true as const };
  } catch (err) {
    console.error("[Newsletter] Kayıt hatası:", err);
    return { ok: false as const, message: "Kayıt sırasında bir hata oluştu. Lütfen tekrar deneyin." };
  }
}

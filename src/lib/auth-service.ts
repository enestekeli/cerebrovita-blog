import "server-only";

import bcrypt from "bcryptjs";
import { Role, VerificationTokenType } from "@prisma/client";
import { getServerSession } from "next-auth";
import { headers } from "next/headers";
import { authOptions } from "@/lib/auth";
import { env } from "@/lib/env";
import {
  buildResetPasswordUrl,
  buildVerificationUrl,
  generatePlainToken,
  hashDoctorAccessCode,
  hashToken,
} from "@/lib/auth-tokens";
import { sendPasswordResetEmail, sendVerificationEmail } from "@/lib/email";
import { prismaAdmin } from "@/lib/prisma";
import { enforceRateLimit } from "@/lib/rate-limit";
import {
  changePasswordSchema,
  forgotPasswordSchema,
  registerSchema,
  resetPasswordSchema,
  resendVerificationSchema,
  updateProfileSchema,
} from "@/lib/validations";

function flattenErrors(error: { flatten: () => { fieldErrors: Record<string, string[]> } }) {
  return error.flatten().fieldErrors;
}

async function getRequestIp() {
  const headersList = await headers();
  const forwardedFor = headersList.get("x-forwarded-for");
  const realIp = headersList.get("x-real-ip");
  return forwardedFor?.split(",")[0]?.trim() ?? realIp ?? "127.0.0.1";
}

async function issueVerificationToken(params: {
  userId: number;
  email: string;
  name: string;
  type: VerificationTokenType;
  targetEmail?: string;
}) {
  const plainToken = generatePlainToken();
  const tokenHash = hashToken(plainToken);

  await prismaAdmin.verificationToken.deleteMany({
    where: {
      userId: params.userId,
      type: params.type,
      consumedAt: null,
    },
  });

  await prismaAdmin.verificationToken.create({
    data: {
      userId: params.userId,
      tokenHash,
      type: params.type,
      targetEmail: params.targetEmail ?? null,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
  });

  await sendVerificationEmail({
    email: params.email,
    name: params.name,
    verificationUrl: buildVerificationUrl(plainToken),
  });
}

async function issuePasswordResetToken(user: { id: number; email: string; name: string }) {
  const plainToken = generatePlainToken();
  const tokenHash = hashToken(plainToken);

  await prismaAdmin.passwordResetToken.deleteMany({
    where: {
      userId: user.id,
      consumedAt: null,
    },
  });

  await prismaAdmin.passwordResetToken.create({
    data: {
      userId: user.id,
      tokenHash,
      expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000),
    },
  });

  await sendPasswordResetEmail({
    email: user.email,
    name: user.name,
    resetUrl: buildResetPasswordUrl(plainToken),
  });
}

export async function registerUser(formData: FormData) {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    specialty: formData.get("specialty"),
    doctorAccessCode: formData.get("doctorAccessCode"),
  });

  if (!parsed.success) {
    return {
      ok: false as const,
      message: "Form alanlarını kontrol edin.",
      fieldErrors: flattenErrors(parsed.error),
    };
  }

  const ip = await getRequestIp();
  const email = parsed.data.email.trim().toLowerCase();
  const accessCode = parsed.data.doctorAccessCode.trim();

  const registerLimit = await enforceRateLimit({
    key: `register:${ip}`,
    limit: 6,
    windowSeconds: 60 * 60,
  });

  if (!registerLimit.success) {
    return {
      ok: false as const,
      message: "Çok fazla kayıt denemesi yaptınız. Lütfen daha sonra tekrar deneyin.",
    };
  }

  // Erişim kodu deneme limiti — admin kodu için de uygulanır
  const codeLimit = await enforceRateLimit({
    key: `access-code:${ip}:${email}`,
    limit: 5,
    windowSeconds: 15 * 60,
  });

  if (!codeLimit.success) {
    return {
      ok: false as const,
      message: "Erişim kodu deneme limiti aşıldı. Lütfen daha sonra tekrar deneyin.",
    };
  }

  const existingUser = await prismaAdmin.user.findFirst({
    where: {
      OR: [{ email }, { pendingEmail: email }],
    },
  });

  if (existingUser) {
    return {
      ok: false as const,
      message: "Bu e-posta adresi zaten kullanımda.",
    };
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);

  let createdUser:
    | {
        id: number;
        name: string;
        email: string;
      }
    | undefined;

  // Admin kodu kontrolü — veritabanı sorgusu gerekmez
  const isAdminCode = accessCode === env.adminAccessCode;

  try {
    createdUser = await prismaAdmin.$transaction(async (tx) => {
      if (isAdminCode) {
        return tx.user.create({
          data: {
            name: parsed.data.name.trim(),
            email,
            passwordHash,
            specialty: parsed.data.specialty?.trim() || null,
            role: Role.ADMIN,
            emailVerifiedAt: null,
          },
          select: { id: true, name: true, email: true },
        });
      }

      // Doktor kodu — veritabanında arama yap
      const code = await tx.doctorAccessCode.findUnique({
        where: { codeHash: hashDoctorAccessCode(accessCode) },
      });

      const isCodeValid =
        code &&
        code.isActive &&
        !code.usedAt &&
        (!code.expiresAt || code.expiresAt > new Date());

      if (!isCodeValid) {
        throw new Error("INVALID_CODE");
      }

      const user = await tx.user.create({
        data: {
          name: parsed.data.name.trim(),
          email,
          passwordHash,
          specialty: parsed.data.specialty?.trim() || null,
          role: Role.DOCTOR,
          emailVerifiedAt: null,
        },
        select: { id: true, name: true, email: true },
      });

      await tx.doctorAccessCode.update({
        where: { id: code.id },
        data: {
          isActive: false,
          usedAt: new Date(),
          usedById: user.id,
        },
      });

      return user;
    });
  } catch (error) {
    if (error instanceof Error && error.message === "INVALID_CODE") {
      return {
        ok: false as const,
        message: "Erişim kodu geçersiz, süresi dolmuş veya daha önce kullanılmış.",
      };
    }

    throw error;
  }

  await issueVerificationToken({
    userId: createdUser.id,
    email: createdUser.email,
    name: createdUser.name,
    type: VerificationTokenType.EMAIL_VERIFY,
  });

  return {
    ok: true as const,
    message: "Hesabınız oluşturuldu. Devam etmek için e-posta doğrulama bağlantısını kontrol edin.",
  };
}

export async function requestPasswordReset(formData: FormData) {
  const parsed = forgotPasswordSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return {
      ok: false as const,
      message: "Geçerli bir e-posta girin.",
      fieldErrors: flattenErrors(parsed.error),
    };
  }

  const ip = await getRequestIp();
  const email = parsed.data.email.trim().toLowerCase();

  const limit = await enforceRateLimit({
    key: `forgot-password:${ip}:${email}`,
    limit: 5,
    windowSeconds: 60 * 60,
  });

  if (!limit.success) {
    return {
      ok: false as const,
      message: "Çok fazla sıfırlama isteği yaptınız. Lütfen daha sonra tekrar deneyin.",
    };
  }

  const user = await prismaAdmin.user.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      name: true,
      emailVerifiedAt: true,
    },
  });

  if (user?.emailVerifiedAt) {
    await issuePasswordResetToken(user);
  }

  return {
    ok: true as const,
    message: "Bu e-posta sistemde varsa size bir şifre sıfırlama bağlantısı gönderdik.",
  };
}

export async function resetPassword(formData: FormData) {
  const parsed = resetPasswordSchema.safeParse({
    token: formData.get("token"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      ok: false as const,
      message: "Form alanlarını kontrol edin.",
      fieldErrors: flattenErrors(parsed.error),
    };
  }

  const tokenHash = hashToken(parsed.data.token);
  const token = await prismaAdmin.passwordResetToken.findUnique({
    where: { tokenHash },
    include: {
      user: {
        select: {
          id: true,
        },
      },
    },
  });

  if (!token || token.consumedAt || token.expiresAt <= new Date()) {
    return {
      ok: false as const,
      message: "Şifre sıfırlama bağlantısı geçersiz veya süresi dolmuş.",
    };
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);

  await prismaAdmin.$transaction([
    prismaAdmin.user.update({
      where: { id: token.user.id },
      data: {
        passwordHash,
      },
    }),
    prismaAdmin.passwordResetToken.update({
      where: { id: token.id },
      data: {
        consumedAt: new Date(),
      },
    }),
  ]);

  return {
    ok: true as const,
    message: "Şifreniz güncellendi. Yeni şifrenizle giriş yapabilirsiniz.",
  };
}

export async function verifyEmailToken(token: string) {
  if (!token) {
    return {
      ok: false as const,
      message: "Doğrulama bağlantısı eksik.",
    };
  }

  const tokenHash = hashToken(token);
  const record = await prismaAdmin.verificationToken.findUnique({
    where: { tokenHash },
    include: {
      user: true,
    },
  });

  if (!record || record.consumedAt || record.expiresAt <= new Date()) {
    return {
      ok: false as const,
      message: "Doğrulama bağlantısı geçersiz veya süresi dolmuş.",
    };
  }

  if (record.type === VerificationTokenType.EMAIL_VERIFY) {
    await prismaAdmin.$transaction([
      prismaAdmin.user.update({
        where: { id: record.userId },
        data: {
          emailVerifiedAt: new Date(),
        },
      }),
      prismaAdmin.verificationToken.update({
        where: { id: record.id },
        data: {
          consumedAt: new Date(),
        },
      }),
    ]);

    return {
      ok: true as const,
      message: "E-posta adresiniz doğrulandı. Artık giriş yapabilirsiniz.",
    };
  }

  if (!record.targetEmail) {
    return {
      ok: false as const,
      message: "Doğrulama bağlantısı geçersiz.",
    };
  }

  const existingUser = await prismaAdmin.user.findFirst({
    where: {
      email: record.targetEmail,
      NOT: { id: record.userId },
    },
    select: { id: true },
  });

  if (existingUser) {
    return {
      ok: false as const,
      message: "Bu e-posta adresi başka bir hesap tarafından kullanılıyor.",
    };
  }

  await prismaAdmin.$transaction([
    prismaAdmin.user.update({
      where: { id: record.userId },
      data: {
        email: record.targetEmail,
        pendingEmail: null,
        emailVerifiedAt: new Date(),
      },
    }),
    prismaAdmin.verificationToken.update({
      where: { id: record.id },
      data: {
        consumedAt: new Date(),
      },
    }),
  ]);

  return {
    ok: true as const,
    message: "Yeni e-posta adresiniz doğrulandı ve hesabınıza tanımlandı.",
  };
}

export async function updateProfile(formData: FormData) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      ok: false as const,
      message: "Bu işlem için giriş yapmanız gerekiyor.",
    };
  }

  const parsed = updateProfileSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    specialty: formData.get("specialty"),
  });

  if (!parsed.success) {
    return {
      ok: false as const,
      message: "Form alanlarını kontrol edin.",
      fieldErrors: flattenErrors(parsed.error),
    };
  }

  const currentUser = await prismaAdmin.user.findUnique({
    where: { id: Number(session.user.id) },
    select: {
      id: true,
      name: true,
      email: true,
      specialty: true,
      pendingEmail: true,
    },
  });

  if (!currentUser) {
    return {
      ok: false as const,
      message: "Kullanıcı bulunamadı.",
    };
  }

  const nextEmail = parsed.data.email.trim().toLowerCase();
  const hasEmailChanged = nextEmail !== currentUser.email;

  if (hasEmailChanged) {
    const existingUser = await prismaAdmin.user.findFirst({
      where: {
        OR: [{ email: nextEmail }, { pendingEmail: nextEmail }],
        NOT: { id: currentUser.id },
      },
      select: { id: true },
    });

    if (existingUser) {
      return {
        ok: false as const,
        message: "Bu e-posta adresi başka bir hesapta kullanılıyor.",
      };
    }
  }

  await prismaAdmin.user.update({
    where: { id: currentUser.id },
    data: {
      name: parsed.data.name.trim(),
      specialty: parsed.data.specialty?.trim() || null,
      pendingEmail: hasEmailChanged ? nextEmail : currentUser.pendingEmail,
    },
  });

  if (hasEmailChanged) {
    await issueVerificationToken({
      userId: currentUser.id,
      email: nextEmail,
      name: parsed.data.name.trim(),
      type: VerificationTokenType.EMAIL_CHANGE,
      targetEmail: nextEmail,
    });

    return {
      ok: true as const,
      message: "Profil güncellendi. Yeni e-posta adresinizi doğrulamanız gerekiyor.",
    };
  }

  return {
    ok: true as const,
    message: "Profil bilgileriniz güncellendi.",
  };
}

export async function changePassword(formData: FormData) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return {
      ok: false as const,
      message: "Bu işlem için giriş yapmanız gerekiyor.",
    };
  }

  // Mevcut şifre brute force koruması: 10 deneme / 15 dakika / kullanıcı
  const ip = await getRequestIp();
  const changePasswordLimit = await enforceRateLimit({
    key: `change-password:${ip}:${session.user.id}`,
    limit: 10,
    windowSeconds: 15 * 60,
  });

  if (!changePasswordLimit.success) {
    return {
      ok: false as const,
      message: "Çok fazla deneme yaptınız. Lütfen daha sonra tekrar deneyin.",
    };
  }

  const parsed = changePasswordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      ok: false as const,
      message: "Form alanlarını kontrol edin.",
      fieldErrors: flattenErrors(parsed.error),
    };
  }

  const user = await prismaAdmin.user.findUnique({
    where: { id: Number(session.user.id) },
    select: {
      id: true,
      passwordHash: true,
    },
  });

  if (!user) {
    return {
      ok: false as const,
      message: "Kullanıcı bulunamadı.",
    };
  }

  const isCurrentPasswordValid = await bcrypt.compare(parsed.data.currentPassword, user.passwordHash);

  if (!isCurrentPasswordValid) {
    return {
      ok: false as const,
      message: "Mevcut şifreniz yanlış.",
      fieldErrors: {
        currentPassword: ["Mevcut şifreniz yanlış."],
      },
    };
  }

  await prismaAdmin.user.update({
    where: { id: user.id },
    data: {
      passwordHash: await bcrypt.hash(parsed.data.password, 12),
    },
  });

  return {
    ok: true as const,
    message: "Şifreniz güncellendi.",
  };
}

export async function resendVerificationEmail(formData: FormData) {
  const parsed = resendVerificationSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return {
      ok: false as const,
      message: "Geçerli bir e-posta girin.",
      fieldErrors: flattenErrors(parsed.error),
    };
  }

  const ip = await getRequestIp();
  const email = parsed.data.email.trim().toLowerCase();

  // Rate limit: 3 istek / saat / IP+e-posta
  const limit = await enforceRateLimit({
    key: `resend-verify:${ip}:${email}`,
    limit: 3,
    windowSeconds: 60 * 60,
  });

  if (!limit.success) {
    return {
      ok: false as const,
      message: "Çok fazla istek yaptınız. Lütfen daha sonra tekrar deneyin.",
    };
  }

  const user = await prismaAdmin.user.findUnique({
    where: { email },
    select: {
      id: true,
      name: true,
      email: true,
      emailVerifiedAt: true,
    },
  });

  // E-posta bulunamazsa veya zaten doğrulanmışsa bilgi vermez (enum leak önlemi)
  if (user && !user.emailVerifiedAt) {
    await issueVerificationToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      type: VerificationTokenType.EMAIL_VERIFY,
    });
  }

  return {
    ok: true as const,
    message: "Bu e-posta sistemde ve doğrulanmamış durumdaysa yeni bir bağlantı gönderdik.",
  };
}

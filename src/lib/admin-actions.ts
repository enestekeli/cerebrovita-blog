"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { hashDoctorAccessCode } from "@/lib/auth-tokens";
import { prismaAdmin } from "@/lib/prisma";

function generateDoctorCode(): string {
  // 7 haneli rastgele sayı (1000000–9999999)
  return String(Math.floor(1_000_000 + Math.random() * 9_000_000));
}

export async function generateDoctorAccessCodeAction(
  _prevState: unknown,
  formData: FormData,
): Promise<{ ok: boolean; message: string; code?: string }> {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== "ADMIN") {
    return { ok: false, message: "Yetkisiz işlem." };
  }

  const count = Math.min(Number(formData.get("count") ?? 1), 20);
  if (!Number.isFinite(count) || count < 1) {
    return { ok: false, message: "Geçersiz adet." };
  }

  const codes: string[] = [];

  for (let i = 0; i < count; i++) {
    let plain: string;
    let attempts = 0;

    // Çakışma ihtimaline karşı döngü (son derece nadir)
    while (true) {
      plain = generateDoctorCode();
      const codeHash = hashDoctorAccessCode(plain);
      const existing = await prismaAdmin.doctorAccessCode.findUnique({ where: { codeHash } });
      if (!existing) {
        await prismaAdmin.doctorAccessCode.create({
          data: {
            codeHash,
            isActive: true,
            createdById: Number(session.user.id),
          },
        });
        codes.push(plain);
        break;
      }
      if (++attempts > 10) {
        return { ok: false, message: "Kod üretme başarısız. Tekrar deneyin." };
      }
    }
  }

  return {
    ok: true,
    message: `${codes.length} adet kod oluşturuldu. Bu kodları kaydedin — bir daha görüntülenemez.`,
    code: codes.join("\n"),
  };
}

export async function deactivateDoctorAccessCodeAction(id: number): Promise<{ ok: boolean; message: string }> {
  const session = await getServerSession(authOptions);

  if (!session?.user || session.user.role !== "ADMIN") {
    return { ok: false, message: "Yetkisiz işlem." };
  }

  await prismaAdmin.doctorAccessCode.update({
    where: { id },
    data: { isActive: false },
  });

  return { ok: true, message: "Kod devre dışı bırakıldı." };
}

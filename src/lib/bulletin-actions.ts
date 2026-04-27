"use server";

import { revalidatePath } from "next/cache";
import { prismaAdmin } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";

export async function createBulletinAction(formData: FormData) {
  const guard = await requireAdmin();
  if (!guard.ok) {
    return { ok: false, message: "Yetkisiz erişim." };
  }

  const title = formData.get("title") as string;
  const pdfUrl = formData.get("pdfUrl") as string;
  const monthStr = formData.get("month") as string;
  const yearStr = formData.get("year") as string;

  if (!title || !pdfUrl || !monthStr || !yearStr) {
    return { ok: false, message: "Lütfen tüm alanları doldurun." };
  }

  const month = parseInt(monthStr, 10);
  const year = parseInt(yearStr, 10);

  if (isNaN(month) || month < 1 || month > 12) {
    return { ok: false, message: "Geçersiz ay." };
  }

  if (isNaN(year) || year < 2000 || year > 2100) {
    return { ok: false, message: "Geçersiz yıl." };
  }

  try {
    await prismaAdmin.monthlyBulletin.create({
      data: {
        title,
        pdfUrl,
        month,
        year,
      },
    });

    revalidatePath("/admin/bultenler");
    revalidatePath("/bulten");

    return { ok: true, message: "Bülten başarıyla eklendi." };
  } catch (error) {
    return { ok: false, message: "Bülten eklenirken bir hata oluştu." };
  }
}

export async function deleteBulletinAction(id: number) {
  const guard = await requireAdmin();
  if (!guard.ok) {
    return { ok: false, message: "Yetkisiz erişim." };
  }

  try {
    await prismaAdmin.monthlyBulletin.delete({
      where: { id },
    });

    revalidatePath("/admin/bultenler");
    revalidatePath("/bulten");

    return { ok: true, message: "Bülten silindi." };
  } catch (error) {
    return { ok: false, message: "Bülten silinirken bir hata oluştu." };
  }
}

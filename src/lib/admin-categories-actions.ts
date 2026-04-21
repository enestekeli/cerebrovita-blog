"use server";

import slugify from "slugify";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-guard";
import { prismaAdmin } from "@/lib/prisma";
import { categorySchema } from "@/lib/validations";
import type { ActionState } from "@/lib/action-state";
import { createAuditLog } from "@/lib/audit";

function toSlug(text: string) {
  return slugify(text, { lower: true, strict: true, locale: "tr" });
}

async function uniqueCategorySlug(base: string, excludeId?: number) {
  let slug = base;
  let counter = 2;
  while (true) {
    const existing = await prismaAdmin.category.findFirst({
      where: { slug, ...(excludeId ? { NOT: { id: excludeId } } : {}) },
    });
    if (!existing) return slug;
    slug = `${base}-${counter++}`;
  }
}

function flattenErrors(error: { flatten: () => { fieldErrors: Record<string, string[]> } }) {
  return error.flatten().fieldErrors;
}

export async function createCategoryAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const guard = await requireAdmin();
  if (!guard.ok) return { status: "error", message: guard.error };

  const raw = {
    name: formData.get("name"),
    description: formData.get("description"),
    color: formData.get("color"),
  };

  const parsed = categorySchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Form alanlarını kontrol edin.",
      fieldErrors: flattenErrors(parsed.error),
    };
  }

  const slug = await uniqueCategorySlug(toSlug(parsed.data.name));

  const category = await prismaAdmin.category.create({
    data: {
      name: parsed.data.name,
      slug,
      description: parsed.data.description || null,
      color: parsed.data.color,
    },
  });

  await createAuditLog({
    action: "CREATE_CATEGORY",
    entity: "Category",
    entityId: category.id,
    meta: `Kategori oluşturuldu: ${category.name}`,
  });

  revalidatePath("/admin/kategoriler");
  revalidatePath("/blog");
  revalidatePath("/");

  return { status: "success", message: "Kategori oluşturuldu." };
}

export async function updateCategoryAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const guard = await requireAdmin();
  if (!guard.ok) return { status: "error", message: guard.error };

  const id = Number(formData.get("id"));
  if (!id) return { status: "error", message: "Geçersiz kategori ID'si." };

  const raw = {
    name: formData.get("name"),
    description: formData.get("description"),
    color: formData.get("color"),
  };

  const parsed = categorySchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Form alanlarını kontrol edin.",
      fieldErrors: flattenErrors(parsed.error),
    };
  }

  const slug = await uniqueCategorySlug(toSlug(parsed.data.name), id);

  const category = await prismaAdmin.category.update({
    where: { id },
    data: {
      name: parsed.data.name,
      slug,
      description: parsed.data.description || null,
      color: parsed.data.color,
    },
  });

  await createAuditLog({
    action: "UPDATE_CATEGORY",
    entity: "Category",
    entityId: id,
    meta: `Kategori güncellendi: ${category.name}`,
  });

  revalidatePath("/admin/kategoriler");
  revalidatePath("/blog");

  return { status: "success", message: "Kategori güncellendi." };
}

// PostForm içinden hızlıca kategori oluşturmak için — oluşturulan kategoriyi geri döndürür.
export async function quickCreateCategoryAction(name: string, color: string): Promise<
  | { ok: true; category: { id: number; name: string; color: string } }
  | { ok: false; error: string }
> {
  const guard = await requireAdmin();
  if (!guard.ok) return { ok: false, error: guard.error };

  const parsed = categorySchema.safeParse({ name, color, description: "" });
  if (!parsed.success) {
    const msgs = parsed.error.flatten().fieldErrors;
    return { ok: false, error: Object.values(msgs).flat()[0] ?? "Geçersiz alan." };
  }

  const slug = await uniqueCategorySlug(toSlug(parsed.data.name));

  const category = await prismaAdmin.category.create({
    data: { name: parsed.data.name, slug, color: parsed.data.color },
    select: { id: true, name: true, color: true },
  });

  await createAuditLog({
    action: "CREATE_CATEGORY",
    entity: "Category",
    entityId: category.id,
    meta: `Kategori oluşturuldu: ${category.name}`,
  });

  revalidatePath("/admin/kategoriler");
  revalidatePath("/admin/yazilar");
  revalidatePath("/blog");

  return { ok: true, category };
}

export async function deleteCategoryAction(id: number) {
  const guard = await requireAdmin();
  if (!guard.ok) return { ok: false as const, message: guard.error };

  const category = await prismaAdmin.category.findUnique({
    where: { id },
    select: { id: true, name: true },
  });
  if (!category) return { ok: false as const, message: "Kategori bulunamadı." };

  // Kategoriye bağlı yazıları null yap (schema: onDelete: SetNull)
  await prismaAdmin.category.delete({ where: { id } });

  await createAuditLog({
    action: "DELETE_CATEGORY",
    entity: "Category",
    entityId: id,
    meta: `Kategori silindi: ${category.name}`,
  });

  revalidatePath("/admin/kategoriler");
  revalidatePath("/blog");

  return { ok: true as const };
}

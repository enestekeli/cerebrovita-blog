"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin-guard";
import type { ActionState } from "@/lib/action-state";
import { prisma } from "@/lib/prisma";

function isValidImageReference(value: string) {
  if (value.startsWith("/")) {
    return true;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

async function ensureAdminAction(): Promise<ActionState | null> {
  const guard = await requireAdmin();
  return guard.ok ? null : { status: "error", message: guard.error };
}

function parseId(value: FormDataEntryValue | null): number | null {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

const heroSlideSchema = z.object({
  title: z.string().min(1, "Başlık zorunlu"),
  description: z.string().min(1, "Açıklama zorunlu"),
  href: z.string().min(1, "Link zorunlu"),
  image: z.string().min(1, "Görsel zorunlu").refine(isValidImageReference, "Geçerli bir görsel URL'si girin"),
  order: z.coerce.number().int().min(0).default(0),
  isActive: z.preprocess((v) => v === "true" || v === true, z.boolean()).default(true),
});

const statSchema = z.object({
  value: z.string().min(1, "Değer zorunlu"),
  label: z.string().min(1, "Etiket zorunlu"),
  order: z.coerce.number().int().min(0).default(0),
});

export async function createHeroSlideAction(_: ActionState, formData: FormData): Promise<ActionState> {
  const adminError = await ensureAdminAction();
  if (adminError) return adminError;

  const parsed = heroSlideSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", fieldErrors: parsed.error.flatten().fieldErrors };

  await prisma.heroSlide.create({ data: parsed.data });
  revalidatePath("/");
  revalidatePath("/admin/anasayfa");
  return { status: "success" };
}

export async function updateHeroSlideAction(_: ActionState, formData: FormData): Promise<ActionState> {
  const adminError = await ensureAdminAction();
  if (adminError) return adminError;

  const id = parseId(formData.get("id"));
  if (!id) return { status: "error", message: "Geçersiz slayt." };

  const parsed = heroSlideSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", fieldErrors: parsed.error.flatten().fieldErrors };

  await prisma.heroSlide.update({ where: { id }, data: parsed.data });
  revalidatePath("/");
  revalidatePath("/admin/anasayfa");
  return { status: "success" };
}

export async function deleteHeroSlideAction(id: number) {
  const guard = await requireAdmin();
  if (!guard.ok || !Number.isInteger(id) || id <= 0) return;

  await prisma.heroSlide.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/anasayfa");
}

export async function toggleHeroSlideAction(id: number, isActive: boolean) {
  const guard = await requireAdmin();
  if (!guard.ok || !Number.isInteger(id) || id <= 0) return;

  await prisma.heroSlide.update({ where: { id }, data: { isActive: !isActive } });
  revalidatePath("/");
  revalidatePath("/admin/anasayfa");
}

export async function createStatAction(_: ActionState, formData: FormData): Promise<ActionState> {
  const adminError = await ensureAdminAction();
  if (adminError) return adminError;

  const parsed = statSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", fieldErrors: parsed.error.flatten().fieldErrors };

  await prisma.homepageStat.create({ data: parsed.data });
  revalidatePath("/");
  revalidatePath("/admin/anasayfa");
  return { status: "success" };
}

export async function updateStatAction(_: ActionState, formData: FormData): Promise<ActionState> {
  const adminError = await ensureAdminAction();
  if (adminError) return adminError;

  const id = parseId(formData.get("id"));
  if (!id) return { status: "error", message: "Geçersiz istatistik kartı." };

  const parsed = statSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { status: "error", fieldErrors: parsed.error.flatten().fieldErrors };

  await prisma.homepageStat.update({ where: { id }, data: parsed.data });
  revalidatePath("/");
  revalidatePath("/admin/anasayfa");
  return { status: "success" };
}

export async function deleteStatAction(id: number) {
  const guard = await requireAdmin();
  if (!guard.ok || !Number.isInteger(id) || id <= 0) return;

  await prisma.homepageStat.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/anasayfa");
}

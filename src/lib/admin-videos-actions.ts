"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-guard";
import { prismaAdmin } from "@/lib/prisma";
import { adminVideoSchema } from "@/lib/validations";
import { parseYouTubeId, getYouTubeThumbnail } from "@/lib/youtube";
import type { ActionState } from "@/lib/action-state";

function flattenErrors(error: { flatten: () => { fieldErrors: Record<string, string[]> } }) {
  return error.flatten().fieldErrors;
}

function parseVideoFormData(formData: FormData) {
  return {
    title: formData.get("title"),
    youtubeUrl: formData.get("youtubeUrl"),
    description: formData.get("description"),
    speaker: formData.get("speaker"),
    category: formData.get("category"),
    broadcastDate: formData.get("broadcastDate"),
    isActive: formData.get("isActive") === "true",
  };
}

export async function createVideoAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const guard = await requireAdmin();
  if (!guard.ok) return { status: "error", message: guard.error };

  const parsed = adminVideoSchema.safeParse(parseVideoFormData(formData));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Form alanlarını kontrol edin.",
      fieldErrors: flattenErrors(parsed.error),
    };
  }

  const youtubeId = parseYouTubeId(parsed.data.youtubeUrl)!;
  const thumbnail = getYouTubeThumbnail(youtubeId);
  const broadcastDate =
    parsed.data.broadcastDate && parsed.data.broadcastDate !== ""
      ? new Date(parsed.data.broadcastDate)
      : null;

  await prismaAdmin.video.create({
    data: {
      title: parsed.data.title,
      youtubeUrl: parsed.data.youtubeUrl,
      youtubeId,
      thumbnail,
      description: parsed.data.description || null,
      speaker: parsed.data.speaker || null,
      category: parsed.data.category || null,
      broadcastDate,
      isActive: parsed.data.isActive ?? true,
    },
  });

  revalidatePath("/admin/videolar");
  revalidatePath("/videolar");

  return { status: "success", message: "Video eklendi." };
}

export async function updateVideoAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const guard = await requireAdmin();
  if (!guard.ok) return { status: "error", message: guard.error };

  const id = Number(formData.get("id"));
  if (!id) return { status: "error", message: "Geçersiz video ID'si." };

  const parsed = adminVideoSchema.safeParse(parseVideoFormData(formData));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Form alanlarını kontrol edin.",
      fieldErrors: flattenErrors(parsed.error),
    };
  }

  const youtubeId = parseYouTubeId(parsed.data.youtubeUrl)!;
  const thumbnail = getYouTubeThumbnail(youtubeId);
  const broadcastDate =
    parsed.data.broadcastDate && parsed.data.broadcastDate !== ""
      ? new Date(parsed.data.broadcastDate)
      : null;

  await prismaAdmin.video.update({
    where: { id },
    data: {
      title: parsed.data.title,
      youtubeUrl: parsed.data.youtubeUrl,
      youtubeId,
      thumbnail,
      description: parsed.data.description || null,
      speaker: parsed.data.speaker || null,
      category: parsed.data.category || null,
      broadcastDate,
      isActive: parsed.data.isActive ?? true,
    },
  });

  revalidatePath("/admin/videolar");
  revalidatePath("/videolar");

  return { status: "success", message: "Video güncellendi." };
}

export async function deleteVideoAction(id: number) {
  const guard = await requireAdmin();
  if (!guard.ok) return { ok: false as const, message: guard.error };

  await prismaAdmin.video.delete({ where: { id } });

  revalidatePath("/admin/videolar");
  revalidatePath("/videolar");

  return { ok: true as const };
}

export async function toggleVideoActiveAction(id: number, isActive: boolean) {
  const guard = await requireAdmin();
  if (!guard.ok) return { ok: false as const, message: guard.error };

  await prismaAdmin.video.update({
    where: { id },
    data: { isActive: !isActive },
  });

  revalidatePath("/admin/videolar");
  revalidatePath("/videolar");

  return { ok: true as const };
}
